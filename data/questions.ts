export type Category =
  | 'Positionierung'
  | 'Nachfrage'
  | 'Conversion'
  | 'Angebot'
  | 'Gründung'
  | 'KI & Compliance'
  | 'Fördermittel'

export interface Answer {
  text: string
  correct: boolean
  explanation: string
}

export interface Question {
  id: number
  category: Category
  scenario: string
  question: string
  answers: Answer[]
}

export const questions: Question[] = [
  // ── POSITIONIERUNG ────────────────────────────────────────────────
  {
    id: 1,
    category: 'Positionierung',
    scenario: 'Eine Unternehmensberatung bedient Kunden aus 12 verschiedenen Branchen und bietet 20 Leistungen an. Der Umsatz stagniert seit 2 Jahren.',
    question: 'Was ist der wirkungsvollste erste Schritt zur Verbesserung der Positionierung?',
    answers: [
      { text: 'Noch mehr Leistungen ins Portfolio aufnehmen, um mehr Kunden anzusprechen', correct: false, explanation: 'Ein breiteres Angebot verstärkt die Beliebigkeit. Wer für alles steht, steht für nichts – potenzielle Kunden können nicht erkennen, wofür das Unternehmen wirklich gut ist.' },
      { text: 'Auf 1–2 Branchen und 3–5 Kernleistungen fokussieren', correct: true, explanation: 'Fokus schafft Klarheit. Expertenstatus in einer Nische erzeugt Anziehungskraft: Kunden suchen gezielt nach Spezialisten, Weiterempfehlungen steigen, und das Marketing wird effizienter.' },
      { text: 'Den Preis senken, um wettbewerbsfähiger zu werden', correct: false, explanation: 'Preissenkungen ohne klare Positionierung führen in eine Kostenfalle. Ohne differenzierendes Alleinstellungsmerkmal konkurriert man nur über den Preis – ein Spiel, das man langfristig verliert.' },
      { text: 'Eine neue CI/CD-Pipeline für die Website beauftragen', correct: false, explanation: 'Technische Maßnahmen lösen kein strategisches Problem. Eine neue Website ohne klare Positionierung kommuniziert immer noch das Falsche – nur schöner.' },
    ],
  },
  {
    id: 2,
    category: 'Positionierung',
    scenario: 'Zwei Beratungen bieten identische Leistungen an. Beratung A wirbt mit „Wir lösen alle Ihre Probleme". Beratung B sagt „Wir steigern den EBIT mittelständischer Maschinenbauer in 90 Tagen um 15 %".',
    question: 'Welche Positionierung ist stärker und warum?',
    answers: [
      { text: 'Beratung A, weil sie mehr Kunden anspricht', correct: false, explanation: 'Zu viele anzusprechen bedeutet, niemanden wirklich anzusprechen. Generische Botschaften erzeugen keine Resonanz, weil sich der potenzielle Kunde nicht direkt angesprochen fühlt.' },
      { text: 'Beratung B, weil sie konkret, messbar und zielgruppenspezifisch kommuniziert', correct: true, explanation: 'Spezifität erzeugt Vertrauen. Ein Maschinenbauer liest diese Botschaft und denkt sofort: „Die meinen mich." Messbares Versprechen (15 % EBIT, 90 Tage) macht das Angebot greifbar und vergleichbar.' },
      { text: 'Beide sind gleichwertig, der Preis entscheidet', correct: false, explanation: 'Wenn Positionierung keinen Unterschied macht, konkurriert man ausschließlich über Preis – ein Zeichen schwacher Markenbildung, keine strategische Gleichwertigkeit.' },
      { text: 'Beratung A, weil sie niemanden ausschließt', correct: false, explanation: 'Nicht ausschließen bedeutet auch: nicht einschließen. Wer keine klare Zielgruppe hat, spricht in der Masse unter, weil seine Botschaft an niemandem hängenbleibt.' },
    ],
  },
  {
    id: 3,
    category: 'Positionierung',
    scenario: 'Ein Softwareunternehmen möchte seinen Marktanteil im B2B-Segment ausbauen. Der Geschäftsführer fragt: „Sollen wir lieber der Günstigste oder der Beste sein?"',
    question: 'Welche Positionierungsstrategie ist langfristig nachhaltiger?',
    answers: [
      { text: 'Preisführerschaft – immer das günstigste Angebot machen', correct: false, explanation: 'Preisführerschaft erfordert Skaleneffekte, die KMUs selten haben. Ein größerer Wettbewerber kann die Preise jederzeit unterbieten, was die gesamte Strategie gefährdet.' },
      { text: 'Differenzierung – Einzigartigkeit in einem relevanten Merkmal', correct: true, explanation: 'Differenzierung schützt vor Preisdruck. Wer als Einziger ein spezifisches Problem löst oder einen klar überlegenen Nutzen bietet, kann höhere Preise rechtfertigen und loyale Kunden aufbauen.' },
      { text: 'Beides gleichzeitig – günstig UND beste Qualität', correct: false, explanation: 'Die Stuck-in-the-Middle-Falle: Wer weder der Günstigste noch der klare Beste ist, wird von beiden Seiten verdrängt. Michael Porter beschrieb dies als klassischen strategischen Fehler.' },
      { text: 'Gar keine Positionierung – den Markt entscheiden lassen', correct: false, explanation: 'Ohne aktive Positionierung wird die eigene Marke vom Markt positioniert – meistens ungünstig. Kontrolle über die eigene Wahrnehmung ist ein strategischer Vorteil, auf den man nicht verzichten sollte.' },
    ],
  },
  {
    id: 4,
    category: 'Positionierung',
    scenario: 'Ein Berater bemerkt, dass seine besten und zufriedensten Kunden ausnahmslos inhabergeführte Handwerksbetriebe mit 10–30 Mitarbeitern sind.',
    question: 'Was sollte er mit dieser Erkenntnis tun?',
    answers: [
      { text: 'Nichts – Diversität im Kundenstamm ist wertvoll', correct: false, explanation: 'Diversität klingt gut, verwässert aber Expertise und Marketing. Die Energie, die in das Bedienen sehr unterschiedlicher Kunden fließt, fehlt bei der Entwicklung von Tiefenkompetenz.' },
      { text: 'Diese Zielgruppe explizit als idealen Kunden definieren und alle Kommunikation darauf ausrichten', correct: true, explanation: 'Die Daten sprechen bereits – die besten Ergebnisse entstehen mit dieser Zielgruppe. Das ist ein Signal des Marktes, das man ernst nehmen sollte. Fokus auf die beste Zielgruppe verstärkt Erfolg exponentiell.' },
      { text: 'Sich nur noch auf Großkonzerne fokussieren, um zu wachsen', correct: false, explanation: 'Großkonzerne erfordern andere Prozesse, längere Entscheidungswege und oft andere Kompetenzen. Ein Wechsel ohne Vorbereitung und ohne Marktbeleg ist risikoreich.' },
      { text: 'Den Handwerksbetrieben höhere Preise berechnen, da sie gute Kunden sind', correct: false, explanation: 'Preisanpassungen ohne kommunizierten Mehrwert wirken willkürlich und beschädigen Vertrauen. Wenn ein Segment besonders wertvoll ist, sollte man die Positionierung schärfen – nicht einfach die Rechnung erhöhen.' },
    ],
  },

  // ── NACHFRAGE ─────────────────────────────────────────────────────
  {
    id: 5,
    category: 'Nachfrage',
    scenario: 'Ein Berater hat eine tolle Website, postet regelmäßig auf LinkedIn – doch neue Anfragen kommen kaum. Er fragt sich, warum niemand auf ihn zukommt.',
    question: 'Was ist der häufigste Grund, warum trotz guter Inhalte keine Nachfrage entsteht?',
    answers: [
      { text: 'Die Website ist nicht modern genug', correct: false, explanation: 'Design ist selten der Engpass. Wenn Inhalte keine Nachfrage erzeugen, liegt das meist an fehlender Klarheit über das Angebot oder fehlenden Handlungsaufforderungen – nicht am Layout.' },
      { text: 'Fehlender klarer Call-to-Action und kein konkretes Problem, das angesprochen wird', correct: true, explanation: 'Content ohne Problemfokus und ohne nächsten Schritt erzeugt zwar Reichweite, aber keine Anfragen. Nachfrage entsteht, wenn Leser denken: „Das ist genau mein Problem – und ich weiß, was ich als nächstes tun soll."' },
      { text: 'Zu viel Content verwirrt potenzielle Kunden', correct: false, explanation: 'Content-Volumen ist nicht das Problem. Inhalt, der nicht auf ein konkretes Kundenproblem eingeht oder den Leser nicht zur Handlung führt, hat schlicht keinen Conversion-Effekt.' },
      { text: 'LinkedIn ist das falsche Netzwerk für B2B-Beratung', correct: false, explanation: 'LinkedIn ist das führende B2B-Netzwerk in Deutschland. Das Problem liegt nicht im Kanal, sondern in der Botschaft und dem fehlenden Conversion-Pfad.' },
    ],
  },
  {
    id: 6,
    category: 'Nachfrage',
    scenario: 'Ein Unternehmensberater plant seine Akquisestrategie. Er überlegt zwischen: (A) Cold-E-Mail-Kampagnen, (B) Weiterempfehlungen durch bestehende Kunden, (C) Bezahlter LinkedIn-Werbung.',
    question: 'Welcher Kanal hat statistisch die höchste Conversion-Rate und warum?',
    answers: [
      { text: 'Cold-E-Mail-Kampagnen wegen der großen Reichweite', correct: false, explanation: 'Reichweite allein konvertiert nicht. Cold Mails haben typisch Conversion-Rates unter 2 %. Ohne Vertrauen und Relevanz gehen die meisten ungelesen in den Papierkorb.' },
      { text: 'Bezahlte LinkedIn-Werbung für gezielte Zielgruppenansprache', correct: false, explanation: 'LinkedIn Ads eignen sich für Awareness, weniger für direkten Abschluss. Im Beratungsbereich ist Vertrauen entscheidend – Werbung allein erzeugt dieses Vertrauen nicht.' },
      { text: 'Weiterempfehlungen durch bestehende Kunden', correct: true, explanation: 'Empfehlungen kommen mit vorhandenem Vertrauen. Der Empfänger weiß bereits, dass jemand, dem er vertraut, gute Erfahrungen gemacht hat. Conversion-Rates von 40–70 % sind bei Empfehlungen keine Seltenheit.' },
      { text: 'Alle Kanäle gleichmäßig bespielen', correct: false, explanation: 'Ressourcen auf zu viele Kanäle zu verteilen, ohne zu wissen, welcher am besten funktioniert, führt zu mittelmäßigen Ergebnissen überall. Fokus auf den effektivsten Kanal ist effizienter.' },
    ],
  },
  {
    id: 7,
    category: 'Nachfrage',
    scenario: 'Ein Berater bemerkt, dass viele Menschen sein Angebot interessant finden, aber nie anfragen. Sie sagen oft: „Ich melde mich irgendwann."',
    question: 'Wie kann er diesen „Irgendwann"-Effekt auflösen?',
    answers: [
      { text: 'Einfach abwarten – gute Leads melden sich schon', correct: false, explanation: '„Irgendwann" bedeutet in den meisten Fällen „nie". Ohne konkrete nächste Schritte verliert der Interessent den Impuls, und der Alltag übernimmt.' },
      { text: 'Einen klaren Dringlichkeitsanreiz schaffen (z. B. begrenztes Kontingent, zeitliches Angebot)', correct: true, explanation: 'Menschen handeln unter konkretem Handlungsdruck. Ein begrenztes Kontingent oder ein klarer Zeitrahmen macht aus „Irgendwann" ein „Jetzt entscheiden". Das ist kein Trick, sondern Klarheit über echte Kapazitäten.' },
      { text: 'Mehr Content produzieren, damit der Lead mehr überzeugt wird', correct: false, explanation: 'Mehr Content löst kein Entscheidungsproblem. Wer bereits Interesse hat, braucht keine weiteren Informationen – sondern einen klaren Grund, jetzt zu handeln.' },
      { text: 'Den Preis senken, um die Entscheidung zu erleichtern', correct: false, explanation: 'Preis ist selten der echte Einwand, wenn jemand „Irgendwann" sagt. Preissenkungen entwerten das Angebot und lösen nicht das eigentliche Problem: fehlende Dringlichkeit.' },
    ],
  },
  {
    id: 8,
    category: 'Nachfrage',
    scenario: 'Ein Unternehmensberater hat eine hochwertige Zielgruppe (CEOs mittelständischer Unternehmen), die kaum Social Media nutzt. Er fragt sich, wie er diese Zielgruppe am besten erreicht.',
    question: 'Welche Strategie ist am wirkungsvollsten?',
    answers: [
      { text: 'Intensive Social-Media-Präsenz aufbauen, weil alle dort sind', correct: false, explanation: 'Die Annahme, „alle" seien auf Social Media, ist falsch. CEOs ab 45+ nutzen LinkedIn moderat, aber selten für Kaufentscheidungen. Den Kanal zu wählen, der zur Zielgruppe passt, ist entscheidend.' },
      { text: 'Netzwerk-Events, persönliche Empfehlungen und gezielte Direktansprache', correct: true, explanation: 'Hochrangige Entscheider werden über persönliche Verbindungen, Vertrauen und direkte Ansprache erreicht. Konferenzen, Verbände und Empfehlungsnetzwerke sind ihre natürlichen Kanäle.' },
      { text: 'Google Ads schalten, damit die Zielgruppe das Angebot findet', correct: false, explanation: 'CEOs suchen nicht aktiv nach Beratern über Google – sie werden empfohlen oder persönlich angesprochen. Paid Search funktioniert, wenn Nachfrage bereits vorhanden ist.' },
      { text: 'Einen YouTube-Kanal starten', correct: false, explanation: 'YouTube erfordert langen Vorlauf und eine content-affine Zielgruppe. CEOs konsumieren selten Video-Content zur Beratersuche – das Medium passt nicht zum Entscheidungsverhalten dieser Zielgruppe.' },
    ],
  },

  // ── CONVERSION ────────────────────────────────────────────────────
  {
    id: 9,
    category: 'Conversion',
    scenario: 'Ein Berater führt viele Erstgespräche, doch nur 10 % davon werden zu zahlenden Kunden. Er fragt sich, wo das Problem liegt.',
    question: 'Welcher Schritt hat den größten Einfluss auf die Conversion-Rate bei Beratungsleistungen?',
    answers: [
      { text: 'Die Anzahl der Erstgespräche erhöhen', correct: false, explanation: 'Mehr Gespräche mit derselben Conversion-Rate bedeutet mehr Aufwand für dasselbe Verhältnis. Das Symptom (zu wenige Abschlüsse) wird nicht gelöst, wenn die Ursache (schlechte Conversion) bestehen bleibt.' },
      { text: 'Das Erstgespräch strukturieren: Problem verstehen, Lösung skizzieren, klaren nächsten Schritt vereinbaren', correct: true, explanation: 'Ein strukturiertes Gespräch schafft Klarheit auf beiden Seiten. Wenn der Interessent konkret versteht, was ihn sein Problem kostet und wie die Lösung aussieht, ist die Entscheidung zum nächsten Schritt viel einfacher.' },
      { text: 'Einen Rabatt für schnelle Entscheidungen anbieten', correct: false, explanation: 'Rabatte in der Abschlussphase signalisieren, dass der ursprüngliche Preis nicht fair war. Das untergräbt die Glaubwürdigkeit und zieht Preissensible Kunden an, die langfristig schwierig sind.' },
      { text: 'Die Website mit mehr Testimonials ausstatten', correct: false, explanation: 'Testimonials helfen in der Awareness-Phase. Im Gespräch selbst entscheidet die Interaktion, das Vertrauen und die Klarheit des Angebots – nicht der Inhalt der Website.' },
    ],
  },
  {
    id: 10,
    category: 'Conversion',
    scenario: 'Ein Interessent sagt nach dem Gespräch: „Das klingt gut, aber ich muss das erst intern abstimmen." Seitdem hat er sich nicht mehr gemeldet.',
    question: 'Wie hätte man diese Situation besser steuern können?',
    answers: [
      { text: 'Einfach warten und dem Kunden Zeit lassen', correct: false, explanation: 'Ohne konkreten nächsten Schritt verliert sich der Impuls im Alltag des Kunden. „Intern abstimmen" ohne Deadline ist in den meisten Fällen ein höfliches Nein.' },
      { text: 'Im Gespräch fragen: „Wer müsste noch involviert sein?" und direkt einen Folgetermin mit allen Entscheidern planen', correct: true, explanation: 'Kaufentscheidungen im B2B involvieren oft mehrere Personen. Im Gespräch die Entscheidungsstruktur zu klären und alle Stakeholder einzubinden, verhindert das „Verschwinden" nach dem Gespräch.' },
      { text: 'Eine aggressive Follow-up-E-Mail-Sequenz starten', correct: false, explanation: 'Aggressive Follow-ups erzeugen Druck und beschädigen die Beziehung. Im B2B-Kontext führen sie häufig dazu, dass der Kontakt den Berater aus dem Postfach filtert.' },
      { text: 'Den Preis nachträglich senken, um die Entscheidung zu vereinfachen', correct: false, explanation: 'Preis ist selten der Grund für dieses Muster. Das eigentliche Problem ist die fehlende Einbindung aller Entscheidungsträger – das löst keine Preissenkung.' },
    ],
  },
  {
    id: 11,
    category: 'Conversion',
    scenario: 'Ein Beratungsunternehmen bietet drei Pakete an: Basic (500 €), Standard (1.500 €) und Premium (4.000 €). Fast alle Kunden wählen Basic.',
    question: 'Welche Maßnahme verbessert die Conversion in höhere Preisstufen?',
    answers: [
      { text: 'Basic-Paket günstiger machen, damit mehr Einsteiger kommen', correct: false, explanation: 'Noch günstigere Einstiegspreise senken die Schwelle weiter, helfen aber nicht dabei, Kunden in höhere Pakete zu bringen. Das Problem ist fehlende Differenzierung – nicht fehlende Kunden.' },
      { text: 'Den wahrgenommenen Wertunterschied zwischen den Paketen klar kommunizieren und ein Anker-Paket nutzen', correct: true, explanation: 'Menschen entscheiden relativ, nicht absolut. Wenn Standard klar besser klingt als Basic und der Wert greifbar ist, wählen mehr Kunden Standard. Ein teures Premium-Paket macht Standard durch Kontrast günstiger wirken (Anchoring).' },
      { text: 'Premium streichen, damit die Entscheidung einfacher wird', correct: false, explanation: 'Weniger Optionen vereinfachen zwar die Wahl, aber das Anchoring-Prinzip geht verloren. Premium macht Standard attraktiver – ohne es wirkt Standard als das teuerste Angebot.' },
      { text: 'Alle Pakete zum gleichen Preis anbieten', correct: false, explanation: 'Gleiche Preise bei unterschiedlichem Umfang machen die Differenzierung bedeutungslos. Kunden wählen dann immer das umfangreichste Paket, was die Marge zerstört.' },
    ],
  },
  {
    id: 12,
    category: 'Conversion',
    scenario: 'Ein Berater bemerkt, dass Interessenten zwar die Website besuchen, aber nie das Kontaktformular ausfüllen. Die Absprungrate liegt bei 85 %.',
    question: 'Was ist wahrscheinlich die Hauptursache und wie behebt man sie?',
    answers: [
      { text: 'Die Website braucht mehr Farben und Animationen', correct: false, explanation: 'Visuelle Komplexität erhöht die kognitive Last und kann die Absprungrate verschlechtern. Conversion entsteht durch Klarheit, nicht durch Aufmerksamkeit auf das Design.' },
      { text: 'Der Nutzen ist unklar, der nächste Schritt fehlt, und das Formular hat zu viele Felder', correct: true, explanation: 'Drei klassische Conversion-Killer: Wenn Besucher nicht sofort verstehen, was sie bekommen, wenn sie keinen Grund haben zu handeln, und wenn der Weg zur Handlung aufwändig ist, springen sie ab. Lösung: klare Value Proposition, prominenter CTA, Formular auf 3 Felder reduzieren.' },
      { text: 'Mehr Traffic durch SEO generieren', correct: false, explanation: 'Mehr Traffic bei 85 % Absprungrate bedeutet mehr Besucher, die sofort wieder gehen. Das Conversion-Problem bleibt – man zahlt nur mehr für Aufmerksamkeit ohne Ergebnis.' },
      { text: 'Ein Chat-Bot einbinden', correct: false, explanation: 'Chat-Bots können helfen, sind aber keine Lösung für ein fundamentales Klarheitsproblem. Wenn Besucher nicht verstehen, was sie erwartet, hilft auch kein Bot.' },
    ],
  },

  // ── ANGEBOT ───────────────────────────────────────────────────────
  {
    id: 13,
    category: 'Angebot',
    scenario: 'Ein Berater berechnet seinen Stundensatz nach dem Prinzip: „Was kostet mich eine Stunde + kleiner Aufschlag." Er wundert sich, warum er nie Zeit hat und trotzdem wenig verdient.',
    question: 'Was ist das grundlegende Problem dieser Preislogik?',
    answers: [
      { text: 'Der Aufschlag ist zu klein', correct: false, explanation: 'Das ist ein Symptom, nicht die Ursache. Das eigentliche Problem ist das Modell selbst: Wer Zeit verkauft, begrenzt sein Einkommen per Definition durch seine eigene Kapazität.' },
      { text: 'Zeitbasierte Preisgestaltung verkauft Zeit statt Wert – der Fokus muss auf den Ergebniskosten für den Kunden liegen', correct: true, explanation: 'Wertbasierte Preisgestaltung fragt: Was kostet das Problem den Kunden? Ein gelöstes Problem im Wert von 100.000 € rechtfertigt ein Honorar von 20.000 €, unabhängig davon, ob die Lösung 10 oder 100 Stunden braucht.' },
      { text: 'Er sollte mehr Stunden arbeiten, um den Umsatz zu steigern', correct: false, explanation: 'Mehr Stunden bei gleichem Stundensatz führt direkt in den Burnout. Das Modell selbst ist falsch – mehr Arbeit ist keine Lösung.' },
      { text: 'Er sollte auf Pauschalpreise wechseln', correct: false, explanation: 'Pauschalpreise sind besser als Stundensätze, aber nur wenn sie wertbasiert kalkuliert sind. Ohne Value-Pricing ist ein Pauschalpreis oft nur ein versteckter Stundensatz.' },
    ],
  },
  {
    id: 14,
    category: 'Angebot',
    scenario: 'Ein Beratungsunternehmen überlegt, ob es produktisierte Angebote (z. B. „90-Tage-Strategiepaket" zu Festpreis) einführen soll oder weiterhin alles individuell anbieten.',
    question: 'Welcher Ansatz ist für Wachstum und Skalierbarkeit besser?',
    answers: [
      { text: 'Alles individuell – jeder Kunde ist anders', correct: false, explanation: 'Vollständige Individualisierung ist nicht skalierbar. Jedes neue Projekt startet bei null – kein Transfer, keine Effizienz, keine Vergleichbarkeit im Marketing.' },
      { text: 'Produktisierte Angebote mit klar definiertem Scope und Ergebnis', correct: true, explanation: 'Produktisierung schafft Klarheit für den Kunden (weiß was er bekommt), Effizienz für den Berater (Prozesse wiederholen sich) und bessere Vermarktbarkeit (konkretes Angebot ist leichter kommunizierbar als „wir machen alles").' },
      { text: 'Einen externen Verkäufer einstellen, der mehr individuelle Projekte akquiriert', correct: false, explanation: 'Vertrieb löst kein Skalierungsproblem. Wenn das Delivery-Modell nicht skaliert, hilft mehr Akquise nur kurzfristig und führt zu Überlastung.' },
      { text: 'Das Angebot komplett digitalisieren als Online-Kurs', correct: false, explanation: 'Online-Kurse sind eine andere Geschäftsform mit anderen Anforderungen (Marketing, Community, Content-Produktion). Ein sofortiger Wechsel ohne Marktvalidierung ist riskant.' },
    ],
  },
  {
    id: 15,
    category: 'Angebot',
    scenario: 'Ein Kunde sagt: „Ihr Angebot klingt gut, aber warum sollte ich 8.000 € ausgeben, wenn ein anderer Berater dasselbe für 2.000 € macht?"',
    question: 'Wie begegnet man diesem Einwand professionell?',
    answers: [
      { text: 'Den Preis auf 3.000 € senken und auf den Abschluss hoffen', correct: false, explanation: 'Preisverhandlungen ohne begründete Gegenleistung signalisieren, dass der ursprüngliche Preis willkürlich war. Man verliert Marge und Glaubwürdigkeit gleichzeitig.' },
      { text: 'Den Wert des Ergebnisses in Relation zum Preis setzen und den ROI konkret aufzeigen', correct: true, explanation: 'Preisgespräche verliert man, wenn man nur über Preis spricht. Wer zeigt, dass das Ergebnis dem Kunden 50.000 € Mehrwert bringt, macht 8.000 € zu einer Investition – nicht zu einem Kostenpunkt.' },
      { text: 'Den günstigeren Berater schlecht reden', correct: false, explanation: 'Das schadet der eigenen Reputation und wirkt unprofessionell. Kunden schätzen keine negativen Äußerungen über Wettbewerber – das erzeugt Misstrauen.' },
      { text: 'Alle Leistungen auflisten, die im Preis enthalten sind', correct: false, explanation: 'Feature-Listen beeindrucken nicht. Kunden kaufen Ergebnisse, keine Features. Eine Liste von Deliverables ohne Bezug zum Nutzen überzeug niemanden.' },
    ],
  },
  {
    id: 16,
    category: 'Angebot',
    scenario: 'Ein Beratungsunternehmen hat bisher nur Projektarbeit gemacht. Der Geschäftsführer überlegt, ob er ein Retainer-Modell (monatliche Pauschalvergütung) einführen soll.',
    question: 'Was spricht strategisch für ein Retainer-Modell?',
    answers: [
      { text: 'Nichts – Retainer binden Kapazität und schränken Flexibilität ein', correct: false, explanation: 'Retainer binden tatsächlich Kapazität – aber planbar. Das ist kein Nachteil, sondern der Kern des Modells: stabile Auslastung statt zufälliger Projekt-Pipeline.' },
      { text: 'Planbare Umsätze, langfristige Kundenbeziehungen und geringerer Akquisitionsaufwand', correct: true, explanation: 'Recurring Revenue ist das wertvollste Erlösmodell. Monatlich planbare Einnahmen reduzieren Akquisitionsdruck, vertiefen Kundenkenntnis und ermöglichen strategische statt reaktive Beratung.' },
      { text: 'Retainer sind nur für große Agenturen sinnvoll', correct: false, explanation: 'Gerade für Einzelberater sind Retainer wertvoll. Sie sichern ein Basiseinkommen, das Raum für strategische Arbeit lässt, statt ständig neuen Projekten nachjagen zu müssen.' },
      { text: 'Man verliert die Möglichkeit, höhere Stundensätze zu verhandeln', correct: false, explanation: 'Retainer-Preise werden auf Wertbasis verhandelt, nicht auf Stundenbasis. Ein gutes Retainer-Modell ist oft profitabler als projektbasierte Arbeit, weil Effizienz den Berater belohnt.' },
    ],
  },

  // ── GRÜNDUNG ──────────────────────────────────────────────────────
  {
    id: 17,
    category: 'Gründung',
    scenario: 'Ein angehender Gründer hat eine Geschäftsidee und überlegt, ob er zuerst einen detaillierten Businessplan schreiben oder direkt erste Kunden ansprechen soll.',
    question: 'Was ist der sinnvollste erste Schritt?',
    answers: [
      { text: 'Einen 50-seitigen Businessplan erstellen, bevor man mit Kunden spricht', correct: false, explanation: 'Ein Businessplan ohne Marktvalidierung ist Fiktion. Die wertvollste Information kommt vom Markt, nicht aus dem eigenen Kopf. Erst validieren, dann planen.' },
      { text: 'Das Problem mit 10 potenziellen Kunden besprechen und prüfen, ob sie dafür zahlen würden', correct: true, explanation: 'Frühe Kundeninterviews zeigen, ob das Problem real und das Angebot relevant ist. Wenn potenzielle Kunden sagen „Ja, dafür würde ich zahlen", ist das die wertvollste Validierung – besser als jede Marktanalyse.' },
      { text: 'Eine GmbH gründen und sofort ein Büro mieten', correct: false, explanation: 'Fixkosten vor dem ersten Euro Umsatz erhöhen den Druck und verbrennen Kapital. Rechtliche Struktur und Büro kommen, wenn das Modell validiert ist.' },
      { text: 'Ein MVP entwickeln und dann warten, ob Kunden kommen', correct: false, explanation: 'Ein MVP ohne vorherige Kundengespräche löst möglicherweise ein Problem, das niemand hat. Zuerst validieren, dann bauen – nicht umgekehrt.' },
    ],
  },
  {
    id: 18,
    category: 'Gründung',
    scenario: 'Ein Gründer fragt sich, welche Rechtsform er für sein Beratungsunternehmen wählen soll. Er plant, alleine zu starten, erwartet im ersten Jahr 60.000 € Umsatz.',
    question: 'Welche Rechtsform ist für den Start typischerweise am sinnvollsten?',
    answers: [
      { text: 'Sofort eine GmbH gründen für mehr Seriosität', correct: false, explanation: 'Eine GmbH erfordert 25.000 € Stammkapital (davon 12.500 € einzuzahlen), laufende Buchführungspflichten und höheren Verwaltungsaufwand. Bei 60.000 € Umsatz ist das oft nicht verhältnismäßig.' },
      { text: 'Als Einzelunternehmen oder Freiberufler starten – einfach, günstig und ausreichend', correct: true, explanation: 'Für den Einstieg ist das Einzelunternehmen oder die freiberufliche Tätigkeit ideal: keine Mindesteinlage, einfache Buchführung (EÜR), schnelle Gründung. Haftungsrisiken werden über Berufshaftpflichtversicherung gemanagt.' },
      { text: 'Eine UG (haftungsbeschränkt) gründen', correct: false, explanation: 'Eine UG ist eine Option, aber mit Pflicht zur Rücklagenbildung (25 % des Gewinns bis zur GmbH-Schwelle) und laufenden Verwaltungskosten. Für den Start unnötige Komplexität.' },
      { text: 'Eine GbR mit einem Freund gründen, um das Risiko zu teilen', correct: false, explanation: 'Eine GbR bedeutet gesamtschuldnerische Haftung – jeder Gesellschafter haftet für alles. Ohne klare Regeln und gemeinsame Vision entstehen oft Konflikte. Gründe alleine, bis das Modell funktioniert.' },
    ],
  },
  {
    id: 19,
    category: 'Gründung',
    scenario: 'Ein Gründer hat 6 Monate nach der Gründung noch keinen zahlenden Kunden. Er überlegt, ob er aufgeben oder weitermachen soll.',
    question: 'Was ist die wichtigste Frage, die er sich stellen muss?',
    answers: [
      { text: '„Brauche ich mehr Marketingbudget?"', correct: false, explanation: 'Marketingbudget löst kein Validierungsproblem. Wenn keine Kunden kaufen, liegt es meistens nicht am Budget, sondern an der Passung zwischen Angebot und Marktbedarf.' },
      { text: '„Habe ich mit echten Kunden gesprochen und verstanden, warum sie nicht kaufen?"', correct: true, explanation: 'Die wichtigste Erkenntnisquelle sind die Menschen, die NICHT kaufen. Ihre Gründe zeigen, ob das Problem im Angebot, im Preis, in der Kommunikation oder im fehlenden Marktbedarf liegt – und ob das lösbar ist.' },
      { text: '„Sollte ich ein größeres Büro mieten, um professioneller zu wirken?"', correct: false, explanation: 'Äußere Professionalisierung vor innerem Produkterfolg ist ein klassischer Fehler. Kunden kaufen Ergebnisse, keine Büros.' },
      { text: '„Brauche ich mehr Features in meinem Angebot?"', correct: false, explanation: 'Mehr Features lösen kein Problem, wenn das Kernproblem nicht verstanden ist. Bevor man erweitert, muss man verstehen, warum das Basis-Angebot nicht zieht.' },
    ],
  },
  {
    id: 20,
    category: 'Gründung',
    scenario: 'Ein Gründer zweifelt, ob er seinen Job kündigen soll, um sich voll auf die Gründung zu konzentrieren. Er hat noch keine zahlenden Kunden.',
    question: 'Was ist die klügere Vorgehensweise?',
    answers: [
      { text: 'Sofort kündigen – wer sich nicht voll committet, wird nicht erfolgreich', correct: false, explanation: 'Finanzieller Druck durch fehlende Einkünfte erschwert rationale Entscheidungen und zwingt zu voreiligen Kompromissen. „All in" ohne Validierung ist kein Commitment, sondern Risikofehleinschätzung.' },
      { text: 'Nebenberuflich starten, erste Kunden gewinnen, und erst bei stabilen Einnahmen kündigen', correct: true, explanation: 'Der Lean-Start-Ansatz reduziert Risiko erheblich. Wenn das Modell im Nebenerwerb funktioniert, ist der Haupterwerb-Übergang eine kalkulierte Entscheidung – kein Glücksspiel.' },
      { text: 'Noch 2 Jahre warten und mehr Kapital ansparen', correct: false, explanation: 'Zu viel Planung ohne Handlung ist auch eine Entscheidung – nämlich die, es nicht zu versuchen. Markttests kosten kein Kapital; die erste Kundenanfrage kann morgen erfolgen.' },
      { text: 'Einen Investor suchen, bevor man anfängt', correct: false, explanation: 'Investoren investieren in validierte Modelle, nicht in Ideen ohne Proof of Concept. Ohne erste Kunden und nachgewiesene Traktion ist Investorensuche Zeitverschwendung.' },
    ],
  },

  // ── KI & COMPLIANCE ───────────────────────────────────────────────
  {
    id: 21,
    category: 'KI & Compliance',
    scenario: 'Ein mittelständisches Unternehmen möchte ChatGPT für die interne Kommunikation nutzen. Der Datenschutzbeauftragte warnt vor Risiken.',
    question: 'Was ist die wichtigste Maßnahme vor dem produktiven Einsatz?',
    answers: [
      { text: 'Einfach anfangen – die Risiken werden überschätzt', correct: false, explanation: 'DSGVO-Verstöße können mit bis zu 4 % des weltweiten Jahresumsatzes sanktioniert werden. „Einfach anfangen" ohne Rechtsgrundlage ist ein erhebliches unternehmerisches Risiko.' },
      { text: 'Eine Datenschutz-Folgenabschätzung (DSFA) durchführen und eine Auftragsverarbeitungsvereinbarung (AVV) mit OpenAI abschließen', correct: true, explanation: 'Die DSGVO schreibt vor: Bei KI-Tools, die personenbezogene Daten verarbeiten, ist eine DSFA nötig. Ein AVV regelt, dass der Anbieter als Auftragsverarbeiter handelt. Ohne diese Basis ist der Einsatz nicht rechtskonform.' },
      { text: 'Die Mitarbeiter bitten, keine sensiblen Daten einzugeben', correct: false, explanation: 'Organisatorische Hinweise ohne technische und rechtliche Absicherung sind nicht DSGVO-konform. Wenn ein Mitarbeiter versehentlich sensible Daten eingibt, haftet das Unternehmen.' },
      { text: 'ChatGPT durch eine Open-Source-Alternative ersetzen', correct: false, explanation: 'Open-Source-Alternativen haben eigene Compliance-Anforderungen. Das Problem ist nicht das Tool, sondern die fehlende rechtliche Grundlage – die braucht jedes KI-System.' },
    ],
  },
  {
    id: 22,
    category: 'KI & Compliance',
    scenario: 'Ein Unternehmen möchte KI zur automatisierten Personalentscheidung einsetzen (z. B. Bewerbungsscreening ohne menschliche Kontrolle).',
    question: 'Was ist aus Sicht der EU-KI-Verordnung (AI Act) zu beachten?',
    answers: [
      { text: 'Solche Systeme sind vollständig verboten', correct: false, explanation: 'Automatisiertes Personalscreening ist nicht verboten, aber als Hochrisiko-KI-System eingestuft. Es ist erlaubt – aber mit strengen Anforderungen an Transparenz, Datensätze, menschliche Aufsicht und Dokumentation.' },
      { text: 'KI für Personalentscheidungen gilt als Hochrisiko-System und erfordert menschliche Überprüfung, Transparenz und Dokumentation', correct: true, explanation: 'Anhang III des AI Act stuft Beschäftigungsentscheidungen als Hochrisiko ein. Das bedeutet: Konformitätsbewertung, technische Dokumentation, Registrierung in der EU-Datenbank und zwingend menschliche Letztentscheidung.' },
      { text: 'Für KMUs gelten keine Regelungen des AI Act', correct: false, explanation: 'Der AI Act gilt für alle, die KI-Systeme in der EU einsetzen – unabhängig von der Unternehmensgröße. KMUs erhalten zwar vereinfachte Verfahren, sind aber nicht ausgenommen.' },
      { text: 'Es reicht, den Bewerbern zu sagen, dass KI eingesetzt wird', correct: false, explanation: 'Transparenz ist eine Pflicht – aber nicht die einzige. Hochrisiko-Systeme erfordern umfassende technische und organisatorische Maßnahmen, die weit über eine bloße Information hinausgehen.' },
    ],
  },
  {
    id: 23,
    category: 'KI & Compliance',
    scenario: 'Ein Berater nutzt KI-Tools, um Berichte für Kunden zu erstellen. Ein Kunde fragt, ob er die Ergebnisse ohne weitere Prüfung übernehmen kann.',
    question: 'Welche Antwort ist fachlich korrekt?',
    answers: [
      { text: '„Ja, KI-Outputs sind faktisch zuverlässig."', correct: false, explanation: 'Halluzinationen sind ein bekanntes und dokumentiertes Problem aller aktuellen LLMs. KI-generierte Inhalte ohne menschliche Überprüfung können fehlerhafte Fakten, veraltete Daten oder inkonsistente Logik enthalten.' },
      { text: '„Nein – KI-Outputs müssen immer von einem Fachexperten geprüft werden, bevor sie genutzt werden."', correct: true, explanation: 'KI ist ein Werkzeug zur Effizienzsteigerung, kein autonomes Entscheidungssystem. Die menschliche Expertenverantwortung entfällt nicht durch den KI-Einsatz – sie verlagert sich auf die Überprüfung des Outputs.' },
      { text: '„Das hängt davon ab, welches KI-Modell genutzt wurde."', correct: false, explanation: 'Alle aktuellen Large Language Models können halluzinieren. Der Unterschied zwischen Modellen ist graduell, nicht kategorial. Keine Version macht eine menschliche Überprüfung überflüssig.' },
      { text: '„Nur bei rechtlichen Themen muss man prüfen."', correct: false, explanation: 'Fehler in KI-Outputs können in jedem Bereich auftreten: Finanzanalysen, Marktdaten, technische Spezifikationen. Die Prüfpflicht gilt domänenübergreifend.' },
    ],
  },
  {
    id: 24,
    category: 'KI & Compliance',
    scenario: 'Ein Unternehmen will seinen Kundenservice durch einen KI-Chatbot ersetzen. Der Chatbot soll automatisch im Namen des Unternehmens kommunizieren.',
    question: 'Was muss rechtlich zwingend beachtet werden?',
    answers: [
      { text: 'Nichts – Chatbots sind rechtlich nicht reguliert', correct: false, explanation: 'Chatbots unterliegen mehreren Rechtsbereichen: DSGVO (Datenschutz), AI Act (wenn automatisierte Entscheidungen), UWG (Irreführungsverbot) und Vertragsrecht (Verbindlichkeit von Aussagen). Keine Regulierung existiert nicht.' },
      { text: 'Kunden müssen erkennbar über den KI-Einsatz informiert werden; Datenschutz- und Vertragsrechtsaspekte müssen geklärt sein', correct: true, explanation: 'Art. 22 DSGVO schützt vor rein automatisierten Entscheidungen. Das UWG verbietet Irreführung. Der AI Act fordert Transparenz. Und Aussagen eines Chatbots können vertragsrechtlich relevant sein – das alles muss vorab rechtlich geprüft werden.' },
      { text: 'Man braucht nur einen Hinweis in der Datenschutzerklärung', correct: false, explanation: 'Ein versteckter Hinweis in der Datenschutzerklärung ist keine ausreichende Transparenz. Der AI Act fordert aktive, klare Information – nicht Kleingedrucktes.' },
      { text: 'Ein Chatbot ist kein KI-System im Sinne des AI Act', correct: false, explanation: 'Chatbots, die auf LLM-Basis arbeiten, sind KI-Systeme im Sinne des AI Act. Abhängig vom Einsatzbereich (z. B. Kreditberatung, Gesundheit) können sie sogar als Hochrisiko eingestuft werden.' },
    ],
  },

  // ── FÖRDERMITTEL ──────────────────────────────────────────────────
  {
    id: 25,
    category: 'Fördermittel',
    scenario: 'Ein Gründer plant ein innovatives Software-Start-up. Er fragt sich, welche Förderung er für die Entwicklungsphase nutzen kann.',
    question: 'Welches Förderprogramm ist für innovative Gründer in der frühen Phase besonders relevant?',
    answers: [
      { text: 'KfW-Unternehmerkredit – für etablierte Unternehmen', correct: false, explanation: 'Der KfW-Unternehmerkredit richtet sich an bestehende Unternehmen mit track record. Ohne Umsatzhistorie und Sicherheiten ist dieser Weg für Early-Stage-Gründer in der Regel nicht zugänglich.' },
      { text: 'EXIST-Gründerstipendium (für Hochschulabsolventen) oder Förderprogramme des BAFA/BMWK für innovative Gründungen', correct: true, explanation: 'EXIST fördert wissens- und technologiebasierte Gründungen aus Hochschulen mit bis zu 3.000 €/Monat Lebenshaltungskosten plus Sachkosten. Für andere Gründer bieten BMWK-Programme und regionale Förderbanken Einstiegsoptionen.' },
      { text: 'Sofort Venture Capital suchen', correct: false, explanation: 'VC-Investoren erwarten Traktion, ein funktionierendes Team und einen validierten Markt. In der frühen Entwicklungsphase ist VC selten zugänglich und oft nicht das richtige Mittel.' },
      { text: 'Einen Bankkredit aufnehmen', correct: false, explanation: 'Banken verlangen Sicherheiten und Umsatzhistorie. Gründer ohne beides haben kaum Chancen auf klassische Bankfinanzierung – und sollten das Risiko ohnehin nicht allein tragen.' },
    ],
  },
  {
    id: 26,
    category: 'Fördermittel',
    scenario: 'Ein mittelständisches Unternehmen möchte in die Digitalisierung investieren. Der Geschäftsführer weiß nicht, welche Fördermittel verfügbar sind.',
    question: 'Welches Programm ist speziell für Digitalisierungsprojekte im Mittelstand relevant?',
    answers: [
      { text: 'Keine – Digitalisierung wird nicht gefördert', correct: false, explanation: 'Digitalisierung ist einer der Förderschwerpunkte der Bundesregierung. Mehrere Programme existieren explizit für diesen Zweck.' },
      { text: 'go-digital (BMWK) und Digitalbonus der Bundesländer', correct: true, explanation: 'go-digital fördert kleine und mittlere Unternehmen mit bis zu 50 % Zuschuss für Beratungsleistungen in den Modulen IT-Sicherheit, Digitalisierung und digitale Markterschließung. Viele Bundesländer ergänzen dies mit eigenen Digitalbonus-Programmen.' },
      { text: 'Nur EU-Strukturfonds für Ostdeutschland', correct: false, explanation: 'EU-Strukturfonds sind eine Quelle, aber nicht die einzige. go-digital und andere Bundesprogramme sind bundesweit verfügbar – unabhängig vom Standort.' },
      { text: 'KfW-Energieeffizienzprogramm', correct: false, explanation: 'Dieses KfW-Programm fokussiert auf Energieeffizienz-Investitionen, nicht auf Digitalisierung. Das richtige Instrument für den richtigen Zweck zu wählen ist entscheidend.' },
    ],
  },
  {
    id: 27,
    category: 'Fördermittel',
    scenario: 'Ein Unternehmen hat einen Fördermittelantrag eingereicht, aber noch vor Bewilligung mit dem geförderten Projekt begonnen.',
    question: 'Was ist die Konsequenz dieses sogenannten vorzeitigen Maßnahmebeginns?',
    answers: [
      { text: 'Nichts – solange das Projekt gut läuft, ist es kein Problem', correct: false, explanation: 'Vorzeitiger Maßnahmebeginn ist einer der häufigsten Gründe für Fördermittel-Rückforderungen. Er kann zur vollständigen Ablehnung oder Rückzahlung bereits erhaltener Mittel führen.' },
      { text: 'Der Förderantrag wird in der Regel abgelehnt oder bereits ausgezahlte Mittel müssen zurückgezahlt werden', correct: true, explanation: 'Die meisten Förderprogramme schreiben vor, dass mit der Maßnahme erst nach Bewilligung (oder explizitem vorzeitigem Beginn-Genehmigung) begonnen werden darf. Wer vorher startet, verliert seinen Förderanspruch.' },
      { text: 'Man muss nur den Starttermin im Antrag rückwirkend anpassen', correct: false, explanation: 'Rückwirkende Anpassungen sind Urkundenfälschung und können strafrechtlich relevant werden. Fördermittelgeber prüfen Zeitstempel, Rechnungsdaten und Vertragsabschlüsse.' },
      { text: 'Das Förderprogramm wird auf die Hälfte gekürzt', correct: false, explanation: 'Es gibt keine automatische Kürzungsregel. Die Entscheidung liegt beim Fördergeber – und in vielen Fällen bedeutet vorzeitiger Beginn die vollständige Ablehnung oder Rückzahlung.' },
    ],
  },
  {
    id: 28,
    category: 'Fördermittel',
    scenario: 'Ein Berater berät regelmäßig Unternehmen zu Fördermitteln. Ein Kunde fragt: „Sollte ich Fördermittel immer beantragen, wenn möglich?"',
    question: 'Was ist die richtige strategische Einschätzung?',
    answers: [
      { text: '„Ja, immer – gratis Geld sollte man nie ablehnen"', correct: false, explanation: 'Fördermittel sind nicht gratis: Sie kosten Zeit für Antragstellung und Dokumentation, binden Ressourcen, schränken manchmal die Umsetzungsfreiheit ein und haben Verwendungsnachweispflichten. Der administrative Aufwand kann den Nutzen übersteigen.' },
      { text: '„Nur wenn der Nutzen den Aufwand für Antragstellung, Dokumentation und Nachweispflichten übersteigt"', correct: true, explanation: 'Fördermittel haben einen versteckten Preis: Aufwand. Kleine Förderbeträge (z. B. 500–2.000 €) sind bei hohem Bürokratieaufwand oft nicht lohnenswert. Strategisch sinnvoll sind Fördermittel, wenn sie echte Investitionen ermöglichen, die sonst nicht stattfinden würden.' },
      { text: '„Nie – Fördermittel schaffen Abhängigkeiten"', correct: false, explanation: 'Fördermittel gut eingesetzt sind ein legitimes Finanzierungsinstrument. Sie für Investitionen zu nutzen, die das Unternehmen voranbringen, ist kluge Finanzpolitik – keine Abhängigkeit.' },
      { text: '„Nur für Unternehmen in wirtschaftlichen Schwierigkeiten"', correct: false, explanation: 'Fördermittel stehen auch profitablen Unternehmen offen – insbesondere für Innovations-, Digitalisierungs- und Wachstumsprojekte. Sie sind kein Notfallinstrument, sondern ein Wachstumsinstrument.' },
    ],
  },
]

export const categoryColors: Record<Category, { bg: string; text: string; border: string }> = {
  'Positionierung': { bg: 'bg-violet-500/20', text: 'text-violet-300', border: 'border-violet-500/30' },
  'Nachfrage': { bg: 'bg-blue-500/20', text: 'text-blue-300', border: 'border-blue-500/30' },
  'Conversion': { bg: 'bg-cyan-500/20', text: 'text-cyan-300', border: 'border-cyan-500/30' },
  'Angebot': { bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/30' },
  'Gründung': { bg: 'bg-amber-500/20', text: 'text-amber-300', border: 'border-amber-500/30' },
  'KI & Compliance': { bg: 'bg-orange-500/20', text: 'text-orange-300', border: 'border-orange-500/30' },
  'Fördermittel': { bg: 'bg-rose-500/20', text: 'text-rose-300', border: 'border-rose-500/30' },
}
