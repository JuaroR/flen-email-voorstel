# Flen Health campagnes: werken met het design

Deze map bevat het goedgekeurde e-mail- en landingspaginadesign voor Flen Health (`index.html`, live op https://juaror.github.io/flen-email-voorstel/). Hier bouwen we campagnes uit: e-mails en landingspagina's met echte content, **altijd met de bestaande modules en pagina's, nooit met nieuwe**.

## Hoe een campagne werkt

- Elke campagne is één bestand: `campaigns/<naam>.js` (kleine letters, koppeltekens, bv. `flaminal-webinar-burns.js`).
- Start altijd met een kopie van `campaigns/example-flaminal-webinar.js`.
- De preview staat op `campaign.html?c=<naam>`. Die pagina haalt de stijlen en modules live uit `index.html`, dus de campagne ziet er altijd exact uit zoals het design.
- Preview starten: start de server `flen-voorstel` uit `.claude/launch.json` en open `http://localhost:8765/campaign.html?c=<naam>` in het browserpaneel. Laat na elke wijziging de preview zien, op desktop en mobiel.

## Niet aanraken

- `index.html`, `brands.html`, `campaign.html`, `ls-bar.js`, `ls-ui.css`, `feedback.js`: dat is het design en het voorstel voor de klant. Niet wijzigen, ook niet "even snel".
- Geen eigen CSS, geen `style=` met nieuwe kleuren of maten, geen nieuwe klassen.
- Lukt iets niet met de bestaande bouwstenen? Zeg dat het buiten het design valt en stel de dichtstbijzijnde bestaande module voor. Niet zelf iets nieuws bouwen.

## E-mails: alleen deze modules

Header en footer komen er vanzelf bij. Daartussen gebruik je alleen deze functies (zie de voorbeelden in `index.html`, object `T` en `LIB`):

| Functie | Module | Belangrijkste opties |
|---|---|---|
| `hero({...})` | Hero | `v: 'photo' \| 'split' \| 'text'`, `k` (kleine regel), `t` (titel), `p: []`, `b: []` (max 2 knoppen), `img`, `fit`, `ratio`, `align`, `color` |
| `text({...})` | Text | `k`, `t`, `p: []`, `accent`, `b`, `align: 'center'`, `bg: 'grey' \| 'tint'` (lichtblauw) |
| `imgtext({...})` | Image and text | `side`, `size: 'third' \| 'half'`, `img`, `ratio`, `fit`, `rows: []` (zigzag), `num`/`pre`/`post`/`fn` (kerncijfer) |
| `cards({...})` | Cards | `cols: 2 \| 3`, `ratio`, `video`, `t`, `items: [{ img, t, s, l, link }]` (1 tot 6) |
| `list({...})` | List | `rows: [[icoon, label, waarde]]` met iconen `cal`, `clock`, `pin`, `flag`, `screen`; of `check: [[vet, tekst]]` |
| `download({...})` | Document | `t`, `doc: [type, titel]` of `coverImg`, `list: []` (max 5), `b` |
| `cta({...})` | Call to action | `k`, `t`, `p`, `b`, `photo` |
| `products(...)` | Products | titel als string, of `{ t, items: ['flamirins','flaminal','flamigel','flamigelrt','extracalm'], bar: false }` |

Volg de opbouw van de bestaande templates (Hero, kerninfo, content, actie, afsluiter). De vinkjes "Module names" in de preview tonen welke HubSpot-module (`ls-hero`, `ls-text`, `ls-imagetext`, `ls-cards`, `ls-list`, `ls-document`, `ls-cta`, `ls-products`) elk blok wordt.

Per e-mail vul je ook `subject`, `preview` (preheader) en `send` (wanneer en naar wie) in.

## Landingspagina's: alleen de drie bestaande

| Basis | Functie in `index.html` | Gebruik |
|---|---|---|
| `download` | `landing()` (H1) | gids, brochure, studie downloaden |
| `event` | `eventPage()` (H2) | event, roadshow, webinar |
| `contact` | `contactPage()` (H3) | contact met regionale specialist |

- Zonder aanpassingen: `{ name, base: 'event' }`.
- Met eigen content: kopieer de functie uit `index.html` naar `html: mob => ...` in het campagnebestand (zie het voorbeeld) en verander **alleen** teksten, afbeeldingen, formuliervelden en het aantal items in een lijst. Een sectie weglaten mag. Secties toevoegen, verplaatsen naar een ander paginatype of opmaak wijzigen mag niet.
- Vul `url` en `form` (welke velden) in voor HubSpot.

## Merk

Zet `brand` op `flen`, `flaminal`, `flamigel` of `flamigelrt`. Kleuren, logo en knoppen volgen daar automatisch uit. Een e-mail mag een ander thema kiezen met `theme`: `t-grey` (Flen nieuwsbrief), `t-white` (Flen overige), `t-hydro`, `t-forte` (Flaminal), `t-gel` (Flamigel), `t-rt` (Flamigel RT).

- Flaminal: geen rood.
- Spectrumbalk (`products`) alleen voor de hele Flamicare-range.

## Afbeeldingen

Alleen uit `assets/mail/`. Nieuwe foto van de klant? Zet die in `assets/mail/` met een duidelijke naam (kleine letters, koppeltekens, `.jpg` of `.png`). Ontbreekt een foto nog, gebruik dan een bestaande als placeholder en zeg welke nog moet komen.

## Teksten

- Content in het Engels, tenzij de campagne in een andere taal is. Vaste teksten (knoppen, labels, footer) volgen de taal van de e-mail.
- Geen HOOFDLETTERS voor labels of kleine regels, geen "·" als scheidingsteken, geen emoji.
- Titels kort (hero maximaal ongeveer 60 tekens), een of twee alinea's per blok, knoppen 1 tot 4 woorden.
- Op landingspagina's mag het deel van de H1 dat telt in `<b>` (twee gewichten). In e-mails niet.
- Personalisatie: `<span class="tok">Sarah</span>`. Nog onbekend: `<em>[datum]</em>` of `<span class="tbd">[datum]</span>`.
- Geen medische claims verzinnen. Feiten over producten alleen uit wat de gebruiker aanlevert of al in `index.html` staat.

## Klaar en delen

- Controleer elke e-mail en pagina in de preview op desktop en mobiel, en kijk naar fouten in de console.
- Commit en push alleen als de gebruiker dat vraagt. Na een push staat de campagne ook online op `https://juaror.github.io/flen-email-voorstel/campaign.html?c=<naam>`.
- In HubSpot wordt de campagne daarna opgebouwd met dezelfde modules: de preview en de veldnamen zijn de handleiding daarvoor.
