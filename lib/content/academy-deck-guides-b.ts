import type { DeckGuide } from './academy-deck-guides';

/**
 * Deck guides, batch B. Keyed by deck slug (deckSlug(file)). Merged into DECK_GUIDES in
 * academy-deck-guides.ts. Each guide is written for its own deck only; never share text.
 *
 * All outbound sources below were opened on 2026-11-30. Facts credited to "Module N" in the
 * copy come from lib/content/ace/study-guide.ts. Where the study guide disagreed with a primary
 * source (signal words, heat and freeze figures, Trogoderma larvae, seed bugs and lights), these
 * guides follow the primary source and the conflict was reported rather than repeated.
 */

/**
 * Arthropod Diagnostic Blueprint (ACE Module 8, biting and stinging arthropods).
 * Sources: ESA ACE content outline; CDC tick, Lyme, bed bug and NIOSH worker pages; EPA bed bug
 * life cycle; UC IPM hobo spider Pest Note; University of Kentucky ENTFACT-606.
 */
const ARTHROPOD_DIAGNOSTIC_GUIDE: DeckGuide = {
  metaDescription:
    'Identify biting and stinging arthropods for ACE Module 8: leg count, which spider venoms matter, which tick carries which disease, and where bed bugs hide.',
  question: 'How do you identify the arthropod behind a bite or sting complaint?',
  answer:
    'Identify the specimen, not the bite. Count the legs on an adult first: eight puts it with the spiders, ticks, mites and scorpions, six with the insects. Then key it to species, because species decides the risk. CDC describes black widow venom as a neurotoxin and brown recluse venom as tissue-destroying, and each tick species carries its own diseases.',
  fact: 'CDC estimates 476,000 people may be diagnosed and treated for Lyme disease each year in the United States. In the East its vector is the blacklegged tick, whose nymphs and adult females are the stages that bite people.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'Where biting and stinging pests sit on the ACE outline',
      paragraphs: [
        'ESA’s ACE content outline lists eight pest groups and orders the pests inside each group by how likely they are to appear on the exam. Biting and stinging pests are the first group. Bed bugs and bat bugs head it, followed by yellowjackets, paper wasps, mosquitoes, honey bees, black widows and brown recluses. Hobo and other funnel weaver spiders come in 23rd and chiggers last. The outline page is dated July 2015, so read the order as a guide to emphasis rather than a promise.',
        'This deck goes with ACE Module 8. Mosquitoes are studied with the flies in Module 7, and Module 1 is where the leg count comes from: insects carry six legs, arachnids eight.',
      ],
    },
    {
      heading: 'Six legs: bed bugs, fleas and the stingers',
      items: [
        {
          term: 'Bed bugs',
          body: 'EPA puts adults at about the size of an apple seed, 5 to 7 mm, with five nymph stages before that. CDC says they are not known to spread disease, can live several months without a blood meal, and can travel over 100 feet in a night but tend to live within 8 feet of where people sleep. An inspection that stops at the mattress misses that 8-foot radius.',
        },
        {
          term: 'Fleas',
          body: 'Module 8’s key fact is that only the adult lives on the host. The larvae develop in carpet and bedding, feeding on dried blood in adult flea feces, so a program that treats the pet and skips the environment leaves the next generation where it is.',
        },
        {
          term: 'Bees and wasps',
          body: 'Yellowjackets, paper wasps and honey bees all sit in the top five of the outline’s list. A honey bee colony in a wall is the case where the job does not end when the bees die. University of Kentucky entomologists warn that comb left in place may melt or be riddled by wax moth larvae and leak honey, which can stain interior walls for good, and that its odor draws new swarms and carpet beetles. Plan the comb removal before you treat.',
        },
        {
          term: 'Venom allergy',
          body: 'CDC warns that workers allergic to stings risk anaphylaxis, and advises anyone with a history of severe reactions to carry an epinephrine auto-injector.',
        },
      ],
    },
    {
      heading: 'Eight legs: spiders and scorpions',
      paragraphs: [
        'CDC’s guidance for outdoor workers names two venomous spiders in the United States. The black widow has a red pattern on the underside of the abdomen, lives in undisturbed spots such as woodpiles, eaves and fences, and is most common in the South and West. Its venom is a neurotoxin. The brown recluse has a violin-shaped mark and six equal-sized eyes. It turns up in the Midwest and South, indoors in closets, shoes and attics, and its venom can destroy skin tissue. CDC says that kind of wound needs professional medical care, so a client describing one gets pointed to a doctor before anyone talks about treatment.',
        'The hobo spider is the one that tests what you think you know. UC IPM’s Pest Note on it says the spider was erroneously reported to cause necrotic wounds and is no longer considered of probable medical importance. Its range runs from the Pacific Northwest east to Montana, Wyoming and Colorado. It does not live in California, and a reliable ID takes an arachnologist.',
        'Scorpions are a southern and southwestern problem, and CDC singles out the bark scorpion, whose sting can be life-threatening. Module 8 adds the inspection detail: scorpions hunt at night and fluoresce under UV light, so the survey happens after dark with a black light.',
      ],
    },
    {
      heading: 'Ticks: the species tells you the disease',
      paragraphs: [
        'CDC’s tick pages tie each species to its own list of pathogens and say which life stages go after people. Those two facts answer most tick questions on the exam and most client questions on the job.',
      ],
      items: [
        {
          term: 'Blacklegged tick (Ixodes scapularis)',
          body: 'Eastern U.S. Nymphs and adult females bite people. It carries the agents of Lyme disease, anaplasmosis, babesiosis, ehrlichiosis, hard tick relapsing fever and Powassan virus disease. Along the Pacific coast the western blacklegged tick carries Lyme disease and anaplasmosis.',
        },
        {
          term: 'American dog tick',
          body: 'Dermacentor variabilis east of the Rocky Mountains and D. similis west of them. Adult females are the biters. Rocky Mountain spotted fever and tularemia.',
        },
        {
          term: 'Rocky Mountain spotted fever is not one tick’s disease',
          body: 'Module 8 pairs it with the American dog tick. CDC also lists the Rocky Mountain wood tick, found at 4,000 to 10,500 feet, and the brown dog tick in the Southwest and along the U.S.-Mexico border. The brown dog tick lives worldwide and takes dogs as its main host.',
        },
        {
          term: 'Asian longhorned tick',
          body: 'First reported in the U.S. in 2017 and found in 20 states as of April 2024. CDC says it appears less attracted to people than native ticks do.',
        },
      ],
    },
  ],
  related: [
    { label: 'Spider and scorpion field photos', href: '/academy/pest-id/spiders-scorpions/' },
    { label: 'Wasp, hornet and bee field photos', href: '/academy/pest-id/stinging-insects/' },
    { label: 'Bed bug work field guide', href: '/fields/bed-bugs/' },
    { label: 'Mosquito and public health exam prep', href: '/academy/exam-prep/mosquito-vector/' },
  ],
  sources: [
    { label: 'ESA Certification: ACE exam content outline (last updated July 2015)', url: 'https://entocert.org/certification/ace/exam/outline' },
    { label: 'CDC: Where ticks live', url: 'https://www.cdc.gov/ticks/about/where-ticks-live.html' },
    { label: 'CDC: Lyme disease facts and stats', url: 'https://www.cdc.gov/lyme/data-research/facts-stats/index.html' },
    { label: 'CDC: About bed bugs', url: 'https://www.cdc.gov/bed-bugs/about/' },
    { label: 'EPA: Bed bugs, appearance and life cycle', url: 'https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle' },
    { label: 'CDC NIOSH: Venomous spiders', url: 'https://www.cdc.gov/niosh/outdoor-workers/about/venomous-spiders.html' },
    { label: 'CDC NIOSH: Insects and scorpions', url: 'https://www.cdc.gov/niosh/outdoor-workers/about/insects-and-scorpions.html' },
    { label: 'UC IPM Pest Notes: Hobo spider (R.S. Vetter, updated 11/2015)', url: 'https://ipm.ucanr.edu/home-and-landscape/hobo-spider/' },
    { label: 'University of Kentucky ENTFACT-606: Nuisance honey bees (R. Bessin)', url: 'https://entomology.mgcafe.uky.edu/ef606' },
  ],
};

/**
 * Occasional Invaders Diagnostic Guide (ACE Module 9).
 * Sources: ESA ACE content outline; University of Minnesota Extension (boxelder bugs, multicolored
 * Asian lady beetles, brown marmorated stink bug, sowbugs/millipedes/centipedes); Penn State
 * Extension (western conifer seed bug); Virginia Cooperative Extension ENTO-24 (silverfish).
 */
const OCCASIONAL_INVADERS_GUIDE: DeckGuide = {
  metaDescription:
    'Why boxelder bugs, lady beetles, stink bugs and millipedes get inside, when to seal before fall, and which household pests on the ACE outline Module 9 skips.',
  question: 'Why do occasional invaders come indoors, and what controls them?',
  answer:
    'Occasional invaders come indoors to spend the winter or to follow moisture. Boxelder bugs, lady beetles and stink bugs overwinter inside but do not breed there, so whatever emerges got in the previous fall. Millipedes and sowbugs survive indoors only where it stays damp. Seal before the fall flights, fix the moisture, and vacuum what still gets in.',
  fact: 'University of Minnesota Extension says multicolored Asian lady beetles fit through openings about 1/8 inch wide and fly to buildings from late September to late October, and wants exclusion repairs finished by the end of September.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'The fall overwinterers',
      paragraphs: [
        'University of Minnesota Extension is clear that boxelder bugs, lady beetles and brown marmorated stink bugs do not reproduce in the house. Whatever crawls out in January or March got in the previous fall. That makes the date of the exclusion visit matter more than the product on the truck.',
      ],
      items: [
        {
          term: 'Boxelder bug',
          body: 'About 1/2 inch, black with orange or red markings and three stripes on the area behind the head. Boxelder trees are the main host, and the bugs may also feed on maple and ash. They favor buildings with large southern or western exposures. Minnesota wants repairs done before the end of August, sealing gaps of 1/8 inch or more. Inside they stain surfaces with their waste. Minnesota does not recommend insecticides indoors: vacuum them up.',
        },
        {
          term: 'Multicolored Asian lady beetle',
          body: 'About 1/3 inch, orange to red and rarely black, with an M-shaped mark behind the head. Flights hit the sunny sides of tall or prominent buildings, heaviest on the south and west, and buildings near woods draw more of them. A yellowish fluid from the leg joints stains light surfaces, and some bites break skin. Minnesota says spraying pesticides indoors is not effective. Vacuum them and change the bag often.',
        },
        {
          term: 'Brown marmorated stink bug',
          body: 'Shield-shaped and mottled brown with a smooth, rounded shoulder. The giveaway is alternating bands on the antennae and along the edge of the abdomen. Cooler weather sends adults looking for shelter, and older buildings take the most. Over winter they do not lay eggs, damage the house or bite, but they smell when crushed, so they go into the vacuum and then into soapy water.',
        },
        {
          term: 'Western conifer seed bug',
          body: 'About 3/4 inch and reddish-brown. Penn State Extension says adults overwinter under bark, in nests, under siding and in homes, and gather on buildings in late summer and early fall. Its advice is mechanical exclusion, and it does not consider them a medical risk.',
        },
      ],
    },
    {
      heading: 'Moisture pests: the water is the real call',
      paragraphs: [
        'Sowbugs and millipedes need damp conditions and tend to die quickly once inside. Minnesota Extension reads that the other way round: if you keep finding them alive indoors, the building has a moisture problem. Sowbugs carry fourteen legs under a row of plates. Millipedes have two pairs of legs per body segment and curl up when disturbed. The house centipede, with 15 pairs of long legs, hunts other arthropods, so plenty of centipedes usually means plenty of prey.',
        'The fix starts outside. Let the soil next to the foundation dry out, keep a bare-soil border against the wall, run a dehumidifier in damp rooms, and seal gaps by late summer. Minnesota lists a foundation treatment in late summer or early fall as an option but says sowbugs and millipedes generally need no pesticide at all.',
      ],
    },
    {
      heading: 'What ESA’s outline adds to Module 9',
      paragraphs: [
        'ESA’s ACE outline calls this group occasional invaders and general household pests, and its order is worth a look. Silverfish come first, springtails second and earwigs third, all ahead of the stink bug, millipedes, centipedes and boxelder bug. The multicolored Asian lady beetle is eleventh. Clover mites, firebrats, cellar spiders, comb-footed spiders and camel crickets are on the list too. Module 9 covers none of silverfish, springtails or clover mites, so study them separately.',
        'The household half of the group also breaks the rule that these pests do not breed indoors. Virginia Cooperative Extension says female silverfish lay eggs in cracks and crevices in batches of up to 50 and live two to eight years, and that firebrats favor spots of 86°F or more near boilers, furnaces and hot pipes. A dehumidifier and a cleared-out basement help, but the same publication says sanitation alone will probably not end an infestation.',
      ],
    },
  ],
  related: [
    { label: 'Occasional invader field photos', href: '/academy/pest-id/occasional-invaders/' },
    { label: 'Exclusion and pest-proofing field guide', href: '/fields/exclusion/' },
    { label: 'General pest exam prep', href: '/academy/exam-prep/general-pest/' },
    { label: 'ACE practice test', href: '/academy/ace/practice-test/' },
  ],
  sources: [
    { label: 'ESA Certification: ACE exam content outline (last updated July 2015)', url: 'https://entocert.org/certification/ace/exam/outline' },
    { label: 'University of Minnesota Extension: Boxelder bugs', url: 'https://extension.umn.edu/household-insects/boxelder-bugs' },
    { label: 'University of Minnesota Extension: Multicolored Asian lady beetles', url: 'https://extension.umn.edu/household-insects/multicolored-asian-lady-beetles' },
    { label: 'University of Minnesota Extension: Brown marmorated stink bug', url: 'https://extension.umn.edu/nuisance-insects/brown-marmorated-stink-bug' },
    { label: 'University of Minnesota Extension: Sowbugs, millipedes and centipedes', url: 'https://extension.umn.edu/household-insects/sowbugs-millipedes-and-centipedes' },
    { label: 'Penn State Extension: Western conifer seed bug', url: 'https://extension.psu.edu/western-conifer-seed-bug' },
    { label: 'Virginia Cooperative Extension ENTO-24: Silverfish and firebrats (2023)', url: 'https://pubs.ext.vt.edu/ENTO/ENTO-24/ENTO-24.html' },
  ],
};

/**
 * Pesticide Safety Dossier (ACE Module 4, toxicology, safety and laws).
 * Sources: EPA Label Review Manual chapter 7 (March 2018); EPA About Pesticide Registration;
 * EPA Restricted Use Products report; EPA revised certification standards; Penn State
 * Extension on gloves; ESA ACE content outline.
 */
const PESTICIDE_SAFETY_GUIDE: DeckGuide = {
  metaDescription:
    'What DANGER, WARNING and CAUTION mean on a pesticide label, EPA’s LD50 cut-offs for each toxicity category, and the label, PPE and RUP rules in ACE Module 4.',
  question: 'What do the signal words on a pesticide label mean?',
  answer:
    'A signal word reports the product’s acute toxicity category under EPA rules: DANGER for Category I, WARNING for Category II, CAUTION for Category III. Category IV needs no signal word, though CAUTION is allowed. POISON and the skull and crossbones join DANGER only when Category I comes from oral, dermal or inhalation toxicity rather than eye or skin effects.',
  fact: 'EPA’s Label Review Manual (chapter 7, March 2018) puts a product in acute oral toxicity Category I at an LD50 of 50 mg/kg or less, and in Category IV above 5,000 mg/kg.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'The numbers behind each category',
      paragraphs: [
        'EPA sets the signal word from the most severe category the product earns across its acute studies. LD50 and LC50 are the doses that kill half the test animals, so a lower number means a more toxic product. These are the Label Review Manual’s cut-offs.',
      ],
      items: [
        {
          term: 'Category I: DANGER',
          body: 'Oral LD50 of 50 mg/kg or less, dermal LD50 of 200 mg/kg or less, or inhalation LC50 of 0.05 mg/l or less. Corrosive eye or skin results also land here. A product in Category I only because it is corrosive carries DANGER without POISON or the skull and crossbones.',
        },
        {
          term: 'Category II: WARNING',
          body: 'Oral above 50 up to 500 mg/kg, dermal above 200 up to 2,000 mg/kg, inhalation above 0.05 up to 0.5 mg/l. Eye irritation that takes 8 to 21 days to clear, or severe skin irritation at 72 hours.',
        },
        {
          term: 'Category III: CAUTION',
          body: 'Oral above 500 up to 5,000 mg/kg, dermal above 2,000 up to 5,000 mg/kg, inhalation above 0.5 up to 2 mg/l. Eye irritation clearing in 7 days or less, or moderate skin irritation at 72 hours.',
        },
        {
          term: 'Category IV: no signal word required',
          body: 'Oral and dermal LD50 above 5,000 mg/kg, inhalation LC50 above 2 mg/l, eye effects that clear in under 24 hours, and mild or slight skin irritation. CAUTION is optional here.',
        },
      ],
    },
    {
      heading: 'What else the label has to say',
      paragraphs: [
        'Keep Out of Reach of Children goes on every label whatever the category, on the front panel and on its own line near the signal word. Category I products also carry first aid statements on the front panel and a Note to Physician. EPA has not approved labels that use the words caution, warning or danger anywhere except as the signal word.',
        'EPA says it is a violation of federal law to use a pesticide in a manner inconsistent with its labeling, and that the courts consider a label a legal document. ESA’s ACE outline expects candidates to know FIFRA and EPA’s role, how state and federal rules interact, restricted use pesticides, label compliance down to disposal, and toxic doses.',
      ],
    },
    {
      heading: 'Hazard is toxicity times exposure',
      paragraphs: [
        'Module 4 frames risk as toxicity multiplied by exposure. You cannot change a product’s LD50, but you decide how much of it reaches you, and for an applicator the hands take most of it. Penn State Extension reports that people mixing pesticides took 85% of their total exposure on the hands and 13% on the forearms, and that protective gloves could cut overall exposure by 99%.',
        'When a label calls for chemical-resistant gloves, Penn State says that typically means a glove at least 14 mils thick. It names barrier laminate, butyl rubber and nitrile as good materials and says to buy them unlined. The label sets the minimum PPE product by product, so read it on every new one rather than carrying one habit across the whole truck.',
      ],
    },
    {
      heading: 'Restricted use and who may apply it',
      paragraphs: [
        'Restricted use pesticides are not available for purchase or use by the general public. EPA restricts them because without added controls they can cause unreasonable adverse effects or injure applicators or bystanders, and they must be applied by a certified applicator or someone under a certified applicator’s direct supervision.',
        'EPA’s revised certification rule set a federal minimum age of 18 for certified applicators, requires noncertified applicators working under supervision to complete training, caps the recertification interval at five years for commercial and private applicators, and added separate certifications for fumigation and aerial application. Your state program applies these standards, so check its rules alongside the federal ones.',
      ],
    },
  ],
  related: [
    { label: 'State licensing requirements', href: '/academy/licensing/' },
    { label: 'State CEU requirements', href: '/academy/ceu/' },
    { label: 'Fumigation exam prep', href: '/academy/exam-prep/fumigation/' },
    { label: 'Tactical IPM Blueprint slide deck', href: '/academy/ace/decks/tactical-ipm-blueprint/' },
  ],
  sources: [
    { label: 'EPA Label Review Manual, chapter 7: Precautionary statements (March 2018)', url: 'https://www.epa.gov/sites/production/files/2018-04/documents/chap-07-mar-2018.pdf' },
    { label: 'EPA: About pesticide registration', url: 'https://epa.gov/pesticide-registration/about-pesticide-registration' },
    { label: 'EPA: Restricted use products (RUP) report', url: 'https://www.epa.gov/pesticide-worker-safety/restricted-use-products-rup-report' },
    { label: 'EPA: Revised certification standards for pesticide applicators', url: 'https://www.epa.gov/pesticide-worker-safety/revised-certification-standards-pesticide-applicators' },
    { label: 'Penn State Extension: Reduce your exposure to pesticides, wear gloves', url: 'https://extension.psu.edu/reduce-your-exposure-to-pesticides-wear-gloves' },
    { label: 'ESA Certification: ACE exam content outline (last updated July 2015)', url: 'https://entocert.org/certification/ace/exam/outline' },
  ],
};

/**
 * Tactical IPM Blueprint (ACE Module 3, IPM tools and practice).
 * Sources: California DPR use-site interpretations (vol. 8 ch. 4); University of Kentucky PSEP
 * formulations; NPIC boric acid fact sheet; UNL Extension G2066 (IRAC groups); EPA PR Notice
 * 2017-1; ESA ACE content outline.
 */
const TACTICAL_IPM_GUIDE: DeckGuide = {
  metaDescription:
    'ACE Module 3 in the field: general, spot and crack and crevice use sites, what each formulation costs you, and rotating insecticides by IRAC group.',
  question: 'How do you choose an insecticide formulation and rotate modes of action?',
  answer:
    'Fit the formulation to the surface and the site, then rotate by mode of action group, not by brand. The group is the IRAC number EPA asks registrants to print in a box on the label’s front panel. Two brands with different names can share one group, so switching products without switching groups does little against a resistant population.',
  fact: 'EPA PR Notice 2017-1 asks registrants to print the mode of action group in a black-bordered box in the upper right corner of the label’s front panel, using IRAC codes for insecticides.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'Use sites: where the product is allowed to go',
      paragraphs: [
        'California’s Department of Pesticide Regulation publishes the use-site definitions it reads labels by. Three of them carry most structural work.',
      ],
      items: [
        {
          term: 'General',
          body: 'Product applied to broad surfaces such as walls, floors and ceilings, or as an exterior treatment.',
        },
        {
          term: 'Spot',
          body: 'Limited areas that food and utensils will not contact and workers do not ordinarily touch, such as floors and the bases or undersides of equipment. For this purpose a spot will not exceed two square feet.',
        },
        {
          term: 'Crack and crevice',
          body: 'Small amounts placed into the cracks and crevices where insects hide or enter, such as expansion joints and gaps between equipment and floors. The tool has to match the formulation: a pin-stream tip for emulsifiable or oil sprays, an injection tube for pressurized sprays, a bulb duster for dusts. Only minimal amounts should be left on the surface.',
        },
      ],
    },
    {
      heading: 'Formulations: know the trade-off before you mix',
      paragraphs: [
        'The University of Kentucky’s applicator training material lists what each formulation gives you and what it costs. Module 3 adds how each holds up on porous surfaces like brick.',
      ],
      items: [
        {
          term: 'Emulsifiable concentrate (EC)',
          body: 'An oil-soluble active ingredient that needs some agitation in the tank. It is easily absorbed through skin and may burn tender foliage. Module 3 ranks it last for residual on porous surfaces.',
        },
        {
          term: 'Wettable powder (WP)',
          body: 'Excellent residual. On porous material only the water carrier soaks in, so the particles stay on the surface where insects walk. The price is a high inhalation hazard while pouring and mixing, and good agitation in the tank.',
        },
        {
          term: 'Suspension concentrate or flowable (SC, F, L)',
          body: 'It settles and needs moderate agitation. Module 3 gives it better residual than an EC on porous surfaces, with less skin absorption.',
        },
        {
          term: 'Microencapsulated',
          body: 'It needs agitation, and Kentucky warns that microencapsulated products may be very hazardous to bees. Keep that in mind on an exterior band near anything in bloom.',
        },
        {
          term: 'Baits and dusts',
          body: 'A bait is a ready-to-use mix of active ingredient and food or another attractant, and Module 3 notes it has to compete with whatever else the pest can eat. Boric acid is the dust most techs know. The National Pesticide Information Center says it kills insects that eat it and can also scratch and damage their exterior.',
        },
      ],
    },
    {
      heading: 'Mode of action groups on structural labels',
      paragraphs: [
        'IRAC sorts insecticides by the target they hit in the insect, and the group number is what you rotate on. University of Nebraska-Lincoln Extension’s classification lists, among others: 1A carbamates and 1B organophosphates; 2B fipronil; 3A pyrethroids such as bifenthrin, permethrin, deltamethrin and lambda-cyhalothrin; 4A neonicotinoids such as imidacloprid; 6 avermectins, the chloride channel activators; fenoxycarb in 7B and pyriproxyfen in 7C; 13 chlorfenapyr, an uncoupler; 15 benzoylureas such as diflubenzuron; and 22A indoxacarb.',
        'Module 4 adds the distinction the exam likes to test inside group 1: organophosphates inhibit cholinesterase irreversibly, carbamates reversibly.',
      ],
    },
    {
      heading: 'Rotating when control slips',
      paragraphs: [
        'Module 3 says resistance builds fastest when a pest reproduces quickly and the whole population is exposed. UNL’s advice after a control failure is not to reapply the same insecticide, and to move to a different mode of action group with no known cross-resistance. Under PR Notice 2017-1 a label can also tell you to rotate groups, avoid back-to-back use of one group, scout after an application for early signs of resistance, and report suspected resistance to the registrant.',
        'Write the group number on the service record, not only the product name. ESA’s outline places modes of action, chemical classes, resistance, formulations and application technique inside Selection and Implementation of Control Methods, 28% of the ACE exam, and its Evaluation domain asks you to read resistance out of pre- and post-treatment results.',
      ],
    },
  ],
  related: [
    { label: 'General pest exam prep', href: '/academy/exam-prep/general-pest/' },
    { label: 'Lawn and ornamental exam prep', href: '/academy/exam-prep/turf-ornamental/' },
    { label: 'Pesticide Safety Dossier slide deck', href: '/academy/ace/decks/pesticide-safety-dossier/' },
    { label: 'ACE glossary', href: '/academy/ace/glossary/' },
  ],
  sources: [
    { label: 'California DPR: Specific use site interpretations, volume 8, chapter 4', url: 'https://cdpr.ca.gov/wp-content/uploads/2025/01/volume_8_chapter4.pdf' },
    { label: 'University of Kentucky PSEP: Pesticide formulations', url: 'https://www.uky.edu/Ag/Entomology/PSEP/3formulations.html' },
    { label: 'National Pesticide Information Center: Boric acid general fact sheet', url: 'https://www.npic.orst.edu/factsheets/boricgen.html' },
    { label: 'University of Nebraska-Lincoln Extension G2066: Insecticide mode of action (R.J. Wright)', url: 'https://extensionpubs.unl.edu/publication/g2066/na/html/view' },
    { label: 'EPA PR Notice 2017-1: Pesticide resistance management labeling', url: 'https://www.epa.gov/sites/default/files/2017-09/documents/prn-2017-1-pesticide-resistance-management-labeling.pdf' },
    { label: 'ESA Certification: ACE exam content outline (last updated July 2015)', url: 'https://entocert.org/certification/ace/exam/outline' },
  ],
};

/**
 * ACE Stored Product Dossier (ACE Module 10).
 * Sources: ESA ACE content outline; University of Minnesota Extension (pantry pests); Purdue
 * Extension E-37 and E-223; UF/IFAS khapra beetle publication; FDA CPG Sec. 578.450;
 * 21 CFR 117.35 (eCFR).
 */
const STORED_PRODUCT_GUIDE: DeckGuide = {
  metaDescription:
    'Finding the source of a stored product infestation: ID marks for pantry moths, beetles and weevils, heat and freeze figures, khapra beetle and FDA flour limits.',
  question: 'How do you find and control a stored product pest infestation?',
  answer:
    'With stored product pests, find the infested source before anything else. Identify the insect, then check every susceptible product in the building, pet food and birdseed included. Discard infested goods or treat them by heat or deep freeze. Household insecticides do not reach insects inside packages, so a cupboard spray on its own leaves the source in place.',
  fact: 'FDA’s compliance policy guide Sec. 578.450 treats wheat flour as adulterated at an average of 75 or more insect fragments, or 1 or more rodent hairs, per 50 grams.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'What ESA’s outline lists first',
      paragraphs: [
        'ESA’s ACE outline treats stored product and fabric pests as one group, ordered by how likely each is to appear on the exam. The Indian meal moth is first, then cigarette and drugstore beetles, carpet beetles, clothes moths and flour beetles. Psocids are eighth and rice and corn weevils ninth. Module 10 concentrates on grain and pantry insects, so give the fabric pests and psocids some study time of their own.',
      ],
    },
    {
      heading: 'ID marks that point to the source',
      items: [
        {
          term: 'Indianmeal moth',
          body: 'Wingspan 1/2 to 5/8 inch. The base of the front wing is pale gray or tan and the rest reddish-brown with a coppery sheen. Larvae reach 1/2 inch and leave silk webbing in infested food. Minnesota Extension says adults keep flying for up to three weeks after the infested food is thrown out, so moths still turning up well past that point mean a source you have not found.',
        },
        {
          term: 'Rice and granary weevils',
          body: 'A snout on the front of the head. The legless larvae live only inside whole kernels or seeds, and the adults leave small round exit holes.',
        },
        {
          term: 'Sawtoothed grain beetle',
          body: 'Saw-like teeth along each side of the thorax.',
        },
        {
          term: 'Red and confused flour beetles',
          body: 'Both about 3/16 inch. Minnesota Extension notes that the red flour beetle is the one common in homes and the confused flour beetle the one in flour mills.',
        },
        {
          term: 'Cigarette and drugstore beetles',
          body: 'Both about 1/8 inch with the head bent down, and the drugstore beetle has a humped look. Both fly and turn up near windows.',
        },
        {
          term: 'Warehouse and cabinet beetles (Trogoderma)',
          body: 'The larvae are hairy and grow to about 1/4 inch.',
        },
      ],
    },
    {
      heading: 'Khapra beetle: the one you report',
      paragraphs: [
        'UF/IFAS calls the khapra beetle one of the world’s most feared stored-product pests. It is not established in the United States, and every infestation found here has been eradicated. The larvae can go without food for long periods and can sit in diapause for years, and identification takes a microscope. Any suspect adult or larva gets reported immediately to your state regulatory service.',
      ],
    },
    {
      heading: 'Heat, freezing and what not to spray',
      paragraphs: [
        'Purdue and Minnesota Extension give the same household figures: heat infested material in shallow pans at 130°F for at least 30 minutes, or hold it in a freezer at 0°F for at least four days. Purdue says routine insecticide use inside pantries and cabinets is not recommended, and Minnesota adds that any food an insecticide touches has to be thrown out.',
        'Pheromone traps are for monitoring. Purdue’s Indianmeal moth publication says the commercial traps catch males and are used to follow activity in and around a facility. A moth on a sticky card is a lead to follow, not a fix.',
      ],
    },
    {
      heading: 'Food plants: the FDA layer',
      paragraphs: [
        'In a plant covered by FDA’s current good manufacturing practice rule, 21 CFR 117.35(c) says pests must not be allowed in any area of a food plant. The plant has to take effective measures to exclude them, and pesticides may be used only under precautions that protect food, food-contact surfaces and packaging. ESA’s Evaluation domain covers documentation, regulatory requirements and third-party audits, which makes the trap log and the service report part of the job, not paperwork after it.',
      ],
    },
  ],
  related: [
    { label: 'Stored product and fabric pest field photos', href: '/academy/pest-id/stored-product-pests/' },
    { label: 'Commercial and food safety field guide', href: '/fields/commercial-food-safety/' },
    { label: 'Fumigation exam prep', href: '/academy/exam-prep/fumigation/' },
    { label: 'Stored product flashcards', href: '/academy/ace/flashcards/' },
  ],
  sources: [
    { label: 'ESA Certification: ACE exam content outline (last updated July 2015)', url: 'https://entocert.org/certification/ace/exam/outline' },
    { label: 'University of Minnesota Extension: Pantry pests, insects found in stored food', url: 'https://extension.umn.edu/household-insects/pantry-pests-insects-found-stored-food' },
    { label: 'Purdue Extension E-37: Insect pests of home stored foods (2019)', url: 'https://www.extension.entm.purdue.edu/publications/E-37.pdf' },
    { label: 'Purdue Extension E-223: Indianmeal moth (2018)', url: 'https://www.extension.entm.purdue.edu/publications/E-223/E-223.pdf' },
    { label: 'UF/IFAS: Khapra beetle (D.L. Harris, 2024)', url: 'https://ask.ifas.ufl.edu/publication/IN667' },
    { label: 'FDA CPG Sec. 578.450: Wheat flour, insect fragments and rodent hairs', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-578450-wheat-flour-adulteration-insect-fragments-and-rodent-hairs' },
    { label: '21 CFR 117.35: Sanitary operations (eCFR)', url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-117/subpart-B/section-117.35' },
  ],
};

export const DECK_GUIDES_B: Record<string, DeckGuide> = {
  'arthropod-diagnostic-blueprint': ARTHROPOD_DIAGNOSTIC_GUIDE,
  'occasional-invaders-diagnostic-guide': OCCASIONAL_INVADERS_GUIDE,
  'pesticide-safety-dossier': PESTICIDE_SAFETY_GUIDE,
  'tactical-ipm-blueprint': TACTICAL_IPM_GUIDE,
  'ace-stored-product-dossier': STORED_PRODUCT_GUIDE,
};
