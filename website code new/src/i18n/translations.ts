export type Language = 'en' | 'nl' | 'ja';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      contact: 'Contact',
      getInTouch: 'Get in Touch',
    },
    hero: {
      tagline: 'Personal & Direct',
      subtitle: 'Custom websites, built with care.',
      description:
        'I design and build modern, high-performance websites tailored to your business. From brand-new builds to complete redesigns \u2014 personal service, clear communication, real results.',
      viewWork: 'View My Work',
      startProject: 'Start a Project',
    },
    portfolio: {
      label: 'Selected Work',
      heading: 'Portfolio',
      showcaseTag: 'Featured Project',
      showcaseDescription:
        'A modern website concept created to showcase how a ramen restaurant can attract more customers online. Designed with a clean layout, mobile-friendly experience, and strong visual presentation to highlight menu items, location, and brand identity. Perfect for businesses looking to improve trust, visibility, and customer engagement. The ramen shop featured in this sample website is fictional and created for demonstration purposes only.',
      visitSite: 'Visit Live Site',
    },
    contact: {
      label: "Let's Talk",
      heading: 'Get in Touch',
      description:
        "Ready to bring your business online? I'd love to hear about your ideas and how I can help. Send me a message, and I'll personally get back to you within 24 hours with the next steps.",
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Your Email',
      messagePlaceholder: 'Tell me about your project...',
      send: 'Send Message',
      sending: 'Sending...',
      sentTitle: 'Message Sent',
      sentMessage: "Thanks for reaching out! I'll get back to you soon.",
      sendAnother: 'Send another message',
      error: 'Something went wrong. Please try again.',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  nl: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      contact: 'Contact',
      getInTouch: 'Neem Contact Op',
    },
    hero: {
      tagline: 'Persoonlijk & Direct',
      subtitle: 'Websites op maat, met zorg gebouwd.',
      description:
        'Ik ontwerp en bouw moderne, high-performance websites op maat van jouw bedrijf. Van gloednieuwe websites tot complete redesigns \u2014 persoonlijke service, duidelijke communicatie, echte resultaten.',
      viewWork: 'Bekijk Mijn Werk',
      startProject: 'Start een Project',
    },
    portfolio: {
      label: 'Geselecteerd Werk',
      heading: 'Portfolio',
      showcaseTag: 'Uitgelicht Project',
      showcaseDescription:
        'Een modern websiteconcept dat laat zien hoe een ramenrestaurant meer klanten online kan aantrekken. Ontworpen met een strakke lay-out, mobielvriendelijke ervaring en sterke visuele presentatie om menu-items, locatie en merkidentiteit te benadrukken. Ideaal voor bedrijven die vertrouwen, zichtbaarheid en klantbetrokkenheid willen verbeteren. Het ramenrestaurant op deze voorbeeldwebsite is fictief en uitsluitend gemaakt voor demonstratiedoeleinden.',
      visitSite: 'Bekijk Live Site',
    },
    contact: {
      label: 'Laten We Praten',
      heading: 'Neem Contact Op',
      description:
        'Klaar om jouw visie tot leven te brengen? Ik hoor graag over je project. Stuur me een bericht en ik reageer binnen 24 uur.',
      namePlaceholder: 'Je Naam',
      emailPlaceholder: 'Je E-mail',
      messagePlaceholder: 'Vertel me over je project...',
      send: 'Verstuur Bericht',
      sending: 'Versturen...',
      sentTitle: 'Bericht Verzonden',
      sentMessage: 'Bedankt voor je bericht! Ik neem snel contact met je op.',
      sendAnother: 'Nog een bericht versturen',
      error: 'Er is iets misgegaan. Probeer het opnieuw.',
    },
    footer: {
      rights: 'Alle rechten voorbehouden.',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      portfolio: 'ポートフォリオ',
      contact: 'お問い合わせ',
      getInTouch: 'お問い合わせ',
    },
    hero: {
      tagline: 'パーソナル＆ダイレクト',
      subtitle: '丁寧に作る、オーダーメイドのウェブサイト。',
      description:
        'あなたのビジネスに合わせた、モダンで高性能なウェブサイトを設計・構築します。新規制作から完全リデザインまで \u2014 丁寧な対応、明確なコミュニケーション、確かな成果。',
      viewWork: '実績を見る',
      startProject: 'プロジェクトを始める',
    },
    portfolio: {
      label: '実績紹介',
      heading: 'ポートフォリオ',
      showcaseTag: '注目プロジェクト',
      showcaseDescription:
        'ラーメン店がオンラインでより多くの顧客を引き付ける方法を紹介するために作成されたモダンなウェブサイトコンセプト。クリーンなレイアウト、モバイルフレンドリーな体験、メニュー、所在地、ブランドアイデンティティを際立たせる力強いビジュアルプレゼンテーションが特徴です。信頼性、認知度、顧客エンゲージメントの向上を目指す企業に最適です。このサンプルサイトに掲載されているラーメン店は架空のものであり、デモンストレーション目的でのみ作成されています。',
      visitSite: 'ライブサイトを見る',
    },
    contact: {
      label: 'お話ししましょう',
      heading: 'お問い合わせ',
      description:
        'あなたのビジョンを形にしませんか？プロジェクトについてお聞かせください。24時間以内にご返信いたします。',
      namePlaceholder: 'お名前',
      emailPlaceholder: 'メールアドレス',
      messagePlaceholder: 'プロジェクトについて教えてください...',
      send: 'メッセージを送信',
      sending: '送信中...',
      sentTitle: '送信完了',
      sentMessage: 'お問い合わせありがとうございます！すぐにご返信いたします。',
      sendAnother: '別のメッセージを送る',
      error: 'エラーが発生しました。もう一度お試しください。',
    },
    footer: {
      rights: '全著作権所有。',
    },
  },
} as const;
