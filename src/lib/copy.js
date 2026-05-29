// ─────────────────────────────────────────────────────────────────────────────
// COPY.JS — Źródło CAŁEGO widocznego tekstu dla landing page'a.
// Doc §7: Żadnego zahardkodowanego tekstu w komponentach. Jeśli jest na ekranie, jest tutaj.
// ─────────────────────────────────────────────────────────────────────────────

export const copy = {
  // ── SEO / METADATA (Czytane przez Layout.astro) ──────────────────────────────────
  metadata: {
    lang: 'pl',
    title: '150 przepisów na obłędne drinki w domu',
    description:
      'Przepisy na imprezowe drinki — proste składniki, błyskawiczne przygotowanie. Zaskocz znajomych, zaoszczędź na drogich barach i zostań gwiazdą wieczoru. Zawiera ekskluzywne bonusy.',
    canonical: 'https://150receitascopao.netlify.app',
    ogImage: '/og-cover.jpg',
    ogType: 'website',
    siteName: 'ŚWIAT DRINKÓW',
  },

  // ── 1. TIMER STICKY NAGŁÓWEK ────────────────────────────────────────────────
  timerBar: {
    icon: '⏰',
    label: 'Oferta wygasa za:',
    initialMinutes: 9,
    initialSeconds: 57,
  },

  // ── 2. HERO ───────────────────────────────────────────────────────────────
  hero: {
    tag: '🍋 Ekskluzywna Oferta',
    titleHighlight: '150 Przepisów na Wyborne Drinki',
    titleConnector: 'dla Twojej',
    titleHighlightGreen: 'Przyjemności',
    titleEnd: 'Nawet jeśli dopiero zaczynasz',
    deliveryLabel: 'Otrzymujesz natychmiastowy dostęp przez',
    deliveryChannels: [
      { label: 'WhatsApp', kind: 'whatsapp' },
      { label: 'E-mail', kind: 'email' },
    ],
    videoAlt: 'Prezentacja zestawu 150 przepisów na domowe drinki',
    ctaLabel: '✅ ODBIERAM MOJE PRZEPISY TERAZ',
    ctaSub: '🔒 100% bezpieczny zakup • Natychmiastowy dostęp',
  },

  // ── 3. KORZYŚCI ─────────────────────────────────────────────────────────
  benefits: {
    intro:
      'Przepisy stworzone dla maksymalnej frajdy — proste składniki, błyskawiczne przygotowanie,',
    introStrong: 'niesamowity smak i wygląd, którym rzucisz na kolana każdego gościa!',
    items: [
      'Przygotowywać każdego drinka bez żadnego barmańskiego doświadczenia',
      'Tworzyć magię w szklance bez profesjonalnego sprzętu i drogiej kuchni',
      'Delektować się sprawdzonymi przepisami z łatwodostępnych składników',
      'Zostać gwiazdą każdej domówki, grilla na działce czy spotkania z ekipą',
    ],
    ctaLabel: '🍹 ODBIERAM MOJE PRZEPISY TERAZ',
  },

  // ── 4. KARUZELA Z PRZEPISAMI ────────────────────────────────────────────────
  carousel: {
    title: '🍹 Zobacz zaledwie ułamek drinków, którymi',
    titleHighlight: 'będziesz się delektować ze znajomymi!',
    slides: [
      { caption: 'Słodki Pocałunek', alt: 'Drink Słodki Pocałunek' },
      {
        caption: 'Hiszpańskie Wino z Marakują',
        alt: 'Drink Hiszpańskie Wino z Marakują',
      },
      { caption: 'Kremowe MarakuBeats', alt: 'Drink Kremowe MarakuBeats' },
      { caption: 'Drink z cukierkami Halls', alt: 'Drink z cukierkami Halls' },
      { caption: 'Letnia Bryza', alt: 'Drink Letnia Bryza' },
      {
        caption: 'Caipirinha z Marakują i Kawą',
        alt: 'Drink Caipirinha z Marakują i Kawą',
      },
    ],
    prevLabel: 'Poprzedni slajd',
    nextLabel: 'Następny slajd',
    dotLabel: 'Do slajdu',
  },

  // ── 5. BONUSY ──────────────────────────────────────────────────────────────
  bonuses: {
    title: '🎁 I oczywiście, mamy dla Ciebie',
    titleHighlight: 'BONUSY!',
    items: [
      {
        tag: 'Bonus 1',
        title: '50 Przepisów na alkoholowe shoty i poncze',
        description: 'Idealne imprezowe trunki, które przygotujesz w mgnieniu oka i podzielisz się z całą ekipą.',
        alt: '50 Przepisów na alkoholowe shoty i poncze',
      },
      {
        tag: 'Bonus 2',
        title: 'Sprytna lista zakupów — jak nie przepłacać',
        description:
          'Dowiedz się, jakie dokładnie składniki kupić, by robić topowe drinki bez zostawiania majątku w drogich barach.',
        alt: 'Lista zakupów i kalkulator',
      },
      {
        tag: 'Bonus 3',
        title: '✅ Poradnik: Jak zorganizować idealny wieczór z drinkami',
        description: 'Gotowe pomysły krok po kroku, jak stworzyć niezapomniany klimat i zszokować swoich gości.',
        alt: 'Przewodnik po idealnej domówce',
      },
      {
        tag: 'Bonus 4',
        title: 'Lekcja wideo: Jak dekorować i podawać jak profesjonalista',
        description:
          'Poznaj sekrety pięknej prezentacji, która w kilka sekund zmienia zwykły napój w 5-gwiazdkowe arcydzieło.',
        alt: 'Lekcja wideo z dekoracji drinków',
      },
    ],
  },

  // ── 6. CENNIK ──────────────────────────────────────────────────────────────
  pricing: {
    sectionId: 'precos',
    title: 'Wybierz, jak chcesz dzisiaj zacząć:',
    complete: {
      badge: '⭐ Najczęściej wybierany',
      title: 'Pełen Pakiet: 150+ Przepisów na Drinki',
      descriptionLead: '150+ przepisów na niesamowite domowe drinki + wszystkie',
      descriptionStrong: 'ekskluzywne bonusy,',
      descriptionTail: 'abyś został najlepszym barmanem na każdej imprezie.',
      mockupAlt: 'Mockup Pełnego Pakietu ze 150 Przepisami',
      includesLabel: '🎁 Zawiera wszystkie bonusy:',
      items: [
        '150+ przepisów na drinki premium',
        'Lista tanich zamienników dla drogich alkoholi',
        'Poradnik sprytnego kupowania składników',
        'Przewodnik po idealnej domówce',
        'Lekcja wideo z profesjonalnej dekoracji',
      ],
      strikePrice: 'Zamiast 119 zł',
      price: '30 zł',
      priceNote: 'natychmiastowy dostęp',
      ctaLabel: '🛒 ZAMAWIAM PEŁEN PAKIET',
      footer: '✅ Natychmiastowy dostęp · E-mail + WhatsApp · 14 dni gwarancji',
    },
  },

  // ── 7. GWARANCJA ───────────────────────────────────────────────────────────
  guarantee: {
    icon: '🛡️',
    title: '14 dni pełnej gwarancji',
    description:
      'Jeśli z jakiegokolwiek powodu nie będziesz zachwycony, zwrócimy Ci kasę co do grosza. Bez zadawania pytań, bez niepotrzebnych nerwów.',
  },

  // ── 8. FAQ (Często zadawane pytania) ────────────────────────────────────────────────
  faq: {
    title: 'Często zadawane',
    titleHighlight: 'pytania:',
    items: [
      {
        q: 'Czy muszę mieć doświadczenie, żeby je zrobić?',
        a: 'Zdecydowanie nie! Przepisy są wytłumaczone tak prosto, że poradzi sobie z nimi każdy, nawet jeśli nigdy wcześniej nie mieszał drinków.',
      },
      {
        q: 'Czy potrzebuję drogich szejkerów i profesjonalnego sprzętu?',
        a: 'Nie ma takiej potrzeby. Wszystko przygotujesz w domu za pomocą zwykłych przyborów, które już masz w swojej kuchni.',
      },
      {
        q: 'Na jakie okazje pasują te drinki?',
        a: 'Na każdą! Od relaksu po ciężkim dniu pracy, przez romantyczną kolację, aż po grubą domówkę czy grilla ze znajomymi.',
      },
      {
        q: 'Czy składniki są drogie?',
        a: 'Nie. Z naszą sprytną listą zakupów nauczysz się, jak uzyskać smak premium, kupując łatwodostępne produkty w zwykłym supermarkecie.',
      },
      {
        q: 'Jak dostanę dostęp po zakupie?',
        a: 'Dostęp jest natychmiastowy! Gdy tylko płatność przejdzie, otrzymasz wszystko bezpośrednio na maila i WhatsAppa.',
      },
      {
        q: 'Czy mam gwarancję, jeśli mi się nie spodoba?',
        a: 'Pewnie! Masz okrągłe 14 dni pełnej gwarancji. Jeśli nie będziesz w 100% zadowolony, oddajemy całą kwotę.',
      },
    ],
  },

  // ── 9. PILNOŚĆ ──────────────────────────────────────────────────────────
  urgency: {
    text: '⏰ Nie odkładaj tego na później — weekend się zbliża, a wraz z nim kolejna nudna sobota. Zmień to już teraz!',
  },

  // ── 10. FINALNY CTA ─────────────────────────────────────────────────────────
  finalCta: {
    ctaLabel: '🍹 CHCĘ DOSTĘP DO 150 PRZEPISÓW JUŻ TERAZ',
    subText: '🔒 Natychmiastowy dostęp • 14 dni gwarancji • Bezpieczna płatność',
  },

  // ── 11. BEZPIECZEŃSTWO (odznaki) ────────────────────────────────────────────────
  security: {
    items: [
      { icon: '🔒', label: 'Ochrona SSL' },
      { icon: '💳', label: 'Bezpieczna płatność' },
      { icon: '📲', label: 'Natychmiastowy dostęp' },
    ],
  },

  // ── 12. STOPKA ────────────────────────────────────────────────────────────
  footer: {
    text: '© 2026 · ŚWIAT DRINKÓW · Wszelkie prawa zastrzeżone',
  },

  // ── A11Y / tekst pomocniczy ──
  a11y: {
    skipToContent: 'Przejdź do głównej treści',
  },
};