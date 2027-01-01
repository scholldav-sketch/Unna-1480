// Geführter Rundgang: acht Stationen je Zeit, kurz erzählt. Gleiche Quellen wie die Ortstexte
import { orte } from './orte.js';
export const TOUR = {
  1916: [
    ['Marktplatz', 'Willkommen im Kaiserreich! Es ist um 1916, mitten im Ersten Weltkrieg. Der Markt ist derselbe wie 1480 und 1723, aber fast alles sieht anders aus. So zeigen es alte Postkarten.'],
    ['Germania', 'Das Kriegerdenkmal steht seit 1884 mitten auf dem Markt. Für alle heißt es nur die Germania. 1939 wird man es abreißen.'],
    ['Altes Rathaus', 'Hier stand früher das Gildehaus. Seit 1833 war dies das Rathaus, bis die Verwaltung 1914 umzog. Die Bögen von heute fehlen noch, sie kommen erst 1924.'],
    ['Haltestelle am Markt', 'Die Straßenbahn aus Dortmund kommt seit 1906 bis hierher. Aus der Bahnhofstraße kommt die Kleinbahn aus Kamen und Werne. Pass auf, wenn es klingelt! Der Wagen bremst, wenn jemand auf dem Gleis steht.'],
    ['Haus von 1889', 'Kommt dir die Stelle bekannt vor? Hier stand das mittelalterliche Rathaus mit dem Weinkeller. 1881 wurde es verkauft und abgerissen.'],
    ['Markt 10', 'Letzte Station, ein alter Bekannter: Das Fachwerk von 1723 steckt noch darunter, ist aber verputzt. Heute ist es wieder zu sehen.']],
  1480: [
    ['Marktplatz', 'Willkommen in Unna um 1480! Hier am Markt läuft alles zusammen: Der Hellweg führt mitten durch die Stadt. Schau dich um, an den Ständen gibt es Butter, Käse, Tuch und Hering aus dem Fass. Mit etwas Glück zieht gerade die Prozession mit dem Marienbild vorbei.'],
    ['Waagehaus', 'Wer schwere Waren verkauft, muss hierher. Gewogen werden Butter, Speck, Eisen, Wolle und Wachs, und für jedes Wiegen kassiert die Stadt Geld. So steht es in der Ordnung von 1427.'],
    ['Weinhaus', 'Wein ausschenken darf nur die Stadt selbst, seit 1478 mit eigenem Weinzapfer. Im Jahr 1439 saßen hier Bürgermeister und Rat zusammen, während die Bürger draußen auf dem Markt warteten.'],
    ['Gerichtsstuhl', 'Hier spricht der Richter Recht, der helle Stab ist sein Zeichen. 1439 ging das schief: Der Richter Heinrich Hake klagte später, der Rat habe ihn mitten in der Nacht auf den Stuhl gezwungen. Wo der Stuhl genau stand, ist nicht bekannt.'],
    ['Stadtkirche', 'An dieser Kirche wurde fast 150 Jahre gebaut. 1322 ging es los, erst 1467 war der Turm fertig. Um 1480 ist die Turmspitze also fast neu. Durch das Westportal kannst du hineingehen.'],
    ['Smorenporte (Morgentor)', 'Eines der fünf Stadttore. Die Bürger bewachen es selbst, denn eigene Soldaten hat die Stadt nicht. Abends werden die Tore geschlossen, und dann kommt niemand mehr hinaus.'],
    ['Burg', 'Hier saßen die Grafen von der Mark, wenn sie in Unna waren. Schon 1405 gab der Landesherr die Burg ab. Heute ist in dem Gebäude das Hellweg-Museum.'],
    ['Augustinerinnenkloster', 'Letzte Station: Das Kloster ist um 1480 noch jung, erst 1459 wurde es gegründet. Die Unnaer nannten es Süsternhaus, also Schwesternhaus. Es bestand 350 Jahre lang, bis 1809.']],
  1723: [
    ['Marktplatz', 'Willkommen im Unna des Jahres 1723! Die Stadt gehört zu Preußen und hat knapp 1500 Einwohner. Es ist kurz vor dem 27. Februar. Noch ahnt niemand, dass bald fast ein Drittel der Stadt abbrennen wird.'],
    ['Rathaus', 'Das Rathaus steht hier seit 1489. Unten liegen Weinkeller und Gefängnis, oben tagen Rat und Gericht. Viel zu sagen hat der Rat nicht mehr: 1718 nahm der König der Stadt ihre freie Ratswahl.'],
    ['Fontaine', 'Der Brunnen ist fast neu, von 1720. Wie er aussah, weiß niemand, du siehst die Form des Nachfolgers von 1753. Das Wasser kommt durch Holzrohre von weit draußen. Wenige Wochen später wird man hier um Löschwasser rennen.'],
    ['Markt 10', 'Dieses Haus kennst du vielleicht: Es steht heute noch. Achte auf die geschnitzten Fächer und Bögen. Gebaut wurde es Ende des 16. Jahrhunderts, da war es 1723 schon über 100 Jahre alt.'],
    ['Hauptwache', 'Vor der Wache stehen Soldaten, denn eine ganze Kompanie liegt in der Stadt. Sie wohnen bei den Bürgern. Das Holz der Wache stammt vom alten Brunnenhaus, das man 1719 abgerissen hat.'],
    ['Stadtkirche', 'Mit 900 Talern ist sie das teuerste Gebäude der Stadt. 1660 stürzte bei einem Erdbeben die Turmspitze ein. Beim großen Brand wird es sie wieder treffen: Spitze, Glocken und Dach gehen verloren.'],
    ['Morgentor', 'Am Tor wohnen der Pförtner und der Torschreiber, der die Waren für die Steuer aufschreibt. In der Brandnacht verbrennen alle drei Gebäude.'],
    ['Ölgasse', 'Hier fängt es an. Am Abend des 27. Februar gerät in dieser Gasse eine Scheune in Brand, nach einem Heimatblatt durch eine Laterne. Starker Wind trägt das Feuer durch die Stadt. Den Abend selbst kannst du über die Zeitauswahl oben rechts erleben.']] };
// Standpunkte mit freiem Blick auf die großen Bauten: [x, z, Blickziel x, z]
const BLICK = { 'Stadtkirche': [61, -43, 95, -42], 'Morgentor': [153, -121, 172, -115.6], 'Smorenporte (Morgentor)': [153, -121, 172, -115.6], 'Burg': [100, -265, 128, -270], 'Augustinerinnenkloster': [-152, -141, -158, -156] };
export function rundgang(C) { const { zeit, el, reise, kam, weg, dreh, ende } = C, S = TOUR[zeit].map(([n, t]) => ({ n, t, o: orte(zeit).find(o => o.n === n) })).filter(s => s.o).map(s => { const b = BLICK[s.n]; return b && C.frei(b[0], b[1], .4) ? { ...s, o: { ...s.o, sx: b[0], sz: b[1], x: b[2], z: b[3] }, hoch: .2 } : s; }); let i = -1, da = 0, wart = 0;
  const k = document.getElementById('tour'), hud = document.getElementById('hud'); hud.classList.add('tour'); k.hidden = false;
  const zeichne = () => { const s = S[i]; k.innerHTML = ''; el(k, 'small', '', `Rundgang · ${i + 1} von ${S.length}`); el(k, 'b', '', s.n); el(k, 'p', '', da ? s.t : 'Ich bringe dich hin. Du kannst auch selbst laufen.'); if (da) { const b = s.o.b; el(k, 'em', '', (b ? 'Lage belegt. ' : 'Lage vermutet. ') + 'Quelle: ' + s.o.q); }
    const r = el(k, 'div', 'reihe'); if (i) el(r, 'button', 'l', 'Zurück').onclick = () => zu(i - 1); if (!da) el(r, 'button', '', 'Direkt hin').onclick = () => { reise(s.o.sx, s.o.sz, s.o.x, s.o.z, 1); an(); }; else if (i < S.length - 1) el(r, 'button', 'g', 'Weiter').onclick = () => zu(i + 1); else el(r, 'button', 'g', 'Fertig').onclick = aus; if (i < S.length - 1 || !da) el(r, 'button', 'l', 'Beenden').onclick = aus; };
  const an = () => { da = 1; dreh(S[i].o.x, S[i].o.z, S[i].hoch || .09); zeichne(); };
  function zu(n) { i = n; da = 0; wart = 0; const o = S[i].o, d = Math.hypot(o.sx - kam.position.x, o.sz - kam.position.z); if (d < 4) return an(); if (d > 75 || kam.position.x > 900) { reise(o.sx, o.sz, o.x, o.z, 1); return an(); } reise(o.sx, o.sz, o.x, o.z, 2); zeichne(); }
  function aus() { k.hidden = true; k.innerHTML = ''; hud.classList.remove('tour'); ende(); }
  zu(0); return { aus, tick() { if (da || i < 0) return; const o = S[i].o; if (Math.hypot(o.sx - kam.position.x, o.sz - kam.position.z) < (weg() ? 1 : 5)) an(); } }; }
