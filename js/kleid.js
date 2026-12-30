// Kleidungsmaße: gemeinsam für Spiel und Editor (kleidung.html). Eigene Werte liegen nur in diesem Browser.
const F = (k, n, min, max, st, vor, e, wo = 'mf') => ({ k, n, min, max, st, vor, e, wo });
export const FELDER = [
  ['Rock und Mantel', [F('laenge', 'Länge', 55, 150, 1, 100, '%'), F('weite', 'Weite am Saum', 65, 150, 1, 100, '%'), F('stoff', 'Dicke des Stoffs', 0, 40, 1, 0, 'mm'), F('falten', 'Falten', 0, 200, 5, 100, '%'), F('schuerze', 'Länge der Schürze', 40, 120, 1, 100, '%', 'f')]],
  ['Oberkörper', [F('schulter', 'Länge von Kragen und Schultertuch', 60, 170, 1, 100, '%'), F('aermel', 'Weite der Ärmel', 90, 150, 1, 100, '%')]],
  ['Kopf', [F('hut', 'Größe der Kopfbedeckung', 90, 135, 1, 100, '%')]],
  ['Figur', [F('groesse', 'Körpergröße', 88, 112, 1, 100, '%'), F('fuelle', 'Körperfülle', 85, 125, 1, 100, '%')]]];
export const VOR = Object.fromEntries(FELDER.flatMap(g => g[1]).map(f => [f.k, f.vor]));
export const GRUPPEN = { m1480: 'Männer um 1480', f1480: 'Frauen um 1480', m1723: 'Männer 1723', f1723: 'Frauen 1723' };
const alt = () => { try { return JSON.parse(localStorage.getItem('unna-kleid')) || {}; } catch { return {}; } };
export const WERTE = {}; { const a = alt(); for (const g in GRUPPEN) { WERTE[g] = { ...VOR }; for (const f of FELDER.flatMap(q => q[1])) { const v = a[g]?.[f.k]; if (Number.isFinite(v)) WERTE[g][f.k] = Math.min(f.max, Math.max(f.min, v)); } } }
export const merken = () => { const o = {}; for (const g in WERTE) for (const k in VOR) if (WERTE[g][k] !== VOR[k]) (o[g] ||= {})[k] = WERTE[g][k]; try { Object.keys(o).length ? localStorage.setItem('unna-kleid', JSON.stringify(o)) : localStorage.removeItem('unna-kleid'); return true; } catch { return false; } };
export const mass = (g, jahr) => WERTE[g + (jahr === 1723 ? 1723 : 1480)];
