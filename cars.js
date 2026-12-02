/* OhmTone – beépített induló autólista (gyári hangszóróméretek).
   Forrás: adaptergyűrű- és járműspecifikus hangszórókészletek gyártói/kereskedői listái, gyári kézikönyv, szakfórumok
   (gyűjtve 2026-11-30). ELLENŐRIZETLEN: a közösségi adatbázis mindig előnyt élvez, és az app kéri, hogy vásárlás előtt mérj.
   Mezők: mk márka, md modell (az app MODELS listájának neveivel), y [tól, ig], f első, r hátsó (null = nincs adat),
   fa / ra adapterrel beépíthető méret, s forráskulcs (SRC). Méretazonosítók: 87, 100, 130, 165, 200, 4x6, 5x7, 6x9. */
(function (root) {
  var SRC = {
    ca24: 'caraudio24.de (Lautsprecherringe-Fahrzeugliste)',
    masori: 'masori.de (Ground Zero GZCS K-165VW, DMrena04 kompatibilitás)',
    ice: 'InCarTec / Connects2 adapterlisták',
    dyn: 'dynamicsounds.co.uk + ukcorsa-d.com',
    cce: 'csapagy-centrum.hu + caraudioempire.hu',
    alx: 'auto-lautsprecher.eu',
    ffor: 'ford-forum.de + fordownersclub.com',
    pgt: 'Peugeot 206 kezelési kézikönyv (servicebox.peugeot.com)',
    ebay: 'járműspecifikus hangszórókészletek (eBay.de, Pioneer/Alpine/JVC/JBL)',
    bmw: 'selfmadehifi.de + bmw-syndikat.de'
  };
  var CARS = [
    { mk: 'Opel', md: 'Astra G', y: [1998, 2009], f: '165', r: null, s: 'ebay' },
    { mk: 'Opel', md: 'Astra H', y: [2004, 2014], f: '165', r: '130', s: 'cce' },
    { mk: 'Opel', md: 'Astra J', y: [2009, 2015], f: '165', r: '165', s: 'ebay' },
    { mk: 'Opel', md: 'Astra K', y: [2015, 2021], f: '165', r: '165', s: 'alx' },
    { mk: 'Opel', md: 'Corsa C', y: [2000, 2006], f: '165', r: null, s: 'ebay' },
    { mk: 'Opel', md: 'Corsa D', y: [2006, 2014], f: '165', r: '130', s: 'dyn' },
    { mk: 'Volkswagen', md: 'Golf IV', y: [1997, 2004], f: '165', r: '165', s: 'ca24' },
    { mk: 'Volkswagen', md: 'Golf V', y: [2003, 2009], f: '165', r: '165', s: 'ca24' },
    { mk: 'Volkswagen', md: 'Golf VI', y: [2008, 2013], f: '165', r: '165', s: 'ca24' },
    { mk: 'Volkswagen', md: 'Golf VII', y: [2012, 2020], f: '165', r: '165', s: 'masori' },
    { mk: 'Volkswagen', md: 'Passat B5', y: [1996, 2005], f: '165', r: '165', s: 'ca24' },
    { mk: 'Volkswagen', md: 'Polo', y: [2009, 2017], f: '165', r: '165', s: 'masori' },
    { mk: 'Škoda', md: 'Octavia I', y: [1996, 2010], f: '165', r: '165', s: 'ca24' },
    { mk: 'Škoda', md: 'Octavia II', y: [2004, 2013], f: '165', r: '165', s: 'ca24' },
    { mk: 'Škoda', md: 'Octavia III', y: [2012, 2020], f: '165', r: '165', s: 'ca24' },
    { mk: 'Škoda', md: 'Fabia I', y: [1999, 2007], f: '165', r: '165', s: 'ca24' },
    { mk: 'Škoda', md: 'Fabia II', y: [2007, 2014], f: '165', r: '165', s: 'ca24' },
    { mk: 'Seat', md: 'Leon', y: [1999, 2012], f: '165', r: '165', s: 'masori' },
    { mk: 'Suzuki', md: 'Swift', y: [2005, 2017], f: '165', r: '165', s: 'ebay' },
    { mk: 'Ford', md: 'Focus', y: [1998, 2004], f: '5x7', r: '5x7', fa: '165', ra: '165', s: 'ffor' },
    { mk: 'Ford', md: 'Focus', y: [2004, 2011], f: '165', r: '165', s: 'ffor' },
    { mk: 'Renault', md: 'Clio', y: [2005, 2014], f: '165', r: null, s: 'alx' },
    { mk: 'Renault', md: 'Megane', y: [2008, 2016], f: '130', r: '130', s: 'masori' },
    { mk: 'Dacia', md: 'Logan', y: [2004, 2012], f: '130', r: '130', s: 'masori' },
    { mk: 'Dacia', md: 'Sandero', y: [2008, 2012], f: '130', r: '130', s: 'masori' },
    { mk: 'Toyota', md: 'Corolla', y: [2002, 2007], f: '165', r: '165', s: 'ice' },
    { mk: 'Toyota', md: 'Yaris', y: [1999, 2005], f: '165', r: null, s: 'ice' },
    { mk: 'Toyota', md: 'Yaris', y: [2013, 2020], f: '165', r: null, s: 'ice' },
    { mk: 'Toyota', md: 'Auris', y: [2007, 2012], f: '165', r: '165', s: 'ice' },
    { mk: 'Peugeot', md: '206', y: [1998, 2012], f: '165', r: '130', s: 'pgt' },
    { mk: 'Peugeot', md: '207', y: [2006, 2014], f: '165', r: null, s: 'ebay' },
    { mk: 'Peugeot', md: '307', y: [2001, 2009], f: '165', r: '130', s: 'ebay' },
    { mk: 'BMW', md: '3 Series', y: [1998, 2007], f: '130', r: '130', s: 'bmw' },
    { mk: 'BMW', md: '3 Series', y: [2005, 2013], f: '100', r: '100', s: 'bmw', note: 'e90' }
  ];

  // találatok márka + modell (+ évjárat) alapján; évjárat nélkül több generáció is lehet
  function find(make, model, year) {
    var mk = String(make || '').trim().toLowerCase(), md = String(model || '').trim().toLowerCase(), y = parseInt(year, 10);
    return CARS.filter(function (c) {
      return c.mk.toLowerCase() === mk && c.md.toLowerCase() === md && (!(y > 0) || (c.y[0] <= y && y <= c.y[1]));
    });
  }

  var api = { CARS: CARS, SRC: SRC, find: find };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TCARS = api;
})(this);
