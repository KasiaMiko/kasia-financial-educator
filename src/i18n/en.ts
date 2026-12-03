import type { Dictionary } from './pl'

// English version of every text on the site. Same structure as pl.ts.

export const en: Dictionary = {
  meta: {
    home: {
      title: 'Finansowa Bestie | Personal finance made simple',
      description:
        'Kasia, aka Finansowa Bestie: a financial educator and speaker who helps young women feel confident about money.',
    },
    about: {
      title: 'About me | Finansowa Bestie',
      description:
        'Kasia, aka Finansowa Bestie: an engineer, former IT manager and Personal Finance graduate of SGH Warsaw School of Economics who explains money in plain language.',
    },
    talks: {
      title: 'Workshops and talks | Finansowa Bestie',
      description:
        'Personal finance talks and workshops for women: pay rises and lifestyle inflation, emergency funds and first steps in investing.',
    },
  },

  nav: {
    label: 'Main menu',
    home: 'Home',
    about: 'About me',
    talks: 'Workshops and talks',
    contact: 'Contact',
    language: 'Site language',
  },

  footer: {
    name: 'Kasia · Finansowa Bestie',
    rights: '© 2026 All rights reserved.',
    disclaimerLead: 'This is not investment advice,',
    disclaimerRest:
      'just my own experience and education. Make your investment decisions independently and with full awareness.',
  },

  contact: {
    button: 'Get in touch',
    title: "Let's talk",
    description:
      "Workshops, talks, panels or collaborations — tell me what you have in mind and I'll get back to you.",
    successTitle: 'Thank you!',
    successText: "Your message has arrived. I'll be in touch soon.",
    close: 'Close',
    honeypot: 'Leave this empty',
    name: 'Full name',
    email: 'Email',
    organization: 'Organisation',
    optional: '(optional)',
    message: 'Message',
    error:
      "Your message couldn't be sent. Your details are still in the form — please try again in a moment.",
    sending: 'Sending…',
    send: 'Send message',
  },

  home: {
    eyebrow: 'Financial educator · Speaker',
    title: 'Personal finance made simple',
    intro:
      'I help young women feel confident and calm about money. I explain money the way an older friend would, so you know what to do with your salary, your savings and your next pay rise.',
    invite: 'Invite me',
    toolsButton: 'Free tools',

    audienceTitle: "Who I'm for",
    audienceIntro:
      'For women who are doing well at work and in life, but would finally like to feel on solid ground when it comes to money.',
    audience: [
      "You're earning more and more, but your bank account doesn't show it.",
      "You're saving, but you don't know if it's enough or what to do next with your savings.",
      'Investing sounds difficult to you, or like something that isn’t for you.',
      'You want a plan, not another dose of guilt.',
    ],
    organizersLead: 'For event organisers:',
    organizersText:
      'I run talks and workshops for companies, universities, foundations and women’s communities.',

    benefitsTitle: 'What you get',
    benefits: [
      {
        title: 'Understanding instead of jargon',
        text: 'I explain inflation, compound interest and retirement accounts with everyday examples. No charts that put you to sleep.',
      },
      {
        title: 'A plan instead of notes',
        text: 'You leave my sessions with something concrete: a calculated safety cushion, an automatic transfer set up, or a list of questions to ask before your first investment.',
      },
      {
        title: 'Calm instead of stress',
        text: 'We talk about money among women, without judgement. Everyone starts from a different place, and every place is a good place to start.',
      },
    ],

    aboutTitle: "Hi, I'm Kasia",
    aboutText:
      "I set money aside from my very first paycheck, and still realised a little too late that saving alone isn't enough. Today I want to be the person I was missing back then.",
    aboutFacts: [
      'an engineer by training',
      'more than 10 years in IT, in corporations and start-ups',
      'postgraduate studies in Personal Finance at SGH Warsaw School of Economics (2026)',
      'speaker in the Money Talks zone at Women in Tech Summit',
    ],
    readMoreAboutMe: 'Read my story',

    toolsTitle: 'Free tools',
    toolsIntro:
      'Simple tools to help you calculate, plan and understand. Everything is calculated in your browser, and nobody but you sees your data.',
    toolsSoon: 'Coming soon',
    tools: [
      {
        title: 'Safety cushion tracker',
        text: 'See how much you should have set aside for a rainy day and how much you still need.',
      },
      {
        title: 'Savings plan generator',
        text: 'Turn a goal, like a holiday or a down payment, into a monthly amount to set aside.',
      },
      {
        title: 'Mini money glossary',
        text: 'ETFs, retirement accounts and diversification explained in one sentence each.',
      },
    ],
    toolsDisclaimer: 'Educational material, not financial advice.',

    testimonialsTitle: 'What participants say',
    testimonials: [],

    ctaTitle: 'Invite me to give a talk or workshop',
    ctaText:
      "Organising a conference, a women's day at your company or a meet-up for students? I'll prepare a session tailored to your audience, on stage or online.",
    ctaTopicsLabel: 'Topics',
    ctaTopics: [
      "Earning more, but your money isn't growing?",
      'The Three Musketeers of Your Finances',
      "I'm saving — now what?",
    ],
    ctaCustomLead: "Don't see the topic you're looking for?",
    ctaCustomText:
      "I can also prepare a new topic tailored to your group's needs.",
    seeTopics: 'See topics and FAQ',
  },

  about: {
    eyebrow: 'About me',
    title: "Hi, I'm Kasia!",
    p1: "Ever since my first paycheck, I set aside part of my earnings because I dreamed of financial independence. Sounds sensible? I thought so too. A little too late, I realised that saving alone isn't enough, even with a good salary. Without thoughtful investing, inflation quietly eats away at your savings.",
    quote:
      'Today I want to be the person I was missing back then: an older friend who explains in simple terms how money, saving and building wealth work.',
    p3: "I'm an engineer by training, a graduate of Wrocław University of Science and Technology. More than 10 years ago I switched careers to IT, where I built teams and led projects. I liked working at start-ups best, where you can really make a difference. In 2026 I completed postgraduate studies in Personal Finance at SGH Warsaw School of Economics, and now I'm exploring real estate, including selling and renting property.",
    p4: "Step by step, over the years and with a few mistakes along the way, I reached the stage known as Barista FIRE. It's the point where I can choose work that means something to me, not just work that pays the bills.",
    p5: "I'm happiest live, at trainings and workshops 😊 After hours I read books and plan my next trips.",
    welcome: 'Make yourself at home!',
  },

  talks: {
    eyebrow: 'Workshops and talks',
    titleStart: 'Personal finance',
    titleEnd: 'simple, practical and jargon-free.',
    introP1:
      'I teach women how money, saving and building wealth work. I talk about finances like an older friend, sharing what I wish someone had told me 10–15 years ago.',
    introP2:
      'After my sessions, participants leave with a plan they can put into action, not just a page of notes.',
    invite: 'Invite me',
    topicsTitle: 'Topics',
    outcomesLabel: 'Participants leave with',
    topics: [
      {
        kind: 'Talk',
        title: "Earning more, but your money isn't growing?",
        text: "Why a higher salary doesn't automatically make you wealthier, and what to do so that pay rises actually work for your future.",
        details: [
          {
            label: 'Duration and format',
            value: '30–45 min + Q&A, in person or online',
          },
          {
            label: "Who it's for",
            value:
              "women in IT and corporate jobs who earn well but don't see their wealth growing",
          },
          {
            label: 'Group size',
            value: 'in person 20–300+, online up to 100+',
          },
        ],
        outcomes: [
          'an understanding of lifestyle inflation',
          'a simple plan for every pay rise',
          'a way to automate saving',
        ],
      },
      {
        kind: 'Workshop',
        title: 'The Three Musketeers of Your Finances',
        text: 'A hands-on workshop about the emergency fund, the safety cushion and sinking funds. Participants work with their own numbers, which they never have to show anyone.',
        details: [
          {
            label: 'Duration and format',
            value: '2–2.5 h, ideally in person (online possible)',
          },
          {
            label: "Who it's for",
            value: 'beginners who want to get their finances in order',
          },
          {
            label: 'Group size',
            value: 'in person 8–20 (max. 25), online 8–15',
          },
        ],
        outcomes: [
          'a calculated target for their emergency fund and safety cushion',
          'a list of larger expenses for the year with a monthly amount to set aside',
          'an automatic transfer set up',
        ],
      },
      {
        kind: 'Workshop',
        title:
          "I'm saving — now what? How not to let inflation eat your savings",
        text: 'For women who have savings but keep them in a bank account because investing seems difficult or scary.',
        details: [
          { label: 'Duration and format', value: '2 h, in person or online' },
          {
            label: "Who it's for",
            value: "people with savings who haven't started investing yet",
          },
          { label: 'Group size', value: 'in person 10–30, online up to 50' },
        ],
        outcomes: [
          'an understanding of inflation and compound interest',
          'key concepts: risk, time horizon, diversification, costs, and IKE/IKZE (Polish tax-advantaged retirement accounts)',
          'a list of questions to ask before your first investment, plus a PDF glossary',
        ],
      },
    ],
    combineLead: 'Topics can be combined,',
    combineRest:
      " for example a talk on the main stage and a workshop for a smaller group on the same day. I'll tailor the programme to your audience and schedule. All content is educational and is not investment advice.",
    faqTitle: 'FAQ for organisers',
    faq: [
      {
        q: 'How much does a talk or workshop cost?',
        a: "Pricing is on request. It depends on the format, length, number of participants and whether the session is in person or online. Tell me what you're planning and I'll prepare an offer.",
      },
      {
        q: 'Can you tailor the topic to our audience?',
        a: 'Yes. Before the event we have a short call about your group: who the participants are, where they are on their journey and what they need. Based on that, I adjust the examples, the length and the balance between theory and practice. Topics can also be combined, for example a talk for everyone and a workshop for a smaller group.',
      },
      {
        q: 'How does working together look, and how far ahead should we book?',
        a: "First we agree on the date, format and details, and then you receive an offer. Once it's accepted, I send you a bio, a photo and a session description for your communications. For workshops, it's best to get in touch at least 4 weeks in advance so there's time to prepare the materials.",
      },
      {
        q: 'Do you run sessions online and outside your city?',
        a: 'Yes. Every topic can take place online, although the “Three Musketeers of Your Finances” workshop works best in person. I also travel to events in other cities; travel costs are included in the quote.',
      },
      {
        q: 'Do you recommend specific investments or financial products?',
        a: "No. The sessions are educational and are not investment advice. I explain mechanisms, concepts and habits, but I don't point to specific companies, funds, cryptocurrencies or financial institutions.",
      },
      {
        q: 'What do you need from us on site, and what do participants receive?',
        a: "Usually a projector and a microphone, plus worktables and Wi-Fi for workshops. We'll confirm the details when preparing the quote. Workshop participants receive worksheets or a PDF with materials. Recording the session can be arranged individually.",
      },
    ],
    ctaTitle: "Let's talk about your event",
    ctaText:
      "Tell me what you're planning and I'll prepare a proposal tailored to your audience.",
  },

  errors: {
    notFoundTitle: 'Page not found',
    notFoundText:
      "This page doesn't exist. Check the address or go back to the home page.",
    loadErrorTitle: "The page couldn't be loaded",
    loadErrorText: 'Try again or go back to the home page.',
    retry: 'Try again',
    home: 'Home page',
  },
}
