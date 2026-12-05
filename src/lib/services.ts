export type Service = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  includes: string[];
  goodFor: string[];
  shifts: string[];
  faqs: { q: string; a: string }[];
  /** Roles a job seeker can pick that map to this service */
  roles: string[];
};

export const services: Service[] = [
  {
    slug: "nursing-patient-care",
    name: "Nursing staff & patient care",
    short: "Trained nurses and patient caretakers for recovery at home after hospital, surgery or illness.",
    metaTitle: "Home Nursing & Patient Care in Mumbai",
    metaDescription:
      "Book trained home nurses and patient caretakers in Mumbai and Navi Mumbai. 12-hour and 24-hour shifts for post-surgery, post-hospital and long-term care.",
    intro:
      "Coming home from hospital is a relief, but the care still has to continue. We arrange trained nurses and patient caretakers who follow your doctor's plan at home, so your family can rest.",
    includes: [
      "Medicine reminders and giving medicines as prescribed",
      "Checking and recording BP, sugar, temperature and oxygen",
      "Wound dressing, catheter and feeding-tube care (nurses)",
      "Help with bathing, changing, toileting and moving",
      "Keeping the patient's room and bed clean",
      "Updating the family and doctor on any change",
    ],
    goodFor: [
      "Recovery after surgery or a hospital stay",
      "Stroke, paralysis or long-term illness",
      "Patients who need regular monitoring at home",
    ],
    shifts: ["12-hour day", "12-hour night", "24-hour live-in"],
    faqs: [
      {
        q: "What is the difference between a nurse and a patient caretaker?",
        a: "A nurse (GNM/ANM) handles medical tasks such as injections, dressings, IV and tube care. A caretaker helps with daily needs like bathing, feeding, moving and companionship. Tell us the patient's condition and we will suggest the right person.",
      },
      {
        q: "How soon can someone start?",
        a: "It depends on the role and your area. Call or WhatsApp us, especially for urgent requirements, and we will tell you the earliest start we can arrange.",
      },
    ],
    roles: ["Nurse (GNM / ANM)", "Patient caretaker / Ward attendant"],
  },
  {
    slug: "elderly-bedridden-care",
    name: "Elderly & bedridden patient care",
    short: "Patient, respectful caretakers for elderly parents and bedridden patients, day or night.",
    metaTitle: "Elderly Care & Bedridden Patient Care at Home in Mumbai",
    metaDescription:
      "Caretakers for elderly parents and bedridden patients at home in Mumbai and Navi Mumbai. Day, night and 24-hour live-in attendants.",
    intro:
      "Your parents deserve to age in their own home, with someone kind beside them. Our caretakers help with daily routines, keep them safe and give them company when you can't be there.",
    includes: [
      "Help with bathing, grooming, dressing and toileting",
      "Diaper changes and bedsore prevention for bedridden patients",
      "Turning and positioning, help with walking and exercises",
      "Feeding and preparing simple meals",
      "Medicine reminders and doctor visits",
      "Company, conversation and a watchful eye",
    ],
    goodFor: [
      "Elderly parents living alone or with working children",
      "Bedridden or limited-mobility patients",
      "Dementia, Parkinson's and age-related conditions",
    ],
    shifts: ["12-hour day", "12-hour night", "24-hour live-in"],
    faqs: [
      {
        q: "Can we get a male or female caretaker?",
        a: "Yes. Tell us your preference when you book and we will match accordingly.",
      },
      {
        q: "What if the caretaker is not the right fit?",
        a: "Let us know. We will talk to you, understand what is not working and arrange a replacement where needed.",
      },
    ],
    roles: ["Elderly caretaker", "Patient caretaker / Ward attendant"],
  },
  {
    slug: "baby-care-nanny",
    name: "Baby care & nanny services",
    short: "Japa maids, baby caretakers and nannies for newborns, infants and young children.",
    metaTitle: "Japa Maid, Baby Care & Nanny Services in Mumbai",
    metaDescription:
      "Experienced japa maids, baby caretakers and nannies in Mumbai and Navi Mumbai for newborn care, new mothers and young children.",
    intro:
      "The first months with a baby are precious and exhausting. Our baby caretakers and japa maids help with the baby and the new mother, so the whole family gets some sleep.",
    includes: [
      "Bathing, massage, burping and diaper changes",
      "Help with feeding and sterilising bottles",
      "Sleep routines and night support",
      "Care and massage for the new mother (japa maids)",
      "Washing baby clothes and keeping the nursery tidy",
      "Playing with and watching over young children",
    ],
    goodFor: [
      "Newborns and new mothers",
      "Working parents with infants or toddlers",
      "Twins or families who need an extra pair of hands",
    ],
    shifts: ["12-hour day", "12-hour night", "24-hour live-in"],
    faqs: [
      {
        q: "What is a japa maid?",
        a: "A japa maid looks after both the newborn and the mother in the weeks after delivery, including baby massage, bathing and traditional care for the mother.",
      },
      {
        q: "Do you provide nannies for older children?",
        a: "Yes. Tell us the child's age and routine and we will suggest a suitable nanny.",
      },
    ],
    roles: ["Japa maid / Baby caretaker", "Nanny"],
  },
  {
    slug: "maid-cook-domestic-help",
    name: "Maid, cook & domestic help",
    short: "Reliable maids, cooks and all-round domestic help, full-time or part-time.",
    metaTitle: "Maids, Cooks & Domestic Help in Mumbai",
    metaDescription:
      "Hire full-time or part-time maids, cooks and domestic helpers in Mumbai and Navi Mumbai. Live-in and daily options.",
    intro:
      "A clean home and a hot meal make every day easier. We find maids and cooks who fit your household, your routine and your kitchen.",
    includes: [
      "Sweeping, mopping, dusting and bathroom cleaning",
      "Washing utensils and clothes, ironing",
      "Cooking vegetarian or non-vegetarian meals to your taste",
      "Kitchen cleaning and grocery help",
      "Live-in all-rounders for complete household help",
    ],
    goodFor: [
      "Working couples and busy families",
      "Elderly people who need help around the house",
      "Homes that need a full-time live-in helper",
    ],
    shifts: ["Part-time (a few hours)", "Full-time day", "24-hour live-in"],
    faqs: [
      {
        q: "Can I get a cook who makes food from my region?",
        a: "Tell us the cuisine you prefer, such as Maharashtrian, Gujarati, North Indian or South Indian, and we will try to match a cook who knows it.",
      },
      {
        q: "Do you provide part-time maids?",
        a: "Yes, for a few hours a day depending on availability in your area.",
      },
    ],
    roles: ["House maid", "Cook", "All-rounder (live-in)"],
  },
  {
    slug: "home-lab-sample-collection",
    name: "Home lab sample collection",
    short: "Blood and other lab samples collected at home, without a trip to the lab.",
    metaTitle: "Home Lab Sample Collection in Mumbai",
    metaDescription:
      "Book blood test and lab sample collection at home in Mumbai and Navi Mumbai. Useful for elderly and bedridden patients.",
    intro:
      "Getting a bedridden or elderly patient to a lab is hard. Book a home visit and a trained phlebotomist will collect the sample at your home.",
    includes: [
      "Blood sample collection at home",
      "Urine and other samples as advised by your doctor",
      "Hygienic, single-use equipment",
      "Samples delivered to the lab for testing",
    ],
    goodFor: [
      "Elderly and bedridden patients",
      "Routine tests such as sugar, thyroid and CBC",
      "Families who want to avoid waiting at a lab",
    ],
    shifts: ["One-time visit"],
    faqs: [
      {
        q: "Do I need a doctor's prescription?",
        a: "For most tests a prescription is helpful. Share it when you book so we can confirm the tests.",
      },
      {
        q: "Where do I get the report?",
        a: "We will tell you how the report will be shared when you book.",
      },
    ],
    roles: ["Phlebotomist / Lab technician"],
  },
];

export const serviceNames = services.map((s) => s.name);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const allRoles = Array.from(new Set(services.flatMap((s) => s.roles)));

export const shiftOptions = [
  "12-hour day",
  "12-hour night",
  "24-hour live-in",
  "Part-time (a few hours)",
  "Full-time day",
  "One-time visit",
  "Not sure yet",
];

export const languageOptions = ["Hindi", "Marathi", "English", "Gujarati", "Bengali", "Malayalam", "Tamil", "Kannada", "Telugu", "Odia"];
