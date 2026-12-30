/* Kursdaten: Einheiten, Phasen (roter Faden), Lexikon, Wiederholungsstoff.
   Neue Einheit freischalten: in UNITS active:true setzen, tasks/lesson/summary
   ergänzen und die Wiederholungsdaten unten um Einträge mit u:<Nummer> erweitern. */

const QUIZ1=[
 {q:'Was bedeutet „Philosophie“ wörtlich?',o:['Lehre vom Denken','Liebe zur Weisheit','Wissenschaft von den Ursachen','Kunst des Überzeugens'],a:1,why:'Das Wort setzt sich aus <i>philia</i> (Liebe) und <i>sophia</i> (Weisheit) zusammen.'},
 {q:'Was nennt Aristoteles „theoretisch“ (<i>theoria</i>)?',o:['Wissen, das dem Herstellen von Dingen dient','Wissen über richtiges Handeln','Betrachten und Erkennen um des Erkennens willen','Spekulation ohne jede Beobachtung'],a:2,why:'Theoretisch heißt bei Aristoteles: Erkennen als Selbstzweck. Handeln (<i>praxis</i>) und Herstellen (<i>poiesis</i>) sind die beiden anderen Arten.'},
 {q:'Welche von Kants vier Fragen entspricht am ehesten der theoretischen Philosophie?',o:['Was soll ich tun?','Was darf ich hoffen?','Was kann ich wissen?','Was ist der Mensch?'],a:2,why:'Die Frage nach dem Wissen betrifft Erkenntnis und Wirklichkeit. Die zweite Frage gehört zur praktischen Philosophie.'},
 {q:'„Was gibt es, und wie ist es grundsätzlich beschaffen?“ Welches Gebiet stellt diese Leitfrage?',o:['Erkenntnistheorie','Sprachphilosophie','Metaphysik (einschließlich Ontologie)','Wissenschaftstheorie'],a:2,why:'Die Frage nach dem, was es gibt und wie es beschaffen ist, ist die Kernfrage von Metaphysik und Ontologie.'},
 {q:'„Alle Vögel können fliegen. Pinguine sind Vögel. Also können Pinguine fliegen.“ Wie ist das Argument zu beurteilen?',o:['Ungültig, weil die Konklusion falsch ist','Gültig, aber nicht stichhaltig','Gültig und stichhaltig','Stichhaltig, aber nicht gültig'],a:1,why:'Wenn die Prämissen wahr wären, müsste die Konklusion wahr sein (gültig). Die erste Prämisse ist aber falsch, also ist das Argument nicht stichhaltig. „Stichhaltig, aber nicht gültig“ gibt es nicht, denn Stichhaltigkeit setzt Gültigkeit voraus.'},
 {q:'Welcher Text enthält ein Argument?',o:['„Ich mag keine Krimis.“','„Kant wurde 1724 in Königsberg geboren.“','„Es kann nicht Montag sein, denn die Läden waren heute geöffnet, und montags sind sie geschlossen.“','„Was für ein schöner Tag!“'],a:2,why:'Nur der dritte Text nennt Gründe (Prämissen) für eine Behauptung (Konklusion). Die anderen sind Meinungsäußerung, Tatsachenbehauptung und Ausruf.'},
 {q:'Was sagt Sokrates in Platons <i>Apologie</i> (21d) sinngemäß?',o:['Wörtlich: „Ich weiß, dass ich nichts weiß.“','Er glaubt nicht zu wissen, was er nicht weiß.','Wissen ist dem Menschen unmöglich.','Nur die Götter dürfen Fragen stellen.'],a:1,why:'Die bekannte Formel steht so nicht bei Platon. Sokrates unterscheidet sich von anderen dadurch, dass er sich kein Wissen einbildet, das er nicht hat.'},
 {q:'Ein Gegenbeispiel zu einer Begriffsanalyse zeigt …',o:['dass der Begriff sinnlos ist','dass die vorgeschlagenen Bedingungen nicht zugleich notwendig und hinreichend sind','dass die Definition wahr ist','dass Intuitionen in der Philosophie keine Rolle spielen'],a:1,why:'Ein Gegenbeispiel ist ein Fall, den die Definition anders einordnet als unser Urteil. Damit ist mindestens eine Bedingung nicht notwendig oder alle zusammen nicht hinreichend.'},
 {q:'Welche Aussage über Philosophie und Wissenschaft ist am treffendsten?',o:['Philosophie ist bloße Meinung, Wissenschaft besteht aus Tatsachen.','Viele Einzelwissenschaften sind historisch aus der Philosophie hervorgegangen; wie eng beide zusammenhängen, ist bis heute umstritten.','Die Philosophie ist seit Aristoteles abgeschlossen.','Die Wissenschaft hat die Philosophie überflüssig gemacht.'],a:1,why:'Der historische Zusammenhang ist gut belegt. Das heutige Verhältnis (Eigenständigkeit oder Kontinuität) wird unterschiedlich beurteilt.'},
 {q:'Wozu dient ein Gedankenexperiment?',o:['Es ersetzt empirische Daten vollständig.','Es beweist eine Theorie endgültig.','Es prüft Begriffe oder Theorien an einem ausgedachten Fall.','Es soll zufällige Ideen sammeln.'],a:2,why:'Man stellt sich einen Fall vor und beurteilt, was in ihm gelten würde. Das macht Annahmen sichtbar, beweist aber nichts allein.'}
];

const CARDS1=[
 {id:'phil',f:'Philosophie (Wortsinn)',b:'„Liebe zur Weisheit“, von griechisch <i>philia</i> und <i>sophia</i>. Sie beginnt nach Platon und Aristoteles im Staunen.'},
 {id:'theo',f:'Theoretische Philosophie',b:'Fragt, was der Fall ist und wie wir es wissen können: Erkenntnis, Wirklichkeit, Sprache, Geist, Wissenschaft.'},
 {id:'prak',f:'Praktische Philosophie',b:'Fragt nach Handeln und Sollen: Ethik, politische Philosophie, Rechtsphilosophie.'},
 {id:'kant',f:'Kants vier Fragen',b:'Was kann ich wissen? Was soll ich tun? Was darf ich hoffen? Was ist der Mensch?'},
 {id:'meta',f:'Metaphysik',b:'Fragt nach der Grundstruktur der Wirklichkeit (Zeit, Kausalität, Identität, Möglichkeit). Die Ontologie fragt speziell, was es gibt.'},
 {id:'erk',f:'Erkenntnistheorie',b:'Fragt, was Wissen ist, wodurch es gerechtfertigt wird und ob Skepsis berechtigt ist.'},
 {id:'arg',f:'Argument',b:'Prämissen (Gründe) und eine Konklusion, die durch sie gestützt werden soll.'},
 {id:'val',f:'Gültig (Argument)',b:'Unmöglich, dass alle Prämissen wahr und die Konklusion falsch sind. Betrifft die Verbindung, nicht die Wahrheit der Prämissen.'},
 {id:'sound',f:'Stichhaltig (Argument)',b:'Gültig <em>und</em> alle Prämissen sind wahr.'},
 {id:'not',f:'Notwendige Bedingung',b:'Ohne sie kann etwas kein F sein. (Ohne „Mann“ kein Junggeselle.)'},
 {id:'hin',f:'Hinreichende Bedingung',b:'Sie allein genügt dafür, dass etwas ein F ist.'},
 {id:'geg',f:'Gegenbeispiel',b:'Ein Fall, den eine Definition oder These anders einordnet als unser Urteil. Zeigt, dass die Bedingungen nicht zugleich notwendig und hinreichend sind.'},
 {id:'ged',f:'Gedankenexperiment',b:'Ein ausgedachter Fall, an dem man Begriffe oder Theorien prüft. Beispiele: Schiff des Theseus, Gettier-Fälle, Chinesisches Zimmer.'},
 {id:'woh',f:'Wohlwollensprinzip',b:'Fremde Positionen zunächst in ihrer plausibelsten Form lesen. Gegenteil: Strohmann-Argument.'}
];

const UNITS=[
 {n:1,t:'Was ist (theoretische) Philosophie?',f:'Womit beschäftigt sich Philosophie, und wie arbeitet man philosophisch?',active:true,umfang:'etwa 3,5 Stunden',
  lesson:'einheit-01.html',summary:'zusammenfassung-01.html',
  tasks:[
   {id:'1a',t:'Teil A: Staunen, Fragen, Gründe',m:'30 Min.'},
   {id:'1b',t:'Teil B: Die Landkarte der Philosophie (theoretisch und praktisch, sechs Gebiete)',m:'40 Min.'},
   {id:'1c',t:'Teil C: Philosophie, Wissenschaft, Religion und Meinung',m:'35 Min.'},
   {id:'1d',t:'Teil D: Werkzeuge (Argument, Begriffsanalyse, Gedankenexperiment)',m:'65 Min.'},
   {id:'1e',t:'Teil E: Selbsttest mit zehn Fragen und Karteikarten',m:'25 Min.'},
   {id:'1f',t:'Teil F: Denkaufgaben und Lektüre',m:'20 Min.'},
   {id:'1g',t:'Zusammenfassung Einheit 1 gelesen',m:'10 Min.'}
  ],
  read:'Thomas Nagel, Was bedeutet das alles?, Kap. 1 „Einleitung“ (S. 7 bis 12)'},
 {n:2,t:'Logik und Argumentation I',f:'Was ist ein gültiges Argument?',
  topics:['Argument, Prämisse, Konklusion: Vertiefung','Gültigkeit und Stichhaltigkeit im Detail','Deduktive und induktive Argumente','Wahrheit und Gültigkeit auseinanderhalten','Gültigkeit prüfen mit der Gegenbeispiel-Methode']},
 {n:3,t:'Logik und Argumentation II',f:'Welche Denkfehler gibt es, und wie sieht formale Logik aus?',
  topics:['Häufige Fehlschlüsse (z. B. Strohmann, Zirkelschluss, Bejahung des Konsequens)','Aussagenlogik: Junktoren und Wahrheitstafeln','Gültige Schlussregeln (Modus ponens, Modus tollens)','Prädikatenlogik im Überblick (Quantoren)','Notwendige und hinreichende Bedingungen sicher anwenden']},
 {n:4,t:'Erkenntnistheorie I',f:'Was ist Wissen?',
  topics:['Arten von Wissen (Wissen-dass, Wissen-wie, Bekanntschaft)','Wissen als wahre, gerechtfertigte Überzeugung (Platon, Theaitetos)','Gettier-Fälle (1963) und ihre Bedeutung','Reaktionen auf Gettier im Überblick'],read:'Nagel, Kap. 2 „Woher wissen wir etwas?“'},
 {n:5,t:'Erkenntnistheorie II',f:'Können wir überhaupt etwas wissen?',
  topics:['Skeptische Szenarien (Traum, böser Dämon, Gehirn im Tank)','Descartes: Zweifel und cogito','Antworten auf den Skeptiker im Überblick','Rechtfertigung: Grundgedanken der wichtigsten Theorien'],read:'Nagel, Kap. 2 (Wiederholung)'},
 {n:6,t:'Rationalismus, Empirismus, Kant',f:'Woher kommt unser Wissen: Vernunft oder Erfahrung?',
  topics:['A priori und a posteriori','Analytisch und synthetisch','Rationalismus (Descartes, Leibniz) und Empirismus (Locke, Hume)','Kants Synthese: synthetische Urteile a priori']},
 {n:7,t:'Sprachphilosophie I',f:'Was bedeutet ein Wort?',
  topics:['Bedeutung, Bezug und Wahrheitsbedingungen','Frege: Sinn und Bedeutung (1892)','Russell: Kennzeichnungen (1905)','Namen und Beschreibungen'],read:'Nagel, Kap. 5 „Die Bedeutung von Wörtern“'},
 {n:8,t:'Sprachphilosophie II',f:'Was tun wir mit Sprache?',
  topics:['Wittgenstein: Bedeutung als Gebrauch, Sprachspiele, Familienähnlichkeit','Austin: Sprechakte','Kripke: Namen und Notwendigkeit','Grice: Gesagtes und Gemeintes'],read:'Nagel, Kap. 5 (Wiederholung)'},
 {n:9,t:'Metaphysik I',f:'Was existiert?',
  topics:['Was ist Metaphysik, was ist Ontologie?','Universalien: Realismus und Nominalismus','Identität und das Schiff des Theseus','Zeit: A-Theorie und B-Theorie (McTaggart, 1908)']},
 {n:10,t:'Metaphysik II',f:'Was ist Ursache, was ist möglich, sind wir frei?',
  topics:['Kausalität (Hume und kontrafaktische Ansätze)','Möglichkeit und mögliche Welten','Determinismus und freier Wille','Kompatibilismus und Inkompatibilismus'],read:'Nagel, Kap. 6 „Willensfreiheit“'},
 {n:11,t:'Philosophie des Geistes I',f:'Wie hängen Körper und Geist zusammen?',
  topics:['Das Leib-Seele-Problem','Dualismus (Descartes)','Behaviorismus und Identitätstheorie','Intentionalität'],read:'Nagel, Kap. 3 und 4 („Das Fremdpsychische“, „Das psychophysische Problem“)'},
 {n:12,t:'Philosophie des Geistes II',f:'Was ist Bewusstsein, und kann eine Maschine denken?',
  topics:['Funktionalismus','Qualia und das Wissensargument (Jackson, 1982)','Turing-Test (1950) und Chinesisches Zimmer (Searle, 1980)','Künstliche Intelligenz und Bewusstsein']},
 {n:13,t:'Wissenschaftstheorie',f:'Was macht Wissenschaft aus?',
  topics:['Das Induktionsproblem (Hume)','Popper: Falsifikation','Kuhn: Paradigmen und wissenschaftliche Revolutionen (1962)','Wissenschaftliche Erklärung','Wissenschaftlicher Realismus und seine Kritik']},
 {n:14,t:'Rückblick und Vertiefung',f:'Wie hängt alles zusammen, und wie geht es weiter?',
  topics:['Gesamtwiederholung mit Verbindungen zwischen den Gebieten','Offene Fragen und persönliche Schwerpunkte','Lesepfade für die Vertiefung']}
];

const LEX=[
 {t:'Argument',u:1,d:'Eine Folge von Aussagen, in der eine oder mehrere (die Prämissen) eine weitere (die Konklusion) stützen sollen.'},
 {t:'Begriffsanalyse',u:1,d:'Der Versuch, die Bedeutung eines Begriffs durch Bedingungen anzugeben: „x ist genau dann ein F, wenn …“'},
 {t:'Erkenntnistheorie',u:1,d:'Teilgebiet der Philosophie, das nach Wissen, Rechtfertigung, Gewissheit und Skepsis fragt (auch: Epistemologie).'},
 {t:'Erklärung',u:1,d:'Antwort auf ein „Warum?“ für etwas, das schon feststeht. Nicht zu verwechseln mit einem Argument, das eine Konklusion erst glaubhaft machen soll.'},
 {t:'Gedankenexperiment',u:1,d:'Ein ausgedachter Fall, an dem man Begriffe oder Theorien prüft, indem man beurteilt, was in ihm gelten würde.'},
 {t:'Gegenbeispiel',u:1,d:'Ein Fall, den eine These oder Definition anders einordnet als unser Urteil. Er zeigt, dass sie so nicht haltbar ist.'},
 {t:'gültig',u:1,d:'Ein Argument ist gültig, wenn es unmöglich ist, dass alle Prämissen wahr und die Konklusion falsch sind. Gültigkeit betrifft die Verbindung, nicht die Wahrheit der Prämissen.'},
 {t:'hinreichende Bedingung',u:1,d:'Eine Bedingung (oder mehrere zusammen), die genügt, damit etwas ein F ist.'},
 {t:'Intuition (philosophisch)',u:1,d:'Ein spontanes, nicht weiter hergeleitetes Urteil über einen Fall. Wichtiges, aber revidierbares Datum in Gedankenexperimenten.'},
 {t:'Konklusion',u:1,d:'Die Aussage, die durch ein Argument begründet werden soll.'},
 {t:'Logik',u:1,d:'Teilgebiet, das untersucht, wann Aussagen aus anderen folgen und wie Argumente aufgebaut sind.'},
 {t:'Metaphysik',u:1,d:'Teilgebiet, das nach den Grundstrukturen der Wirklichkeit fragt, etwa nach Zeit, Kausalität, Identität und Möglichkeit.'},
 {t:'Naturalismus (Verhältnis von Philosophie und Wissenschaft)',u:1,d:'Position, nach der es keinen scharfen Schnitt zwischen Philosophie und Wissenschaften gibt und beide zusammenarbeiten sollen. Oft mit W. V. O. Quine verbunden.'},
 {t:'notwendige Bedingung',u:1,d:'Eine Bedingung, ohne die etwas kein F sein kann.'},
 {t:'Ontologie',u:1,d:'Nach gängiger Einteilung ein Teil der Metaphysik, der fragt, was es gibt und welche Arten von Dingen existieren.'},
 {t:'Philosophie',u:1,d:'Wörtlich „Liebe zur Weisheit“. Systematisches Nachdenken über grundlegende Fragen mit Argumenten, Begriffsklärung und Gegenbeispielen.'},
 {t:'Philosophie des Geistes',u:1,d:'Teilgebiet, das fragt, was das Geistige ist, wie es mit dem Körper zusammenhängt und was Bewusstsein ist.'},
 {t:'Poietisch',u:1,d:'Bei Aristoteles: auf das Herstellen eines Werkes gerichtet (Handwerk, Heilkunst, Dichtkunst).'},
 {t:'Praktische Philosophie',u:1,d:'Fragt nach Handeln und Sollen: Ethik, politische Philosophie, Rechtsphilosophie.'},
 {t:'Prämisse',u:1,d:'Eine Aussage, die in einem Argument als Grund für die Konklusion dient.'},
 {t:'Sprachphilosophie',u:1,d:'Teilgebiet, das nach Bedeutung, Bezug, Wahrheit und Sprachhandlungen fragt.'},
 {t:'stichhaltig',u:1,d:'Ein Argument ist stichhaltig (englisch sound), wenn es gültig ist und alle Prämissen wahr sind.'},
 {t:'Strohmann-Argument',u:1,d:'Angriff auf eine verzerrte, schwächere Version einer Position statt auf die Position selbst.'},
 {t:'Theoretische Philosophie',u:1,d:'Fragt, was der Fall ist und wie wir es wissen können: Erkenntnis, Wirklichkeit, Sprache, Geist und Wissenschaft. Bei Aristoteles ist „theoretisch“ das Erkennen um des Erkennens willen.'},
 {t:'Wissenschaftstheorie',u:1,d:'Teilgebiet, das fragt, was Wissenschaft ausmacht und wie Beobachtungen Theorien stützen.'},
 {t:'Wohlwollensprinzip',u:1,d:'Fremde Positionen zunächst in ihrer plausibelsten Form lesen, bevor man sie kritisiert.'}
];

/* ----- Roter Faden: Phasen und Verbindungen ----- */
const PHASES=[
 {id:'p1',t:'Phase 1: Werkzeuge',d:'Fragen stellen, Argumente prüfen, Begriffe klären.',units:[1,2,3]},
 {id:'p2',t:'Phase 2: Wissen',d:'Was Wissen ist, ob wir es haben können und woher es kommt.',units:[4,5,6]},
 {id:'p3',t:'Phase 3: Sprache',d:'Wie Wörter Bedeutung bekommen und was wir mit Sprache tun.',units:[7,8]},
 {id:'p4',t:'Phase 4: Wirklichkeit',d:'Was es gibt: Dinge, Zeit, Ursachen, Freiheit.',units:[9,10]},
 {id:'p5',t:'Phase 5: Geist',d:'Körper, Bewusstsein und Maschinen.',units:[11,12]},
 {id:'p6',t:'Phase 6: Wissenschaft und Rückblick',d:'Was Wissenschaft ausmacht und wie alles zusammenhängt.',units:[13,14]}
];
const LINKS={
 1:{baut:'Startpunkt ohne Vorwissen.',fuehrt:'Teil D (Argumente) wird in Einheit 2 vertieft.'},
 2:{baut:'Vertieft Teil D aus Einheit 1.',fuehrt:'Einheit 3 macht Gültigkeit formal.'},
 3:{baut:'Setzt Gültigkeit aus Einheit 2 formal um.',fuehrt:'Die Werkzeuge werden ab Einheit 4 auf „Wissen“ angewendet.'},
 4:{baut:'Nutzt Begriffsanalyse und Gegenbeispiele (Einheit 1 und 3).',fuehrt:'Einheit 5 fragt, ob wir Wissen überhaupt erreichen können.'},
 5:{baut:'Prüft, ob das Wissen aus Einheit 4 erreichbar ist.',fuehrt:'Einheit 6 fragt nach der Quelle des Wissens.'},
 6:{baut:'Setzt Skepsis (Einheit 5) und Wissensbegriff (Einheit 4) voraus.',fuehrt:'Wechsel zur Sprache: Worüber reden wir eigentlich?'},
 7:{baut:'Wechsel von Wissen zu Bedeutung.',fuehrt:'Einheit 8 ergänzt Sprache als Handeln.'},
 8:{baut:'Knüpft an Frege und Russell (Einheit 7) an.',fuehrt:'Mit den Sprachwerkzeugen geht es zur Wirklichkeit.'},
 9:{baut:'Nutzt Bedeutung und Bezug aus Einheit 7 und 8.',fuehrt:'Einheit 10 baut auf Zeit und Identität auf.'},
 10:{baut:'Baut auf Zeit und Identität (Einheit 9) auf.',fuehrt:'Freiheit führt zur Frage nach dem Geist.'},
 11:{baut:'Wendet die Metaphysik (Einheit 9 und 10) auf den Geist an.',fuehrt:'Einheit 12 vertieft Bewusstsein und KI.'},
 12:{baut:'Nutzt Gedankenexperimente aus Einheit 1.',fuehrt:'Der Blick geht zur Wissenschaft als Ganzem.'},
 13:{baut:'Knüpft an Wissen (4 bis 6) und Kausalität (10) an.',fuehrt:'Einheit 14 verbindet alles.'},
 14:{baut:'Alle vorherigen Einheiten.',fuehrt:'Offene Fragen und Vertiefung.'}
};
UNITS.forEach(function(u){
  const p=PHASES.filter(function(p){return p.units.indexOf(u.n)>-1;})[0];
  u.phase=p?p.id:'';
  u.baut=(LINKS[u.n]||{}).baut||'';
  u.fuehrt=(LINKS[u.n]||{}).fuehrt||'';
});

/* ----- Wiederholungsstoff ----- */
const L1={QUIZ:QUIZ1,CARDS:CARDS1};
const REVIEW={
 quiz:QUIZ1.map(function(q){return Object.assign({u:1},q);}).concat([
  {u:1,q:'Welches Gebiet fragt, wodurch ein Wort seine Bedeutung bekommt?',o:['Logik','Sprachphilosophie','Philosophie des Geistes','Wissenschaftstheorie'],a:1,why:'Bedeutung und Bezug von Ausdrücken sind das Kernthema der Sprachphilosophie (Einheit 7 und 8).'},
  {u:1,q:'Welche Frage ist eine reine Sachfrage und keine philosophische?',o:['Was ist Wissen?','Wie hoch ist die Zugspitze?','Was ist Zeit?','Wodurch hat ein Wort Bedeutung?'],a:1,why:'Die Höhe lässt sich durch Messen klären. Die anderen Fragen betreffen Grundbegriffe, die man klären und mit Gründen abwägen muss.'},
  {u:1,q:'Was verlangt das Wohlwollensprinzip?',o:['Fremde Positionen zuerst in ihrer plausibelsten Form zu lesen','Jeder Position zuzustimmen, um höflich zu bleiben','Nur Positionen von Autoritäten zu prüfen','Positionen in ihrer schwächsten Form anzugreifen'],a:0,why:'Erst wenn man die stärkste Lesart kennt, ist Kritik fair. Das Gegenstück ist das Strohmann-Argument.'},
  {u:1,q:'Was ist ein Strohmann-Argument?',o:['Ein Argument mit nur einer Prämisse','Ein Angriff auf eine verzerrte, schwächere Version einer Position','Ein ungültiges Argument mit wahrer Konklusion','Ein Argument, das auf einer Autorität beruht'],a:1,why:'Wer eine verzerrte Version angreift, hat die eigentliche Position nicht widerlegt.'},
  {u:1,q:'Was unterscheidet ein Argument von einer Erklärung?',o:['Ein Argument ist immer gültig','Ein Argument soll eine Konklusion glaubhaft machen, eine Erklärung nennt Gründe für Feststehendes','Eine Erklärung hat keine Prämissen','Nur Erklärungen enthalten Signalwörter'],a:1,why:'Bei der Erklärung steht fest, dass etwas der Fall ist, und gefragt wird nach dem Warum. Beim Argument soll die Konklusion erst gestützt werden.'},
  {u:1,q:'Wie nennt Aristoteles das Wissen, das auf das Herstellen eines Werkes zielt?',o:['theoretisch','praktisch','poietisch','dialektisch'],a:2,why:'Theoretisch (Erkennen), praktisch (Handeln) und poietisch (Herstellen) sind die drei Arten bei Aristoteles.'}
 ]),
 tf:[
  {u:1,s:'Philosophie bedeutet wörtlich „Liebe zur Weisheit“.',ok:true,why:'Von griechisch philia und sophia.'},
  {u:1,s:'Der Satz „Ich weiß, dass ich nichts weiß“ steht wörtlich in Platons Apologie.',ok:false,why:'Er steht so nirgends bei Platon. In Apologie 21d geht es darum, dass Sokrates sich kein Wissen einbildet.'},
  {u:1,s:'Bei Aristoteles ist „theoretisch“ ein Erkennen um des Erkennens willen.',ok:true,why:'Im Gegensatz zu Handeln (praxis) und Herstellen (poiesis).'},
  {u:1,s:'Kants vierte Frage lautet „Was ist der Mensch?“',ok:true,why:'Die ersten drei: Was kann ich wissen? Was soll ich tun? Was darf ich hoffen?'},
  {u:1,s:'Ein gültiges Argument hat immer wahre Prämissen.',ok:false,why:'Gültigkeit betrifft nur die Verbindung. Die Prämissen können falsch sein.'},
  {u:1,s:'Ein stichhaltiges Argument ist immer gültig.',ok:true,why:'Stichhaltig heißt: gültig und alle Prämissen wahr.'},
  {u:1,s:'Eine Erklärung soll eine Konklusion erst glaubhaft machen.',ok:false,why:'Das tut ein Argument. Eine Erklärung beantwortet das Warum von etwas Feststehendem.'},
  {u:1,s:'Ein Gegenbeispiel kann zeigen, dass eine Definition zu weit oder zu eng ist.',ok:true,why:'Entweder zählt sie etwas mit, das nicht dazugehört, oder sie schließt etwas aus, das dazugehört.'},
  {u:1,s:'Gedankenexperimente beweisen Theorien endgültig.',ok:false,why:'Sie machen Annahmen sichtbar und liefern Material, beweisen aber nichts allein.'},
  {u:1,s:'Ethik gehört zur praktischen Philosophie.',ok:true,why:'Sie fragt nach Handeln und Sollen.'},
  {u:1,s:'Die Erkenntnistheorie fragt unter anderem, was Wissen ist.',ok:true,why:'Außerdem nach Rechtfertigung, Gewissheit und Skepsis.'},
  {u:1,s:'Newtons Hauptwerk von 1687 trägt „Philosophiae Naturalis Principia Mathematica“ im Titel.',ok:true,why:'Naturforschung hieß lange Naturphilosophie.'},
  {u:1,s:'Religionsphilosophie ist selbst eine Religion.',ok:false,why:'Sie prüft religiöse Überzeugungen mit philosophischen Mitteln.'},
  {u:1,s:'Alle Meinungen sind gleich gut begründet.',ok:false,why:'Jeder darf eine Meinung haben, aber nicht jede ist gleich gut begründet.'},
  {u:1,s:'Das Wohlwollensprinzip verlangt, fremde Positionen zunächst in ihrer plausibelsten Form zu lesen.',ok:true,why:'Das Gegenstück ist das Strohmann-Argument.'},
  {u:1,s:'Aus „Wenn es regnet, ist die Straße nass“ und „Die Straße ist nass“ folgt gültig „Es regnet“.',ok:false,why:'Die Straße kann aus anderem Grund nass sein.'},
  {u:1,s:'Eine notwendige Bedingung genügt allein, damit etwas ein F ist.',ok:false,why:'Das beschreibt eine hinreichende Bedingung. Notwendig heißt: ohne sie geht es nicht.'},
  {u:1,s:'Die Metaphysik fragt unter anderem nach Zeit, Kausalität und Identität.',ok:true,why:'Sie fragt nach der Grundstruktur der Wirklichkeit.'}
 ],
 pairs:[
  {u:1,t:'Prämisse',d:'Grund in einem Argument'},
  {u:1,t:'Konklusion',d:'Das, was begründet werden soll'},
  {u:1,t:'gültig',d:'Wahre Prämissen bei falscher Konklusion sind unmöglich'},
  {u:1,t:'stichhaltig',d:'Gültig und alle Prämissen wahr'},
  {u:1,t:'Gegenbeispiel',d:'Ein Fall, der eine Definition widerlegt'},
  {u:1,t:'notwendige Bedingung',d:'Ohne sie ist nichts ein F'},
  {u:1,t:'hinreichende Bedingung',d:'Sie genügt, damit etwas ein F ist'},
  {u:1,t:'Gedankenexperiment',d:'Ausgedachter Fall zur Prüfung von Theorien'},
  {u:1,t:'Metaphysik',d:'Fragt nach der Grundstruktur der Wirklichkeit'},
  {u:1,t:'Erkenntnistheorie',d:'Fragt, was Wissen ist und was wir wissen können'},
  {u:1,t:'Wohlwollensprinzip',d:'Positionen in plausibelster Form lesen'},
  {u:1,t:'Strohmann-Argument',d:'Angriff auf eine verzerrte Version'}
 ],
 cards:CARDS1.map(function(c){return Object.assign({u:1},c);})
};

window.COURSE={UNITS:UNITS,PHASES:PHASES,LEX:LEX,REVIEW:REVIEW,L1:L1};
