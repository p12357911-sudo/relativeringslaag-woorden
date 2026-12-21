# Relativeringslaag: openbare woordenlijst

Platte JSON-woordenlijsten voor de Relativeringslaag-extensie (Chrome/Edge), in 11 talen.

- `woorden/<taal>.json`: felle woorden met rustige alternatieven, stemmen (`plus`/`min`) en `status` (`actief` of `inactief`). De extensie gebruikt alleen `actief`.
- `voorstellen.json`: openstaande voorstellen waarop gebruikers stemmen.
- Stempagina: https://p12357911-sudo.github.io/relativeringslaag-woorden/

## Regels
- Geen AI. Google controleert taal en spelling; wat niet correct gespeld, in een andere taal of niet te volgen is, wordt geweigerd en komt er niet in.
- Gebruikers beslissen: een voorstel met score +3 wordt actief, -3 verdwijnt. Een actief woord met score -3 wordt inactief.
- Maximaal 1000 actieve woorden per taal; daarboven valt het woord met de laagste score (bij gelijke stand het langst niet gesteunde) af.
- Alleen losse voorgestelde woorden worden opgeslagen. Nooit getypte teksten, nooit IP-adressen (alleen gezouten hashes voor 1 stem per apparaat).
