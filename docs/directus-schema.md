# Directus: geplante Sammlungen und Rollen

Das Schema wird nach dem ersten Start im Admin angelegt und dann mit
`npx directus schema snapshot` als `directus/schema.yaml` ins Repo gelegt.

## Sammlungen
- `studio` (Singleton): Name, Adresse, Telefon, E-Mail, Öffnungszeiten
- `anfragen`: name, email, telefon, nachricht, quelle, datenschutz, status, notiz, erstellt; Löschung nach Frist (Flow)
- `kurse`: titel, tag, beginn, ende, trainer (ohne Nachnamen ohne Einwilligung), ausfall, vertretung
- `feiertage`, `aktuelles`
- `aktionen`: titel, start, ende, endpreis, laufzeit, kuendigungsfrist, bedingungen (alle Pflicht)
- `seiten`: slug, titel, beschreibung, inhalt (Versionierung an)
- `google_bewertung` (Singleton): sterne, anzahl, stand, quelle; Flow holt täglich aus Google Places
- `feedback`: text, freigabe_veroeffentlichung
- `auslastung`: zeitpunkt, wert, quelle
- `bildrechte`: datei, quelle, lizenz, einwilligung_liegt_vor

## Rollen
| Rolle | Darf |
|---|---|
| Public | nur `anfragen` anlegen (create), sonst nichts |
| Redaktion | Seiten, Kurse, Aktuelles, Aktionen bearbeiten; keine Anfragen |
| Studio | Anfragen lesen/bearbeiten, Kurse, Öffnungszeiten |
| Inhaber | alles inkl. Export und Rollen |

Alle Rollen außer Public: Zwei-Faktor-Anmeldung erzwingen (`enforce_tfa`).
