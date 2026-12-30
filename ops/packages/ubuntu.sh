#!/bin/bash
# Disposable GitHub Ubuntu VM only. No production environment or credentials.
set -euo pipefail
[[ ${GITHUB_ACTIONS:-} == true && ${RUNNER_ENVIRONMENT:-} == github-hosted ]]
[[ $(docker inspect --format '{{.HostConfig.NetworkMode}}' supabase-db) == none ]]
dir="$RUNNER_TEMP/package-lab"
app=/opt/quiz-packages
data=/var/lib/quiz-release
install_lab() {
  sudo /usr/bin/python3 -I "$dir/setup" "${1:-install-lab}" "$dir/delivery.pub" "$dir/operator.pub" "$dir/publish.pub" "$dir/sign.pub"
}
if [[ $1 == before ]]; then
  sudo stat -c '%U %G %a %n' /opt /var/lib "$data" /etc/sudoers.d
  # The hosted VM can grant its build user write access to /opt.
  sudo chown root:root /opt
  sudo chmod 755 /opt
  mkdir -m700 "$dir"
  for key in sign delivery operator publish host; do
    ssh-keygen -q -t ed25519 -N '' -f "$dir/$key"
  done
  python3 -B ops/packages/test_verify.py
  python3 -B ops/packages/test_publish.py
  python3 -B ops/packages/test_maintenance.py
  python3 -B ops/packages/build.py --lab > "$dir/setup"
  if install_lab 2>"$dir/precheck"; then exit 1; fi
  sudo test ! -e "$app"
  exit 0
fi
[[ $1 == after ]]
if sudo /usr/bin/python3 -I "$dir/setup" install-lab "$dir/delivery.pub" "$dir/operator.pub" "$dir/publish.pub" "$dir/operator.pub"; then exit 1; fi
install_lab prepare-lab | grep -Fx PREPARED
sudo test ! -e "$app/enabled"
if sudo /usr/bin/python3 -I "$dir/setup" resume-lab "$dir/operator.pub" "$dir/delivery.pub" "$dir/publish.pub" "$dir/sign.pub"; then exit 1; fi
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
for role in delivery operator publish; do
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
AllowUsers quiz-delivery quiz-operator quiz-publish
StrictModes yes
AuthenticationMethods publickey
UsePAM yes
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitTTY no
DisableForwarding yes
PermitUserRC no
EOF
sed 's/^StrictModes yes$/StrictModes no/' "$dir/config" > "$dir/unsafe-config"
if sudo /usr/bin/python3 -I ops/packages/preflight.py --lab-config "$dir/unsafe-config" > "$dir/report"; then exit 1; fi
grep -Fx 'REVIEW sshd-local-publish' "$dir/report"
sudo /usr/bin/python3 -I ops/packages/preflight.py --lab-config "$dir/config"
auth="$app/quiz-publish/.ssh/authorized_keys"
sudo mv "$auth" "$auth.saved"
sudo install -m644 /dev/null "$auth"
if sudo /usr/bin/python3 -I ops/packages/preflight.py --lab-config "$dir/config" > "$dir/report"; then exit 1; fi
grep -Fx 'REVIEW role-keys' "$dir/report"
sudo mv "$auth.saved" "$auth"
sudo /usr/sbin/sshd -f "$dir/config" -E "$dir/ssh.log"
trap 'sudo tail -15 "$dir/ssh.log"; sudo tail -12 /var/lib/quiz-release/packages.log || true; sudo kill "$(sudo cat "$dir/pid")" || true' EXIT
echo "[127.0.0.1]:41298 $(cat "$dir/host.pub")" > "$dir/hosts"
remote() {
  ssh -F none -T -p 41298 -o UserKnownHostsFile="$dir/hosts" -o StrictHostKeyChecking=yes \
    -o BatchMode=yes -o IdentitiesOnly=yes -i "$dir/$1" "quiz-$1@127.0.0.1" "$2"
}
sql() { docker exec -i supabase-db psql -XqAt -v ON_ERROR_STOP=1 -U postgres "$@"; }
sql < ops/audit/compare.sql > "$dir/before"
cmp ops/release29/reference-0029.txt "$dir/before"
echo 'CREATE TABLE public.package_fixture (id bigint PRIMARY KEY);' > "$dir/change"
{
  echo 'BEGIN; SET LOCAL ROLE quiz_schema_writer;'
  python3 -B -c "import sys; sys.path.insert(0,'ops/packages'); import stage; print(stage.ddl(sys.stdin.buffer.read()))" < "$dir/change"
  echo 'RESET ROLE; SET LOCAL search_path=pg_catalog,public;'
  sed -n '/^WITH t AS/,$p' ops/audit/compare.sql
} | sql > "$dir/after"
python3 -B ops/packages/pack.py 30 "$dir/before" "$dir/after" "$dir/change" "$dir/sign" > "$dir/wire" 2> "$dir/id"
id=$(cat "$dir/id")
[[ $id =~ ^[0-9a-f]{64}$ ]]
publish_check() {
  DB_TARGET="$id" HOST_KEY="$(cat "$dir/host.pub")" SSH_KEY="$(cat "$dir/publish")" TARGET=127.0.0.1 \
    python3 -I ops/packages/check_publish.py --environment 41298
}
if remote publish "stage $id" < "$dir/wire"; then exit 1; else test "$?" = 64; fi
mkdir -p "$dir/approved/$id"
cp "$dir/before" "$dir/approved/$id/before.txt"
cp "$dir/wire" "$dir/approved/$id/packet.json"
echo 0030 > "$dir/approved/$id/version"
client() {
  OPERATION="$1" DB_TARGET="$id" CONFIRM="${3:-}" HOST_KEY="$(cat "$dir/host.pub")" SSH_KEY="$(cat "$dir/$2")" TARGET=127.0.0.1 \
    python3 -IB -c 'import sys,pathlib; sys.path.insert(0,"ops/packages"); import client; client.run(41298, pathlib.Path(sys.argv[1]))' "$dir/approved"
}
client stage delivery | grep -Fx "0030 $id REHEARSED"
client plan delivery | grep -Fx "0030 $id REHEARSED"
remote operator "plan $id" </dev/null | grep -Fx REHEARSED
if publish_check; then exit 1; else test "$?" = 1; fi
for op in plan apply; do
  if remote publish "$op $id" </dev/null; then exit 1; else test "$?" = 64; fi
done
if remote delivery "apply $id" </dev/null; then exit 1; else test "$?" = 64; fi
if remote operator whoami </dev/null; then exit 1; else test "$?" = 64; fi
sql < ops/audit/compare.sql | cmp - "$dir/before"
client apply operator "APPLY-0030-$id" | grep -Fx "0030 $id VERIFIED"
client check publish | grep -Fx "0030 $id VERIFIED"
remote operator "apply $id" </dev/null | grep -Fx VERIFIED
publish_check | grep -Fx VERIFIED
sql < ops/audit/compare.sql | cmp - "$dir/after"
sql -c 'GRANT quiz_schema_writer TO authenticated'
if publish_check; then exit 1; fi
sql -c 'REVOKE quiz_schema_writer FROM authenticated'
publish_check | grep -Fx VERIFIED
sql -c 'ALTER TABLE public.package_fixture DISABLE ROW LEVEL SECURITY'
if publish_check; then exit 1; else test "$?" = 1; fi
sql -c 'ALTER TABLE public.package_fixture ENABLE ROW LEVEL SECURITY'
publish_check | grep -Fx VERIFIED
sql -c "select relrowsecurity and not has_table_privilege('anon',oid,'SELECT,INSERT,UPDATE,DELETE') and not has_table_privilege('authenticated',oid,'SELECT,INSERT,UPDATE,DELETE') from pg_class where oid='public.package_fixture'::regclass" | grep -Fx t
backup=$(sql -c 'SELECT backup FROM quiz_release.packages WHERE version=30')
[[ $backup =~ ^[a-f0-9]{32}$ ]]
sudo sh -c 'cd "$1" && sha256sum -c SHA256SUMS' sh "$data/$backup"
sql -c 'CREATE DATABASE restored TEMPLATE template0'
sudo cat "$data/$backup/postgres.dump" | docker exec -i supabase-db pg_restore -U postgres -d restored --exit-on-error --single-transaction
sql -d restored < ops/audit/compare.sql | cmp - "$dir/before"
# Local maintenance on the disposable VM. No management commands through SSH.
admin() { sudo /usr/bin/python3 -I "$app/maintenance.py" "$@"; }
for role in delivery operator publish sign; do
  ssh-keygen -q -t ed25519 -N '' -f "$dir/new-$role"
done
if admin rotate delivery "$dir/delivery.pub" "$dir/operator.pub"; then exit 1; fi
for role in delivery operator publish; do
  socket="$dir/control-$role"
  ssh -F none -M -S "$socket" -fNT -p 41298 -o UserKnownHostsFile="$dir/hosts" \
    -o BatchMode=yes -o StrictHostKeyChecking=yes -o IdentitiesOnly=yes -i "$dir/$role" "quiz-$role@127.0.0.1"
  mux() { ssh -F none -S "$socket" -p 41298 -o BatchMode=yes "$@" "quiz-$role@127.0.0.1"; }
  ssh -F none -S "$socket" -p 41298 "quiz-$role@127.0.0.1" "check $id" </dev/null | grep -Fx VERIFIED
  admin rotate "$role" "$dir/$role.pub" "$dir/new-$role.pub"
  if ssh -F none -S "$socket" -p 41298 "quiz-$role@127.0.0.1" "check $id" </dev/null; then exit 1; else test "$?" = 64; fi
  mux -O exit
  if remote "$role" "check $id" </dev/null; then exit 1; else test "$?" = 255; fi
  if admin rotate "$role" "$dir/$role.pub" "$dir/new-sign.pub"; then exit 1; fi
  mv "$dir/new-$role" "$dir/$role"
  mv "$dir/new-$role.pub" "$dir/$role.pub"
  remote "$role" "check $id" </dev/null | grep -Fx VERIFIED
done
if remote operator "prune $id" </dev/null; then exit 1; else test "$?" = 64; fi

make_wire() {
  local version=$1 field=$2 signer=$3
  sql < ops/audit/compare.sql > "$dir/current"
  echo "ALTER TABLE public.package_fixture ADD COLUMN $field text;" > "$dir/column"
  {
    echo 'BEGIN; SET LOCAL ROLE quiz_schema_writer;'
    cat "$dir/column"
    echo 'RESET ROLE; SET LOCAL search_path=pg_catalog,public;'
    sed -n '/^WITH t AS/,$p' ops/audit/compare.sql
  } | sql > "$dir/next"
  python3 -B ops/packages/pack.py "$version" "$dir/current" "$dir/next" "$dir/column" "$dir/$signer" > "$dir/next-wire" 2> "$dir/next-id"
  cat "$dir/next-id"
}
first=$id
next=$(make_wire 31 detail sign)
remote delivery "stage $next" < "$dir/next-wire" | grep -Fx REHEARSED
admin rotate sign "$dir/sign.pub" "$dir/new-sign.pub"
publish_check | grep -Fx VERIFIED
if remote operator "apply $next" </dev/null; then exit 1; else test "$?" = 64; fi
if admin resign "$next" < "$dir/next-wire"; then exit 1; fi
make_wire 31 changed new-sign > /dev/null
if admin resign "$next" < "$dir/next-wire"; then exit 1; fi
test "$(make_wire 31 detail new-sign)" = "$next"
admin resign "$next" < "$dir/next-wire" | grep -Fx REHEARSED
old_plan=$(admin preview | awk '/^PLAN /{print $2}')
remote operator "apply $next" </dev/null | grep -Fx APPLIED
id=$next
publish_check | grep -Fx VERIFIED
for privilege in 'SELECT (detail)' MAINTAIN; do
  sql -c "GRANT $privilege ON public.package_fixture TO authenticated"
  if publish_check; then exit 1; fi
  sql -c "REVOKE $privilege ON public.package_fixture FROM authenticated"
  publish_check | grep -Fx VERIFIED
done
sql -c 'GRANT TRUNCATE ON public.package_fixture TO anon'
if publish_check; then exit 1; fi
sql -c 'REVOKE TRUNCATE ON public.package_fixture FROM anon'
sql -c 'ALTER TABLE public.package_fixture OWNER TO postgres'
if publish_check; then exit 1; fi
sql -c 'ALTER TABLE public.package_fixture OWNER TO quiz_schema_writer'
publish_check | grep -Fx VERIFIED
pending=$(make_wire 32 pending new-sign)
remote delivery "stage $pending" < "$dir/next-wire" | grep -Fx REHEARSED
if admin prune "$old_plan"; then exit 1; fi
admin preview > "$dir/list"
grep -Fx "OBSOLETE $first" "$dir/list"
plan=$(awk '/^PLAN /{print $2}' "$dir/list")
second_backup=$(sql -c 'SELECT backup FROM quiz_release.packages WHERE version=31')
sudo mv "$data/$second_backup/$first" "$data/$second_backup/saved"
if admin prune "$plan"; then exit 1; fi
sudo test -s "$data/inbox/$first"
sudo mv "$data/$second_backup/saved" "$data/$second_backup/$first"
admin prune "$plan" | grep -Fx 'REMOVED 1'
sudo test ! -e "$data/inbox/$first"
if admin prune "$plan"; then exit 1; fi
publish_check | grep -Fx VERIFIED
remote operator "plan $pending" </dev/null | grep -Fx REHEARSED
sudo sh -c 'cd "$1" && sha256sum -c SHA256SUMS' sh "$data/$backup"
sql -c 'SELECT count(*) FROM quiz_release.packages' | grep -Fx 3
echo 'ROTATION CLEANUP OK'
sudo /usr/bin/python3 -I "$dir/setup" disable
if sudo /usr/bin/python3 -I ops/packages/preflight.py --lab-config "$dir/config" > "$dir/report"; then exit 1; fi
grep -Fx 'REVIEW packages-enabled' "$dir/report"
if remote operator "plan $id" </dev/null; then exit 1; else test "$?" = 64; fi
if publish_check; then exit 1; else test "$?" = 1; fi
sudo test -s "$data/$backup/postgres.dump"
sql -c 'SELECT max(version) FROM quiz_release.packages' | grep -Fx 31
sudo /usr/bin/python3 -I "$dir/setup" reactivate | grep -Fx REACTIVATED
publish_check | grep -Fx VERIFIED
if sudo /usr/bin/python3 -I "$dir/setup" reactivate; then exit 1; fi
sudo /usr/bin/python3 -I "$dir/setup" disable
echo 'UBUNTU PACKAGE SSH RESTORE DISABLE OK'
