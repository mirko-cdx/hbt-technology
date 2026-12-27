# hbt-technology.com

Statischer Nachbau der bisherigen WordPress-Seite (IONOS), ausgeliefert mit nginx im Docker-Container über Coolify auf Vordock.

- Inhalte, Layout (Twenty Seventeen, GPLv2+) und URLs wie bisher, Schriften lokal (Libre Franklin, OFL)
- Entfallen: Suche, WordPress-Fußzeile, Feed, Beispielbeitrag „Hello world“
- Coolify: Build Pack **Dockerfile**, Port **80**, Domains `https://hbt-technology.com,https://www.hbt-technology.com`

## DNS (bleibt bei IONOS)

| Name | Typ | alt | neu |
|---|---|---|---|
| `@` | A | 217.160.0.205 | 46.225.220.100 |
| `@` | AAAA | 2001:8d8:100f:f000::288 | entfernen |
| `www` | A | 217.160.0.205 | 46.225.220.100 |
| `www` | AAAA | 2001:8d8:100f:f000::288 | entfernen |

MX, SPF, DMARC, DKIM und Autodiscover nicht anfassen (E-Mail läuft über IONOS).
Rückweg: alte Werte wieder eintragen.
