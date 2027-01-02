package ru.quizparty.tv;

import android.app.Activity;
import android.app.AlertDialog;
import android.net.ConnectivityManager;
import android.net.LinkAddress;
import android.net.LinkProperties;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkRequest;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

import java.net.Inet4Address;
import java.net.InetAddress;
import java.util.LinkedHashMap;
import java.util.Map;

public final class MainActivity extends Activity {
    private final HandlerThread worker = new HandlerThread("QuizPartyLAN");
    private Handler io;
    private ConnectivityManager connectivity;
    private FrameLayout stage;
    private WebView web;

    // Server lifecycle and address selection run serially off the UI thread.
    private final Map<Network, String> addresses = new LinkedHashMap<>();
    private Network bound;
    private String address, preferredAddress;
    private boolean resumed, loaded;
    private String displayUrl;
    private TvServer server;
    private Room.ChangedNetwork pendingNetwork; // UI thread only
    private AlertDialog networkDialog;

    private final Runnable checkpoint = new Runnable() {
        @Override public void run() {
            if (server == null) return;
            try {
                server.checkpoint();
                io.postDelayed(this, GameFile.TICK_MS);
            } catch (java.io.IOException storage) {
                protectGame();
                stopServer();
                runOnUiThread(() -> message("Не удалось сохранить время. Проверьте свободное место на ТВ.\nОК — повторить"));
            }
        }
    };

    private final ConnectivityManager.NetworkCallback networks = new ConnectivityManager.NetworkCallback() {
        @Override public void onLinkPropertiesChanged(Network network, LinkProperties properties) {
            addresses.remove(network);
            for (LinkAddress link : properties.getLinkAddresses()) {
                InetAddress ip = link.getAddress();
                if (ip instanceof Inet4Address && ip.isSiteLocalAddress()) {
                    addresses.put(network, ip.getHostAddress());
                    break;
                }
            }
            connect(false);
        }

        @Override public void onLost(Network network) {
            addresses.remove(network);
            connect(false);
        }
    };

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        stage = new FrameLayout(this);
        stage.setBackgroundColor(0xff201735);
        setContentView(stage);
        message("Ищем локальную сеть…");

        worker.start();
        io = new Handler(worker.getLooper());
        connectivity = getSystemService(ConnectivityManager.class);
        // No INTERNET or VALIDATED capability required on the local network.
        NetworkRequest request = new NetworkRequest.Builder()
            .addTransportType(NetworkCapabilities.TRANSPORT_WIFI)
            .addTransportType(NetworkCapabilities.TRANSPORT_ETHERNET)
            .build();
        connectivity.registerNetworkCallback(request, networks, io);
    }

    private void connect(boolean retry) { connect(retry,null); }

    private void connect(boolean retry, Room.ChangedNetwork approval) {
        // Keep the current LAN when a second interface comes online.
        if (server != null && address.equals(addresses.get(bound))) {
            if (retry && protectGame()) showScreen(server.screenUrl());
            return;
        }
        if (server != null && !protectGame()) return;
        stopServer();
        if (addresses.isEmpty()) {
            runOnUiThread(() -> message("Подключите телевизор к Wi-Fi или роутеру по кабелю.\n"
                + "Телефоны должны быть в той же сети.\n\nОК — проверить ещё раз"));
            return;
        }
        bound = connectivity.getActiveNetwork();
        if (!addresses.containsKey(bound)) bound = addresses.keySet().iterator().next();
        if (preferredAddress != null) {
            for (Map.Entry<Network, String> entry : addresses.entrySet())
                if (preferredAddress.equals(entry.getValue())) bound = entry.getKey();
        }
        address = addresses.get(bound);
        try {
            server = new TvServer(address, getApplicationContext(), approval);
            server.displayLost();
            server.start(5000, true);
            io.postDelayed(checkpoint, GameFile.TICK_MS);
            preferredAddress = null;
            showScreen(server.screenUrl());
        } catch (Room.ChangedNetwork e) {
            stopServer();
            preferredAddress = Uri.parse(e.expected).getHost();
            if (!address.equals(preferredAddress) && addresses.containsValue(preferredAddress)) {
                connect(false);
                return;
            }
            runOnUiThread(() -> {
                if (isFinishing() || isDestroyed()) return;
                message("Адрес телевизора изменился. Ответы сохранены.\n"
                        + "Можно вернуть прежний адрес " + Uri.parse(e.expected).getHost()
                        + " или подключить телефоны заново.\nОК — выбрать");
                pendingNetwork = e;
            });
        } catch (GameFile.Damaged damaged) {
            stopServer();
            runOnUiThread(() -> message("Не удалось прочитать сохранённую игру. Данные не удалены.\n"
                    + "Не переустанавливайте приложение. ОК — повторить"));
        } catch (Room.Refused e) {
            stopServer();
            runOnUiThread(() -> message("Не удалось открыть сохранённый квиз. Проверьте файлы на ТВ.\nОК — повторить"));
        } catch (Exception e) {
            stopServer();
            runOnUiThread(() -> message("Не удалось запустить игру. Проверьте сеть и свободное место на ТВ.\nОК — повторить"));
        }
    }

    private void confirmNetwork() {
        Room.ChangedNetwork move = pendingNetwork;
        if (move == null || !resumed || networkDialog != null || isFinishing() || isDestroyed()) return;
        networkDialog = new AlertDialog.Builder(this)
                .setTitle("Продолжить в новой сети?")
                .setMessage("Адрес ТВ изменится на " + Uri.parse(move.next).getHost()
                        + ". Используйте только свою сеть. Прежние телефоны отключатся. "
                        + "Сначала ведущий сканирует QR на ТВ. Затем он показывает каждому капитану отдельный код. "
                        + "Сохранятся принятые ответы и баллы.")
                .setNegativeButton("Проверить прежнюю сеть", (d, which) -> io.post(() -> connect(true)))
                .setPositiveButton("Подключить заново", (d, which) -> {
                    if (move != pendingNetwork || !resumed) return;
                    message("Подключаем игру…");
                    io.post(() -> connect(true, move));
                }).create();
        networkDialog.setOnDismissListener(d -> {
            if (d == networkDialog) networkDialog = null;
        });
        networkDialog.show();
        networkDialog.getButton(AlertDialog.BUTTON_NEGATIVE).requestFocus();
    }

    private boolean protectGame() { return protectGame(false); }

    private boolean protectGame(boolean background) {
        try {
            if (server != null) {
                if (background) server.background();
                else server.displayLost();
            }
            return true;
        } catch (Exception storage) {
            runOnUiThread(() -> message("Не удалось сохранить паузу. Проверьте место на ТВ. ОК — повторить"));
            return false;
        }
    }

    private void stopServer() {
        io.removeCallbacks(checkpoint);
        if (server != null) server.stop();
        server = null;
    }

    private void showScreen(String url) {
        runOnUiThread(() -> {
            if (isFinishing() || isDestroyed()) return;
            clearStage();
            try {
                WebView.setWebContentsDebuggingEnabled(false);
                web = new WebView(this);
                WebSettings settings = web.getSettings();
                settings.setAllowFileAccess(false);
                settings.setAllowContentAccess(false);
                settings.setJavaScriptEnabled(true);
                settings.setDomStorageEnabled(true);
                settings.setMediaPlaybackRequiresUserGesture(false);
                web.setWebViewClient(new ScreenClient(Uri.parse(url).getEncodedAuthority()));
                web.setBackgroundColor(0xff201735);
                web.setSaveEnabled(false);
                stage.addView(web);
                displayUrl = url;
                web.loadUrl(url);
                WebView display = web;
                stage.postDelayed(() -> {
                    if (display == web && !loaded) {
                        io.post(this::protectGame);
                        message("Экран игры недоступен. Проверьте сеть и Android System WebView.\nОК — повторить");
                    }
                }, 12_000);
            } catch (RuntimeException e) {
                message("Не удалось открыть экран игры. Проверьте Android System WebView.\nОК — повторить");
            }
        });
    }

    private final class ScreenClient extends WebViewClient {
        private final String authority;
        ScreenClient(String authority) { this.authority = authority; }

        private boolean local(Uri uri) {
            return "http".equals(uri.getScheme()) && authority.equals(uri.getEncodedAuthority());
        }

        @Override public void onPageFinished(WebView view, String url) {
            if (view == web && local(Uri.parse(url))) {
                verifyDisplay(view);
            }
        }

        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return !local(request.getUrl());
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            return local(request.getUrl()) ? null : new WebResourceResponse("text/plain", "UTF-8", null);
        }

        @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (request.isForMainFrame()) {
                stage.post(() -> {
                    if (view == web) {
                        io.post(MainActivity.this::protectGame);
                        message("Экран игры недоступен.\nОК — повторить");
                    }
                });
            }
        }

        @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            if (view == web) {
                io.post(MainActivity.this::protectGame);
                message("Экран игры закрылся.\nОК — открыть снова");
            }
            return true;
        }
    }

    private void verifyDisplay(WebView view) {
        if (view != web || loaded) return;
        view.evaluateJavascript("window.tvRendered === true && typeof window.tvOk === 'function'", result -> {
            if (view != web) return;
            if ("true".equals(result)) {
                loaded = true;
                exposeDisplay();
            } else stage.postDelayed(() -> verifyDisplay(view), 150);
        });
    }

    private void exposeDisplay() {
        if (!resumed || !loaded || web == null) return;
        String expected = displayUrl;
        io.post(() -> {
            if (server != null && server.screenUrl().equals(expected)) server.displayReady();
        });
    }

    private void clearStage() {
        pendingNetwork = null;
        if (networkDialog != null) {
            networkDialog.dismiss();
            networkDialog = null;
        }
        loaded = false;
        stage.removeAllViews();
        if (web != null) web.destroy();
        web = null;
    }

    private void message(String text) {
        if (isFinishing() || isDestroyed()) return;
        clearStage();
        TextView label = new TextView(this);
        label.setGravity(Gravity.CENTER);
        label.setTextColor(0xfffff4ce);
        label.setTextSize(24);
        label.setText(text);
        stage.addView(label);
    }

    @Override public boolean dispatchKeyEvent(KeyEvent event) {
        int key = event.getKeyCode();
        if (web != null && (key == KeyEvent.KEYCODE_DPAD_LEFT || key == KeyEvent.KEYCODE_DPAD_RIGHT)) {
            if (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0) {
                int step = key == KeyEvent.KEYCODE_DPAD_LEFT ? -1 : 1;
                web.evaluateJavascript("window.tvBrowse && window.tvBrowse(" + step + ")", null);
            }
            return true;
        }
        if (key == KeyEvent.KEYCODE_DPAD_CENTER || key == KeyEvent.KEYCODE_ENTER
                || key == KeyEvent.KEYCODE_NUMPAD_ENTER) {
            if (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0) {
                if (pendingNetwork != null) confirmNetwork();
                else if (web == null) io.post(() -> connect(true));
                else web.evaluateJavascript("window.tvOk && window.tvOk()", null);
            }
            return true;
        }
        return super.dispatchKeyEvent(event);
    }

    @Override public void onBackPressed() {
        AlertDialog confirm = new AlertDialog.Builder(this)
            .setTitle("Закрыть игру?")
            .setMessage("Телефоны потеряют связь с телевизором.")
            .setNegativeButton("Остаться", null)
            .setPositiveButton("Выйти", (dialog, button) -> finish())
            .show();
        confirm.getButton(AlertDialog.BUTTON_NEGATIVE).requestFocus();
    }

    @Override protected void onResume() {
        super.onResume();
        resumed = true;
        if (web != null) web.onResume();
        exposeDisplay();
        io.post(() -> connect(false));
    }

    @Override protected void onPause() {
        resumed = false;
        io.post(() -> protectGame(true));
        if (web != null) {
            web.evaluateJavascript("document.querySelectorAll('audio,video').forEach(e=>e.pause())", null);
            web.onPause();
        }
        super.onPause();
    }

    @Override protected void onDestroy() {
        connectivity.unregisterNetworkCallback(networks);
        io.post(() -> { protectGame(); stopServer(); });
        worker.quitSafely();
        clearStage();
        super.onDestroy();
    }
}
