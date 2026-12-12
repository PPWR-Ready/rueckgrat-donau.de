# Funktionsliste: heutige Seite → Neubau (1:1)

Jede Funktion der heutigen Seite bekommt eine Zeile. Quelle: Code- und Datenexport der Agentur (AVV §10),
ersatzweise Bildschirm-Tour durch das Admin. Bei der Abnahme wird jede Zeile abgehakt.

| # | Bereich | Funktion heute (Route / Tabelle) | Gegenstück im Neubau | Behebt Mangel | Abgenommen |
|---|---|---|---|---|---|
| 1 | Bewertungen | Admin-Modul Bewertungen | Directus `google_bewertung`, täglich aus Google Places | Hardcodierte Werte/Zitate | [ ] |
| 2 | Leads | Lead-Liste, Status, Notizen | Directus `anfragen` + Status, Notiz, Löschfrist | Kein Löschkonzept | [ ] |
| 3 | Ziel-Finder / Popup | Fragebogen + Popup | Astro-Komponente, schließbar, Einwilligung vor freiwilligen Angaben | Gesundheitsdaten als Pflicht | [ ] |
| 4 | Kurse | Kursplan-Pflege | Directus `kurse` | Platzhalter „Allergien“ | [ ] |
| 5 | Öffnungszeiten / Feiertage / Aktuelles | Pflege im Admin | Directus `studio`, `feiertage`, `aktuelles` | Widersprüche | [ ] |
| 6 | Aktionen | Aktionen-Verwaltung | Directus `aktionen` mit Start/Ende, Pflicht-Preisangaben | UWG-Angaben | [ ] |
| 7 | Content-Studio | Texte/Seiten bearbeiten | Directus `seiten` mit Versionen | Ungeprüfte KI-Texte | [ ] |
| 8 | Login | Admin-Login | Directus, 2FA Pflicht, Einladung | Schwache Anmeldung | [ ] |
| 9 | Mitarbeiter / Rollen | Rollenverwaltung | Directus-Rollen (Inhaber, Studio, Redaktion) | Rechte nur im Frontend | [ ] |
| 10 | Audit-Log | Protokoll | Directus Activity (serverseitig) | Unzuverlässiges Protokoll | [ ] |
| 11 | Export | CSV-Export | Directus-Export, nur Rolle Inhaber, protokolliert | Ungeschützte Ausgabe | [ ] |
| 12 | Backup | Backup-Funktion | backup/backup.sh + restore-test.sh | Keine nachgewiesene Wiederherstellung | [ ] |
| 13 | Mails | Benachrichtigungen | Directus Flows über EU-SMTP | Kein DMARC | [ ] |
| 14 | Report | Auswertungen | Directus Insights-Dashboard | Herkunft der Zahlen unklar | [ ] |
| 15 | Auslastung | Anzeige Auslastung | Directus `auslastung` / Studiosoftware | Werte ohne Datenbasis | [ ] |
| 16 | Feedback | Feedback-Formular + Verwaltung | Directus `feedback`, Veröffentlichung nur mit Freigabe | Nicht prüfbare Kundenstimmen | [ ] |
| … | | weitere Routen/Tabellen aus dem Export ergänzen | | | |
