import type { DeckGuide } from './academy-deck-guides';

/**
 * Deck guides, batch A. Keyed by deck slug (deckSlug(file)). Merged into DECK_GUIDES in
 * academy-deck-guides.ts. Each guide is written for its own deck only; never share text.
 *
 * All sources below were opened on 2026-11-30. Study-module facts come from
 * lib/content/ace/study-guide.ts and are named as module facts in the copy. Where a module
 * line disagreed with a primary source, the source wins and the module line is left out.
 */

/**
 * ACE Certification Blueprint. No study module is paired with this deck (it is the program
 * overview), so every fact comes from ESA's own certification pages:
 *   entocert.org/ace, /ace/eligibility, /ace/exam, /ace/renew, /ace/resources.
 * The module-to-domain mapping is LTK's editorial reading and is labelled as ours in the copy.
 */
const ACE_CERTIFICATION_BLUEPRINT_GUIDE: DeckGuide = {
  metaDescription:
    'ACE eligibility, exam format and renewal per ESA: 150 questions in three hours, a 75% pass mark, four weighted domains, and 18 CEUs every three years.',
  question: 'What does it take to earn the ACE credential?',
  answer:
    'The Entomological Society of America’s Associate Certified Entomologist credential requires a current U.S. applicator license, at least five years of verifiable pest management experience, two professional references and a passed exam. The exam is 150 multiple-choice and true-false questions, closed book, taken online with a proctor in one sitting of three hours or less. Passing is 75%.',
  fact: 'ESA weights the ACE exam by four domains: Inspection and Identification 45%, Selection and Implementation of Control Methods 28%, Evaluation 15% and Monitoring 12%.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'Who qualifies',
      paragraphs: [
        'ESA built ACE for pest management professionals without a formal entomology degree, and says the National Pest Management Association endorses it. It is for permanent U.S. residents; applicants outside the U.S. go through ACE-International, which drops the license requirement and adds a second exam on pesticide safety.',
      ],
      items: [
        {
          term: 'License',
          body: 'A current license or certificate issued by a U.S. state, the military, a territory or a tribe, of a kind that requires continuing education to stay current. If your state requires no ongoing education, ESA exempts you from that condition. A copy goes to ESA’s certification coordinator with the application.',
        },
        {
          term: 'Experience',
          body: 'Five years of verifiable U.S. pest management experience, shown by a resume, CV or an employer’s attestation. An entomology degree shortens it, counting only experience earned after the degree: three years with a bachelor’s, two with a master’s, one with a PhD. Transcripts go in with the application.',
        },
        {
          term: 'References and ethics',
          body: 'Two letters of professional reference from current or former employers, major clients, colleagues or others who can speak to your professionalism, plus a willingness to follow the ACE Code of Ethics.',
        },
      ],
    },
    {
      heading: 'Exam day and retakes',
      paragraphs: [
        'ESA recommends at least 40 hours of self-study whatever your experience, and says plainly that this exam cannot be crammed for. Since July 2026 every exam is proctored remotely through ProctorU, scheduled from your ESA account. The software scores it on the spot and sends you the result.',
        'Miss 75% and you can sit it again no sooner than 30 days and no later than 365 days after. The application fee covers the first two attempts; each one after that costs $75, or $50 for ESA members. One deadline to put on the calendar: you must pass within one year of the date your application is accepted, or the application expires.',
      ],
    },
    {
      heading: 'Where the 45% comes from',
      paragraphs: [
        'ESA publishes its weights by domain, not by pest group, and breaks each domain into skills and tasks. Nearly half the test is inspection and identification. Here is how we line the eleven LTK study modules up against the four domains. The mapping is our reading, not ESA’s.',
      ],
      items: [
        {
          term: 'Inspection and Identification, 45%',
          body: 'Module 1 for the body characters, then the ID material in Modules 5 through 11: cockroach egg capsules, ant nodes and antennae, fly breeding sites, frass and exit holes.',
        },
        {
          term: 'Selection and Implementation of Control Methods, 28%',
          body: 'Module 3 on formulations and modes of action, Module 4 on labels and safety, and the control lines inside each pest module.',
        },
        {
          term: 'Evaluation, 15%',
          body: 'Did the work do its job? Follow-up inspections, catch counts compared visit to visit, and the service records Module 2 says protect the company.',
        },
        {
          term: 'Monitoring, 12%',
          body: 'The sticky, light and pheromone traps and other tools listed in Module 2, plus the pheromone and light trap notes in the stored product and fly modules.',
        },
      ],
    },
    {
      heading: 'Keeping it once you have it',
      paragraphs: [
        'ACE is issued as a digital credential and renews every three years with no retest. Each renewal takes a copy of your current applicator license, a signed Code of Ethics statement, the $375 fee ($295 for ESA members) and at least 18 CEUs earned in the prior three-year period. ESA notes these are often the same credits you already report to your state. You can sit on inactive status for no more than two consecutive years before you reactivate or lose the credential.',
        'For reading, ESA’s resources page describes IPM for the Urban Professional as a study guide for the ACE, and lists the Mallis Handbook of Pest Control and Truman’s Scientific Guide to Pest Control Operations among its additional references.',
      ],
    },
  ],
  related: [
    { label: 'ACE prep: all eleven study modules', href: '/academy/ace/' },
    { label: 'Full-length ACE practice test', href: '/academy/ace/practice-test/' },
    { label: 'ACE glossary', href: '/academy/ace/glossary/' },
    { label: 'State CEU requirements', href: '/academy/ceu/' },
  ],
  sources: [
    { label: 'ESA Certification: Associate Certified Entomologist (ACE) program', url: 'https://entocert.org/ace' },
    { label: 'ESA Certification: ACE eligibility requirements', url: 'https://entocert.org/ace/eligibility' },
    { label: 'ESA Certification: ACE exam information', url: 'https://entocert.org/ace/exam' },
    { label: 'ESA Certification: ACE renewal requirements', url: 'https://entocert.org/ace/renew' },
    { label: 'ESA Certification: ACE study resources', url: 'https://entocert.org/ace/resources' },
  ],
};

/**
 * Urban Fly Diagnostics, paired with ACE Module 7 (Flies). Sources:
 *   Colorado State University Extension fact sheet 5.502, Flies in the Home (Cranshaw and
 *   Peairs, reviewed August 2025).
 *   University of Kentucky ENTFACT-624, Cluster Flies, Face Flies and Blow Flies in Homes
 *   (M. Potter). Its insecticide recommendations (diazinon, malathion) are not repeated.
 *   Penn State Extension, Cluster Flies (S. Jacobs).
 * Deliberately different from the Pest ID flies guide (academy-pest-id-guides.ts), which
 * covers small-fly and filth-fly ID from Texas A&M and UC IPM: this guide works from season
 * and source, and covers what fails.
 */
const URBAN_FLY_DIAGNOSTICS_GUIDE: DeckGuide = {
  metaDescription:
    'Trace fly complaints to the source: drain film, fruit, potting mix, a dead animal behind a wall, or cluster flies that came in for winter and never bred inside.',
  question: 'How do you trace a fly complaint back to its source?',
  answer:
    'Start with which fly it is and when it showed up. Small flies indoors are breeding inside, in fruit, drain film, food waste or wet potting mix. Cluster flies in fall and winter came in from outside and do not breed indoors. A burst of metallic blow flies, sometimes after wandering maggots, points to a dead animal behind a wall.',
  fact: 'Colorado State University Extension: drain fly larvae feed on the bacteria coating continuously wetted plumbing, and pour-down cleaners such as lye or hot water kill few, if any, of the flies developing there.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'Small flies: the source is inside the building',
      paragraphs: [
        'Module 7 says it in one line: small fly complaints almost always point to a breeding source, so find it before you spray. Colorado State adds what matters on the follow-up visit.',
      ],
      items: [
        {
          term: 'Fruit (vinegar) flies',
          body: 'Overripe fruit and the residue in unwashed beverage containers. Adults already flying can hang on for a week or more after the source is gone, so a few flies at the next visit do not mean the job failed.',
        },
        {
          term: 'Moth (drain) flies',
          body: 'The larvae live on the bacterial film inside plumbing that stays wet. Lye and hot water leave that film in place. Colorado State says foaming enzyme drain cleaners do a better job.',
        },
        {
          term: 'Phorid (humpbacked) flies',
          body: 'Indoors, often breeding in food waste associated with drains. Module 7 adds sewers and decaying matter under slabs, and the quick stop-start run that gives them away.',
        },
        {
          term: 'Fungus gnats',
          body: 'Potting mixes, especially ones high in organic matter. Overwatering, common in fall and winter, increases both the fungi and the gnats. Module 7 makes this the exam answer for gnats in an office full of plants.',
        },
      ],
    },
    {
      heading: 'Big flies: read the season first',
      items: [
        {
          term: 'Cluster flies',
          body: 'Pollenia rudis is a little bigger than a house fly, moves sluggishly and carries short golden hairs on the thorax, per the University of Kentucky. The larvae develop as parasites inside earthworms, and Penn State counts three to four or more generations a season in Pennsylvania. Adults hunt for overwintering sites from late summer, slip into walls, attics and basements through small openings that screens do not stop, and turn up at windows on warm days from late fall into spring.',
        },
        {
          term: 'Blow flies',
          body: 'Shiny metallic blue or green, strong fliers drawn to lamps. Colorado State says they commonly breed in carrion or pet waste, and on the rare occasions large numbers show up indoors, they are breeding on a dead animal behind a wall, usually a mouse or squirrel. Migrating maggots sometimes come first. That wandering larva is the stage Module 7 says clients are most likely to see. Colorado State calls these events usually short-lived and self-limiting.',
        },
      ],
    },
    {
      heading: 'What works on overwintering flies, and what backfires',
      paragraphs: [
        'Penn State calls exclusion the best method: good silicone or silicone-latex caulk around windows, doors, siding, utility pipes, chimneys and fascia, and repaired screens. Colorado State’s fact sheet puts the sealing deadline at the end of August. An exterior pyrethroid or dinotefuran application by a licensed operator, made in autumn just before the flies gather, can help, but Penn State notes sunlight breaks it down, so it may last only a few days to a week.',
        'Once the flies are inside the voids, Penn State advises against insecticides there. A dust in the wall can kill many flies but can also attract carpet beetles, and an attic fogger does nothing about flies still coming out of the walls. Find where they reach the living space, around baseboards, trim, exhaust fans and ceiling lights, and caulk those gaps. Colorado State says the ones that wander out usually die within a couple of weeks.',
      ],
    },
    {
      heading: 'Traps report the problem; they do not fix it',
      paragraphs: [
        'Colorado State is direct about it: used alone, no kind of fly trap gives satisfactory control, and fly paper catches few of the other flies found indoors. Traps earn their place alongside sanitation and exclusion. On commercial accounts, Module 7 points out that dated light trap counts by location are how you show the program is working.',
      ],
    },
  ],
  related: [
    { label: 'ACE Module 7: flies', href: '/academy/ace/flies/' },
    { label: 'Flies, mosquitoes and ticks: field ID notes', href: '/academy/pest-id/flies-mosquitoes-ticks/' },
    { label: 'Commercial food safety field guide', href: '/fields/commercial-food-safety/' },
    { label: 'ACE practice test', href: '/academy/ace/practice-test/' },
  ],
  sources: [
    {
      label: 'Colorado State University Extension: Flies in the Home, fact sheet 5.502 (W.S. Cranshaw and F.B. Peairs)',
      url: 'https://extension.colostate.edu/resource/flies-in-the-home/',
    },
    {
      label: 'University of Kentucky Entomology: ENTFACT-624, Cluster Flies, Face Flies and Blow Flies in Homes (M. Potter)',
      url: 'https://entomology.mgcafe.uky.edu/ef624',
    },
    { label: 'Penn State Extension: Cluster Flies (S. Jacobs)', url: 'https://extension.psu.edu/cluster-flies' },
  ],
};

/**
 * Ant Identification Field Guide, paired with ACE Module 6 (Ants). Sources:
 *   Texas A&M AgriLife Extension Entomology, ACE Preparation Course: Ant Biology and
 *   Identification (PDF, photos credited to M. Merchant).
 *   UF/IFAS EDIS IN533, Pharaoh Ant (Nickerson, Harris and Fasulo).
 *   Nebraska Extension, Ants (K. Chapman and J. Green).
 * Module 6 places the odorous house ant in Myrmicinae; Texas A&M places it in Dolichoderinae,
 * which this guide follows. Module 6 says sprays cause pharaoh ant budding; UF names repellent
 * baits, which is what this guide says.
 */
const ANT_IDENTIFICATION_GUIDE: DeckGuide = {
  metaDescription:
    'Identify structural ants by node count, the tip of the gaster and the antennal club, then match control to the colony: pharaoh, odorous house, carpenter ants.',
  question: 'How do you identify a structural ant by its nodes and antennae?',
  answer:
    'Use a worker and a hand lens to count the waist nodes. One node plus a round, hair-fringed opening at the gaster tip means a formicine, such as a carpenter ant. One node with a slit-like opening means a dolichoderine, such as the odorous house ant. Two nodes and a sting mean a myrmicine: pharaoh, pavement or fire ant.',
  fact: 'Texas A&M AgriLife’s ACE prep course separates pharaoh ants, which have 12-segment antennae with a 3-segmented club, from look-alike thief ants, which have a 2-segmented club.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'Three subfamilies, three gaster tips',
      paragraphs: [
        'Texas A&M’s ACE prep material makes the point that ants are a bigger ID job than cockroaches, with eight times as many structural pest species, and that you usually need workers for an accurate ID. Module 6 gives the reason: queens and males look alike across many species.',
      ],
      items: [
        {
          term: 'Formicinae: one node, fringe of hairs',
          body: 'The formic acid sprayers. Carpenter ants are large at 1/4 to 1/2 inch, polymorphic, and evenly rounded along the top of the thorax in profile. Crazy ants (Paratrechina and Nylanderia) carry a row of paired hairs on top of the thorax. Rover ants are about 1/16 inch with nine antennal segments and no club.',
        },
        {
          term: 'Dolichoderinae: one node, slit at the tip',
          body: 'The ones that smell. The odorous house ant has a flattened node that hides under the gaster and gives off a rotten coconut or blue cheese smell when crushed. The Argentine ant has a pointed node, a smooth hairless back and a stale, greasy smell. The ghost ant belongs here too.',
        },
        {
          term: 'Myrmicinae: two nodes and a sting',
          body: 'Pharaoh, pavement, fire, acrobat and harvester ants, with no fringe of hairs at the tip. Pavement ants show ridges running the length of the head and spines on the thorax. Acrobat ants have thoracic spines and a heart-shaped gaster seen from above.',
        },
      ],
    },
    {
      heading: 'Look-alikes that change the job',
      items: [
        {
          term: 'Pharaoh ant or thief ant',
          body: 'Both tiny two-node ants, and Nebraska Extension says thief ants are often confused with pharaoh ants. Count the club: three segments for pharaoh, two for thief. UF puts pharaoh workers at about 1.5 to 2 mm, yellowish to light brown or red with a darker gaster. Nebraska puts thief ants at about 1/20 inch, orange-brown, with no thoracic spines.',
        },
        {
          term: 'Odorous house ant or Argentine ant',
          body: 'Flat node against pointed node. Both run strong trails you can follow back to the colony, Texas A&M says treating the nest alone rarely works for either, and both take sweet baits.',
        },
        {
          term: 'Carpenter ant or field ant',
          body: 'Both are one-node ants, but Nebraska Extension describes an evenly rounded thorax on carpenter ants and an unevenly rounded one on field ants, which nest outdoors.',
        },
        {
          term: 'Fire ant',
          body: 'Polymorphic, a two-segmented antennal club, a sting and no thoracic spines. Texas A&M says the mound and the sting are the easiest giveaways.',
        },
      ],
    },
    {
      heading: 'Why the pharaoh ant ID matters most',
      paragraphs: [
        'UF/IFAS says baits are now the preferred control for pharaoh ants, and they should be non-repellent, because repellent baits can make the colony fracture and bud into daughter colonies. A large colony can hold several hundred queens. In hospitals they put burn patients and newborns at extra risk, and UF lists Salmonella, Staphylococcus and Streptococcus among the pathogens they can carry. An IGR bait stops worker production and sterilizes the queen, but colonies can take weeks or months to die out, so set the client’s expectations at the first visit.',
        'Carpenter ants are the other ID with a long tail. Texas A&M calls them difficult to bait, and Module 6 notes satellite colonies in structures that have to be traced back to the parent colony.',
      ],
    },
  ],
  related: [
    { label: 'ACE Module 6: ants', href: '/academy/ace/ants/' },
    { label: 'Pest ID library: ants', href: '/academy/pest-id/ants/' },
    { label: 'ACE Module 11: carpenter ants and other WDI', href: '/academy/ace/wood-destroying-insects/' },
    { label: 'General pest exam prep', href: '/academy/exam-prep/general-pest/' },
  ],
  sources: [
    {
      label: 'Texas A&M AgriLife Extension Entomology: ACE Preparation Course, Ant Biology and Identification (PDF)',
      url: 'https://extensionentomology.tamu.edu/wp-content/uploads/sites/6/2021/03/06-ACE-Prep-Course-Ants.pdf',
    },
    {
      label: 'UF/IFAS EDIS IN533: Pharaoh Ant, Monomorium pharaonis (Nickerson, Harris and Fasulo)',
      url: 'https://ask.ifas.ufl.edu/publication/IN533',
    },
    { label: 'Nebraska Extension: Ants (K. Chapman and J. Green)', url: 'https://hles.unl.edu/insects/urban-entomology/ants/' },
  ],
};

/**
 * IPM Strategic Blueprint, paired with ACE Module 2 (IPM Principles). Sources:
 *   US EPA, Integrated Pest Management (IPM) Principles.
 *   UC IPM (University of California Agriculture and Natural Resources), What Is IPM?
 *   US EPA, About Pesticide Tolerances.
 * Module 2 says FDA and USDA regulate pesticide applications in food facilities. EPA's page
 * says EPA regulates pesticides and sets tolerances, with USDA and FDA enforcing tolerances;
 * this guide says what EPA says.
 */
const IPM_STRATEGIC_BLUEPRINT_GUIDE: DeckGuide = {
  metaDescription:
    'The steps of an IPM program as EPA and UC IPM define them: action thresholds, monitoring and ID, prevention, then the least risky control that still works.',
  question: 'What are the steps of an integrated pest management program?',
  answer:
    'EPA lays IPM out in four tiers: set an action threshold, monitor and identify the pest, prevent it from becoming a threat, then control it with effective, less risky methods first. Targeted pesticide application comes next if needed, and broadcast spraying of non-specific pesticides is the last resort. Identification comes before any product decision.',
  fact: 'UC IPM lists six core components of an IPM program, and the sixth is assessing the effect of pest management after action is taken.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'A threshold is a decision point',
      paragraphs: [
        'EPA defines an action threshold as the point at which pest populations or environmental conditions indicate that control must be taken, and says seeing a single pest does not always mean control is needed. Module 2 puts it in account terms: one cockroach in a hospital matters, one cricket outside a warehouse may not.',
        'Our advice: write the threshold for each account down before the first service. When the client, the auditor and the next technician can all read what triggers a treatment, nobody argues about it after the fact.',
      ],
    },
    {
      heading: 'Monitoring and ID come before the product',
      paragraphs: [
        'EPA’s second tier exists because not every organism needs control and some are beneficial. Accurate monitoring and identification keep pesticides from going down when they are not needed, or going down as the wrong kind. UC IPM says correct identification is key to knowing whether a pest is even likely to become a problem.',
        'Module 2 lists what an IPM inspection looks for beyond a sanitation report: what the pest needs to live (food, water and shelter), signs of activity, entry points and program gaps. The same module’s monitoring list runs from sticky, light and pheromone traps to moisture meters, borescopes and trained dogs.',
      ],
    },
    {
      heading: 'Control, least disruptive first',
      paragraphs: ['UC IPM sorts the tools into four groups. Its definitions are short enough to learn as written.'],
      items: [
        {
          term: 'Cultural',
          body: 'Practices that reduce pest establishment, reproduction, dispersal and survival. In a building, that is sanitation, harborage reduction and the pest-proof design Module 2 describes.',
        },
        {
          term: 'Mechanical and physical',
          body: 'Methods that kill a pest directly, block it out, or make the environment unsuitable for it: exclusion, trapping, vacuuming, temperature.',
        },
        {
          term: 'Biological',
          body: 'Natural enemies: predators, parasites, pathogens and competitors.',
        },
        {
          term: 'Chemical',
          body: 'Pesticides, used only when needed and alongside other approaches, choosing the most selective option and favoring bait stations over sprays and spot treatments over broadcast ones.',
        },
      ],
    },
    {
      heading: 'Food plants: who regulates what',
      paragraphs: [
        'EPA regulates the pesticides and sets the tolerances, the limits on residue that may remain in or on food sold in the U.S. USDA enforces those tolerances for meat, poultry and some egg products, and FDA enforces them for other foods. Inside the plant, Module 2 adds the layers a technician answers to on top of the label: Good Manufacturing Practices for contractor conduct and the third-party auditors who check compliance.',
        'Close the loop with UC IPM’s last component. After you act, check whether it worked, and keep the monitoring records that prove it. Module 2 says that paperwork is what protects the company and shows the client what they are paying for.',
      ],
    },
  ],
  related: [
    { label: 'ACE Module 2: IPM principles', href: '/academy/ace/ipm-principles/' },
    { label: 'ACE Module 3: IPM tools and practice', href: '/academy/ace/ipm-tools-practice/' },
    { label: 'Tactical IPM Blueprint slide deck', href: '/academy/ace/decks/tactical-ipm-blueprint/' },
    { label: 'Commercial food safety field guide', href: '/fields/commercial-food-safety/' },
  ],
  sources: [
    {
      label: 'US EPA: Integrated Pest Management (IPM) Principles',
      url: 'https://www.epa.gov/safepestcontrol/integrated-pest-management-ipm-principles',
    },
    { label: 'UC IPM, University of California: What Is IPM?', url: 'https://ipm.ucanr.edu/what-is-ipm/' },
    { label: 'US EPA: About Pesticide Tolerances', url: 'https://www.epa.gov/pesticide-tolerances/about-pesticide-tolerances' },
  ],
};

/**
 * Structural Cockroach Diagnostic Blueprint, paired with ACE Module 5 (Cockroaches). Sources:
 *   Rutgers Cooperative Extension FS1327, Cockroach Species in New Jersey and Their Control
 *   Strategies (C. Wang and R. Cooper, November 2020).
 *   University of Georgia, Cockroaches, Blattodea (Suiter, Forschler, Ames, Hoebeke, 2022).
 *   Purdue Extension E-23-W, Cockroaches (G.W. Bennett, November 2017).
 * Module 5 lines not repeated because these sources contradict or do not support them:
 * brownbanded "does not fly" (Rutgers: adult males fly), American cockroach in attics (UGA:
 * rarely if ever), American "strong flier" (Rutgers: rarely flies), Asian "cannot breed
 * indoors" (UGA: rarely indoors), Oriental 1 to 2 years (Rutgers: about one year).
 */
const STRUCTURAL_COCKROACH_GUIDE: DeckGuide = {
  metaDescription:
    'Where to inspect first for German, brownbanded, American, Oriental, smokybrown and Asian cockroaches, and the field marks that confirm each species.',
  question: 'Where do you inspect first for each structural cockroach species?',
  answer:
    'The species sets the search. German cockroaches live only indoors, around warm appliances and water. Brownbanded cockroaches spread through the whole structure and favor warm spots, even away from food. American cockroaches breed in sewers and damaged plumbing. Oriental cockroaches stay near damp places. Smokybrown cockroaches use tree holes, attics, crawlspaces and sheds, and rarely sewers.',
  fact: 'Rutgers Cooperative Extension: a German cockroach female carries an egg capsule of about 40 eggs until just before it hatches, and the life cycle from egg to egg takes about 100 days.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'Species, harborage and the mark that confirms it',
      items: [
        {
          term: 'German (Blattella germanica)',
          body: 'Adults 13 to 16 mm with two dark parallel stripes on the pronotum, winged but unable to fly. Rutgers finds them in undisturbed cracks around the stove and refrigerator, and around sinks, toilets and tubs. Seeing them in daylight typically means a severe infestation. UGA calls it an obligate indoor pest.',
        },
        {
          term: 'Brownbanded (Supella longipalpa)',
          body: 'German-sized, with a pale band at the wing base and another a third of the way along. Only adult males fly. Females glue capsules of about 18 eggs in cracks or on surfaces, and Rutgers finds them in warm spots such as near water heaters, often away from food and moisture. Purdue notes infestations often arrive in luggage, furniture or shipped goods.',
        },
        {
          term: 'American (Periplaneta americana)',
          body: 'Rutgers gives 34 to 53 mm, reddish brown with a yellow margin on the pronotum. It rarely flies except in hot, humid summer weather. It breeds in city sewer lines and damaged or abandoned plumbing and turns up in basements and heating ducts. Development runs from about 210 days to more than two years. UGA says it is rarely, if ever, found in attics.',
        },
        {
          term: 'Oriental (Blatta orientalis)',
          body: 'Shiny black to dark reddish brown. Male wings cover about three quarters of the abdomen and still do not fly; females have only wing pads. Rutgers finds them near damp places and says to cut back mulch and vegetation along the foundation. Purdue notes they can come in through sewer openings.',
        },
        {
          term: 'Smokybrown (Periplaneta fuliginosa)',
          body: 'About 1.5 inches and uniformly dark cherry to dark red. UGA ties it to Southern yards with mature hardwoods. First-instar nymphs have a white band behind the thorax and white antenna tips, and they are not very mobile, so finding them means an egg case hatched close by.',
        },
        {
          term: 'Asian (Blattella asahinai)',
          body: 'Nearly identical to the German cockroach, with longer, narrower wings. Unlike the German, it readily flies and comes to lights. UGA puts it outdoors in shaded leaf litter, mulch and tall grass, rarely indoors unless light draws it in, and recommends cutting back night lighting.',
        },
      ],
    },
    {
      heading: 'Two splits that change the whole inspection',
      paragraphs: [
        'American or smokybrown: both are large Periplaneta, but UGA says the American is rarely if ever in attics and the smokybrown is rarely if ever in sewers. Get that wrong and you spend the visit in the wrong end of the building.',
        'German or Asian: the same two stripes on the pronotum. A tan cockroach flying to a porch light at night points to Asian and an outdoor program. One running under the dishwasher at noon points to German and a serious indoor problem.',
      ],
    },
    {
      heading: 'Monitor, then bait',
      paragraphs: [
        'Rutgers uses sticky traps to map presence and distribution, along baseboards where invaders come in. Purdue says traps pinpoint where cockroaches are but usually need baits or sprays alongside them, and puts sanitation ahead of any chemical. For German cockroaches, UGA calls total-release aerosols ineffective and says heavy infestations can take 12 to 15 bait stations. Module 5 adds two exam points: if pyrethroid treatments keep failing, suspect resistance and change chemical class; and young nymphs feed on older cockroach feces, which competes with your bait in a fresh infestation.',
      ],
    },
  ],
  related: [
    { label: 'ACE Module 5: cockroaches', href: '/academy/ace/cockroaches/' },
    { label: 'Pest ID library: cockroaches', href: '/academy/pest-id/cockroaches/' },
    { label: 'ACE Module 3: rotating modes of action', href: '/academy/ace/ipm-tools-practice/' },
    { label: 'General pest exam prep', href: '/academy/exam-prep/general-pest/' },
  ],
  sources: [
    {
      label: 'Rutgers Cooperative Extension FS1327: Cockroach Species in New Jersey and Their Control Strategies (C. Wang and R. Cooper, 2020)',
      url: 'https://extension.rutgers.edu/fs1327',
    },
    {
      label: 'University of Georgia: Cockroaches, Blattodea (Suiter, Forschler, Ames and Hoebeke, 2022)',
      url: 'https://ipm.uga.edu/files/2025/08/cockroach-fact-sheet.pdf',
    },
    {
      label: 'Purdue Extension E-23-W: Cockroaches (G.W. Bennett, 2017)',
      url: 'https://extension.entm.purdue.edu/publications/E-23/E-23.pdf',
    },
  ],
};

/**
 * ACE Insect Biology, paired with ACE Module 1 (Insect Biology and Morphology). Sources:
 *   NC State University ENT 425 General Entomology pages: Exoskeleton, Respiratory System,
 *   Morphogenesis, Mouthparts, Legs.
 *   NPIC, Diatomaceous Earth general fact sheet; NPIC, Insect Growth Regulators.
 *   Colorado State University Extension, Insect Control: Horticultural Oils (Cranshaw and
 *   Baxendale, reviewed August 2025).
 * Module 1 spells the German cockroach "Blatella"; the correct genus is Blattella. Module 3's
 * line calling boric acid a physical toxicant is not repeated.
 */
const ACE_INSECT_BIOLOGY_GUIDE: DeckGuide = {
  metaDescription:
    'How insect anatomy explains insecticide action: the waxy cuticle and desiccant dusts, spiracles and oils, and why metamorphosis decides which stage an IGR hits.',
  question: 'How does insect anatomy explain the way insecticides work?',
  answer:
    'Each body system is a target. A wax layer on the cuticle holds water in, and diatomaceous earth kills by absorbing oils and fats from the cuticle until the insect dries out. Air enters through spiracles, which horticultural oils can block. Insect growth regulators mimic hormones in young insects, so the type of metamorphosis decides which stage they hit.',
  fact: 'NPIC: adult insects usually survive insect growth regulator treatments, while treated eggs may never hatch and treated pupae may never become reproducing adults.',
  updatedOn: '2026-11-30',
  sections: [
    {
      heading: 'The cuticle: what a product has to get through',
      paragraphs: [
        'NC State’s general entomology course divides the integument into the epicuticle on the outside, the procuticle beneath it (hard exocuticle over soft endocuticle in some body regions), the epidermis that secretes it all, and a basement membrane. Chitin runs through the procuticle as microfibers in a protein matrix. Just above the cuticulin layer sits a single layer of wax molecules, the main barrier to water moving in or out of the body.',
        'That wax layer is why desiccants work. NPIC says diatomaceous earth makes insects dry out and die by absorbing the oils and fats from the cuticle of the exoskeleton. Module 1 puts silica aerogel in the same group.',
      ],
    },
    {
      heading: 'Spiracles and tracheae',
      paragraphs: [
        'Air enters through spiracles along the sides of the thorax and abdomen, usually one pair per segment, each closed by small muscle-driven valves. From there it runs through branching tracheae to tracheoles, where gases pass to and from the cells, largely by diffusion. Colorado State Extension says horticultural oils kill by blocking those air holes, and adds that oils may also act as poisons by interacting with the insect’s fatty acids. Module 4 lists the spiracles as the way fumigants get in.',
      ],
    },
    {
      heading: 'Molting and metamorphosis pick the life stage',
      paragraphs: [
        'Hormones trigger each molt once growth hits the limit of the old exoskeleton. Every molt ends one instar and starts the next, and molting stops once the insect is an adult. NC State sets out two development patterns that matter for pest work.',
      ],
      items: [
        {
          term: 'Hemimetabolous (gradual)',
          body: 'Body form changes a little with each molt and wings develop in steps. The immatures are nymphs. Module 1 adds that nymphs resemble the adults and puts cockroaches and termites in this group.',
        },
        {
          term: 'Holometabolous (complete)',
          body: 'The larvae look nothing like the adults, then molt into an immobile pupa and transform completely. Module 1 lists flies, beetles, fleas and ants here. Fly maggots are the vermiform larval type, and flies pupate inside a puparium.',
        },
      ],
    },
    {
      heading: 'Why that matters for IGRs',
      paragraphs: [
        'NPIC says treated eggs may never hatch, some larvae stay juvenile until they die, and treated pupae may never become reproducing adults, but adults usually survive. On a heavy cockroach account an IGR will not take down the adults the client is looking at, so Module 1’s advice to match IGRs and adulticides to the life stage is a practical one.',
      ],
    },
    {
      heading: 'Mouthparts and legs: the exam details',
      items: [
        {
          term: 'Mouthparts',
          body: 'Chewing mandibles move side to side, as in cockroaches, ground beetles, beetle larvae and caterpillars. Female mosquitoes pierce skin with a six-stylet proboscis. House flies and blow flies sponge up liquid food and may regurgitate enzymes onto solids first. Module 1’s exam rule follows: a piercing-sucking insect cannot leave chewing damage.',
        },
        {
          term: 'Leg segments',
          body: 'Coxa, trochanter, femur, tibia, tarsus, in that order from the body out, with the pretarsus at the tip. Legs built for running are cursorial, for jumping saltatorial, for digging fossorial and for seizing raptorial.',
        },
      ],
    },
  ],
  related: [
    { label: 'ACE Module 1: insect biology and morphology', href: '/academy/ace/biology-morphology/' },
    { label: 'ACE Module 4: toxicology, safety and laws', href: '/academy/ace/toxicology-safety-laws/' },
    { label: 'ACE flashcards', href: '/academy/ace/flashcards/' },
    { label: 'ACE glossary', href: '/academy/ace/glossary/' },
  ],
  sources: [
    { label: 'NC State University ENT 425: Exoskeleton', url: 'https://genent.cals.ncsu.edu/bug-bytes/exoskeleton/' },
    { label: 'NC State University ENT 425: Respiratory system', url: 'https://genent.cals.ncsu.edu/bug-bytes/respiratory-system/' },
    { label: 'NC State University ENT 425: Morphogenesis', url: 'https://genent.cals.ncsu.edu/bug-bytes/morphogenesis' },
    { label: 'NC State University ENT 425: Mouthparts', url: 'https://genent.cals.ncsu.edu/bug-bytes/mouthparts/' },
    { label: 'NC State University ENT 425: Legs', url: 'https://genent.cals.ncsu.edu/bug-bytes/thorax/legs/' },
    { label: 'National Pesticide Information Center: Diatomaceous earth general fact sheet', url: 'https://npic.orst.edu/factsheets/degen.html' },
    { label: 'National Pesticide Information Center: Insect growth regulators', url: 'https://npic.orst.edu/ingred/ptype/igr.html' },
    {
      label: 'Colorado State University Extension: Insect Control: Horticultural Oils (W.S. Cranshaw and B. Baxendale)',
      url: 'https://extension.colostate.edu/resource/insect-control-horticultural-oils',
    },
  ],
};

export const DECK_GUIDES_A: Record<string, DeckGuide> = {
  'ace-certification-blueprint': ACE_CERTIFICATION_BLUEPRINT_GUIDE,
  'urban-fly-diagnostics': URBAN_FLY_DIAGNOSTICS_GUIDE,
  'ant-identification-field-guide': ANT_IDENTIFICATION_GUIDE,
  'ipm-strategic-blueprint': IPM_STRATEGIC_BLUEPRINT_GUIDE,
  'structural-cockroach-diagnostic-blueprint': STRUCTURAL_COCKROACH_GUIDE,
  'ace-insect-biology': ACE_INSECT_BIOLOGY_GUIDE,
};
