export type Language = 'en' | 'ny';

export const translations = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      pricing: 'Pricing',
      portfolio: 'Music',
      booking: 'Book Now',
    },
    hero: {
      headline: 'Turn Your Voice Into Art',
      subheadline: 'Professional recording, mixing, mastering, and artist development in Lilongwe.',
      ctaBook: 'Book Session',
      ctaWhatsApp: 'WhatsApp Us',
      ctaHear: 'Hear Our Sound',
      badges: {
        sound: 'Professional Sound',
        price: 'Affordable Sessions',
        beginner: 'Beginner Friendly',
        delivery: 'Fast Delivery',
      }
    },
    about: {
      title: 'Our Story',
      mission: 'At Y-C Recording Home Studio, we don\'t just record sound; we capture emotion. Our mission is to empower upcoming artists in Lilongwe and beyond by providing a high-end recording experience at a price that respects the hustle.',
      passion: 'Music is the heartbeat of Malawi. We are here to ensure that every voice, from the rawest beginner to the seasoned pro, sounds cinematic and world-class.',
      stats: {
        artists: 'Artists Recorded',
        songs: 'Songs Mixed',
        clients: 'Happy Clients',
        experience: 'Years Experience',
      }
    },
    services: {
      title: 'Our Services',
      subtitle: 'Premium production for every creative need.',
      list: [
        {
          id: 'recording',
          title: 'Recording Sessions',
          desc: 'High-fidelity vocal and instrument recording in a treated environment.'
        },
        {
          id: 'mixing',
          title: 'Mixing & Mastering',
          desc: 'Polishing your tracks to industry standards for that radio-ready punch.'
        },
        {
          id: 'writing',
          title: 'Song Writing Help',
          desc: 'Stuck on a verse? We help you craft lyrics that resonate.'
        },
        {
          id: 'vocal',
          title: 'Vocal Training',
          desc: 'Learn the techniques to control your voice and sing with power.'
        },
        {
          id: 'lessons',
          title: 'Music Production',
          desc: 'Master the art of FL Studio, Logic, or Cubase with our pros.'
        },
        {
          id: 'beats',
          title: 'Beat Production',
          desc: 'Custom beats tailored to your unique style—Afro, Trap, or Gospel.'
        },
        {
          id: 'branding',
          title: 'Artist Branding',
          desc: 'We help you build a professional image to match your sound.'
        },
        {
          id: 'art',
          title: 'Cover Art Design',
          desc: 'Visuals that tell your song\'s story before the first note plays.'
        }
      ],
      bookNow: 'Book This Service'
    },
    pricing: {
      title: 'Simple Premium Pricing',
      popular: 'Most Popular',
      currency: 'MK',
      plans: [
        { title: 'Full Session', price: '6,000', features: ['High Quality Recording', 'Raw Stems Provided', 'Basic Mixing'] },
        { title: 'Collaboration', price: '10,000', features: ['Multiple Artists', 'Extended Time', 'Pro Mixing & Mastering'] },
        { title: 'Quick Mini-Session', price: '4,500', features: ['30 Minutes', 'Quick Vocal Check', 'Budget Friendly'] },
        { title: 'Singing Lessons', price: '10,000', features: ['1 Hour Session', 'Technique Coaching', 'Vocal Exercises'] },
        { title: 'Producer Training', price: '20,000', features: ['Production Mastery', 'Software Setup', 'Project Feedback'] },
      ]
    },
    showcase: {
      title: 'The Sound of Y-C',
      categories: ['All', 'Afrobeat', 'Gospel', 'Emotional', 'Trap', 'Acoustic'],
      play: 'Play Demo',
      pause: 'Pause'
    },
    why: {
      title: 'Why Y-C?',
      points: [
        { title: 'Affordable Pricing', desc: 'Premium sound doesn\'t have to break your bank.' },
        { title: 'Professional Quality', desc: 'Industry-standard gear and acoustic treatment.' },
        { title: 'Friendly Environment', desc: 'A safe space to explore your creativity.' },
        { title: 'Fast Delivery', desc: 'No more waiting weeks for your mix.' },
        { title: 'Artist Support', desc: 'We grow when you grow.' },
        { title: 'Beginner Friendly', desc: 'No judgment—just good music and learning.' }
      ]
    },
    testimonials: {
      title: 'Artist Voices',
      list: [
        { name: 'Gift M.', text: 'This studio changed my sound completely. The quality is unreal!', rating: 5 },
        { name: 'Sarah T.', text: 'Best home studio experience in Lilongwe. Professional and fast.', rating: 5 },
        { name: 'Junior K.', text: 'They treated me like a real artist. I finally feel confident in my music.', rating: 5 }
      ]
    },
    booking: {
      title: 'Secure Your Spot',
      whatsapp: 'Book via WhatsApp',
      fields: {
        name: 'Full Name',
        artist: 'Artist Name',
        phone: 'Phone Number',
        service: 'Service Needed',
        date: 'Preferred Date',
        message: 'Your Message',
        submit: 'Confirm Booking'
      },
      success: 'Message sent! We will contact you shortly.'
    },
    faq: {
      title: 'Frequently Asked Questions',
      questions: [
        { q: 'How do I book?', a: 'You can book directly through this website form or hit the WhatsApp button for an instant response!' },
        { q: 'Do beginners record here?', a: 'Absolutely! We love working with new talent and providing guidance for your first time in front of the mic.' },
        { q: 'How long does mixing take?', a: 'Usually 2-3 business days depending on the complexity of the project.' },
        { q: 'Can I learn production?', a: 'Yes! We offer 1-on-1 production classes for FL Studio and other industry-standard software.' }
      ]
    },
    contact: {
      title: 'Visit Us',
      location: 'Area 23 Gologota, Lilongwe, Malawi',
      open: 'Open Daily: 8 AM - 9 PM'
    }
  },
  ny: {
    nav: {
      about: 'Zambiri',
      services: 'Ntchito Zathu',
      pricing: 'Mitengo',
      portfolio: 'Nyimbo',
      booking: 'Sungani Malo',
    },
    hero: {
      headline: 'Sinthani Mawu Anu Kukhala Nyimbo Yapadera',
      subheadline: 'Kojambulitsa nyimbo mwaluso, kusakaniza (mixing), komanso kuthandiza ojambula mu Lilongwe.',
      ctaBook: 'Sungani Malo',
      ctaWhatsApp: 'Lankhulani Nafe pa WhatsApp',
      ctaHear: 'Imvani Nyimbo Zathu',
      badges: {
        sound: 'Nyimbo Zapamwamba',
        price: 'Mitengo Yotsika',
        beginner: 'Olandira Achatsopano',
        delivery: 'Kutumiza Kwachangu',
      }
    },
    about: {
      title: 'Mbiri Yathu',
      mission: 'Ku Y-C Recording Home Studio, sitingojambula mawu chabe; timagwira mzimu wa nyimbo. Cholinga chathu ndikuthandiza ojambula omwe akubwera mu Lilongwe komanso kwina konse pokupatsani malo abwino ojambulitsa pamtengo woyenera.',
      passion: 'Nyimbo ndiye moyo wa Malawi. Tili pano kuti titsimikizire kuti mawu aliyense, kuyambira kwa oyamba kumene mpaka kwa akatswiri, amveke mwaluso komanso mofunika kwambiri.',
      stats: {
        artists: 'Ojambula Omwe Tajambula',
        songs: 'Nyimbo Zomwe Tasakaniza',
        clients: 'Makasitomala Osangalala',
        experience: 'Zaka Zakubasa',
      }
    },
    services: {
      title: 'Ntchito Zomwe Timagwira',
      subtitle: 'Zomwe timapanga ndizolimbitsa ojambula onse.',
      list: [
        {
          id: 'recording',
          title: 'Kojambula Nyimbo',
          desc: 'Kujambula mawu ndi zida za nyimbo mwaluso komanso mwaudongo.'
        },
        {
          id: 'mixing',
          title: 'Mixing & Mastering',
          desc: 'Kukonza nyimbo zanu kuti zizimveka bwino kurediyo komanso kulikonse.'
        },
        {
          id: 'writing',
          title: 'Kuthandiza Kulemba Nyimbo',
          desc: 'Kodi mukuvutika ndi mawu? Timakuthandizani kupanga mawu opatsa chidwi.'
        },
        {
          id: 'vocal',
          title: 'Kuphunzitsa Kuyimba',
          desc: 'Phunzirani njira zosiyanasiyana zosamalira mawu anu ndikuyimba mwamphamvu.'
        },
        {
          id: 'lessons',
          title: 'Phunziro la Nyimbo',
          desc: 'Dziwani luso la FL Studio kapena Cubase ndi akatswiri athu.'
        },
        {
          id: 'beats',
          title: 'Beat Production',
          desc: 'Ma beats opangidwa malinga ndi kalembedwe kanu—Afro, Trap, kapena Gospel.'
        },
        {
          id: 'branding',
          title: 'Artist Branding',
          desc: 'Timakuthandizani kupanga chithunzi cha katswiri monga momwe nyimbo zanu ziliri.'
        },
        {
          id: 'art',
          title: 'Cover Art Design',
          desc: 'Zithunzi zomwe zimalongosola nkhani ya nyimbo yanu isanayambe.'
        }
      ],
      bookNow: 'Sungani Malo a Ntchito Iyi'
    },
    pricing: {
      title: 'Mitengo Yathu Yoyenera',
      popular: 'Imene Imakondedwa Kwambiri',
      currency: 'MK',
      plans: [
        { title: 'Session Yonse', price: '6,000', features: ['Kujambula Kwapamwamba', 'Ma Stems Onse', 'Mixing Yoyamba'] },
        { title: 'Nyimbo Yao gulu', price: '10,000', features: ['Ojambula Angapo', 'Nthawi Yowonjezera', 'Pro Mixing & Mastering'] },
        { title: 'Half Session', price: '4,500', features: ['Mphindi 30', 'Kuyesa Mawu Kwachangu', 'Mtengo Woyenera'] },
        { title: 'Phunziro Lakuyimba', price: '10,000', features: ['Ola Limodzi', 'Kuphunzitsa Njira', 'Zochita za Mawu'] },
        { title: 'Phunziro la Production', price: '20,000', features: ['Luso la Production', 'Kukonza Software', 'Upangiri pa Project'] },
      ]
    },
    showcase: {
      title: 'Nyimbo za ku Y-C',
      categories: ['Zonse', 'Afrobeat', 'Gospel', 'Emotional', 'Trap', 'Acoustic'],
      play: 'Yambitsani Nyimbo',
      pause: 'Imitsani'
    },
    why: {
      title: 'N’chifukwa Chiyani Musankhe Y-C?',
      points: [
        { title: 'Mitengo Yotsika', desc: 'Nyimbo yabwino sikuti iyenera kukhala yokwera mtengo kwambiri.' },
        { title: 'Quality Yapamwamba', desc: 'Zida zamakono komanso malo abwino okhala.' },
        { title: 'Malo Omasuka', desc: 'Malo abwino komanso otetezeka ogwirira ntchito yanu.' },
        { title: 'Kutumiza Kwachangu', desc: 'Osadikira milungu ingapo kuti nyimbo yanu ikhale yokonzeka.' },
        { title: 'Thandizo kwa Ojambula', desc: 'Timasangalala inu mukatukuka.' },
        { title: 'Kulandira Oyamba', desc: 'Palibe kusekana—ndikungopanga nyimbo yabwino komanso kuphunzira.' }
      ]
    },
    testimonials: {
      title: 'Mawu a Ojambula',
      list: [
        { name: 'Gift M.', text: 'Studio iyi idasintha nyimbo zanga kotheratu. Maonekedwe ake ndi abwino kwambiri!', rating: 5 },
        { name: 'Sarah T.', text: 'Zinandisangalatsa kudzakhalapo ku Y-C. Ndi studio yabwino kwambiri mu Lilongwe.', rating: 5 },
        { name: 'Junior K.', text: 'Adanditenga ngati wojambula weniweni. Tsopano ndili ndi chidaliro pa nyimbo zanga.', rating: 5 }
      ]
    },
    booking: {
      title: 'Sungani Malo Anu',
      whatsapp: 'Sunganu kudzera pa WhatsApp',
      fields: {
        name: 'Dzina Lanu Lonse',
        artist: 'Dzina Lanu Losanja',
        phone: 'Nambala ya Foni',
        service: 'Ntchito Imene Mukufuna',
        date: 'Tsiku Limene Mungafune',
        message: 'Uthenga Wanu',
        submit: 'Tumizani'
      },
      success: 'Uthenga watumizidwa! Tikulumikizani posachedwa.'
    },
    faq: {
      title: 'Mafunso Omwe Amafunsidwa Kawirikawiri',
      questions: [
        { q: 'Kodi ndimasunga bwanji malo?', a: 'Mutha kusungitsa malowa kudzera pa fomu ya pa webusayiti ino kapena dinani batani la WhatsApp kuti mulumikizidwe nafe mwachangu!' },
        { q: 'Kodi oyamba kumene akhoza kujambula pano?', a: 'Inde! Timakonda kugwira ntchito ndi aluso atsopano komanso kukupatsirani upangiri nthawi yoyamba.' },
        { q: 'Mixing imatenga nthawi yayitali bwanji?', a: 'Nthawi zambiri masiku 2 mpaka 3 malinga ndi kukula kwa ntchitoyo.' },
        { q: 'Kodi nditha kuphunzira kupanga beats (production)?', a: 'Inde! Timapereka maphunziro a munthu ndi munthu pa FL Studio ndi ma software ena amakono.' }
      ]
    },
    contact: {
      title: 'Fikirani Nafe',
      location: 'Area 23 Gologota, Lilongwe, Malawi',
      open: 'Timatsegula Tsiku Lililonse: 8 AM - 9 PM'
    }
  }
};
