// Every text on the site, in Polish. The English version lives in en.ts
// and must have exactly the same structure (TypeScript checks this).

export const pl = {
  meta: {
    home: {
      title: 'Finansowa Bestie | O finansach w przystępnej formie',
      description:
        'Kasia, czyli Finansowa Bestie - edukatorka finansowa i prelegentka, która pomaga młodym kobietom nabrać pewności w sprawach pieniędzy.',
    },
    about: {
      title: 'O mnie | Finansowa Bestie',
      description:
        'Kasia, czyli Finansowa Bestie: inżynierka, była menedżerka w IT i absolwentka Finansów Osobistych w SGH, która prosto tłumaczy, jak działają pieniądze.',
    },
    talks: {
      title: 'Warsztaty i prelekcje | Finansowa Bestie',
      description:
        'Prelekcje i warsztaty z finansów osobistych dla kobiet: o podwyżkach i inflacji stylu życia, funduszu awaryjnym i pierwszych krokach w inwestowaniu.',
    },
  },

  nav: {
    label: 'Menu główne',
    home: 'Strona główna',
    about: 'O mnie',
    talks: 'Warsztaty i prelekcje',
    contact: 'Kontakt',
    language: 'Język strony',
  },

  footer: {
    name: 'Kasia · Finansowa Bestie',
    rights: '© 2026 Wszelkie prawa zastrzeżone.',
    disclaimerLead: 'To nie jest porada inwestycyjna,',
    disclaimerRest:
      'tylko moje doświadczenia i edukacja. Decyzje o inwestowaniu podejmuj samodzielnie i świadomie.',
  },

  contact: {
    button: 'Napisz do mnie',
    title: 'Porozmawiajmy',
    description:
      'Warsztaty, wystąpienia, panele czy współprace — napisz, co masz na myśli, a odezwę się do Ciebie.',
    successTitle: 'Dziękuję!',
    successText: 'Twoja wiadomość dotarła. Wkrótce się odezwę.',
    close: 'Zamknij',
    honeypot: 'Pozostaw puste',
    name: 'Imię i nazwisko',
    email: 'E-mail',
    organization: 'Organizacja',
    optional: '(opcjonalnie)',
    message: 'Wiadomość',
    error:
      'Nie udało się wysłać wiadomości. Twoje dane zostały w formularzu — spróbuj ponownie za chwilę.',
    sending: 'Wysyłanie…',
    send: 'Wyślij wiadomość',
  },

  home: {
    // 1. Obietnica
    eyebrow: 'Edukatorka finansowa · Prelegentka',
    title: 'O finansach w przystępnej formie',
    intro:
      'Pomagam młodym kobietom czuć się pewnie i spokojnie w sprawach pieniędzy. Tłumaczę pieniądze tak, jak zrobiłaby to starsza koleżanka, żebyś wiedziała, co robić z wypłatą, oszczędnościami i kolejną podwyżką.',
    invite: 'Zaproś mnie',
    toolsButton: 'Darmowe narzędzia',

    // 2. Dla kogo
    audienceTitle: 'Dla kogo jestem',
    audienceIntro:
      'Dla kobiet, które dobrze radzą sobie w pracy i w życiu, a w sprawach pieniędzy wolałyby wreszcie poczuć grunt pod nogami.',
    audience: [
      'Zarabiasz coraz więcej, a na koncie wcale tego nie widać.',
      'Odkładasz, ale nie wiesz, czy to wystarczy i co dalej z oszczędnościami.',
      'Inwestowanie brzmi dla Ciebie jak coś trudnego albo nie dla Ciebie.',
      'Chcesz mieć plan, a nie kolejne poczucie winy.',
    ],
    organizersLead: 'Dla organizatorek i organizatorów:',
    organizersText:
      'prowadzę prelekcje i warsztaty dla firm, uczelni, fundacji i kobiecych społeczności.',

    // 3. Korzyści
    benefitsTitle: 'Co zyskujesz',
    benefits: [
      {
        title: 'Zrozumienie zamiast żargonu',
        text: 'Wyjaśniam inflację, procent składany czy IKE na przykładach z codziennego życia. Bez wykresów, przy których się zasypia.',
      },
      {
        title: 'Plan zamiast notatek',
        text: 'Po moich zajęciach wychodzisz z konkretem: wyliczoną poduszką bezpieczeństwa, ustawionym przelewem albo listą pytań przed pierwszą inwestycją.',
      },
      {
        title: 'Spokój zamiast stresu',
        text: 'Rozmawiamy o pieniądzach w kobiecym gronie bez oceniania. Każda zaczyna z innego miejsca i każde miejsce jest dobre na start.',
      },
    ],

    // 4. O mnie w skrócie
    aboutTitle: 'Cześć, jestem Kasia',
    aboutText:
      'Od pierwszej pensji odkładałam pieniądze, a i tak trochę za późno zrozumiałam, że samo oszczędzanie nie wystarczy. Dziś chcę być osobą, której mi wtedy zabrakło.',
    aboutFacts: [
      'inżynierka z wykształcenia',
      'ponad 10 lat w IT, w korporacjach i start-upach',
      'studia podyplomowe z Finansów Osobistych w SGH (2026)',
      'prelegentka strefy Money Talks na Women in Tech Summit',
    ],
    readMoreAboutMe: 'Przeczytaj moją historię',

    // 5. Darmowe narzędzia
    toolsTitle: 'Darmowe narzędzia',
    toolsIntro:
      'Proste narzędzia, które pomogą Ci policzyć, zaplanować i zrozumieć. Wszystko liczy się w Twojej przeglądarce, a nikt poza Tobą nie widzi Twoich danych.',
    toolsSoon: 'Wkrótce',
    tools: [
      {
        title: 'Tracker poduszki bezpieczeństwa',
        text: 'Sprawdź, ile powinnaś mieć odłożone na czarną godzinę i ile Ci jeszcze brakuje.',
      },
      {
        title: 'Generator planu oszczędzania',
        text: 'Zamień cel, np. wakacje albo wkład własny, w kwotę do odkładania co miesiąc.',
      },
      {
        title: 'Mini-słownik finansowy',
        text: 'ETF, IKZE, dywersyfikacja wyjaśnione w jednym zdaniu.',
      },
    ],
    toolsDisclaimer: 'Materiał edukacyjny, nie doradztwo finansowe.',

    // 6. Opinie uczestniczek. Sekcja pojawia się na stronie dopiero,
    // gdy lista nie jest pusta. Dodawaj tylko prawdziwe opinie, za zgodą
    // autorki na publikację, np.:
    // { quote: 'Treść opinii', name: 'Anna', context: 'warsztat „Trzech muszkieterów”' },
    testimonialsTitle: 'Co mówią uczestniczki',
    testimonials: [] as { quote: string; name: string; context: string }[],

    // 7. Zaproszenie na prelekcję
    ctaTitle: 'Zaproś mnie na prelekcję lub warsztat',
    ctaText:
      'Organizujesz konferencję, dzień kobiet w firmie albo spotkanie dla studentek? Przygotuję wystąpienie dopasowane do Twojej publiczności, na scenie albo online.',
    ctaTopicsLabel: 'Tematy',
    ctaTopics: [
      'Zarabiasz więcej, a pieniędzy wcale nie przybywa?',
      'Trzech muszkieterów Twoich finansów',
      'Oszczędzam i co dalej?',
    ],
    ctaCustomLead: 'Nie widzisz tematu, którego szukasz?',
    ctaCustomText:
      'Przygotuję też nowy temat dopasowany do potrzeb Twojej grupy.',
    seeTopics: 'Zobacz tematy i FAQ',
  },

  about: {
    eyebrow: 'O mnie',
    title: 'Hej, jestem Kasia!',
    p1: 'Od pierwszej pensji odkładałam część zarobków, bo marzyłam o niezależności finansowej. Brzmi rozsądnie? Też tak myślałam. Trochę za późno zrozumiałam, że samo oszczędzanie nie wystarczy, nawet przy dobrych zarobkach. Bez przemyślanego inwestowania oszczędności po cichu zjada inflacja.',
    quote:
      'Dziś chcę być dla Ciebie osobą, której mi wtedy zabrakło: starszą koleżanką, która w prosty sposób tłumaczy, jak działają pieniądze, oszczędzanie i budowanie majątku.',
    p3: 'Z wykształcenia jestem inżynierką po Politechnice Wrocławskiej. Ponad 10 lat temu przebranżowiłam się do IT, gdzie budowałam zespoły i prowadziłam projekty. Najchętniej pracowałam w start-upach, w których naprawdę można coś zmienić. W 2026 roku ukończyłam studia podyplomowe z Finansów Osobistych w SGH, a teraz zgłębiam temat nieruchomości, ich sprzedaży i najmu.',
    p4: 'Krok po kroku, przez lata i z kilkoma błędami po drodze, doszłam do etapu tzw. Barista FIRE. To moment, w którym mogę wybierać pracę, która ma dla mnie sens, a nie tylko taką, która płaci rachunki.',
    p5: 'Najlepiej czuję się na żywo, na szkoleniach i warsztatach 😊 Po godzinach czytam książki i planuję kolejne podróże.',
    welcome: 'Rozgość się!',
  },

  talks: {
    eyebrow: 'Warsztaty i prelekcje',
    titleStart: 'Finanse osobiste',
    titleEnd: 'prosto, konkretnie i bez żargonu.',
    introP1:
      'Uczę kobiety, jak działają pieniądze, oszczędzanie i budowanie majątku. Mówię o finansach jak starsza koleżanka, czyli przekazuję to, co sama chciałabym usłyszeć 10–15 lat temu.',
    introP2:
      'Po moich zajęciach uczestniczki wychodzą z planem do wdrożenia, a nie tylko z notatkami.',
    invite: 'Zaproś mnie',
    topicsTitle: 'Tematy',
    outcomesLabel: 'Uczestniczki wyniosą',
    topics: [
      {
        kind: 'Prelekcja',
        title: 'Zarabiasz więcej, a pieniędzy wcale nie przybywa?',
        text: 'Dlaczego wyższa pensja nie oznacza automatycznie zamożności i co zrobić, żeby podwyżki naprawdę pracowały na przyszłość.',
        details: [
          {
            label: 'Czas i format',
            value: '30–45 min + Q&A, stacjonarnie lub online',
          },
          {
            label: 'Dla kogo',
            value:
              'kobiety w IT i korporacjach, które dobrze zarabiają, ale nie widzą wzrostu majątku',
          },
          {
            label: 'Liczba osób',
            value: 'stacjonarnie 20–300+, online do 100+',
          },
        ],
        outcomes: [
          'zrozumienie, jak działa inflacja stylu życia',
          'prosty plan na każdą podwyżkę',
          'sposób na automatyzację oszczędzania',
        ],
      },
      {
        kind: 'Warsztat',
        title: 'Trzech muszkieterów Twoich finansów',
        text: 'Praktyczny warsztat o funduszu awaryjnym, poduszce bezpieczeństwa i funduszu celowym. Uczestniczki liczą na własnych liczbach, których nie muszą nikomu pokazywać.',
        details: [
          {
            label: 'Czas i format',
            value: '2–2,5 h, najlepiej stacjonarnie (możliwy online)',
          },
          {
            label: 'Dla kogo',
            value: 'początkujące, które chcą uporządkować finanse',
          },
          {
            label: 'Liczba osób',
            value: 'stacjonarnie 8–20 (maks. 25), online 8–15',
          },
        ],
        outcomes: [
          'wyliczoną wysokość funduszu awaryjnego i poduszki',
          'listę większych wydatków na rok z miesięczną kwotą do odkładania',
          'ustawiony przelew automatyczny',
        ],
      },
      {
        kind: 'Warsztat',
        title: 'Oszczędzam i co dalej? Jak nie dać się zjeść inflacji',
        text: 'Dla kobiet, które mają oszczędności, ale trzymają je na koncie, bo inwestowanie wydaje się trudne albo straszne.',
        details: [
          { label: 'Czas i format', value: '2 h, stacjonarnie lub online' },
          {
            label: 'Dla kogo',
            value:
              'osoby z oszczędnościami, które nie zaczęły jeszcze inwestować',
          },
          { label: 'Liczba osób', value: 'stacjonarnie 10–30, online do 50' },
        ],
        outcomes: [
          'zrozumienie inflacji i procentu składanego',
          'podstawowe pojęcia: ryzyko, horyzont, dywersyfikacja, koszty, IKE/IKZE',
          'listę pytań przed pierwszą inwestycją i PDF ze słowniczkiem',
        ],
      },
    ],
    combineLead: 'Tematy można łączyć,',
    combineRest:
      ' np. prelekcja na scenie głównej i warsztat dla mniejszej grupy tego samego dnia. Program dopasuję do Waszej publiczności i czasu. Treści mają charakter edukacyjny i nie są poradą inwestycyjną.',
    faqTitle: 'FAQ dla organizatorów',
    faq: [
      {
        q: 'Ile kosztuje prelekcja lub warsztat?',
        a: 'Wycena na zapytanie. Zależy od formatu, czasu trwania, liczby uczestniczek i tego, czy spotkanie odbywa się stacjonarnie, czy online. Napiszcie, co planujecie, a przygotuję ofertę.',
      },
      {
        q: 'Czy możesz dopasować temat do naszej publiczności?',
        a: 'Tak. Przed wydarzeniem robimy krótką rozmowę o Waszej grupie: kim są uczestniczki, na jakim są etapie i czego potrzebują. Na tej podstawie dopasowuję przykłady, długość i proporcje między teorią a praktyką. Tematy można też łączyć, np. prelekcja dla wszystkich i warsztat dla mniejszej grupy.',
      },
      {
        q: 'Jak wygląda współpraca i z jakim wyprzedzeniem rezerwować termin?',
        a: 'Najpierw ustalamy termin, format i szczegóły, potem dostajecie ofertę. Po jej akceptacji przesyłam bio, zdjęcie i opis wystąpienia do Waszej komunikacji. Przy warsztatach najlepiej odezwać się z co najmniej 4-tygodniowym wyprzedzeniem, żeby zdążyć przygotować materiały.',
      },
      {
        q: 'Czy prowadzisz zajęcia online i poza swoim miastem?',
        a: 'Tak. Każdy temat może odbyć się online, a warsztat „Trzech muszkieterów Twoich finansów” najlepiej działa na żywo. Przyjeżdżam też na wydarzenia w innych miastach; koszty dojazdu ustalamy w ramach wyceny.',
      },
      {
        q: 'Czy podczas zajęć polecasz konkretne inwestycje lub produkty finansowe?',
        a: 'Nie. Zajęcia mają charakter edukacyjny i nie są poradą inwestycyjną. Tłumaczę mechanizmy, pojęcia i nawyki, ale nie wskazuję konkretnych spółek, funduszy, kryptowalut ani instytucji finansowych.',
      },
      {
        q: 'Czego potrzebujesz od nas na miejscu i co dostaną uczestniczki?',
        a: 'Zwykle to rzutnik i mikrofon, a przy warsztatach stoliki do pracy i Wi-Fi. Szczegóły ustalamy przy wycenie. Uczestniczki warsztatów dostają karty pracy lub PDF z materiałami. Możliwość nagrywania wystąpienia ustalamy indywidualnie.',
      },
    ],
    ctaTitle: 'Porozmawiajmy o Twoim wydarzeniu',
    ctaText:
      'Napisz, co planujesz, a przygotuję propozycję dopasowaną do Twojej publiczności.',
  },

  errors: {
    notFoundTitle: 'Nie znaleziono strony',
    notFoundText:
      'Ta strona nie istnieje. Sprawdź adres lub wróć na stronę główną.',
    loadErrorTitle: 'Nie udało się załadować strony',
    loadErrorText: 'Spróbuj ponownie lub wróć na stronę główną.',
    retry: 'Spróbuj ponownie',
    home: 'Strona główna',
  },
}

export type Dictionary = typeof pl
