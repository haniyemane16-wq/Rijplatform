export const subjects = [
  {
    name: 'Verkeersregels',
    description: 'Kennis van de Nederlandse verkeersregels en verkeersborden.',
    slug: 'verkeersregels',
  },
  {
    name: 'Voertuigkennis',
    description: 'Technische kennis van het voertuig en onderhoud.',
    slug: 'voertuigkennis',
  },
  {
    name: 'Gevaarherkenning',
    description: 'Herkennen van gevaarlijke situaties in het verkeer.',
    slug: 'gevaarherkenning',
  },
  {
    name: 'Lesgevende Vaardigheden',
    description: 'Effectieve lesgevende technieken voor rijinstructeurs.',
    slug: 'lesgevende-vaardigheden',
  },
  {
    name: 'Pedagogiek',
    description: 'Pedagogische en didactische principes voor het lesgeven.',
    slug: 'pedagogiek',
  },
  {
    name: 'Wetgeving',
    description: 'Wet- en regelgeving rondom het rijbewijs en rijonderricht.',
    slug: 'wetgeving',
  },
];

export const theory: Record<string, { title: string; content: string }[]> = {
  verkeersregels: [
    {
      title: 'Voorrangsregels',
      content: `Voorrang verlenen is een van de belangrijkste aspecten van het rijbewijs. In Nederland geldt op de meeste wegen: rechts heeft voorrang. Dit betekent dat je verkeer van rechts voor laat gaan, tenzij anders aangegeven.

**Belangrijke uitzonderingen:**
- Op rotondes heeft het verkeer op de rotonde voorrang (tenzij bord anders aangeeft)
- Bij verkeerslichten gelden de lichten boven de normale voorrangsregels
- Bestuurders op een voorrangsweg hebben altijd voorrang (bord B1 of B3)
- Voetgangers op een zebrapad hebben altijd voorrang

**Speciale voertuigen:**
Hulpdiensten met sirene en/of zwaailicht (politie, ambulance, brandweer) hebben altijd voorrang. Je moet zo snel mogelijk de weg vrijmaken.`,
    },
    {
      title: 'Snelheidslimieten',
      content: `In Nederland gelden de volgende standaard snelheidslimieten:

- **Binnen de bebouwde kom:** 50 km/u
- **Buiten de bebouwde kom:** 80 km/u
- **Autosnelweg:** 100 km/u (overdag, 06:00–19:00 uur)
- **Autosnelweg:** 130 km/u (buiten bovengenoemde tijden)

**Aanpassingen:**
Nabij scholen, ziekenhuizen en woonwijken kan de limiet 30 km/u zijn. Borden geven dit aan. Bij slecht weer of weinig zicht moet je altijd je snelheid aanpassen aan de omstandigheden, ook al is dit lager dan de maximumsnelheid.`,
    },
  ],
  voertuigkennis: [
    {
      title: 'Bandenspanning en -conditie',
      content: `Banden zijn de enige verbinding tussen het voertuig en de weg. Het is essentieel dat ze in goede staat zijn.

**Bandenspanning:**
- Controleer wekelijks de bandenspanning (altijd op koude banden)
- Raadpleeg het voertuighandboek voor de juiste spanning (in bar of PSI)
- Te lage spanning verhoogt slijtage en brandstofverbruik; te hoge spanning vermindert grip

**Profieldiepte:**
- Minimaal wettelijk: 1,6 mm
- Aanbevolen: minstens 3 mm voor veilig rijden bij regen
- Gebruik de 1-euro-munt-test of een profielmeter

**Zomerbanden vs. winterbanden:**
Winterbanden (met snowflake-symbool) zijn verplicht in sommige Europese landen. Ze bieden betere grip onder 7°C.`,
    },
    {
      title: 'Remproblemen herkennen',
      content: `Als rijinstructeur moet je remdefecten kunnen herkennen en uitleggen aan leerlingen.

**Signalen van remproblemen:**
- Langere remafstand dan normaal
- Het voertuig trekt naar één kant bij het remmen
- Trillingen of pulserend gevoel in het rempedaal
- Hoge piepende of schurende geluiden bij het remmen
- Zachte of inzakkende rempedaal

**Remsystemen:**
Modern voertuigen zijn uitgerust met ABS (Anti-lock Braking System) dat vergrendeling van de wielen voorkomt. Bij noodremmen moet je het pedaal ingedrukt houden; het ABS reguleert de remkracht automatisch.`,
    },
  ],
  gevaarherkenning: [
    {
      title: 'Risicoperceptie',
      content: `Gevaarherkenning is een cruciaal onderdeel van veilig rijden. Het gaat erom potentiële gevaren vroeg te signaleren en er adequaat op te reageren.

**De COAST-methode:**
- **C**ommuniceer (gebruik richtingaanwijzers, claxon indien nodig)
- **O**bserveer constant je omgeving (spiegel-check elke 5-8 seconden)
- **A**nticipeer op wat andere weggebruikers kunnen doen
- **S**nel handelen wanneer nodig
- **T**iming van je acties afstemmen op de situatie

**Veelvoorkomende gevaren:**
- Kinderen die onverwacht de weg oplopen
- Fietser die rechtsaf slaat zonder te kijken
- Voertuigen die uit parkeerplaatsen rijden
- Slecht zicht door weersomstandigheden`,
    },
    {
      title: 'Kwetsbare verkeersdeelnemers',
      content: `Rijinstructeurs moeten leerlingen bewust maken van de extra risico's rondom kwetsbare verkeersdeelnemers.

**Fietsers:**
- Houd bij het inhalen minimaal 1 meter afstand
- Let op fietsers die breed uitwijken voor putdeksels of obstakels
- Wees extra voorzichtig bij het rechtsaf slaan: controleer de rechterzijspiegel en dode hoek

**Voetgangers:**
- Voetgangers op een zebrapad hebben altijd voorrang
- Houd rekening met mensen die afleidbaar zijn (telefoon, koptelefoon)
- Kinderen en ouderen gedragen zich onvoorspelbaar: verlaag altijd je snelheid

**Motorrijders en scooters:**
- Moeilijker zichtbaar, met name in de dode hoek
- Controleer altijd twee keer bij het wisselen van rijstrook

**Grote voertuigen (vrachtwagens, bussen):**
- Grote dode hoeken aan de rechterkant en achter het voertuig
- Niet naast een vrachtwagen stoppen bij een rechtsaf-bocht`,
    },
  ],
  'lesgevende-vaardigheden': [
    {
      title: 'Instructietechnieken',
      content: `Een goede rijinstructeur past zijn instructiestijl aan op het niveau van de leerling.

**Stadia van leren (4 fasen):**
1. **Onbewust onbekwaam** – De leerling weet niet wat hij niet weet
2. **Bewust onbekwaam** – De leerling is zich bewust van zijn tekortkomingen
3. **Bewust bekwaam** – De leerling voert taken correct uit maar moet erover nadenken
4. **Onbewust bekwaam** – De taken worden automatisch goed uitgevoerd

**Feedbackprincipes:**
- Geef directe, specifieke feedback
- Begin met positief, dan verbeterpunt, dan positief (sandwichmethode)
- Stel vragen in plaats van alleen instructies te geven
- Laat de leerling zelf reflecteren op zijn prestaties`,
    },
    {
      title: 'Lesopbouw en omgaan met rijangst',
      content: `Een effectieve rijles heeft een duidelijke structuur en houdt rekening met de emotionele toestand van de leerling.

**Structuur van een rijles:**
1. **Voorbereiding** – Bespreek het lesdoel en herhaal de vorige les kort
2. **Uitleg en demonstratie** – Laat zien wat verwacht wordt, leg uit waarom
3. **Begeleide oefening** – De leerling oefent met sturing van de instructeur
4. **Zelfstandige oefening** – De leerling voert de taak uit zonder tussenkomst
5. **Evaluatie** – Bespreek wat goed ging en wat verbeterd kan worden

**Omgaan met rijangst:**
- Rijangst is normaal, met name bij beginners
- Herken signalen: gespannen houding, te hard klemmen op het stuur, aarzelen
- Verlaag het moeilijkheidsniveau als de leerling overweldigd raakt
- Gebruik rustgevend taalgebruik en benadruk successen

**Motiverende gespreksvoering:**
Stel open vragen ("Wat merkte jij zelf?") in plaats van gesloten vragen ("Was dat goed?"). Dit bevordert zelfreflectie en eigenaarschap van het leerproces.`,
    },
  ],
  pedagogiek: [
    {
      title: 'Leertheorieën in de praktijk',
      content: `Kennis van leertheorieën helpt rijinstructeurs beter les te geven.

**Behaviorisme (Pavlov, Skinner):**
Leren door herhaling en bekrachtiging. Positieve bekrachtiging werkt beter dan straf.

**Cognitivisme:**
De leerling bouwt actief kennis op. Leg verbanden met bestaande kennis van de leerling.

**Constructivisme (Piaget, Vygotsky):**
Leren door ervaring en reflectie. De instructeur begeleidt, de leerling ontdekt.

**Ervaringsleren (Kolb):**
Cyclus van: Ervaren → Reflecteren → Conceptualiseren → Experimenteren

**Toepassing in rijles:**
Combineer demonstratie (voordoen) met begeleide oefening en zelfstandig rijden. Pas de hoeveelheid sturing aan op het niveau van de leerling.`,
    },
    {
      title: 'Motivatie en differentiatie',
      content: `Elke leerling is anders. Een goede instructeur past zijn aanpak aan op de individuele leerling.

**Intrinsieke vs. extrinsieke motivatie:**
- **Intrinsiek**: de leerling wil leren omdat het hem interesseert of persoonlijk zinvol is
- **Extrinsiek**: de leerling wil leren vanwege een externe beloning (rijbewijs, verwachting van anderen)
- Probeer intrinsieke motivatie te versterken door het leerproces betekenisvol te maken

**Differentiëren in de rijles:**
- **Tempo**: sommige leerlingen leren sneller dan anderen; pas het aantal herhalingen aan
- **Moeilijkheidsgraad**: begin eenvoudig en bouw op; maak het niet te makkelijk of te moeilijk
- **Instructievorm**: de ene leerling legt uit zichzelf verbanden, de andere heeft meer sturing nodig

**Zone van naaste ontwikkeling (Vygotsky):**
Bied taken aan die net buiten het huidige niveau van de leerling liggen. Met begeleiding kan de leerling die taak uitvoeren – dit stimuleert groei.

**Zelfregulatie bevorderen:**
Leer leerlingen om hun eigen rijgedrag te evalueren. Stel reflectievragen als: "Wat zou je volgende keer anders doen?"`,
    },
  ],
  wetgeving: [
    {
      title: 'Wet- en regelgeving rijonderricht',
      content: `Rijinstructeurs in Nederland moeten voldoen aan strikte wet- en regelgeving.

**Wettelijke vereisten:**
- Je moet in bezit zijn van een geldig rijbewijs categorie B (minstens 3 jaar)
- Je moet een WRM-certificaat (Wet Rijonderricht Motorrijtuigen) bezitten
- Je lesvoertuig moet voldoen aan de eisen (dubbele bediening, instructiebord)
- Je rijschool moet ingeschreven zijn bij het CBR en de Kamer van Koophandel

**CBR en examenregelgeving:**
- Het CBR (Centraal Bureau Rijvaardigheidsbewijzen) verzorgt alle rijexamens
- Een rijexamen bestaat uit een theorie-examen en een praktijkexamen
- Leerlingen mogen pas examen doen als ze 17 jaar zijn (2toDrive) of 18 jaar

**Recente wijzigingen:**
Houd altijd de actuele wetgeving bij via de website van het CBR en het RDW (Rijksdienst voor het Wegverkeer).`,
    },
    {
      title: 'Rijbewijscategorieën en aansprakelijkheid',
      content: `Rijinstructeurs moeten kennis hebben van de verschillende rijbewijscategorieën en hun aansprakelijkheid als begeleider.

**Rijbewijscategorieën (selectie):**
- **Categorie B** – Personenauto's tot 3.500 kg, max. 8 passagiers
- **Categorie BE** – Categorie B met aanhanger zwaarder dan 750 kg
- **Categorie C** – Vrachtwagens boven 3.500 kg
- **Categorie D** – Bussen met meer dan 8 zitplaatsen
- **Categorie AM** – Bromfietsen en snorfietsen (16 jaar)

**Aansprakelijkheid van de instructeur:**
- Als rijinstructeur ben je medeverantwoordelijk voor de veiligheid tijdens de rijles
- Bij een aanrijding tijdens een rijles kan de instructeur aansprakelijk worden gesteld als hij onvoldoende heeft ingegrepen
- Zorg altijd dat je WA-verzekering als rijschool de schade tijdens lessen dekt

**Beroepsaansprakelijkheid:**
- Een instructeur kan tuchtrechtelijk worden aangeklaagd bij de SCM (Stichting Certificering Mobiliteitsbranche) bij ernstig wangedrag
- Houd je aan de gedragscode voor rijinstructeurs`,
    },
  ],
};

export const questions: Record<
  string,
  {
    question_text: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    correct_option: string;
    explanation: string;
  }[]
> = {
  verkeersregels: [
    {
      question_text: 'Wat is de maximumsnelheid op een Nederlandse autosnelweg overdag (06:00–19:00 uur)?',
      option_a: '120 km/u',
      option_b: '130 km/u',
      option_c: '100 km/u',
      option_d: '110 km/u',
      correct_option: 'C',
      explanation: 'Overdag (06:00–19:00 uur) geldt op de meeste Nederlandse snelwegen een maximum van 100 km/u. Buiten deze tijden geldt 130 km/u, mits het bord dit aangeeft.',
    },
    {
      question_text: 'Op een rotonde in Nederland: wie heeft voorrang?',
      option_a: 'Het verkeer dat de rotonde wil oprijden',
      option_b: 'Het verkeer dat al op de rotonde rijdt',
      option_c: 'Altijd het verkeer van rechts',
      option_d: 'Fietsers hebben altijd voorrang',
      correct_option: 'B',
      explanation: 'Op de meeste Nederlandse rotondes heeft het verkeer dat al op de rotonde rijdt voorrang. Dit is aangegeven met haaientanden voor de rotonde.',
    },
    {
      question_text: 'Wat moet je doen als een ambulance met sirene achter je aankomt?',
      option_a: 'Stoppen op de rechterschouder',
      option_b: 'Zo snel mogelijk de weg vrijmaken',
      option_c: 'Doorrijden zodat je niet in de weg zit',
      option_d: 'Inhalen en dan stoppen',
      correct_option: 'B',
      explanation: 'Hulpdiensten met sirene en zwaailicht hebben altijd absolute voorrang. Je dient zo snel mogelijk en zo veilig mogelijk de weg vrij te maken.',
    },
    {
      question_text: 'Wat is de maximumsnelheid binnen de bebouwde kom, tenzij anders aangegeven?',
      option_a: '30 km/u',
      option_b: '60 km/u',
      option_c: '70 km/u',
      option_d: '50 km/u',
      correct_option: 'D',
      explanation: 'Binnen de bebouwde kom geldt standaard 50 km/u. In woonwijken of schoolzones kan dit verlaagd zijn naar 30 km/u via een bord.',
    },
    {
      question_text: 'Je nadert een kruispunt zonder borden. Van rechts nadert een fietser. Wie heeft voorrang?',
      option_a: 'Jij, want je rijdt op de hoofdweg',
      option_b: 'De fietser, want rechts heeft voorrang',
      option_c: 'Jij, want motorvoertuigen hebben altijd voorrang op fietsers',
      option_d: 'Dit wordt bepaald door wie het eerst aankomt',
      correct_option: 'B',
      explanation: 'Op een ongeregeld kruispunt geldt de regel: rechts heeft voorrang. De fietser van rechts heeft dus voorrang, ongeacht of hij op een fietspad rijdt.',
    },
  ],
  voertuigkennis: [
    {
      question_text: 'Wat is de minimale profieldiepte van een autoband in Nederland?',
      option_a: '3 mm',
      option_b: '2 mm',
      option_c: '1,6 mm',
      option_d: '4 mm',
      correct_option: 'C',
      explanation: 'De wettelijke minimale profieldiepte in Nederland is 1,6 mm. Echter, voor optimale veiligheid, met name bij regen, wordt aanbevolen om banden te vervangen bij 3 mm.',
    },
    {
      question_text: 'Wat doet het ABS-systeem in een auto?',
      option_a: 'Het vergrendelt de wielen bij noodremmen voor maximale remkracht',
      option_b: 'Het voorkomt dat de wielen blokkeren bij hard remmen',
      option_c: 'Het verdeelt het remvermogen gelijkmatig over alle wielen',
      option_d: 'Het activeert automatisch de handrem bij stilstand',
      correct_option: 'B',
      explanation: 'ABS (Anti-lock Braking System) voorkomt dat de wielen blokkeren bij hard remmen. Hierdoor behoudt de bestuurder de mogelijkheid om te sturen, zelfs bij noodremmen.',
    },
    {
      question_text: 'Wanneer moet je de bandenspanning controleren?',
      option_a: 'Altijd direct na het rijden, wanneer de banden warm zijn',
      option_b: 'Altijd op koude banden, voor het rijden',
      option_c: 'Het maakt niet uit, warme en koude banden geven hetzelfde resultaat',
      option_d: 'Alleen bij het jaarlijkse onderhoud',
      correct_option: 'B',
      explanation: 'Bandenspanning moet altijd worden gemeten op koude banden (auto heeft minstens 3 uur stilgestaan). Warme banden hebben een hogere druk door uitzetting van de lucht.',
    },
    {
      question_text: 'Welk signaal wijst op een probleem met de remmen?',
      option_a: 'De auto accelereert trager dan normaal',
      option_b: 'De auto trekt naar één kant bij het remmen',
      option_c: 'Het brandstofverbruik neemt toe',
      option_d: 'De motor draait onregelmatig',
      correct_option: 'B',
      explanation: 'Als de auto naar één kant trekt bij het remmen, kan dit wijzen op een defecte remklauwen, ongelijke remvloeistofdruk of versleten remblokken aan één kant.',
    },
  ],
  gevaarherkenning: [
    {
      question_text: 'Je rijdt door een woonwijk. Wat is een veelvoorkomend gevaar?',
      option_a: 'Snelheidsverschillen tussen voertuigen',
      option_b: 'Kinderen die onverwacht de straat op rennen',
      option_c: 'Grote vrachtwagens die door de wijk rijden',
      option_d: 'Slecht verlichte wegen',
      correct_option: 'B',
      explanation: 'In woonwijken is de kans groot dat kinderen onverwacht tussen geparkeerde auto\'s vandaan rennen. Je moet altijd langzaam rijden en goed opletten bij geparkeerde voertuigen.',
    },
    {
      question_text: 'Hoe vaak moet je in de spiegels kijken tijdens het rijden?',
      option_a: 'Elke 30 seconden',
      option_b: 'Alleen bij het invoegen of afslaan',
      option_c: 'Elke 5 tot 8 seconden',
      option_d: 'Alleen als je iets achter je hoort',
      correct_option: 'C',
      explanation: 'Professionele rijinstructies bevelen aan elke 5 tot 8 seconden in de spiegels te kijken. Dit zorgt ervoor dat je altijd een actueel beeld hebt van je omgeving.',
    },
    {
      question_text: 'Wat is een belangrijk principe van de COAST-methode?',
      option_a: 'Altijd 10 km/u onder de maximumsnelheid rijden',
      option_b: 'Anticiperen op wat andere weggebruikers kunnen doen',
      option_c: 'Nooit harder remmen dan nodig is',
      option_d: 'De rechterbaan altijd vrij houden voor noodgevallen',
      correct_option: 'B',
      explanation: 'De A in COAST staat voor Anticiperen. Dit betekent dat je probeert te voorspellen wat andere weggebruikers gaan doen, zodat je tijdig kunt reageren.',
    },
    {
      question_text: 'Hoeveel zijdelingse afstand moet je minimaal houden bij het inhalen van een fietser?',
      option_a: '0,5 meter',
      option_b: '1 meter',
      option_c: '2 meter',
      option_d: 'Zo dicht mogelijk om verkeer niet te hinderen',
      correct_option: 'B',
      explanation: 'Bij het inhalen van een fietser dien je minimaal 1 meter afstand te houden. Dit biedt de fietser ruimte om uit te wijken voor obstakels zonder in gevaar te komen.',
    },
    {
      question_text: 'Waarom is een vrachtwagen extra gevaarlijk bij een rechtsaf-bocht?',
      option_a: 'Vrachtwagens rijden altijd te snel door bochten',
      option_b: 'De grote dode hoek rechts maakt fietsers en voetgangers onzichtbaar',
      option_c: 'Vrachtwagens mogen de middenberm gebruiken bij afslaan',
      option_d: 'De stuurinrichting werkt anders dan bij personenauto\'s',
      correct_option: 'B',
      explanation: 'Vrachtwagens hebben een grote dode hoek aan de rechterzijde. Bij een rechtsaf-bocht kunnen fietsers en voetgangers volledig onzichtbaar zijn voor de chauffeur, wat leidt tot ernstige ongevallen.',
    },
  ],
  'lesgevende-vaardigheden': [
    {
      question_text: 'In welke fase bevindt een leerling zich die een handeling correct uitvoert, maar er sterk bij nadenkt?',
      option_a: 'Onbewust onbekwaam',
      option_b: 'Bewust onbekwaam',
      option_c: 'Bewust bekwaam',
      option_d: 'Onbewust bekwaam',
      correct_option: 'C',
      explanation: 'Bewust bekwaam betekent dat de leerling de handeling correct uitvoert, maar er bewust aandacht aan moet besteden. De automatisering moet nog volledig ontwikkeld worden.',
    },
    {
      question_text: 'Wat is de "sandwichmethode" bij het geven van feedback?',
      option_a: 'Eerst negatief, dan positief, dan negatief',
      option_b: 'Eerst positief, dan verbeterpunt, dan positief',
      option_c: 'Alleen positieve feedback geven',
      option_d: 'Feedback geven na elke rijminuut',
      correct_option: 'B',
      explanation: 'De sandwichmethode begint met een positief punt, noemt dan het verbeterpunt, en sluit af met een positieve opmerking. Dit maakt feedback minder bedreigend en motiverend.',
    },
    {
      question_text: 'Hoe pas je je instructiestijl aan bij een gevorderde leerling?',
      option_a: 'Meer sturen en meer instructies geven',
      option_b: 'Dezelfde hoeveelheid sturing als bij beginners',
      option_c: 'Minder sturing, meer zelfstandigheid stimuleren',
      option_d: 'Alleen ingrijpen bij grote fouten',
      correct_option: 'C',
      explanation: 'Naarmate een leerling vordert, geef je steeds minder sturing. Je stimuleert zelfredzaamheid en reflectie, zodat de leerling zelfstandig kan rijden.',
    },
    {
      question_text: 'Wat is het doel van een evaluatiemoment aan het einde van een rijles?',
      option_a: 'De instructeur beoordeelt de leerling en geeft een cijfer',
      option_b: 'De leerling reflecteert op zijn prestaties en bespreekt verbeterpunten',
      option_c: 'De leerling plant zelfstandig de volgende les',
      option_d: 'De instructeur bepaalt of de leerling klaar is voor examen',
      correct_option: 'B',
      explanation: 'Het evaluatiemoment is bedoeld om de leerling te laten reflecteren op zijn eigen rijgedrag. Door open vragen te stellen stimuleert de instructeur zelfinzicht en eigenaarschap over het leerproces.',
    },
    {
      question_text: 'Welk signaal wijst op rijangst bij een leerling?',
      option_a: 'De leerling rijdt te snel en haalt veel in',
      option_b: 'De leerling klemt het stuur te hard vast en aarzelt bij invoegen',
      option_c: 'De leerling geeft zelf aan klaar te zijn voor examen',
      option_d: 'De leerling let goed op de spiegels',
      correct_option: 'B',
      explanation: 'Rijangst uit zich vaak in een gespannen lichaamshouding, te hard klemmen op het stuur en aarzelen bij situaties zoals invoegen of kruispunten. De instructeur moet dit herkennen en het moeilijkheidsniveau aanpassen.',
    },
  ],
  pedagogiek: [
    {
      question_text: 'Welke leertheorie beschrijft het leren door herhaling en positieve bekrachtiging?',
      option_a: 'Constructivisme',
      option_b: 'Cognitivisme',
      option_c: 'Behaviorisme',
      option_d: 'Ervaringsleren',
      correct_option: 'C',
      explanation: 'Het behaviorisme (Pavlov, Skinner) stelt dat gedrag wordt aangeleerd door herhaling en bekrachtiging. Positieve bekrachtiging (beloning) vergroot de kans dat gewenst gedrag herhaald wordt.',
    },
    {
      question_text: 'Wat zijn de 4 fasen van de ervaringscyclus van Kolb?',
      option_a: 'Observeren, Analyseren, Toepassen, Evalueren',
      option_b: 'Ervaren, Reflecteren, Conceptualiseren, Experimenteren',
      option_c: 'Leren, Begrijpen, Onthouden, Toepassen',
      option_d: 'Demonstreren, Imiteren, Oefenen, Beheersen',
      correct_option: 'B',
      explanation: 'Kolb\'s ervaringscyclus bestaat uit: Concreet Ervaren → Reflectief Observeren → Abstracte Conceptualisering → Actief Experimenteren. De cyclus herhaalt zich voortdurend.',
    },
    {
      question_text: 'Wat betekent "Onbewust Onbekwaam" in het leerproces?',
      option_a: 'De leerling kan de taak uitvoeren zonder erover na te denken',
      option_b: 'De leerling is zich bewust van zijn tekortkomingen',
      option_c: 'De leerling weet niet dat hij iets niet kan',
      option_d: 'De leerling voert de taak correct maar bewust uit',
      correct_option: 'C',
      explanation: 'In de fase "Onbewust Onbekwaam" heeft de leerling geen besef van zijn eigen onkunde. Hij weet niet wat hij niet weet. Dit is het begin van het leerproces.',
    },
    {
      question_text: 'Wat beschrijft de "zone van naaste ontwikkeling" van Vygotsky?',
      option_a: 'Taken die de leerling al volledig zelfstandig kan uitvoeren',
      option_b: 'Taken die de leerling met begeleiding kan uitvoeren, maar nog niet zelfstandig',
      option_c: 'Taken die volledig buiten het bereik van de leerling liggen',
      option_d: 'Het maximale niveau dat een leerling ooit kan bereiken',
      correct_option: 'B',
      explanation: 'De zone van naaste ontwikkeling is het gebied tussen wat een leerling zelfstandig kan en wat hij met hulp kan. Door in deze zone te werken stimuleer je maximale leergroei.',
    },
    {
      question_text: 'Wat is het verschil tussen intrinsieke en extrinsieke motivatie?',
      option_a: 'Intrinsieke motivatie komt van buiten, extrinsieke van binnenuit',
      option_b: 'Intrinsieke motivatie komt van binnenuit, extrinsieke van buiten (beloning, druk)',
      option_c: 'Beide soorten motivatie zijn hetzelfde in het leerproces',
      option_d: 'Extrinsieke motivatie is altijd effectiever dan intrinsieke',
      correct_option: 'B',
      explanation: 'Intrinsieke motivatie komt voort uit eigen interesse of plezier. Extrinsieke motivatie wordt aangedreven door externe factoren zoals een beloning of sociale druk. Intrinsieke motivatie leidt doorgaans tot duurzamer leren.',
    },
  ],
  wetgeving: [
    {
      question_text: 'Wat is de minimumleeftijd voor het rijexamen B in Nederland (zonder 2toDrive)?',
      option_a: '16 jaar',
      option_b: '17 jaar',
      option_c: '18 jaar',
      option_d: '21 jaar',
      correct_option: 'C',
      explanation: 'Zonder het 2toDrive-programma moet een leerling minimaal 18 jaar zijn om rijexamen te doen. Met 2toDrive mag een leerling al op 17-jarige leeftijd examen doen.',
    },
    {
      question_text: 'Welke organisatie verzorgt rijexamens in Nederland?',
      option_a: 'RDW (Rijksdienst voor het Wegverkeer)',
      option_b: 'ANWB',
      option_c: 'CBR (Centraal Bureau Rijvaardigheidsbewijzen)',
      option_d: 'Ministerie van Infrastructuur',
      correct_option: 'C',
      explanation: 'Het CBR (Centraal Bureau Rijvaardigheidsbewijzen) is de organisatie die verantwoordelijk is voor alle rijexamens in Nederland, zowel theorie- als praktijkexamens.',
    },
    {
      question_text: 'Welk certificaat heb je nodig om officieel rijlessen te mogen geven in Nederland?',
      option_a: 'ANWB-instructeurscertificaat',
      option_b: 'WRM-certificaat',
      option_c: 'CBR-docentenpas',
      option_d: 'Rijbewijscoach-diploma',
      correct_option: 'B',
      explanation: 'Om rijlessen te mogen geven heb je een WRM-certificaat nodig (Wet Rijonderricht Motorrijtuigen). Dit certificaat toont aan dat je bevoegd bent om motorrijtuigen te onderwijzen.',
    },
    {
      question_text: 'Wat is een vereiste voor het lesvoertuig van een rijschool?',
      option_a: 'Het voertuig moet nieuwer zijn dan 5 jaar',
      option_b: 'Het voertuig moet uitgerust zijn met dubbele bediening',
      option_c: 'Het voertuig moet een automatische versnellingsbak hebben',
      option_d: 'Het voertuig moet een gele kleur hebben',
      correct_option: 'B',
      explanation: 'Een lesvoertuig voor rijopleidingen moet zijn uitgerust met dubbele bediening (extra rempedaal en eventueel koppeling aan de instructeurszijde) voor de veiligheid.',
    },
  ],
};
