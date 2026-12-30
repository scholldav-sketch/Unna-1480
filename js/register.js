// Verzeichnis sämtlicher Häuser der Stadt Unna, März 1723 (Westfälische Stadtrechte: Unna, 1930, Anhang 7, S. 315 bis 325).
// Aus dem Digitalisat ausgelesen: Nummer|Name|Beruf oder Nutzung|Versicherungswert in Reichstalern. A = am 27. Februar 1723 verbrannt, B = verschont. Schreibweise der Berufe heutig.
const A = `1|Bürgermeister Sümmerman|Tuchhändler|135
4|Witwe Albrecht Wieman|Kaufmann|125
5|Witwe Albrecht Wieman, großes Haus||200
7|Caspar Wiethaus|Brauer|250
10|Henrich Sümigh|Bäcker|
11|Witwe Westerman|Branntweinbrenner|80
12|kleineres Haus der Witwe Westerman|Wassermeister|35
13|Witwe Gronardts|Postmeister|220
14|Westerfeldt|Bäcker|30
16|Erben Balthasar Rademacher|Kaufmann|125
17|Cantor Grubusch|Notar und Kantor|85
18|Jürgen Büscher|Schnitzler|45
19|Godtfriedt Karthaus|Fleischer|210
21|Caspar Heggehoff|Schuster|35
22|Thomas Wiethaus|Bäcker und Brauer|190
23|Vikarienhaus mit Speicher|deutscher Schulmeister|50
24|Haus des Stadtpredigers|Pastor und Inspektor|100
25|Peter Kalenbeck|Branntweinbrenner|150
30|Witwe Bückers|Fassbinder|80
31|Henrich van Steinen|Bäcker|210
32|Herman Nathe|Branntweinbrenner|110
33|Diederich Kannegießer|Bäcker und Brauer|220
34|Arnoldt Romberg|Buchbinder|70
35|Diaconus Kannegießer|Diakon|150
36|Herman Kannegießer|Schneider|35
37|Witwe Johan Schröer|Fassbinder|80
38|Johan Grüter|Branntweinbrenner|90
39|Witwe Balthasar Hoerde|Bäcker und Brauer|180
40|Eberhardt Wieman|Kaufmann|245
41|Thomas Friederichs|Bäcker und Brauer|145
43|Bernhardt Dorth|Brauer und Wirt|200
44|Caspar Hoerde|Brauer|150
45|Witwe Godtfriedt Friederichs|Schmied|155
46|Johan Brunabendt|Bäcker und Brauer|200
47|Jacob Flottman|Schneider|70
49|Goswin Hausen|Zimmermeister|45
50|Ludolph Wegeners Gadem|Tagelöhner|20
52|Johan Biggeleben|Tagelöhner|25
53|Jürgen Wagener|Tagelöhner|25
54|Haus der Ämter||50
55|Wasserpforte|Stadttor|150
56|Kämmerer Eberhardt von Werne|Kaufmann|350
57|Godfriedt von Werne|Branntweinbrenner|140
58|Rotger Kannegießer|Bäcker und Brauer|125
59|Thomas von Werne|Kaufmann|120
60|Witwe Balthasar Maes|Brauer|150
61|Magister Haver|Pastor|180
62|Jansen|lutherischer Organist|40
64|Thomas Müteler|Küster und Kaufmann|40
65|Johan Herman Schoeff|Schuster|20
66|Johan Heyerfeldt|Kaufmann|40
67|Engelbert Leidthauser|Konrektor der Schule|95
68|Frantz Th. Godtschalk|Branntweinbrenner|30
69|Frantz Schimmel|Schneider|25
70|Thomas Wieman|Bäcker und Brauer|80
71|Henrich Holtrop|Dachdecker|30
72|Henrich Schluter|Bäcker|90
73|Jobst Quabeck|Bäcker|90
74|Ludolph Grothoff|Schneider|35
75|Johan Schultz|Brauer|90
77|Jürgen Henrich Hose||50
78|Stuckstein|Sattler|50
79|Christ. Kimeisen|Schnitzler|15
80|Diederich von Werne|Kaufmann|325
82|Christian Friederichs|Schmied|120
83|Johan Peter Kalckhoff|Wundarzt|70
84|Kannegießer|Schneider|15
85|Gordt Schimmel|Maurermeister|15
86|Melchior Rupe|Wolltuchmacher|200
87|Eberhard Hesmer|Kaufmann|110
88|Johan Knolle|Schuster|30
89|Goswin Hövel|Bäcker|10
90|Eberhardt Kuhlman|Fassbinder|90
91|Witwe Nottebaum|Brauer|90
92|Diederich Buddeman|Brauer|170
94|Witwe Diederich Delsterhaus|Witwe des Sekretärs|190
97|Witwe Johan Breme|Fleischer|105
100|Johan Karthaus|Bäcker|115
101|Witwe Rollen|Witwe des Diakons|100
102|Witwe Rump, bewohnt vom Buchdrucker|Buchdrucker|170
104|Marthin Distelbrinck|Schuster|30
105|Herman Grote|Bäcker|25
106|Herman Piegh, vorher Witwe Grave|Wollweber|25
107|Medicus Davidis|Arzt|290
109|Jürgen Wortman|Wollweber|35
110|Johan Holman|Weber|35
111|Caspar Geffert|Bäcker|90
112|Witwe Johan Friederichs|Schmied|
113|Joachim Friederichs|Schmied|90
114|Witwe Johan Friederich Rumpf|Brauer|
127|Morgenpforte|Stadttor|140
128|Haus des Torschreibers|Torschreiber|
129|Haus des Pförtners|Pförtner|
130|Stadtschule|Schule|100
131|Kirche und Turm|Kirche|900`;
const B = `1|Godfried Reinhard Adrian|Kaufmann|240
2|Anthon Böddecker|Bäcker|120
3|Häuschen der Witwe Godfried Balthasar Hörde|Wundarzt|70
4|Daniel Trente|Branntweinbrenner|200
5|Peter Katerberg, bewohnt vom Akziseinspektor|Akziseinspektor|200
13|Dietherich Kannegießers Ölmühle|Ölmühle|30
18|Dietherich Freisen|Maurermeister|10
19|Bernhard von der Burg|Schmied|70
20|Witwe Johan Bremen|Fleischer|180
23|Dietherich Peter Hörde|Stadtmusikant|85
24|Thomas Grote|Fleischer|90
25|Clara Saterdag, Vikarienhaus|Wassermeister|25
26|Stadthaus, früher Wohnung des Scharfrichters|Weber|45
27|Clara Voß|Zimmermeister|40
28|Bernhard Westerman|Weber|18
29|Engbert Severin|Tagelöhner|25
30|Witwe Frans Pöpinghaus|Schneider|35
33|Witwe Herman Herdickerhoff|Bäcker und Brauer|180
34|Zum Bergen|Prokurator|350
37|Jürgen Christian|Schnitzler|70
38|Rötger Wildeman|Bäcker|70
39|Godfrid Ludolph Adrian, Scheune und Stallung|Kaufmann|325
41|Godfrid Reinhard Adrian, zweites Haus|Bäcker und Stadtjäger|45
42|Eberhard vom Brock|Branntweinbrenner|35
43|Rat und Bürgermeister Hüseman||410
46|Philip Bremen Witwe||90
47|Jürgen Saterdagh|Wollweber|60
48|Ludolff Schepman|Branntweinbrenner|90
53|Caspar Hörde|Schuster und Stadtschaffer|70
54|Witwe Krupe|Brauer und Branntweinbrenner|260
56|Johan Gefferts Haus|Schnitzler|90
57|Johan Wilms|Ackerbauer|100
58|Eberhard Brinkman|Wollweber|75
59|Witwe Herman Grote|Soldat|50
60|Johan Tieman|Bäcker|80
61|Doktor Sümmerman, bewohnt vom Akzisekontrolleur|Akzisekontrolleur|350
64|Rike|Schneider und Küster|15
65|Godfrid Hörde|Bäcker|150
66|Johan Wilhelm Hardt|Soldat|15
67|Dietherich Kannegießers Haus, jetzt Brunabend|Bäcker|45
68|Johan Thomas Friederichs|Schmied und Brauer|150
69|Thomas Reinerman|Branntweinbrenner|40
70|Henrich Ewinghaus|Schneider|30
71|Johan Grote|Ackerbauer|50
72|Albrecht Buch|Bäcker und Brauer|
73|Witwe Korte|Näherin|40
74|Caspar Godschalt|Schneider|40
75|Johan Natorp|Bäcker|100
76|Kämmerer Thomas Sümmerman|Kaufmann|
78|Gosebrock|Branntweinbrenner|75
79|Notar Gäßken|Notar|15
80|Witwe Eberhard Caspar Hörde|Bäcker|90
81|Eltke Hemmers|Schuster|35
82|Johan Jacob|Schlachter|35
83|Dietherich Maeßman|Silberschmied|80
84|Witwe Johan Wegman|Brauer|90
86|Peter Bödderker|Branntweinbrenner|60
87|Jürgen Schröer|Maurermeister|30
88|Godfrid Adrian|Fleischer|100
89|Johan Hemmer|Kürschner|80
90|Kämmerer Osthoff, bewohnt vom Waageschreiber|Waageschreiber|200
91|Robert Nettler|Kaufmann|250
92|Jacob Jordan|jüdischer Hausbesitzer|150
93|Witwe Rüters|Hebamme|25
97|Jürgen Böddecker|Ackerbauer|50
100|Johan Wegener|Fleischer|160
103|Witwe Eichman|Schneider|45
104|Henrich von Werne|Ackerbauer|160
105|Caspar Koethane|Kassendiener|60
106|Haus des Richters von Deutecom|Rektor der reformierten Schule|50
107|Doktor Hüseman|Advokat|100
110|Aaron Isaac|jüdischer Hausbesitzer|70
111|Werner Schmit|Glasmacher und Sattler|75
112|Dietherich Sethe senior|Bäcker|50
113|Adam Klüting|Arbeitsmann|25
114|Jürgen Brinckman|Ackerbauer|30
115|Greite Knops|Soldat|20
116|Witwe des Bürgermeisters Zahn|Rektor der lutherischen Schule|180
118|Henrich Becker|Branntweinbrenner|85
119|Henrich Schröer|Fassbinder|80
120|Johan Huck, jetzt Dorth|Kaufmann|90
121|Melchior Maes|Branntweinbrenner|80
122|Dietherich Godfrid Flottman|Bäcker|90
123|Witwe des Bürgermeisters Hüseman||180
124|Witwe Thomas Wegener|Tuchhändler|150
125|Christoff Banse|Branntweinbrenner und Brauer|150
126|Johan Eberhard Böddecker|Bäcker|100
127|Thomas Buschman|Hutmacher und Schneider|
128|Witwe Natorp|Bäcker|30
130|Witwe Eberhard Friederichs|Schmied|50
131|Witwe Fabri, jetzt Fuhrman|Apotheker|60
132|Thomas Wiggermans|Bäcker|140
133|Bürgermeister Zum Broich|Advokat|240
135|Pastorat der reformierten Kirche|Pastor|100
136|Richter von Deutecom|Richter|330
138|Rat Zahn||525
140|Herman Schulz|Bäcker und Brauer|150
141|Gelle|Apotheker|115
142|Bernhard Rasche|Ackerbauer|70
143|Kämmerer Kemper|ohne Beruf|180
144|Johan Dietherich Schulz|Branntweinbrenner und Brauer|80
145|Witwe Dietherich Hörde|Bäcker|30
147|Balthasar Wiethaus|Kaufmann|50
148|Godfrid Delsterhaus|Bäcker|150
149|Johan Krevet|Apotheker|80
150|Stadtsekretär Osthoff|Stadtsekretär|150
151|Thomas Mönnighoff|Branntweinbrenner|90
152|Johan Eberhard Dorth|Bäcker|150
153|Adam Adolphi|Kaufmann und Branntweinbrenner|150
154|Witwe Greving|Branntweinbrenner|30
155|Frau Witwe von Martitz||550
158|Bürgermeister Tuchscherer|Brauer|180
159|Dietherich Grote|Soldat|180
160|Witwe Ludolff Wegener, Haus an der Massener Straße|Hauptmann von der Schulenburg|200
161|Herbrecht|Branntweinbrenner|70
163|Caspar Tileman|Kaufmann|150
164|Albrecht Wegener|Kaufmann|200
166|Witwe Ludolff Wegener, Haus auf dem Markt|Wirtin und Brauer|500
169|Witwe B. H. Büddeman|Wirtin und Brauer|200
170|Godfrid Henrich Büddeman|Lederhändler und Branntweinbrenner|215
172|Johan Rosman|Ackerbauer|80
173|Rütger Petri|Prokurator|250
174|Friederich Sümmerman|ohne Beruf|90
175|Dietherich Romberg|Weber|40
177|neues Armenhaus|Armenhaus|50
178|Wilhelm Flottman|Soldat|
179|Thomas Breme|Fleischer|145
180|Witwe Hennechen|Tuchmacher|130
181|Jürgen Schelle|Weber|30
182|Bachins Haus|Subkonrektor der lutherischen Schule|180
184|Hans Michael Moser|Maurermeister|70
185|Joseph Bretters Häuschen|Soldat|30
186|Joseph Bretters großes Haus|Branntweinbrenner und Maurermeister|140
187|Fricken|Branntweinbrenner und Korbmacher|70
189|Bernhard Friederichs|Schmied|80
190|Benedict Moses|jüdischer Hausbesitzer|40
191|Johan Wilhelm Gastmeister|Schuster|50
192|Steffen Piepers|Schneider|25
193|Johan Vollmer, jetzt Ehrenberg|Branntweinbrenner|15
194|Ascher Philips|jüdischer Hausbesitzer|45
195|Witwe Johan Rasche|Bäcker|80
196|Dietherich Kimeisen junior|Schnitzler|20
197|Johan Gerlach Calvi|ohne Beruf|45
199|Peter Sontagh|Schuster|50
200|Caspar Eichelbergh|reformierter Organist|110
201|Rittmeister Schermbeck, vorher Dorth|Rittmeister|190
202|Thomas Schröer|Gärtner|40
203|Dietherich Overhoff|Ackerbauer|45
204|Witwe Caspar Rasche|Bäcker|70
205|Thomas Voß|Schneider|40
206|Witwe Hohoff|Schneider|20
207|Godfridt Schröer|Fassbinder|70
208|Witwe Henrich Knieper|ohne Beruf|70
209|Armenhäuser auf dem Heiligen Geist|Armenhaus|150
210|Jobst Henrich Bunge|Kaufmann|60
212|Johan Henrich Bücker||50
213|Haus der Witwe Böddecker|Kaufmann|50
214|Dietherich Godfrid Tuchscherer|Kaufmann|100
215|David Bunge|Kaufmann|100
216|Scheuer Bunge, jetzt Heyerfeldt junior|Krämer|50
219|Bernhard Henrich Schoeff|Schuster|75
220|Johan Henrich Schade|Zinngießer|50
221|Receptor Hüseman|Brauer|200
223|Dietherich Johan Neuhaus|Kaufmann|250
224|Jobst Friederichs|Schmied|170
225|Johan Bauckman|Wassermeister|20
226|Johan Hauman|Schuster|15
227|David Kemper|Branntweinbrenner|80
238|Jobst Henrich Bunges Gadem|Weber|15
239|Thomas Wiethaus' Gadem|Weber|15
240|Johan Schulz|Strohschneider|12
241|Herman Müller|Stadtwindmüller|25
242|Jobst Schlüter oder Schroer|Fassbinder|65
243|Frans Büscher|Weber|15
244|Christoffer Wigger|Kleinschmied|45
249|Dietherich Schulz|Tagelöhner|25
250|Doktor Rademacher|Arzt|240
251|Eberhard Grote|Fassbinder|45
252|Eberhard Schröer|Fassbinder|50
253|Witwe Steinweg|ohne Beruf|200
265|Matthias Claes|Scharfrichter|70
266|Henrich Schönebergh|Fassbinder|20
267|Dietherich Beßeler|Schuster|25
268|Henrich Bauckman|Tagelöhner|20
269|Johan Hültenschmid|Brauer und Bäcker|50
270|Klosterhaus|Kloster|50
272|Haus des katholischen Paters|katholischer Pater|30
273|Thomas Calvi||80
274|Wilhelm Wieling|Schneider|45
275|Godfried Rasche|Weber|45
276|Jobst Velt|Weber|20
277|Henrich Caspar von Steinen|Bäcker und Brauer|150
278|Peter Friederichs|Schuster|50
279|Henrich Timmerman|Brauer|90
280|Erben Johan Ruckebier|Schlosser|95
281|Johan Bunge|Wundarzt|40
282|Dietherich Friederichs junior|Schmied|
283|Wilhelm Haverland|Sattler|35
284|Johan Wilhelm Leidhauser|Krämer|200
285|kleines Haus des Konrektors Leidhauser|Konrektor|50
286|Peter Rasche, vorher Johan Böddecker|Schuster|60
287|Haus Arnold Frense|Kupferschläger|80
288|Haus der Witwe Mollinghoff|Brauer|55
289|Reinhard Brinckman|Wollweber|55
290|Tigges Wagener|Turmbläser|10
291|Arnold Dencker|Schnitzler|80
292|Witwe des Doktors Davidis||300
299|Johan Grahane|Bäcker|25
300|Christ. Ernst Nachtigal|Branntweinbrenner|45
301|Haus der Witwe Johan Wegman|Juwelier|145
302|Godfrid Nottebaum|Schlachter|140
303|Sethe junior, vorher Hose|Schuster|80
304|Witwe Ludolff vom Brock|Branntweinbrenner|50
305|Kämmerer Wegener, kleineres Haus|Kaufmann|80
306|Herman Grote, Haus halb beschädigt|Bäcker|25
307|Dietherich Kimeisen senior|Schnitzler|50
308|Caspar Wortman|Wollweber|45
309|Balthasar Goßman|ohne Beruf|45
311|Isaac Philips|jüdischer Hausbesitzer|200
312|Johan Peter Schotte|Bäcker und Brauer|70
314|Kämmerer Frans Wegener, größeres Haus|Bäcker und Brauer|210
315|Herman Deithoff|Ackerbauer|70
316|Arnold Dethmar|Schnitzler|40
317|Johan Recterman|Bäcker|60
318|Johan vom Brock|Branntweinbrenner|60
319|Ratsverwandter Urbani|Kaufmann|280
320|Dietherich Friederichs senior|Schmied|80
321|Balthasar Breme|Fleischer|100
322|reformierte Kirche mit Turm|Kirche|150
323|Kloster|Kloster|100
324|reformierte Schule|Schule|30
325|Rathaus|Rathaus|200
326|Hertinger Pforte|Stadttor|150
327|Massener Pforte|Stadttor|140
328|Viehpforte|Stadttor|150
329|Turm zwischen Wasser- und Hertinger Pforte|Turm|50
330|Gildenhaus|Gildehaus|150`;
const QU = [[42, 'Wasserstraßenquartier'], [135, 'Hertinger Quartier'], [209, 'Massener Quartier'], [301, 'Viehstraßenquartier'], [321, 'Morgenstraßenquartier'], [999, 'öffentliche Gebäude']];
export const REGISTER = [...A.split('\n').map(z => [1, z]), ...B.split('\n').map(z => [0, z])].map(([b, z]) => { const [nr, name, beruf, wert] = z.split('|'); return { b, nr: +nr, name, beruf, wert: +wert || 0, qu: b ? 'Brandviertel' : QU.find(q => +nr <= q[0])[1] }; });
