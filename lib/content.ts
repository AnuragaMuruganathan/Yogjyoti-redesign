// Single source for all copy, links and offering data used across the page.

const EXLY = "https://yogjyoti.exlyapp.com";

export const site = {
  name: "YogJyoti",
  teacher: "Jyoti Singh",
  tagline: "Yoga teacher | Wellness Coach",
  // Button label names the action; the greeting is the visitor's opening message.
  cta: "Chat on WhatsApp",
  whatsapp:
    "https://wa.me/919079976987?text=" +
    encodeURIComponent("Namaste! I'd like to know more about your yoga sessions."),
  phone: "+91 90799 76987",
  login: EXLY,
  experience: { value: "5+", label: "Years of Experience" },
  practices: ["Yoga", "Pranayama", "Breath work", "Meditation"],
};

export const hero = {
  headline: ["Move Deeper", "Live Lighter"],
  intro: "Yoga, pranayama and meditation for a calmer mind, stronger body and a more conscious life.",
};

export const social = {
  instagram: "https://www.instagram.com/yogjyoti_04/",
  instagramHandle: "@yogjyoti_04",
  linkedin: "https://www.linkedin.com/in/jyoti-singh-421bbb1b5",
  youtubeId: "aERZ_vnGGBg",
};

export const legal = {
  privacy: `${EXLY}/PrivacyPolicy`,
  terms: `${EXLY}/TermsAndConditions`,
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "offerings", label: "Offerings" },
  { id: "portfolio", label: "Portfolio" },
] as const;

export const about = {
  // Headline carries the hook; the italic half is the turn in the story.
  headline: ["Designer turned", "yoga teacher."],
  lead: "I’m Jyoti Singh, sharing yoga, breath work and meditation with students from all walks of life, one breath at a time.",
  // `story` wraps the place name into a sentence for the About narrative: [before, after].
  journey: [
    { place: "Jaipur", note: "Found yoga, certified, began teaching", story: ["Found yoga, trained and began teaching in", "."] },
    { place: "India", note: "Invited to teach retreats nationwide", story: ["Led retreats across", "."] },
    { place: "Philippines", note: "Pranayama for pro freedivers", story: ["Taught pranayama to pro freedivers in the", "."] },
    { place: "Bali", note: "Home base, teaching the world", story: ["Now teaching the world from", "."] },
  ],
  signoff: "Hari Aum",
};

export const philosophy = {
  // Split where the inline photo sits in the quote.
  lead: ["Practicing yoga is much more", "than just exercise."],
  rest: "It is a way to cultivate mindfulness, compassion, and self-awareness.",
};

export const sessionPack = {
  title: "Begin your yoga journey",
  meta: "One-on-one · Max 2 people",
  image: "/images/offer-three.webp",
  alt: "Jyoti in a balancing pose on river rocks",
};

export type Offering = {
  group: string;
  title: string;
  meta: string;
  price: number;
  sessions?: number;
  href: string;
  image: string;
  alt: string;
  /** object-position utility for the 4:3 card crop */
  focus?: string;
};

export const offerings: Offering[] = [
  {
    group: "One on One",
    title: "One-on-One Consult",
    meta: "60 mins · Personal consultation",
    price: 2000,
    href: `${EXLY}/08442f8d-51c8-4e80-b4e4-48d003e11d15`,
    image: "/images/gallery-1.webp",
    alt: "Jyoti in crow pose in a white studio",
    focus: "object-[50%_72%]",
  },
  {
    group: "Begin Your Yoga Journey",
    title: "1 Session",
    meta: "One-on-one · Max 2 people",
    price: 4000,
    sessions: 1,
    href: `${EXLY}/d753ebbf-9bcd-4e77-8298-f0a9a6062564`,
    image: "/images/gallery-1.webp",
    alt: "Jyoti in crow pose in a white studio",
    focus: "object-[50%_72%]",
  },
  {
    group: "Begin Your Yoga Journey",
    title: "3 Sessions",
    meta: "One-on-one · Max 2 people",
    price: 8150,
    sessions: 3,
    href: `${EXLY}/5922a088-70e2-4232-9da9-b38897704263`,
    image: "/images/offer-three.webp",
    alt: "Jyoti in a balancing pose on river rocks",
  },
  {
    group: "Begin Your Yoga Journey",
    title: "10 Sessions",
    meta: "One-on-one · Max 2 people",
    price: 28400,
    sessions: 10,
    href: `${EXLY}/43aa4c08-a9d2-401d-a206-5f689b247f5c`,
    image: "/images/offer-ten.webp",
    alt: "Jyoti in a backbend beneath a waterfall",
  },
  {
    group: "Life Coaching",
    title: "Life Coaching",
    meta: "Guidance beyond the mat",
    price: 10000,
    href: `${EXLY}/plan/23febe6b-30a7-43bf-8b49-fbfe765ca1fd`,
    image: "/images/offer-ten.webp",
    alt: "Jyoti in a backbend beneath a waterfall",
    focus: "object-[50%_45%]",
  },
];

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
