// ONE FILE TO EDIT. Replace files in /public/images/* (same names) or change paths/captions here.
// Missing files automatically show a labelled placeholder (see img() in components/Img.tsx).
const n = (c: number, f: (i: number) => string) => Array.from({ length: c }, (_, i) => f(i + 1));
const p = (i: number) => String(i).padStart(2, '0');
export const config = {
  name: 'Vanathiii', countdownStart: 3, countdownEnd: 1, countdownLabel: 'FOR VANATHIII',
  intro: 'wishing you a day filled with love, laughter, and all the happiness your heart can hold. May this year bring you endless joy and unforgettable memories. Happy Birthday!',
  openingBackground: '/images/backgrounds/opening-background.jpg',
  heroBackground: '/images/backgrounds/hero-bg.jpg',
  heroCircle: n(14, i => `/images/hero/hero-circle-${p(i)}.jpg`),   // orbit/loop photos (B&W until touched)
  heroRibbon: n(28, i => `/images/hero/hero-ribbon-${p(i)}.jpg`),   // ribbon photos
  heroStartsBW: false,
  polaroids: [ // 10 changeable polaroids: x,y in % of section; w in px (desktop); rot in deg; crop = CSS object-position
    ['', 54, 10, 175, 3], ['', 16, 40, 190, -5], ['', 44, 40, 190, 4], ['', 72, 40, 190, -4], ['', 79, 5, 165, 5],
    ['', 34, 46, 175, -3], ['', 8, 48, 170, -6], ['', 28, 14, 165, 4], ['', 43, 8, 170, -3], ['', 62, 56, 170, 5]
  ].map(([caption, x, y, w, rot], i) => ({ src: `/images/polaroids/polaroid-${p(i + 1)}.jpg`, caption: String(caption), x: Number(x), y: Number(y), w: Number(w), rot: Number(rot), crop: '50% 22%' })),
  opening: {
    question: 'Happy Birthday, do you want to open the message from Jayanth?',
    catSticker: '/images/backgrounds/cat-sticker.jpg',
    yesLabel: 'Yes ✨',
    noSteps: ['No 🙈', 'Are you sure? 🥺', 'Still no? 😿', 'Last chance 👀'],
    reactions: [
      '✨ SPECIAL DELIVERY',
      'Wait... did you just click No?! 🥺',
      'Please open it, a sweet surprise is waiting! 🎁',
      'Look at the button growing... 👀',
      'Okay, now you HAVE to open it! 💌'
    ],
    openLabel: 'Open 💌'
  },
  emailjs: {
    serviceId: 'service_ilmphkk',
    templateId: 'template_7d95zvk',
    publicKey: 'WgD8tA6xAjrcXMiqo'
  },
  birthdayWish: {
    heading: 'Make a Birthday Wish',
    sub: 'Tap each candle flame (or blow them all out) to unlock your birthday note.',
    cakeImage: '/images/backgrounds/birthday-cake.jpg',
    letterTitle: 'To Vanathiii,',
    letterBody: 'Thank you for every unfiltered moment and every memory we still talk about. No matter how many years pass, you will always be my favorite person to celebrate.',
    letterSign: '— From Your Best Frnd 💛'
  },
  gallery: [
    ...n(8, i => `/images/gallery/gallery-${p(i)}.jpg`),
    '/images/polaroids/polaroid-09.jpg'
  ],
  finale: {
    top: 'Wishing you the best day', title: 'Happy Birthday',
    message: "You came into my life so randomly, like the most unexpected thing—and now you've become such an important part of my life. To me, you are always my best friend, no matter what. Always stay with me and don't ever avoid me paaa—paavam naanu! Wishing you the happiest birthday filled with endless smiles, laughter, and everything your heart wishes for.",
    sign: '— From Your Best Frnd 💛',
    cutouts: n(4, i => `/images/backgrounds/finale-cutout-${p(i)}.jpg`)
  }, // cut-outs swept across
};
