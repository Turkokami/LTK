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

/**
 * Cockroaches. Sources opened 2026-11-30. The brown-banded "follow it through the structure"
 * line comes from ACE Module 5 (lib/content/ace/study-guide.ts). Where sources disagree
 * (German eggs per case, smokybrown adult size), the copy gives both figures with their source.
 */
export const COCKROACHES_GUIDE: PestIdGuide = {
  question: 'How do you identify cockroach species on a service call?',
  answer:
    'Start at the pronotum. Two dark parallel stripes and no third stripe between the eyes mean German, or Asian if it flies to lights at dusk. Light bands across the wings and abdomen mean brown-banded. Among the big roaches, pale pronotum edges mean American, a uniformly dark pronotum means smokybrown, and a nearly black roach with short wings is Oriental.',
  fact: 'UC IPM: an adult German cockroach can hide in a crack 1/16 inch wide, and a single female and her offspring can produce over 30,000 individuals in a year.',
  verifiedOn: '2026-11-30',
  sections: [
    {
      heading: 'Small striped roaches: German, Asian and field',
      intro:
        'Three small species carry two dark stripes on the pronotum, so the stripes start the ID but do not finish it. Where you caught the roach, and whether it flew, settles most calls.',
      items: [
        {
          name: 'German cockroach',
          body: 'UC IPM puts the adult at about 1/2 inch, light brown, with two dark stripes on the pronotum; NC State’s 2025 fact sheet gives 13 to 16 mm. It lives indoors in warm, humid food-prep areas, kitchens and bathrooms. Texas A&M notes it is incapable of sustained flight.',
        },
        {
          name: 'Asian cockroach',
          body: 'Texas A&M’s urban entomology program says that for practical purposes it is identical in appearance to the German, and even experts have trouble telling a dead specimen apart. Behavior separates them. The Asian cockroach is a strong flier that lives outside in leaf litter and grassy areas, gets very active at dusk and heads for light reflected off pale walls, doorways and windows. It can still invade a home and become established.',
        },
        {
          name: 'Field cockroach',
          body: 'About 1/2 inch and gray to olive brown, with two black stripes on the pronotum and a third between the eyes, per UC IPM. Females carry the egg case until it is ready to hatch, each case usually holds 30 to 40 young, and a nymph can reach adulthood in about 3 months.',
        },
      ],
    },
    {
      heading: 'Brown-banded: the one that leaves the kitchen',
      paragraphs: [
        'Same size as a German, about 1/2 inch, but banded rather than striped. UC IPM describes golden tan males and darker brown females, both with light bands across the abdomen, the wings and the sides of the pronotum. Males sometimes fly when disturbed, especially above 85°F. Females cannot fly.',
        'Look for it away from the sink: in crevices in or near electrical appliances, behind wall art, inside hollow furniture legs and in clutter. ACE Module 5 tests the same point. Brown-banded roaches turn up throughout the structure, and control has to follow them there. Females glue light brown egg cases, about 1/4 inch long, to ceilings, the undersides of furniture and the inside of closets, where the eggs incubate for several weeks.',
      ],
    },
    {
      heading: 'The big roaches: pronotum, wings and harborage',
      items: [
        {
          name: 'American cockroach',
          body: 'The biggest of the common species at about 2 inches, reddish brown, with light-colored edges on the pronotum. UC IPM lists sewers, water meter boxes, storm drains, steam tunnels and animal facilities as typical sites.',
        },
        {
          name: 'Smokybrown cockroach',
          body: 'Dark brown to mahogany with an almost-black pronotum, and the University of Florida calls that uniform dark color behind the head characteristic of the species. Sizes differ by source: UC IPM gives 1.5 inches, UF 1 to 1 1/4 inches. Both sexes have wings that reach past the abdomen. They fly well, especially on warm, humid evenings, and come in through lit openings. UC IPM says they prefer the upper parts of buildings: under shingles or siding, in the attic, and in trees and shrubs during summer.',
        },
        {
          name: 'Oriental cockroach',
          body: 'About 1 1/4 inches and almost black. The male’s wings are shorter than the body and the female’s never fully form, so it does not fly, and UC IPM notes it cannot climb smooth vertical surfaces. It favors cool, dark, damp places such as garages, basements, water meter boxes and drains. Going from a new nymph to an adult can take 1 to 2 years or more.',
        },
        {
          name: 'Turkestan cockroach',
          body: 'UC IPM says its biology is similar to the Oriental’s, but the adults look different. Females run about 1 inch, with cream-colored markings along the edges behind the head and around short, rounded wings. Males are slightly smaller, with yellowish-tan wings and cream stripes along the edges. Nymphs are dark brown to black with reddish heads, thoraxes and legs. It usually lives outdoors, in places such as water meter boxes and the cracks between blocks of poured concrete.',
        },
      ],
    },
    {
      heading: 'Egg cases and trap counts',
      paragraphs: [
        'An egg case tells you the species and how soon the next hatch comes. A German female carries her light beige case, about 1/4 inch long, until 1 to 2 days before it hatches. UC IPM puts that case at about 30 young; NC State gives a mean of 40 eggs and a 20 to 30 day incubation. An American female carries her 3/8 inch case for about 6 days, then cements it to a protected surface, where its roughly 12 young incubate for about 2 months or longer. A smokybrown female drops her dark 3/8 inch case after about a day, and 40 to 45 nymphs hatch from it in 24 to 70 days, depending on temperature. Oriental females leave dark red-brown cases in debris or food in sheltered spots.',
        'Before you name a species for the account, put out sticky traps. UC IPM calls them the best way to detect and monitor cockroaches: set them at floor-wall junctions, behind large appliances and in cabinets, number each one, and check them daily for several days until it is clear where most are being caught. Fecal specks and droppings collect under kitchen counters, behind drawers and at the back of cabinets. NC State pictures a water heater covered in German cockroach fecal spots as a sign of a very high infestation.',
        'Droppings are more than evidence. EPA says droppings or body parts of cockroaches can trigger asthma, and that cockroach allergens likely play a significant role in asthma in many urban areas.',
      ],
    },
  ],
  related: [
    { label: 'ACE module 5: cockroaches', href: '/academy/ace/cockroaches/' },
    { label: 'Structural Cockroach Diagnostic Blueprint slide deck', href: '/academy/ace/decks/structural-cockroach-diagnostic-blueprint/' },
    { label: 'Lookalike Showdown (German or American)', href: '/arena/games/lookalike-showdown/' },
    { label: 'General pest field guide', href: '/fields/general-pest/' },
  ],
  sources: [
    {
      label: 'UC IPM Pest Notes: Cockroaches, Publication 7467 (A.M. Sutherland, D.H. Choe, M.K. Rust, updated 12/2019)',
      url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html',
    },
    {
      label: 'NC State Extension: Biology and behavior of the German cockroach (A. Wada-Katsumata and C. Hayes, January 2025)',
      url: 'https://content.ces.ncsu.edu/biology-behavior-of-the-german-cockroach',
    },
    {
      label: 'Texas A&M University Urban and Structural Entomology Program: Asian cockroach',
      url: 'https://urbanentomology.tamu.edu/cockroaches/asian-cockroach/',
    },
    {
      label: 'University of Florida Entomology and Nematology: Smokybrown cockroach',
      url: 'https://entnemdept.ufl.edu/projex/gallery/dl/cockroaches/text/smokybrown_cockroach.htm',
    },
    {
      label: 'EPA: Asthma triggers, gain control (cockroaches and pests)',
      url: 'https://www.epa.gov/asthma/asthma-triggers-gain-control',
    },
  ],
};

/**
 * Bed bugs. Sources opened 2026-11-30. "Only live bugs or viable eggs confirm current activity"
 * is NPMA's best-practice line as already carried in lib/content/field-guides.ts (bed bug field
 * guide); the copy attributes it there. The crew's fleas top-view note (ID_NOTES['bed-bugs'])
 * already renders above the guide, so the flea paragraph does not repeat it.
 */
export const BED_BUGS_GUIDE: PestIdGuide = {
  question: 'How do you confirm bed bugs and rule out bat bugs and other lookalikes?',
  answer:
    'Confirm on the bug, never the bite. Adults are flat, oval and 5 to 7 mm long, brown before a meal and reddish-brown and swollen after one. Bat bugs look similar, but the fringe hairs behind the head are longer than the eye is wide. In swallow bugs, the last two antennal segments are nearly equal in length.',
  fact: 'CDC: bed bugs can travel over 100 feet in a night but tend to live within 8 feet of where people sleep.',
  verifiedOn: '2026-11-30',
  sections: [
    {
      heading: 'Life stages: what you are looking at on the seam',
      paragraphs: [
        'EPA describes adults as about the size of an apple seed, 5 to 7 mm (3/16 to 1/4 inch). Unfed, they are long, brown and flat. After a meal they turn balloon-like, reddish-brown and more elongated. They are true bugs, with a three-segment beak, four-part antennae, wings that are not used for flying and short golden hairs.',
        'Nymphs are the stage that gets missed. EPA lists them at 1.5 mm in the first stage, then 2, 2.5 and 3 mm, and 4.5 mm by the fifth. They are translucent or whitish-yellow, and nearly invisible to the naked eye when they have not fed recently. Michael Potter of the University of Kentucky notes that a nymph needs a blood meal between each of its five molts, and that at 70 to 80°F with a ready supply of blood, bed bugs can mature in as little as a month.',
        'Eggs are about 1 mm and pearl-white, and carry an eye spot once they are more than five days old, per EPA. At room temperature they hatch in about a week. Females lay one, two or more a day in secluded places, potentially hundreds over a lifetime. Adults and nymphs can go months between meals: Potter gives about 1 to 4 months as typical in a temperature-controlled building, and up to a year or longer at 55°F or less.',
      ],
    },
    {
      heading: 'Signs, and what each one proves',
      intro:
        'Start at the piping, seams and tags of the mattress and box spring, then the cracks in the bed frame and headboard. EPA’s rule of thumb: if a crack will hold a credit card, it could hide a bed bug. Potter ranks upholstered chairs, recliners and sofas as the next most likely spots.',
      items: [
        {
          name: 'Live bugs and eggs',
          body: 'The bed bug field guide on this site, drawn from NPMA’s best management practices, treats only live bed bugs or viable eggs as confirmation of current activity.',
        },
        {
          name: 'Dark spotting',
          body: 'Dried excrement. EPA notes it can bleed into fabric the way a marker does, and Potter describes harborages marked by dark spotting and staining.',
        },
        {
          name: 'Rusty or reddish smears',
          body: 'Blood-fed bugs crushed on sheets or mattresses. CDC lists rusty-colored blood spots on mattresses or nearby furniture among the signs of an infestation.',
        },
        {
          name: 'Cast skins and eggshells',
          body: 'EPA describes pale yellow skins that nymphs shed as they grow, and tiny eggshells about 1 mm long; Potter calls the skins tan-colored. They show bugs have been there. On their own they do not show current activity.',
        },
        {
          name: 'Odor',
          body: 'CDC lists a sweet musty odor, and EPA traces it to glands on the underside of the body. Potter is blunter: the smell is seldom apparent except in extreme infestations and should not be relied on for detection.',
        },
        {
          name: 'Bites',
          body: 'EPA calls bites a poor indicator. They can look like mosquito or chigger bites, rashes or hives, and some people do not react at all. CDC adds that bite marks can take as long as 14 days to develop in some people.',
        },
      ],
    },
    {
      heading: 'Cimicid relatives: find the host before you treat',
      intro:
        'Colorado State University Extension says bed bugs and their relatives are generally similar in appearance and are separated by patterns of hairs, wing-pad structure and other features, and that the bed bug is the only one of them that can reproduce on human blood. Getting it wrong costs the customer: Iowa State warns that a bat bug mistaken for a bed bug can mean hundreds or even thousands of dollars wasted on management.',
      items: [
        {
          name: 'Bat bug',
          body: 'The fringe hairs on the sides of the pronotum are longer than the width of the eyes; on a bed bug they are shorter (Iowa State, Colorado State). Bat bugs feed on roosting bats, usually turn up singly rather than in clusters, and are most likely on the building’s upper floor near the roost. Colorado State says they move in and bite people when bats migrate or are removed from the building, and Iowa State notes they can live for months or longer without their hosts. Potter’s advice for bat and bird bugs: make the roosting and nesting sites the focus of treatment.',
        },
        {
          name: 'Swallow bug',
          body: 'Check the antennae. In swallow bugs the last two antennal segments are nearly equal in length; in bed bugs they are not. Swallow bugs feed mainly on cliff swallows, less often barn swallows. Colorado State says bites on people tend to come in late winter and spring, before the swallows return, and its look-alikes page adds autumn, after they leave. The trouble shows up in homes where swallows nested the summer before.',
        },
        {
          name: 'Poultry bug and Hesperocimex coloradensis',
          body: 'Colorado State lists the poultry bug on chickens and other poultry, with bites on people rare, and Hesperocimex coloradensis on purple martins, woodpeckers and owls. It notes no conclusive reports of the second biting people, though it may wander into living areas once a nest is abandoned.',
        },
      ],
    },
    {
      heading: 'Not a cimicid at all',
      paragraphs: [
        'Potter notes that bed bugs get mistaken for ticks, cockroaches, carpet beetles and other household insects, and EPA singles out carpet beetles. On the Connecticut Agricultural Experiment Station’s bed bug ID poster, carpet beetle larvae are told apart because they lack a distinctive head.',
        'Fleas are the other common mix-up. The same poster points out that fleas are flattened side to side and have powerful hind legs for jumping, while bed bugs are flattened top to bottom and only walk: they do not jump, fly or hop. Lice, the poster adds, are long and tear-shaped and live on people. Bed bugs are broadly oval and do not.',
        'Last, the poster warns that seeds and lint can look remarkably like insects to the naked eye. Put anything doubtful under a hand lens or a microscope before it goes in the report.',
      ],
    },
  ],
  related: [
    { label: 'Bed bug field guide', href: '/fields/bed-bugs/' },
    { label: 'ACE module 8: biting and stinging arthropods', href: '/academy/ace/biting-stinging/' },
    { label: 'Lookalike Showdown (bed bug, bat bug, carpet beetle)', href: '/arena/games/lookalike-showdown/' },
    { label: 'K9 detection field guide', href: '/fields/k9-detection/' },
    { label: 'Bed bug forum', href: '/community/forums/bed-bugs/' },
  ],
  sources: [
    {
      label: 'EPA: Bed bugs appearance and life cycle',
      url: 'https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle',
    },
    {
      label: 'EPA: How to find bed bugs',
      url: 'https://www.epa.gov/bedbugs/how-find-bed-bugs',
    },
    {
      label: 'CDC: About bed bugs',
      url: 'https://www.cdc.gov/bed-bugs/about/index.html',
    },
    {
      label: 'University of Kentucky Entomology: Bed bugs, ENTFACT-636 (M.F. Potter, revised 3/2026)',
      url: 'https://entomology.mgcafe.uky.edu/ef636',
    },
    {
      label: 'Colorado State University Extension: Bat bugs, bed bugs and relatives, fact sheet 5.574 (W.S. Cranshaw, M. Camper, F. Peairs, revised 12/2013)',
      url: 'https://www.extension.colostate.edu/docs/pubs/insect/05574.pdf',
    },
    {
      label: 'Colorado State University Agricultural Biology: Bed bug look-alikes',
      url: 'https://agsci.colostate.edu/agbio/ipm-pests/bed-bug-look-alikes',
    },
    {
      label: 'Iowa State University Extension: Bed bugs or bat bugs, ID and management (Z. Schumm, July 2023)',
      url: 'https://yardandgarden.extension.iastate.edu/article/2023/07/bed-bugs-or-bat-bugs-id-crucial-management',
    },
    {
      label: 'Connecticut Agricultural Experiment Station: Bed bug identification poster (2011)',
      url: 'https://portal.ct.gov/-/media/caes/documents/bed_bugs/bedbugsandlookalikes11x17pdf.pdf',
    },
  ],
};
