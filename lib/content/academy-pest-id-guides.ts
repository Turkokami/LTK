/**
 * academy-pest-id-guides.ts: field ID notes for individual Pest ID library groups
 * (/academy/pest-id/:group/).
 *
 * A guide hangs off ONE group entry in lib/content/pest-library.ts (PestGroup.guide) and the
 * group template renders it only when present. Each guide is written for its own group and
 * sourced to agencies and land-grant extension pages that were opened on `verifiedOn`. Never
 * reuse a guide's text on another group: that is the scaled boilerplate the template avoids.
 */

export interface PestIdGuideItem {
  name: string;
  body: string;
}

export interface PestIdGuideSection {
  heading: string;
  intro?: string;
  items?: PestIdGuideItem[];
  paragraphs?: string[];
}

export interface PestIdGuide {
  /** QuickAnswer H2: the target question, verbatim. */
  question: string;
  /** 40 to 60 words, standalone. */
  answer: string;
  /** One hard fact from a primary source, with the source named in the sentence. */
  fact: string;
  /** ISO date the sources were opened. */
  verifiedOn: string;
  sections: PestIdGuideSection[];
  related: { label: string; href: string }[];
  sources: { label: string; url: string }[];
}

/**
 * Flies, mosquitoes and ticks. Sources opened 2026-11-30. The stable fly "bites" line comes
 * from ACE Module 7 (lib/content/ace/study-guide.ts); everything else from the sources below.
 * Inference, stated as such in the copy: "keeps the container search close to home" follows
 * from CDC's "only fly a few blocks", not from a CDC sentence.
 */
export const FLIES_MOSQUITOES_TICKS_GUIDE: PestIdGuide = {
  question: 'How do you identify flies, mosquitoes and ticks on a service call?',
  answer:
    'Small indoor flies point to a breeding source: fermenting food for fruit flies, drain film for drain flies, wet potting soil for fungus gnats. Aedes aegypti and Aedes albopictus breed in small containers and bite by day; Culex raft their eggs on standing water and bite from dusk to dawn. Ticks key out on mouthparts and markings.',
  fact: 'CDC: Aedes eggs laid on the inner walls of water-holding containers, above the waterline, can survive drying out for up to 8 months.',
  verifiedOn: '2026-11-30',
  sections: [
    {
      heading: 'Small flies indoors: the larvae tell you where to look',
      intro:
        'Texas A&M AgriLife’s indoor fly guide is blunt: insecticides alone are rarely successful against indoor fly infestations, and control works best when the breeding sites in the structure are found and eliminated. The ID tells you where to look.',
      items: [
        {
          name: 'Fruit flies',
          body: 'About 1/8 inch and stout, usually red-eyed, with a feathery bristle on the antenna. They breed in overripe fruit, wet trash can bottoms, spilled syrups and drinks, and other moist fermenting matter. Dark-eyed fruit flies breed in drains more often.',
        },
        {
          name: 'Phorid flies',
          body: 'About 1/8 inch, humpbacked, tan to black, with enlarged hind femurs and dark veins along the front edge of the wing. They tend to run and stop rather than fly. Larvae live in moist decaying plant and animal matter: drain pipes, garbage, wet potting soil, carcasses, and soil soaked by a leaking sewer line.',
        },
        {
          name: 'Drain (moth) flies',
          body: 'From 1/16 to 1/5 inch, grayish to black and covered in hair, with the wings held flat or roof-like at rest. They usually fly only a few feet at a time. Larvae feed on the thin microbial film inside sink and floor drains, condensate pans and wet cracks.',
        },
        {
          name: 'Fungus gnats',
          body: 'From 1/16 to 1/8 inch, mosquito-like, with long legs and bead-like antennae. They do not bite. The legless white larvae have shiny black heads and feed on roots and fungi in moist potting soil.',
        },
      ],
    },
    {
      heading: 'Filth flies: what the adult says about the source',
      items: [
        {
          name: 'House fly',
          body: 'Under 3/8 inch with four dark stripes down the back of the thorax. Eggs go into warm, moist organic material such as manure, garbage and lawn clippings, and in summer it can go from egg to adult in as little as 7 days. It rarely breeds indoors; house flies inside usually came through an open door or a poor screen.',
        },
        {
          name: 'Stable fly',
          body: 'Looks like a house fly, but a bayonet-like proboscis sticks out from the front of the head, the four stripes are missing, and it bites. It breeds in piles of moist, decaying plant material such as grass clippings, hay and silage, and at ideal temperatures can go from egg to adult in 12 days.',
        },
        {
          name: 'Blow flies',
          body: 'Shiny metallic green or blue, 1/4 to 7/16 inch. In town they breed mostly in human food waste, and piled-up pet waste can produce them too. Maggots indoors usually mean a dead animal somewhere in the structure.',
        },
        {
          name: 'Flesh flies',
          body: 'Bigger, 3/8 to 5/8 inch, gray with black stripes on the thorax, and some species have a red or pink tip on the abdomen. They breed in carrion, such as an animal that died in an attic, a chimney or a wall.',
        },
      ],
    },
    {
      heading: 'Mosquitoes: read the water',
      paragraphs: [
        'Aedes aegypti and Aedes albopictus are small black mosquitoes with white stripes on the back and legs, and the females bite during the day, according to the California Department of Public Health. They lay eggs on the inner walls of containers, above the waterline, and any small container that holds water will do, indoors or out. The eggs hatch when rain or a sprinkler covers them. CDC says these mosquitoes fly only a few blocks in their lifetime, which keeps the container search close to home.',
        'Culex work bigger water. Females lay rafts of 100 to 300 eggs on the surface of permanent standing water: ponds, swamps, neglected pools and wastewater plants, plus floodwater spots such as storm drains and ditches. Adults are most active from dusk to dawn. In the U.S., CDC says Culex can spread West Nile, St. Louis encephalitis and eastern equine encephalitis viruses.',
        'For both groups, CDC puts egg to adult at 7 to 10 days.',
      ],
    },
    {
      heading: 'Ticks: mouthparts, markings and the dog',
      items: [
        {
          name: 'Lone star tick',
          body: 'The adult female carries a single white dot, the “lone star”, in the middle of her back. CDC lists it across the Northeast, South and Midwest. It spreads ehrlichiosis, tularemia, Heartland virus and Bourbon virus, and CDC notes its bite may trigger alpha-gal syndrome.',
        },
        {
          name: 'Blacklegged tick',
          body: 'Males are dark brown or black and look like a small watermelon seed. Females are red-brown behind a black shield (the scutum) just behind the head. Nymphs are under 1/16 inch. Found across the eastern U.S., it spreads Lyme disease, anaplasmosis, babesiosis and Powassan virus, among others.',
        },
        {
          name: 'American dog tick and Gulf Coast tick',
          body: 'These two look alike. The Virginia Department of Health separates them by mouthparts: short and rounded on the American dog tick, long and rectangular on the Gulf Coast tick. The American dog tick is widespread east of the Rocky Mountains and spreads Rocky Mountain spotted fever and tularemia. The Gulf Coast tick spreads Rickettsia parkeri rickettsiosis.',
        },
        {
          name: 'Brown dog tick',
          body: 'The tick that infests homes and kennels where dogs live. Dogs are its only host and, in good conditions, it finishes its life cycle in under two months. It tends to crawl upward and hide in ceiling cracks, behind moldings at the top of walls, behind curtains, in furniture and under rugs; in kennels the eggs go into cracks and crevices. CDC links it to Rocky Mountain spotted fever in the Southwest and along the U.S.-Mexico border.',
        },
      ],
    },
  ],
  related: [
    { label: 'Mosquito and public health exam prep', href: '/academy/exam-prep/mosquito-vector/' },
    { label: 'ACE module: biting and stinging pests (ticks)', href: '/academy/ace/biting-stinging/' },
    { label: 'Urban Fly Diagnostics slide deck', href: '/academy/ace/decks/urban-fly-diagnostics/' },
  ],
  sources: [
    {
      label: 'Texas A&M AgriLife Extension: Indoor flies and their control (M. Merchant)',
      url: 'https://agrilifeextension.tamu.edu/library/insects/indoor-flies-and-their-control',
    },
    {
      label: 'UC IPM Pest Notes: Flies, Publication 7457 (A.C. Gerry, UC Riverside, updated 05/2015)',
      url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7457.html',
    },
    {
      label: 'CDC: Life cycle of Aedes mosquitoes',
      url: 'https://www.cdc.gov/mosquitoes/about/life-cycles/aedes.html',
    },
    {
      label: 'CDC: About Culex mosquitoes',
      url: 'https://cdc.gov/mosquitoes/about/culex-mosquitoes.html',
    },
    {
      label: 'California Department of Public Health: Aedes aegypti and Aedes albopictus mosquitoes',
      url: 'https://www.cdph.ca.gov/Programs/CID/DCDC/pages/Aedes-aegypti-and-Aedes-albopictus-mosquitoes.aspx',
    },
    {
      label: 'CDC: Where ticks live',
      url: 'https://www.cdc.gov/ticks/about/where-ticks-live.html',
    },
    {
      label: 'Virginia Department of Health: Tick identification',
      url: 'https://www.vdh.virginia.gov/ticks/tick-identification/',
    },
    {
      label: 'Oklahoma State University Extension: Brown dog tick',
      url: 'https://extension.okstate.edu/programs/digital-diagnostics/insects-and-arthropods/brown-dog-tick-rhipicephalus-sanguineus',
    },
  ],
};
