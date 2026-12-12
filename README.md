# rueckgrat-donau.de

Neubau der Website von Rückgrat Donaueschingen, ohne Lovable, auf dem eigenen Server.
Anforderungen: Lastenheft (Claude Doc „Lastenheft Neubau rueckgrat-donau.de“).

## Aufbau

| Teil | Ordner | Technik |
|---|---|---|
| Öffentliche Website | `web/` | Astro, statisches HTML |
| Webserver, HTTPS, Weiterleitungen | `caddy/` | Caddy 2 |
| Admin, API, Rollen | Container `directus` | Directus 11 + PostgreSQL 17 |
| Backup | `backup/` | pg_dump + restic |
| Planung | `docs/` | Funktionsliste, Dienste, Schema |

## Lokal entwickeln

```bash
cd web && npm ci && npm run dev
```

## Erstinstallation auf dem VPS

1. Server: Ubuntu LTS, Docker, Firewall (nur 22/80/443), SSH nur mit Schlüssel, unattended-upgrades, restic.
2. `git clone` nach `/opt/rueckgrat`, `.env.example` nach `.env` kopieren und ausfüllen.
3. `docker compose up -d --build`
4. Im Admin: Passwort ändern, 2FA aktivieren, Schema und Rollen laut `docs/directus-schema.md` anlegen.
5. Backup per Cron einrichten (siehe Kopf von `backup/backup.sh`) und `backup/restore-test.sh` einmal ausführen.
6. GitHub: Secrets `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS` und Variable `DEPLOY_ENABLED=true` setzen.

## Vor dem Go-live

- `GO_LIVE=1 npm run check:links` in `web/` muss ohne Fehler durchlaufen (keine TODO-Inhalte, keine Fremd-Skripte).
- Abnahme-Checkliste im Lastenheft vollständig abhaken.
- `caddy/redirects.caddy` mit allen alten Adressen vervollständigen.

## Notfall

- Seite down: `docker compose ps`, `docker compose logs --tail 100 web directus`
- Vorversion: `git checkout <commit> && docker compose up -d --build`
- Datenbank wiederherstellen: Ablauf wie in `backup/restore-test.sh`, Ziel ist der Container `postgres`.

Zugangsdaten liegen nie im Repository, sondern in `.env` auf dem Server und im Passwort-Manager.
