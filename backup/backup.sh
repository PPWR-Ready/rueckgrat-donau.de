#!/usr/bin/env bash
# Tägliche Sicherung: Datenbank + Uploads, verschlüsselt mit restic, außerhalb des Servers.
# Cron (root): 15 3 * * * /opt/rueckgrat/backup/backup.sh >> /var/log/rueckgrat-backup.log 2>&1
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; source .env; set +a

stamp=$(date +%F)
docker compose exec -T postgres pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom \
  | restic backup --stdin --stdin-filename "db-$stamp.dump" --tag db
docker run --rm -v rueckgrat_directus_uploads:/uploads:ro alpine tar -C /uploads -cf - . \
  | restic backup --stdin --stdin-filename "uploads-$stamp.tar" --tag uploads

restic forget --keep-daily 30 --keep-monthly 12 --prune
restic check --read-data-subset=5%
echo "$(date -Is) Backup ok"
