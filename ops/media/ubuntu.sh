#!/bin/bash
# Fixed paths exist only inside this fresh hosted VM. No external storage, no actual dump.
set -euo pipefail
[[ ${GITHUB_ACTIONS:-} == true && ${RUNNER_ENVIRONMENT:-} == github-hosted ]]
sudo test ! -e /opt/quiz-media
sudo test ! -e /backups
sudo test ! -e /root/supabase
sudo chown root:root /opt
sudo chmod 755 /opt
source_dir=/root/supabase/docker/volumes/storage
sudo install -d -m 700 /backups "$source_dir"
echo fixture | sudo tee "$source_dir/sample" >/dev/null
day=$(date +%F)
echo 'SELECT 1;' | gzip | sudo tee "/backups/db-$day.sql.gz" >/dev/null
docker run -d --network=none --name supabase-storage --entrypoint /bin/sleep \
    --mount "type=bind,source=$source_dir,target=/var/lib/storage,readonly" restore-lab 300
release() { sudo /usr/bin/python3 -I "$installer" "$@"; }
installer="$1"
release stage
release stage
release enable
sudo systemctl start quiz-media.service quiz-media-check.service
release status
if sudo systemctl is-enabled quiz-media-replica.timer; then exit 1; fi
sudo /usr/bin/python3 -I /opt/quiz-media/snapshot.py extract --day "$day" --output /root/checked
sudo cmp /root/checked/storage/sample "$source_dir/sample"
sudo cmp "/root/checked/db-$day.sql.gz" "/backups/db-$day.sql.gz"
release disable
if sudo systemctl is-active quiz-media.timer quiz-media-check.timer; then exit 1; fi
sudo test -s "/backups/quiz-media/media-$day.zip"
echo 'MEDIA SYSTEMD INSTALL RESTORE STOP OK'
