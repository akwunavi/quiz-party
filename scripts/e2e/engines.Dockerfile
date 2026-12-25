FROM node:22-bookworm-slim AS node
FROM postgres:17-bookworm
COPY --from=node /usr/local/bin/node /usr/local/bin/node
RUN apt-get update && apt-get install -y --no-install-recommends chromium fonts-liberation python3-venv ca-certificates \
    && python3 -m venv /opt/qa && /opt/qa/bin/pip install --no-cache-dir playwright==1.58.0
ENV PATH="/opt/qa/bin:$PATH" HOME=/tmp LANG=C.UTF-8
ENV PLAYWRIGHT_BROWSERS_PATH=/opt/browsers
RUN /opt/qa/bin/playwright install --with-deps firefox && chmod -R a+rX /opt/browsers
USER postgres
WORKDIR /repo
ENTRYPOINT ["python3","-B","-u","scripts/e2e/rehearsal.py"]
