#!/bin/bash
# Disposable GitHub Ubuntu VM only. No production environment or credentials.
set -euo pipefail
[[ ${GITHUB_ACTIONS:-} == true && ${RUNNER_ENVIRONMENT:-} == github-hosted ]]
dir="$RUNNER_TEMP/package-lab"
app=/opt/quiz-packages
data=/var/lib/quiz-release
install_lab() {
  sudo /usr/bin/python3 -I "$dir/setup" "${1:-install-lab}" "$dir/delivery.pub" "$dir/operator.pub" "$dir/sign.pub"
}
if [[ $1 == before ]]; then
  sudo stat -c '%U %G %a %n' /opt /var/lib "$data" /etc/sudoers.d
  # The hosted VM can grant its build user write access to /opt.
  sudo chown root:root /opt
  sudo chmod 755 /opt
  mkdir -m700 "$dir"
  for key in sign delivery operator host; do
    ssh-keygen -q -t ed25519 -N '' -f "$dir/$key"
  done
  python3 -B ops/packages/test_publish.py
  python3 -B ops/packages/build.py > "$dir/setup"
  if install_lab 2>"$dir/precheck"; then exit 1; fi
  grep -F 'check-0028' "$dir/precheck"
  sudo test ! -e "$app"
  exit 0
fi
[[ $1 == after ]]
if sudo /usr/bin/python3 -I "$dir/setup" install-lab "$dir/delivery.pub" "$dir/operator.pub" "$dir/operator.pub"; then exit 1; fi
install_lab prepare-lab | grep -Fx PREPARED
sudo test ! -e "$app/enabled"
if sudo /usr/bin/python3 -I "$dir/setup" resume-lab "$dir/operator.pub" "$dir/delivery.pub" "$dir/sign.pub"; then exit 1; fi
sudo "$app/worker.py" bootstrap | grep -Fx INITIALIZED
sudo test ! -e "$app/enabled"
sums=$(sudo find "$data" -path '*/bootstrap-*/SHA256SUMS' -type f)
sudo mv "$sums" "$sums.saved"
if install_lab resume-lab; then exit 1; fi
sudo test ! -e "$app/enabled"
sudo mv "$sums.saved" "$sums"
install_lab resume-lab | grep -Fx ENABLED
test "$(sudo find "$data" -name 'bootstrap-*' -type d | wc -l)" = 1
if install_lab resume-lab; then exit 1; fi
if install_lab; then exit 1; fi
for role in delivery operator; do
  for path in /backups "$data" "$app/signers" "$app/worker.py"; do
    if sudo -u "quiz-$role" test -r "$path"; then exit 1; fi
  done
  sudo -u "quiz-$role" sudo -n -l "$app/worker.py" "$role"
  for forbidden in bootstrap "other" "/bin/sh"; do
    if sudo -u "quiz-$role" sudo -n -l "$app/worker.py" "$forbidden"; then exit 1; fi
  done
done
if sudo -u quiz-delivery sudo -n -l "$app/worker.py" operator; then exit 1; fi
if sudo -u quiz-operator sudo -n -l "$app/worker.py" delivery; then exit 1; fi
command -v sshd || sudo apt-get install -y openssh-server
sudo install -d -m755 /run/sshd
cat > "$dir/config" <<EOF
ListenAddress 127.0.0.1
Port 41298
HostKey $dir/host
PidFile $dir/pid
AllowUsers quiz-delivery quiz-operator
StrictModes yes
AuthenticationMethods publickey
UsePAM yes
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitTTY no
DisableForwarding yes
PermitUserRC no
EOF
sudo /usr/sbin/sshd -f "$dir/config" -E "$dir/ssh.log"
trap 'sudo tail -15 "$dir/ssh.log"; sudo tail -12 /var/lib/quiz-release/packages.log || true; sudo kill "$(sudo cat "$dir/pid")" || true' EXIT
echo "[127.0.0.1]:41298 $(cat "$dir/host.pub")" > "$dir/hosts"
remote() {
  ssh -F none -T -p 41298 -o UserKnownHostsFile="$dir/hosts" -o StrictHostKeyChecking=yes \
    -o BatchMode=yes -o IdentitiesOnly=yes -i "$dir/$1" "quiz-$1@127.0.0.1" "$2"
}
sql() { docker exec -i supabase-db psql -XqAt -v ON_ERROR_STOP=1 -U postgres "$@"; }
sql < ops/audit/compare.sql > "$dir/before"
cmp ops/release28/reference-0028.txt "$dir/before"
echo 'CREATE TABLE public.package_fixture (id bigint PRIMARY KEY);' > "$dir/change"
{
  echo 'BEGIN; SET LOCAL ROLE quiz_schema_writer;'
  python3 -B -c "import sys; sys.path.insert(0,'ops/packages'); import stage; print(stage.ddl(sys.stdin.buffer.read()))" < "$dir/change"
  echo 'RESET ROLE; SET LOCAL search_path=pg_catalog,public;'
  sed -n '/^WITH t AS/,$p' ops/audit/compare.sql
} | sql > "$dir/after"
python3 -B ops/packages/pack.py 29 "$dir/before" "$dir/after" "$dir/change" "$dir/sign" > "$dir/wire" 2> "$dir/id"
id=$(cat "$dir/id")
[[ $id =~ ^[0-9a-f]{64}$ ]]
publish_check() {
  python3 -B ops/packages/check_publish.py "$id" 127.0.0.1 41298 "$dir/delivery" "$dir/hosts"
}
remote delivery "stage $id" < "$dir/wire" | grep -Fx REHEARSED
remote operator "plan $id" </dev/null | grep -Fx REHEARSED
if publish_check; then exit 1; else test "$?" = 1; fi
if remote delivery "apply $id" </dev/null; then exit 1; else test "$?" = 64; fi
if remote operator whoami </dev/null; then exit 1; else test "$?" = 64; fi
sql < ops/audit/compare.sql | cmp - "$dir/before"
remote operator "apply $id" </dev/null | grep -Fx APPLIED
remote operator "apply $id" </dev/null | grep -Fx VERIFIED
publish_check | grep -Fx VERIFIED
sql < ops/audit/compare.sql | cmp - "$dir/after"
sql -c 'ALTER TABLE public.package_fixture DISABLE ROW LEVEL SECURITY'
if publish_check; then exit 1; else test "$?" = 1; fi
sql -c 'ALTER TABLE public.package_fixture ENABLE ROW LEVEL SECURITY'
publish_check | grep -Fx VERIFIED
sql -c "select relrowsecurity and not has_table_privilege('anon',oid,'SELECT,INSERT,UPDATE,DELETE') and not has_table_privilege('authenticated',oid,'SELECT,INSERT,UPDATE,DELETE') from pg_class where oid='public.package_fixture'::regclass" | grep -Fx t
backup=$(sql -c 'SELECT backup FROM quiz_release.packages WHERE version=29')
[[ $backup =~ ^[a-f0-9]{32}$ ]]
sudo sh -c 'cd "$1" && sha256sum -c SHA256SUMS' sh "$data/$backup"
sql -c 'CREATE DATABASE restored TEMPLATE template0'
sudo cat "$data/$backup/postgres.dump" | docker exec -i supabase-db pg_restore -U postgres -d restored --exit-on-error --single-transaction
sql -d restored < ops/audit/compare.sql | cmp - "$dir/before"
sudo /usr/bin/python3 -I "$dir/setup" disable
if remote operator "plan $id" </dev/null; then exit 1; else test "$?" = 64; fi
if publish_check; then exit 1; else test "$?" = 1; fi
sudo test -s "$data/$backup/postgres.dump"
sql -c 'SELECT max(version) FROM quiz_release.packages' | grep -Fx 29
echo 'UBUNTU PACKAGE SSH RESTORE DISABLE OK'
