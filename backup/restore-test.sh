#!/usr/bin/env bash
# Wiederherstellungsprobe: spielt die neueste Datenbank-Sicherung in eine Wegwerf-Datenbank
# und zählt die Anfragen. Vor Go-live und danach vierteljährlich ausführen.
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; source .env; set +a

tmp=$(mktemp -d)
latest=$(restic snapshots --tag db --latest 1 --json | python3 -c 'import json,sys; print(json.load(sys.stdin)[0]["short_id"])')
restic dump "$latest" "$(restic ls "$latest" | grep '\.dump$' | head -1)" > "$tmp/db.dump"

docker run -d --name restore-test -e POSTGRES_PASSWORD=test postgres:17-alpine >/dev/null
trap 'docker rm -f restore-test >/dev/null; rm -rf "$tmp"' EXIT
until docker exec restore-test pg_isready -U postgres >/dev/null 2>&1; do sleep 1; done
docker cp "$tmp/db.dump" restore-test:/db.dump
docker exec restore-test pg_restore -U postgres -d postgres --no-owner /db.dump
docker exec restore-test psql -U postgres -tAc "select count(*) as anfragen from anfragen;" \
  && echo "Wiederherstellung erfolgreich ($latest)"
