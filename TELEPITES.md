# OhmTone 1.8.0 – feltöltés a GitHubra

## 0. Átnevezés: Tunify → OhmTone (1.8.0)

A név azért változott, mert a tunify.com már foglalt. Az adatok (autók, projektek, beállítások) **megmaradnak**, mert a böngésző a `hoohanyo.github.io` címhez köti őket, nem a repó nevéhez.

1. **Repó átnevezése:** a GitHubon nyisd meg a `Tunify` repót → *Settings* → legfelül *Repository name*: `OhmTone` → *Rename*.
   Ettől kezdve az app címe: https://hoohanyo.github.io/OhmTone/ (a régi `/Tunify/` cím megszűnik, lásd a 3. pontot).
2. **Fájlok feltöltése:** a zip fájljait töltsd fel a repó gyökerébe, felülírással – **kivéve** az `atiranyitas/` mappát és a `README_profil.md`-t, azok máshová mennek (3. és 6. pont) (*Add file → Upload files*, mindet egyszerre behúzhatod). A `docs/` mappába az új nevű PDF-ek és a videó mennek (`OhmTone_utmutato_HU.pdf`, `OhmTone_Handbuch_DE.pdf`, `OhmTone_guide_EN.pdf`, `OhmTone_promo_EN.mp4`); a régi `Tunify_*` fájlokat ott törölheted.
3. **Átirányítás a régi címről (ajánlott):** a Redditen és máshol még a régi link szerepel. Hozz létre egy **új**, nyilvános repót `Tunify` néven, töltsd fel bele az `atiranyitas/` mappa három fájlját (`index.html`, `404.html`, `.nojekyll`), majd *Settings → Pages → Branch: main / root → Save*. Így a régi link automatikusan átdob az újra (a megosztott projektlinkek is működnek).
4. **Telefonon telepített ikon:** ha valaki a kezdőképernyőre tette az appot, a régi ikon nem fog működni. Nyissa meg az új címet, és tegye ki újra (az adatai megvannak).
5. **Search Console:** adj hozzá új tulajdont (*URL-előtag*: `https://hoohanyo.github.io/OhmTone/`). Az igazoló `google….html` fájl az átnevezéssel együtt költözött, úgyhogy az igazolás azonnal sikerül. Utána küldd be a `sitemap.xml`-t, és kérj indexelést a főoldalra.
6. **Profil-README:** a `hoohanyo/hoohanyo` repóban cseréld le a README-t az újra (`README_profil.md` tartalma).
7. **Apps Script:** nem kell hozzányúlni, a `config.js` és a közösségi adatbázis ugyanúgy működik.

## 1. Az app (GitHub)

Ha az 1.7.x már fent van (és átnevezted a repót): a zip összes fájlja, felülírással (lásd fent).

A `config.js`-hez ne nyúlj (nincs is a zipben). A `Code.gs` nem változott (marad az 1.3.1).

A mikrofonos mérés csak https-en működik – a GitHub Pages ilyen, tehát rendben van. Első használatkor a böngésző engedélyt kér a mikrofonhoz.

Ha még semmi nincs fent, ez a 21 fájl kell a `OhmTone` repó gyökerébe:
- index.html
- style.css
- config.js (a sajátod, nincs a zipben)
- i18n.js
- guide.js
- calc.js
- cars.js
- templates.js
- wiring.js
- diagrams.js
- tone.js
- eq.js
- meter.js
- app.js
- sw.js
- manifest.webmanifest
- sitemap.xml
- icon-192.png
- icon-512.png
- icon-maskable-512.png
- .nojekyll

Cím: https://hoohanyo.github.io/OhmTone/

A `config.js` nélkül is minden működik, csak a közösségi adatbázis van kikapcsolva. A „Saját autóim” rész enélkül is megy.

## 2. A közösségi adatbázis bekapcsolása (egyszer kell)

1. A Google Drive-on hozz létre egy új, üres táblázatot, például **OhmTone adatbázis** néven.
2. A táblázatban: *Bővítmények → Apps Script*.
3. A megnyíló szerkesztőben töröld a mintakódot, és másold be a `Code.gs` teljes tartalmát. Mentsd el.
4. *Telepítés → Új telepítés*, a fogaskeréknél válaszd a **Webalkalmazás** típust:
   - Végrehajtás mint: **Én**
   - Hozzáférés: **Bárki**
5. *Telepítés*, engedélyezd a hozzáférést a saját fiókodnak, majd másold ki a **webalkalmazás URL-jét** (`https://script.google.com/macros/s/…/exec`).
6. Nyisd meg a `config.js`-t, és írd be a címet az `api: ''` idézőjelei közé. Ezután töltsd fel a `config.js`-t a GitHubra.

A két munkalapot (**Autok**, **Tapasztalatok**) a szkript az első beküldéskor magától létrehozza.

Ha később módosítom a `Code.gs`-t: *Telepítés → Telepítések kezelése → szerkesztés (ceruza) → Verzió: Új verzió → Telepítés*. Így a cím változatlan marad.

## Moderálás

Nincs vele dolgod:
- az appban nincs szabad szöveg, csak márka, modell, évjárat, méretek, csillag és előre megadott címkék;
- minden beküldött adatot a szkript ellenőriz (hossz, tiltott karakterek, számtartomány);
- egy készülék óránként legfeljebb 20-szor írhat;
- ugyanaz az autó nem kerül be kétszer, a második beküldés megerősítésnek számít;
- amit 3 különböző készülékről hibásnak jelölnek, automatikusan eltűnik.

Ha mégis ki akarsz venni valamit, a táblázatban egyszerűen töröld a sorát.

A `.nojekyll` rejtett fájl. Ha a fájlválasztó nem mutatja, a GitHubon *Add file → Create new file* menüben hozd létre üresen, `.nojekyll` néven.

## Google-kereső (Search Console)
- A tulajdon típusa: **URL-előtag**, címe `https://hoohanyo.github.io/OhmTone/`. Az igazoló `google….html` fájl a repó gyökerében van: soha ne töröld.
- Webhelytérkép: a Search Console-ban Indexelés → Webhelytérképek → `sitemap.xml` → Beküldés.
- Indexelés kérése: a felső keresősávba a főoldal címe → „Indexelés kérése”.

## Apps Script 1.3 (vélemények és tippek)
1. A táblázatban: Bővítmények → Apps Script. A `Code.gs` teljes tartalmát cseréld le az új fájléra, és mentsd (lemez ikon).
2. Nem kötelező, de ajánlott: fent a függvényválasztóban válaszd a `setup` függvényt, és nyomd meg a Futtatás gombot. Ekkor létrejön a **Tippek**, az **Átnézendő** és a **Beállítások** lap.
3. Telepítés → Telepítések kezelése → a meglévő telepítés ceruza ikonja → Verzió: **Új verzió** → Telepítés. A webalkalmazás címe nem változik, a `config.js`-hez nem kell nyúlni.
4. Ellenőrzés: a böngészőben a webalkalmazás címe után `?action=ping` → `{"ok":true,"version":"1.3"}`.

### Az átnézendők kezelése
- Az **Átnézendő** lapon minden sorban ott a szöveg és az ok (például „link: valami.hu”, „reklámszó: akció”, „jelentés”).
- A **Döntés** oszlopban válaszd: **Engedélyez** (megjelenik) vagy **Töröl** (végleg eltűnik). A sor magától lekerül a listáról.
- Ha nem nézed meg, nincs baj: a gyanús bejegyzés rejtve marad, a jók közben gond nélkül megjelennek.

### Szólisták és megbízható boltok
- A **Beállítások** lap négy oszlopa: durva szavak (elutasít), enyhe szavak (átnézendő), reklámszavak (átnézendő), engedélyezett oldalak.
- Egy cellába egy szó vagy kifejezés. A `*` a végén szókezdetet jelent (`kurva*` → kurvára is), nélküle csak az egész szót nézi.
- Engedélyezett oldalnál elég a domain (`alza.hu`): az aloldalai és az aldomainjei is engedélyezettek.

## Bejegyzés törlése a táblázatból
- **Autó:** jobb klikk a sor számán → Sor törlése. Ha csak elrejtenéd, a `reports` oszlopba írj 3-at (visszaállítás: 0).
- **Vélemény, tipp:** a `status` oszlopba írd: `deleted`.
- Az appban az Autóim fülre lépve a lista magától frissül.
