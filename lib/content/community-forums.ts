/**
 * community-forums.ts — long-form guides for individual forum category pages.
 *
 * Keyed by FORUM_CATEGORIES slug (lib/content/hubs.ts). Only categories listed here get a guide;
 * the rest render the template alone. Each guide is written for its own category. Do not copy a
 * guide across categories with the nouns swapped: that is the scaled boilerplate this file exists
 * to avoid.
 *
 * SOURCES for every claim below (no invented rules, counts or quotes):
 *   - Discord channel blurbs: site.discord.channels (lib/site.config.ts)
 *   - Who is in the room, open invite, free: app/join/page.tsx (owner questionnaire 2026-09-29)
 *   - House rules (off-label advice, disagreements, promotion, job posts, privacy):
 *     app/about/code-of-conduct/page.tsx
 *   - Photo tip and the flea viewing-angle note: PHOTO_ID_TIP and ID_NOTES in lib/content/community.ts
 *   - "General pest is the category most technicians license in first": lib/content/exam-prep.ts
 *   - Supervision rules differ by state; South Dakota allows no supervised applications:
 *     lib/content/state-research.ts (SD notes and the state category notes)
 *   - Member pricing and pay reports, incl. the Jan 2025 #job-board pay thread: PRICING_TALK and
 *     PAY_TALK in lib/content/community.ts; framing from app/trade/pay-and-pricing/page.tsx
 *   - Job leads are leads, not verified listings; board postings carry a pay range:
 *     app/trade/jobs/page.tsx
 *   - Owner guides and their sources: lib/content/owner-topics.ts
 *   - Starting a company covers TX, WA, FL, CA, SC: lib/content/start-company.ts
 *   - Software guides: lib/content/software.ts
 *   - Member content is paraphrased, dated and credited to a role: lib/content/community.ts header
 *
 * Added for the other eleven categories and the hub (each outbound source opened 2026-11-30 and
 * linked in the visible copy where it is used):
 *   - Repo: CREW_PICKS, CHEM_TALK, PRICING_TALK, PAY_TALK, ID_NOTES, RESOURCES, AUDIT_TIP
 *     (lib/content/community.ts); licence category names (lib/content/states.ts); discipline facts
 *     (lib/content/disciplines.ts); exam blurbs (lib/content/exam-prep.ts); Lab figures
 *     (lib/content/lab.ts); regulatory items (lib/content/wire.ts); news (lib/content/news.ts);
 *     wildlife and bird rules (lib/content/wildlife.ts); episodes (lib/content/podcast.ts);
 *     house rules (app/about/code-of-conduct/page.tsx).
 *   - Purdue cockroach rotation study (newsroom release, Jun 25, 2019)
 *   - EPA: introduction to pesticide labels; bed bug pesticides and product search; termites;
 *     rodenticide restrictions; sulfuryl fluoride announcement (Jul 30, 2024); neonicotinoid bee
 *     labeling; Endangered Species Protection Bulletins; the EPA and CDC integrated mosquito page
 *   - CDC: rodent seal-up page; integrated mosquito management; bats and rabies
 *   - FDA 21 CFR 117.35 (eCFR); FTC Cooling-Off Rule consumer page; OSHA 29 CFR 1910.134;
 *     UMaine Extension "Respirators and Pesticides II" (2019); NPIC fumigation page;
 *     Federal Register 2017 certification rule and 40 CFR 171.101 (LII); FWS no-permit page;
 *     Florida Statutes 482.226; Texas 4 TAC 7.176 (LII)
 *   Held back for lack of a source opened this session: sprayer calibration figures.
 */

import { site } from '@/lib/site.config';
import type { FORUM_CATEGORIES } from '@/lib/content/hubs';
import { PHOTO_ID_TIP } from '@/lib/content/community';
import type { ForumGuide, GuideSection } from '@/lib/content/community-guide';

type ForumSlug = (typeof FORUM_CATEGORIES)[number]['slug'];

const D = site.discord.name;
const S = site.shortName;

export const FORUM_GUIDES: Partial<Record<ForumSlug, ForumGuide>> = {
  rookies: {
    metaTitles: ['Rookies forum: questions from new pest control techs', 'Rookies forum for new pest control techs'],
    metaDescription: `Questions from new pest control techs: licensing exams, pest ID, reading the label, gear and pay. Ask them now in the ${D}, free to join.`,
    intro:
      `Rookies is for your first year or two on a route, and for anyone working toward a first licence. ` +
      `Bring the question you’d feel silly asking on the truck. Members of the ${D} range from first-year techs to veterans, ` +
      `and rookie questions are one of the things people bring in.`,
    sections: [
      {
        heading: 'Start with your state’s licence',
        body: [
          'Every state runs its own licensing, with its own categories, exams and renewal rules. Find yours under [licensing requirements, state by state](/academy/licensing/), then work through [exam prep by category](/academy/exam-prep/). General pest is the category most technicians license in first.',
          'What you’re allowed to do before your own licence comes through depends on the state too. Some let a new hire work under a certified applicator’s direct supervision. South Dakota doesn’t allow supervised applications at all: everyone applying needs their own licence. Ask your manager which rule you’re working under, then check it against your state’s page.',
          'Once you’re licensed, the clock starts on continuing education. [CEU requirements](/academy/ceu/) shows the hours each state asks for, by category.',
        ],
      },
      {
        heading: 'The label is the law',
        body: [
          'New techs get handed a lot of advice. If a rate, a mix or a use site someone suggests doesn’t match the product label, the label wins, whether the advice came from a thread, the Discord or the person who trained you.',
          'Under the [house rules](/about/code-of-conduct/), off-label or unlicensed advice gets called out, and taken down if it needs to be, because acting on it can cost someone their licence or hurt somebody.',
        ],
      },
      {
        heading: 'How to ask so you get a real answer',
        list: [
          'Say what state you work in and what kind of account it is: a house, a restaurant, a warehouse. The right answer often changes with both.',
          `For an ID, post the whole bug. ${PHOTO_ID_TIP} Members point out that you usually see fleas from above on the job, while nearly every reference photo is a side view, so a top shot helps.`,
          'Name the product and formulation you used or plan to use. “I sprayed something” only gets you guesses.',
          'Say what you already tried and what you found on the follow-up.',
          'Arguing technique is fine. Keep it about the work: if it turns personal, the people involved get separated.',
        ],
      },
      {
        heading: 'Where to learn between questions',
        list: [
          'The [pest ID library](/academy/pest-id/) has field photos from members’ routes and ID notes the community has confirmed, like telling an ant from a termite by its antennae, wings and waist.',
          'Group training in the Discord runs study groups for the licensing exam, CEU sessions and hands-on technique walkthroughs.',
          '[Resources the crew recommends](/academy/resources/) lists the podcasts, courses and lookup tools members point each other to.',
          'Still deciding where you want to end up? [Every field in pest control](/fields/) explains what each line of work involves and who licenses it.',
        ],
      },
      {
        heading: 'Gear, pay and the next job',
        body: [
          'Before you spend your own money on a backpack sprayer or boots, see what members actually run on [crew picks](/lab/crew-picks/). Those are member reports with a date on each, not lab tests.',
          '[Pay and pricing talk](/trade/pay-and-pricing/) shows what members have posted about pay, next to national BLS figures. Each number is one member’s market on one date, so use it to start a conversation, not to negotiate an offer.',
          'Job leads get posted in #job-board in the Discord and collected on [the jobs page](/trade/jobs/). They’re leads, not verified listings, so confirm with whoever posted one that the role is still open.',
        ],
      },
    ],
  },

  'owners-operations': {
    metaTitles: ['Owners and operations forum for pest control companies', 'Owners and operations forum for pest control'],
    metaDescription: `Pest control owners and managers on pricing, hiring, insurance, records and software. Ask now in the ${D}, where competitors share the room.`,
    intro:
      `Owners and operations is for the people who run the business side: owner-operators, branch and operations managers, ` +
      `and techs getting ready to go out on their own. In the ${D}, the business and sales channel is where owners and ` +
      `managers compare real numbers on pricing, hiring, routing and marketing. Competitors share the room, and the house rules welcome them.`,
    sections: [
      {
        heading: 'Pricing, with the context attached',
        body: [
          'Members have posted what they charge for specialty work: an hourly rate for height work, a trapping setup for squirrels on a steep roof, and a termite bait-versus-liquid comparison. They’re on [pay and pricing talk](/trade/pay-and-pricing/), each with the month it was posted.',
          'A price without a region, a job type and a date doesn’t travel, because pricing swings hard by market and season. When you post a number, give all three, round it if you like, and leave customer names out.',
        ],
      },
      {
        heading: 'Running the company',
        body: [
          'The [running the business](/trade/owners/) guides are researched against agency pages, regulations and court rulings, and each one lists its sources:',
        ],
        list: [
          '[Hiring your first technician](/trade/owners/hiring-your-first-technician/): what to get right before a new tech treats a single account.',
          '[Insurance a pest control company carries](/trade/owners/business-insurance/): the policies the work calls for.',
          '[Hauling pesticides](/trade/owners/vehicles-and-hazmat/): the DOT and state rules for service trucks that carry product.',
          '[Pesticide application records](/trade/owners/pesticide-recordkeeping/): what to keep and for how long.',
          '[OSHA basics](/trade/owners/osha-for-pest-companies/): which OSHA rules apply, and whether the Worker Protection Standard does.',
          '[Buying or selling a company](/trade/owners/buying-and-selling-a-company/): what buyers look at and what trips deals up.',
        ],
      },
      {
        heading: 'Starting from scratch',
        body: [
          'Opening a company means a business licence of its own, separate from anyone’s applicator licence, plus a certified person named as responsible for it and whatever insurance or bond the state sets. [Going out on your own](/trade/start/) lays those out with sources for Texas, Washington, Florida, California and South Carolina. The [ownership field guide](/fields/ownership/) and the [management field guide](/fields/management/) cover the route into each job.',
        ],
      },
      {
        heading: 'Hiring, software and the back office',
        body: [
          'Recruiting has to stay industry-related, and job posts go in #job-board. Postings on the site’s [jobs board](/trade/jobs/) carry a pay range, no “competitive salary”. Pay is a live argument among members: one #job-board thread in January 2025 worked out that paying unlicensed new hires $5 an hour more than a licensed tech comes to roughly $9,600 a year, and used it to make the case for pay transparency.',
          '[Pest control software, side by side](/lab/software/) has guides to PestPac, FieldRoutes, GorillaDesk, Briostack, ServSuite, Pocomos, Jobber and Housecall Pro. Ask in the Discord what members run, and what they’d change, before you sit through a sales demo.',
        ],
      },
      {
        heading: 'What stays in the room',
        body: [
          `Putting real numbers in front of competitors takes some trust, so here is how it works. The rules of record are ${site.community.rulesLiveIn}, and what gets said there stays there. This site never quotes the Discord word for word and never names a member who hasn’t chosen to be named. When a member’s figure does appear here, it’s paraphrased, dated and credited to a role, such as “${site.shortName} member”, not a person.`,
        ],
      },
    ],
  },

  'general-household': {
    metaTitles: ['General household pest forum: roaches, ants, spiders', 'General household pest control forum'],
    metaDescription: `German roach callbacks, ants that come back, spiders and stinging insects: general household pest talk for licensed techs. Ask now in the ${D}.`,
    intro:
      'General household is the everyday route: German roaches in a kitchen, ants that keep coming back, spiders on the eaves, ' +
      'a wasp nest over the front door. General pest is the category most technicians license in first, so the questions here ' +
      'run from a first-week ID to the callback nobody on the crew can explain.',
    sections: [
      {
        heading: 'What to put in a roach or ant post',
        body: ['A callback question is only as good as the history behind it. Before you post, pull together:'],
        list: [
          'Your state, and the kind of building: a single-family house, or one unit in an apartment building.',
          `Every product that went down on the account in the last few months, by name and formulation, including whatever the customer sprayed from the hardware store. Members point out that roaches need time to “detox” from repellent residue before they’ll take bait (${S} members, 2025-26).`,
          'Where you found activity and how much. Sticky-trap counts by room tell people more than “still a lot”.',
          'Sanitation, clutter and moisture, described plainly. Nobody is judging the customer.',
          'For an ID, the whole insect in focus, with something in the frame for scale.',
        ],
      },
      {
        heading: 'Why rotation beats mixing on German roaches',
        body: [
          'Resistance comes up in nearly every roach callback thread, and there’s field research behind the usual advice. A [Purdue University study released in June 2019](https://www.purdue.edu/newsroom/releases/2019/Q2/rapid-cross-resistance-bringing-cockroaches-closer-to-invincibility.html) followed German roach populations in multi-unit buildings in Indiana and Illinois for six months. Rotating three insecticide classes held populations about flat. A mixture of two products let them grow. One product used alone nearly wiped out a population whose starting resistance to it was low, but where about one roach in ten started out resistant, the population grew. Resistance rose four- to six-fold in a single generation, with cross-resistance to classes those roaches had never been exposed to.',
          'The researchers concluded that control with chemicals alone is almost impossible and recommended integrated pest management. Members’ current bait and spray rotations are on [crew picks](/lab/crew-picks/#chemistry), dated and credited. Check anything you take from there against its own label: the EPA’s [introduction to pesticide labels](https://www.epa.gov/pesticide-labels/introduction-pesticide-labels) says it plainly, using a product in a way its labeling doesn’t allow is a violation of federal law.',
        ],
      },
      {
        heading: 'Ants, spiders and stinging insects',
        list: [
          `Ants: members stop baiting once the soil cools and switch to a liquid into the nest for the cold months (${S} members, 2025-26). When the soil cools depends on where you work, so say where that is, and check the label for the site before you copy anyone’s timing.`,
          'Spiders: treat where they’re coming from and close the entry points, not just the room where the customer saw one (#the-hive-mind, 2025-26). On bite claims, members point to Utah State and Montana State extension, which have debunked hobo spider necrosis.',
          'Stinging insects: yellowjackets nest in cavities such as wall voids and firewood, while bald-faced hornets build round, open-air nests. Mud daubers are solitary and not aggressive, so members treat the eaves for the spiders they feed on and explain that to the customer (#the-hive-mind, 2025-26).',
        ],
      },
      {
        heading: 'Licence, study and listening',
        body: [
          'The category goes by different names: PC (pest control) in Texas, GHP (general household pest control) in Florida, Branch 2 (general pest) in California and Category 7A in South Carolina. Look yours up under [state licensing](/academy/licensing/) and study with [general pest exam prep](/academy/exam-prep/general-pest/).',
          `Past the exam, the ACE modules on [cockroaches](/academy/ace/cockroaches/), [ants](/academy/ace/ants/) and [occasional invaders](/academy/ace/occasional-invaders/) go deeper, and the Lab’s page on [insect growth regulators](/lab/technology/insect-growth-regulators/) covers indoor roach work with IGRs. On the [podcast page](/community/podcast/), ${S}’s Pest Talk on spiders (March 2025, about 75 minutes) covers ID and habitat with a board certified entomologist, and Beyond the Basics: Active Ingredients (February 2025) works through insecticide chemistry and resistance.`,
        ],
      },
    ],
  },

  'termite-wdo': {
    metaTitles: ['Termite and WDO forum: inspections, reports, treatment', 'Termite and WDO forum for pest control pros'],
    metaDescription: `Termite and WDO talk for licensed pros: inspection reports, swarmer IDs, bait versus liquid and what the label allows. Ask yours now in the ${D}.`,
    intro:
      'Termite and WDO covers subterranean and drywood termites, wood-boring beetles and decay, and the inspection report a real ' +
      'estate sale rests on. In most states it’s a separate licence category from general pest, and a common move after a year or ' +
      'two on a general route. Here the paperwork carries as much weight as the treatment.',
    sections: [
      {
        heading: 'The report is a legal document',
        body: [
          `States write down what a WDO report has to contain, and several also regulate who may sign one. Two of the states ${S} has verified, with the rule text linked:`,
        ],
        list: [
          'Florida, [section 482.226 of the statutes](https://www.flsenate.gov/Laws/Statutes/2024/482.226): the report goes on a form the department prescribes. It has to list the visible, accessible areas you didn’t inspect and why, the areas you couldn’t reach, any visible evidence of previous treatment or infestation, the identity of any WDO present and the damage, and where you posted the inspection notice, along with a certification that you have no financial interest in the property. The company keeps a copy for at least three years, and carries errors-and-omissions insurance or a bond of at least $500,000 aggregate and $250,000 per occurrence or meets the statute’s equity alternative.',
          'Texas, [4 TAC §7.176](https://www.law.cornell.edu/regulations/texas/4-Tex-Admin-Code-SS-7-176): the inspection goes on the department’s prescribed form, and the business licensee keeps inspection reports for at least two years.',
        ],
      },
      {
        heading: 'Read the evidence before the product',
        body: ['Most ID threads start with a swarmer photo or a piece of damaged wood. Two notes the community has confirmed, and one from the Lab:'],
        list: [
          `Ant or termite: members teach “AWW”. Antennae are elbowed on ants, straight or beaded on termites. Wings come in unequal pairs on ants and equal pairs on termites. The waist is pinched on ants and broad on termites (${S} member, September 2026).`,
          `Powderpost beetles: the old family Anobiidae now sits as Anobiinae within Ptinidae, lyctine powderpost beetles belong to Bostrichidae, and the lesser grain borer is a stored-grain bostrichid, not a wood-destroying organism (${S} members, 2025-26).`,
          'Moisture: the Lab’s [moisture meters and thermal imaging](/lab/technology/moisture-meters-and-thermal-imaging/) page explains why meter readings above about 30 percent are qualitative only, and why an infrared camera shows temperature differences, not termites.',
        ],
      },
      {
        heading: 'Bait, liquid and the label',
        body: [
          'Bait versus liquid is the argument that never closes. In April 2026 one member posted a competitor’s pricing, a bait install at $625 plus $33 a month against a trench-and-treat at $350 plus a $350 yearly renewal, and argued that a one-time liquid treatment beats bait. It’s one member’s position with numbers attached, which is what makes it worth arguing with. For slab drilling, members rate Hilti for its US service centers and call Bosch arguably the better tool but harder to get serviced (May and June 2025).',
          'Whatever you sell, the product has to carry directions for it. The EPA’s [termite page](https://www.epa.gov/safepestcontrol/termites-how-identify-and-control-them) says firms offering termite services must be licensed by the state, that termiticides used for barrier treatments must be specifically labeled for that use, and that a product with no termite directions on its label doesn’t go on a structure for termite control.',
        ],
      },
      {
        heading: 'Licence and study',
        body: [
          'Texas calls the category TC (termite control), Florida calls it WDO (termites and other wood-destroying organisms), and California licenses it as Branch 3 (termite and other wood-destroying organisms). Prepare with [termite and WDO exam prep](/academy/exam-prep/termite-wdo/) and the ACE module on [wood-destroying insects](/academy/ace/wood-destroying-insects/). The [termite and WDO field guide](/fields/termite-wdo/) covers how people move into the work, and the [termite and WDO ID page](/academy/pest-id/termites-wdo/) has the photos.',
        ],
      },
    ],
  },

  'rodents-exclusion': {
    metaTitles: ['Rodents and exclusion forum for pest control pros', 'Rodent and exclusion forum'],
    metaDescription: `Rodent programs and exclusion for pros: finding entry points, materials that hold, rodenticide rules and remote monitoring. Ask now in the ${D}.`,
    intro:
      'Rodents and exclusion covers rats and mice in and around buildings, and the work that keeps them out: sealing, door sweeps, ' +
      'sheet metal, bait stations and the monitoring that tells you whether any of it worked. Exclusion often needs no pesticide ' +
      'licence, though it can touch contractor licensing, and it pulls in people from pest control, wildlife work and construction.',
    sections: [
      {
        heading: 'Find the gap, then pick the material',
        body: [
          'The CDC’s [seal up guidance](https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html) sets the size that matters: a mouse can fit through a hole the width of a pencil, about a quarter inch. It suggests steel wool held in place with caulk or spray foam for small holes, and lath screen, metal, cement, hardware cloth or metal sheeting for larger ones.',
          'The Lab’s [exclusion materials](/lab/technology/exclusion-materials/) page adds what decides whether a repair lasts: gauge, mesh size and a hard, flat surface with no edge to bite. Foam, rubber, vinyl and plastic on their own don’t stop gnawing. Member picks line up with that. One member bends 18-gauge sheet metal on a truck-bed bender instead of using mesh and foam (February 2026). Another fits a door sweep with a replaceable brush and sells the yearly brush change as recurring revenue (February 2026).',
        ],
      },
      {
        heading: 'Rodenticide rules keep moving',
        body: ['Bait questions start with what the product may legally do where you are, and that has shifted more than once:'],
        list: [
          'Federal: second-generation anticoagulants (brodifacoum, bromadiolone, difenacoum and difethialone) came out of consumer products after the EPA’s 2008 decision but stay registered for the commercial and structural pest control market. In 2022 the EPA proposed making them restricted use. Source: [EPA, restrictions on rodenticide products](https://www.epa.gov/rodenticides/restrictions-rodenticide-products).',
          'The EPA’s Rodenticide Strategy (November 2024) points to future label limits that differ by bait station, in-burrow and broadcast use, some of them delivered through Bulletins Live! Two. It’s on [regulatory updates](/wire/regulatory/).',
          'South Carolina limited those four SGARs to certified applicators from February 1, 2025, with trained technicians applying under a certified applicator’s supervision, and extended the restriction indefinitely in November 2025. See [South Carolina updates](/wire/regulatory/south-carolina/).',
          'California added diphacinone to its anticoagulant restrictions under AB 1322. See [California updates](/wire/regulatory/california/).',
        ],
      },
      {
        heading: 'Who licenses the work',
        body: [`Rodent work sits close to the line between pest control and wildlife control. Two of the states ${S} has verified spell out where it falls:`],
        list: [
          'Texas: using a pesticide, rodenticide or fumigant, or a mechanical device on rodents or birds in a structure, counts as structural pest control and needs a Texas Department of Agriculture licence (Occupations Code 1951.003).',
          'Florida: trappers who control commensal rodents in, on or under structures need an FDACS Limited Commercial Wildlife Management certificate, whose number starts with LW.',
          'More states are in the [wildlife control field guide](/fields/wildlife-control/), and the [exclusion field guide](/fields/exclusion/) covers the trade itself.',
        ],
      },
      {
        heading: 'Field notes from members',
        list: [
          'Wear gloves when you service remote-monitored stations. One member found rats avoided stations touched with bare hands (October 2025).',
          `Remote monitoring reviews are mixed. In threads from February 2025 and April 2026, techs gave Anticimex SMART mixed reviews and noted that Bell iQ runs on Bluetooth, so you have to be close by. The ${S} Director reports Skyhawk and Trapmate sensors as accurate every time (May 2026).`,
          'Cholecalciferol bait comes up for its lower secondary-poisoning risk (#the-hive-mind, 2025-26). Like any bait, its label decides where and how it goes out.',
          'The Lab covers [remote rodent monitoring](/lab/technology/remote-rodent-monitoring/), [automated bait stations](/lab/technology/automated-bait-stations/), where the warning is that a kill count is not activity, and [rodenticide formulations](/lab/technology/rodenticide-formulations/).',
          'For listening and ID: Pest Talk: Rodent Exclusion on the [podcast page](/community/podcast/) (March 2025, about 55 minutes with two guest speakers) and the [rodent ID page](/academy/pest-id/rodents/).',
        ],
      },
    ],
  },

  'bed-bugs': {
    metaTitles: ['Bed bug forum: inspections, heat and chemical work', 'Bed bug forum for pest control pros'],
    metaDescription: `Bed bug work for licensed pros: inspections, heat temperatures, chemical classes, detection dogs and follow-ups. Ask yours now in the ${D}.`,
    intro:
      'Bed bugs covers inspections, heat and chemical work, detection dogs, and the follow-ups that decide whether a job is ' +
      'finished. It runs on a standard licence, but heat adds equipment skills no licence exam tests, and you’re working in ' +
      'someone’s bedroom on the worst week of their year.',
    sections: [
      {
        heading: 'Heat: the eggs set the number',
        body: [
          'Heat threads keep coming back to the eggs. The Lab’s [thermal remediation](/lab/technology/thermal-remediation/) page cites research under conditions like commercial whole-room work, where the temperature that killed 99 percent of adults was 48.3 °C (about 119 °F) and for eggs it was 54.8 °C (about 131 °F). Eggs survived seven hours at 45 °C (113 °F), so a job called finished at 113 °F can kill the adults and leave the next generation. Air temperature isn’t the measure either. What counts is the temperature inside the harborage: a wall void, a mattress seam, a packed cupboard.',
          'Members confirm temperatures with a FLIR thermal camera during heat jobs (#daily-field-ops, 2025-26). For the cases where heat is the wrong call, [heat versus chemical](/lab/technology/bed-bug-heat-vs-chemical/) sets out where each method fits.',
        ],
      },
      {
        heading: 'Chemical work, by the EPA’s numbers',
        body: [
          'The EPA’s page on [pesticides to control bed bugs](https://www.epa.gov/bedbugs/pesticides-control-bed-bugs) counts more than 300 registered products across seven chemical classes: pyrethrins, pyrethroids, desiccants, biochemicals, pyrroles, neonicotinoids and insect growth regulators. It notes that some bed bug populations have become resistant to pyrethrins and pyrethroids, and that desiccants work by a physical mode of action. It warns against food-grade or pool desiccants because of the inhalation risk, and says to use products labeled for bed bugs.',
          'The EPA’s [product search](https://www.epa.gov/bedbugs/find-bed-bug-pesticide-product) filters registered products, with the reminder that covers every one of them: always follow label directions carefully.',
        ],
      },
      {
        heading: 'A post that gets a useful answer',
        list: [
          'The building, and whether units share walls: a detached house, an apartment, a hotel room.',
          'What has been done before, by whom and when, including anything the occupant sprayed.',
          'What you found and where: live bugs, cast skins, eggs, fecal spotting. Close photos with something for scale.',
          'The prep the occupant did or couldn’t do, and whether clutter limited the inspection.',
          'Your follow-up plan, and what the follow-up showed.',
        ],
      },
      {
        heading: 'Dogs, licences and listening',
        body: [
          'Detection dogs have their own rules in some states. North Carolina requires a structural pest control licence for bed bug dog work, and Maryland certifies each dog and handler as a team every year. The [K9 detection field guide](/fields/k9-detection/) and the [bed bug field guide](/fields/bed-bugs/) cover the routes into the work, and the [bed bug ID page](/academy/pest-id/bed-bugs/) has the photos.',
          `On the [podcast page](/community/podcast/), ${S}’s first Pest Talk (January 2025, about an hour and 45 minutes) is on bed bug biology, behavior and advanced treatment with a board certified entomologist, and an August 2025 industry interview with a canine handler covers detection dogs and the science of scent.`,
        ],
      },
    ],
  },

  'commercial-food-safety': {
    metaTitles: ['Commercial and food safety pest control forum', 'Commercial pest control forum'],
    metaDescription: `Commercial and food plant pest management: audits, device maps, trend reports, corrective actions and the FDA rule. Ask yours now in the ${D}.`,
    intro:
      'Commercial and food safety is for pest work inside audited sites: food processing, warehousing, pharmaceutical and ' +
      'hospitality accounts run against schemes like AIB, SQF and BRC. The licence is the standard one. The real gate is audit ' +
      'literacy, because the scheme, not the state, drives what you document and how. Expect more desk work than in any other ' +
      'technical line: trend analysis, device maps and auditors.',
    sections: [
      {
        heading: 'Start from the federal rule',
        body: [
          'For human food plants, the FDA’s good manufacturing practice rule, [21 CFR 117.35](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-117/subpart-B/section-117.35), is short and absolute: pests must not be allowed in any area of a food plant. It requires effective measures to exclude pests from manufacturing, processing, packing and holding areas, and allows pesticides only under precautions and restrictions that protect against contamination of food, food-contact surfaces and food-packaging materials. Pesticide chemicals kept on site have to be identified, held and stored in a way that protects food.',
          'Everything an auditor asks for sits on top of that. When you post, name the scheme the site is audited to, because the scheme decides what the paperwork has to show.',
        ],
      },
      {
        heading: 'Good questions to bring',
        list: [
          'Device maps. A food-safety specialist in the Discord reports that rodent device site maps aren’t legally required, but third-party auditors and large grocery chains expect them and the FDA strongly encourages them (June 2025).',
          'Trend reports. What to do with trap counts and light trap catches over time, and how to show the auditor you acted on a spike.',
          'Corrective actions. How sanitation and maintenance findings get assigned, followed up and closed in writing.',
          'Records on file. Auditors confirm that pesticide use records and labels are there; the [auditor field guide](/fields/auditor/) covers that side of the table.',
          'Stored product IDs. Members tell sawtoothed from merchant grain beetles by temple length (the merchant flies and comes to light, the sawtoothed doesn’t), and cigarette from drugstore beetles by the antennae: serrated on the cigarette beetle, clubbed on the drugstore beetle (2025-26).',
        ],
      },
      {
        heading: 'Monitoring that holds up in a plant',
        body: [
          'Monitoring data is only as good as the trap behind it. The Lab’s [insect monitoring networks](/lab/technology/insect-monitoring-networks/) page cites flour-mill research where trap oil reservoirs were so full of flour dust they couldn’t have killed any insects, so a sensor on one of those traps reported a true zero for the trap and nothing about the mill. The Lab’s pages on [insect light traps](/lab/technology/insect-light-traps/) and [digital service records](/lab/technology/digital-service-records/) cover the catches and the records that feed an audit file.',
        ],
      },
      {
        heading: 'Study and training',
        list: [
          'The [stored product pests ID page](/academy/pest-id/stored-product-pests/) and the ACE module on [stored product pests](/academy/ace/stored-product-pests/).',
          `PestPosse TV’s food manufacturing course: five lessons for $30 with a certificate, made in collaboration with ${S} and listed on [resources](/academy/resources/) (January 2026).`,
          `The ${S} founder on Pest Perspectives episode 36, about commercial pest control in food sites (October 2025), covering audits, sanitation and public health. It’s on the [podcast page](/community/podcast/).`,
          'The [commercial and food safety field guide](/fields/commercial-food-safety/), including where the work leads: fumigation, auditing, management and ownership.',
        ],
      },
    ],
  },

  'sales-pricing': {
    metaTitles: ['Sales and pricing forum for pest control pros', 'Pest control sales and pricing forum'],
    metaDescription: `Quoting and selling pest control: member price points with dates, the FTC three-day cancellation rule and sales training. Ask now in the ${D}.`,
    intro:
      'Sales and pricing is for anyone who quotes work: techs who sell on the route, door-to-door and inside sales reps, and ' +
      'owners setting a price list. The threads worth reading have real numbers in them, and the ones below came from members ' +
      'willing to post theirs.',
    sections: [
      {
        heading: 'Member numbers, with dates',
        body: [
          'Each of these is one member’s market on one date. Use them to check your own math, not as a rate card. The full set, with national BLS pay figures beside it, is on [pay and pricing talk](/trade/pay-and-pricing/).',
        ],
        list: [
          'Squirrels on a steep 15/12 roof: a $450 minimum trapping setup plus $100 per animal, exclusion at three times markup or five times with access limits, and a spotter tech when the job needs one (February 2026).',
          'Height work: $250 an hour, $350 for sketchy access and $175 per installed roof anchor (February 2026). A manufacturer rep in the same thread put forward $150 an hour as a labor target for specialty work.',
          'Roof anchors cost about $15 retail. One member charges $150 to $175 per installed anchor, seals it under the tiles and leaves it in place for renewals (July 2026).',
          'Commission technician jobs posted for Michigan listed $70,000 to $100,000 (#job-board, November 2025).',
        ],
      },
      {
        heading: 'The FTC’s three-day rule',
        body: [
          'Door-to-door teams should know the FTC’s [Cooling-Off Rule](https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help). It lets a buyer cancel certain sales made at their home, or at a temporary location, until midnight of the third business day after the sale. Saturdays count as business days; Sundays and federal holidays don’t. It doesn’t cover sales under $25 made at the buyer’s home, sales under $130 at temporary locations, or sales made entirely online, by mail or by phone.',
          'The seller has to tell the buyer about the right to cancel at the time of the sale and hand over two copies of a cancellation form, plus a copy of the contract or receipt. That’s the federal rule only, so post your state with any paperwork question.',
        ],
      },
      {
        heading: 'Sell what the label allows',
        body: [
          'The [house rules](/about/code-of-conduct/) call out advice like mixing above the label rate because “it works better”. A sales promise that only an off-label rate could keep is the same problem with a contract attached. Price the job the label lets you do.',
          `${S}’s Season 2 podcast opener, a debate on consumer access to pesticides (July 2026), takes up the other side of the counter: whether professional products should stay with licensed applicators or be sold over the counter and online. It’s on the [podcast page](/community/podcast/).`,
        ],
      },
      {
        heading: 'Training and tools members mention',
        list: [
          'Pest Daily’s sales training, described in #training-grounds as good but pricey (2025-26), and PestPosse’s sales masterclass workbook. Both are on [resources](/academy/resources/).',
          'Two industry interviews on the [podcast page](/community/podcast/): one from February 2026 on building and scaling a service business, including SEO and local search, and one from January 2026 on what new technology means for technician workload, pricing and wages.',
          'For quotes and follow-up inside your field software, the [software guides](/lab/software/) compare the platforms members run.',
        ],
      },
    ],
  },

  equipment: {
    metaTitles: ['Equipment forum: sprayers, respirators, field tools', 'Pest control equipment forum'],
    metaDescription: `Pest control equipment talk: backpack sprayers members rank, respirator fit-testing rules, inspection tools and drones. Ask yours now in the ${D}.`,
    intro:
      'Equipment is for the gear on the truck: backpack and hand sprayers, foggers and dusters, respirators, inspection tools, ' +
      'and the drills and benders exclusion runs on. Ask before you buy. One member’s backpack ranking ends with a unit that ' +
      'burned up in three weeks, which is worth knowing before checkout.',
    sections: [
      {
        heading: 'Sprayers, as members rank them',
        body: [
          'The sprayer is the tool on every truck and the one the crew argues about most. A few reports from [crew picks](/lab/crew-picks/), each one member’s experience rather than a test:',
        ],
        list: [
          'One member ranked the six or seven backpacks they’ve run: Lesco first, then FlowZone, Birchmeier pump, Birchmeier electric, the B&G 2-gallon pump and Ryobi, with a Tomahawk last after it burned up in three weeks. The Lesco’s standard battery lasts about half a week (March and September 2026).',
          `FlowZone gets called the industry standard, and its 1-gallon handheld the best interior sprayer, running on the same battery as the backpacks (the ${S} Director and members, January 2025).`,
          'Another member put a Birchmeier backpack last because its battery isn’t protected from rain (September 2026).',
          'The Milwaukee M18 switch tank splits opinion: plenty of criticism and some loyal fans (March 2025).',
        ],
      },
      {
        heading: 'Respirators: the program comes before the mask',
        body: [
          'When a label calls for a respirator, OSHA’s [respiratory protection standard](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.134) applies. The employer needs a written program with worksite-specific procedures, a medical evaluation before anyone is fit tested or uses the respirator, and a fit test before first use and at least once a year after that.',
          'University of Maine Extension’s [Respirators and Pesticides II](https://extension.umaine.edu/ipm/?p=18946) (2019) adds that OSHA specifically requires pest control companies to have a written respiratory protection plan, that fit testing applies to all tight-fitting respirators, filtering facepieces included, and that employees using pesticides whose label requires a respirator get training every year. When you ask which respirator or cartridge to buy, quote the label’s respirator line in your post. The [OSHA guide for pest companies](/trade/owners/osha-for-pest-companies/) covers the employer side.',
        ],
      },
      {
        heading: 'Inspection tools',
        list: [
          `A green laser pointer, called the best walk-around tool for inspections (the ${S} Director, July 2026).`,
          `Field optics: the NCSU SPERT field scope, whose profits fund NCSU extension, or on a budget a jeweler’s loupe for about $10 or a clip-on phone macro lens, with a dime in the shot for scale (${S} members, 2025-26).`,
          'Drones and pole cameras for roofs and high walls. A drone flown for business needs an FAA-certificated remote pilot, and the Lab’s [drone and pole camera](/lab/technology/drone-and-pole-camera-inspection/) page covers that and the altitude limits.',
        ],
      },
      {
        heading: 'The truck, the tank and the mix',
        body: [
          'Questions about the truck itself, from tank mounts to what you can legally carry, belong here too. Start with the owners’ guide to [hauling pesticides](/trade/owners/vehicles-and-hazmat/).',
          'Mixing apps came up in an April 2025 podcast interview with the creator of an AI-assisted mix and rate calculator. A calculator saves arithmetic. It doesn’t set the rate, which comes from the label, and when an app and the label disagree, the label wins.',
        ],
      },
    ],
  },

  wildlife: {
    metaTitles: ['Wildlife control forum: trapping, birds, bats, permits', 'Wildlife control forum for pest pros'],
    metaDescription: `Nuisance wildlife control: state trapping and relocation rules, migratory bird law, bats and rabies, and exclusion work. Ask yours now in the ${D}.`,
    intro:
      'Wildlife is for nuisance animal work: squirrels and raccoons in attics, birds on buildings, bats, and the exclusion that ' +
      'follows. The rules come mainly from the state wildlife agency rather than the pesticide regulator, and the line between ' +
      'the two moves from state to state. Getting that line wrong is the most common mistake when a company adds wildlife work, ' +
      'so good answers start with where you are.',
    sections: [
      {
        heading: `State rules ${S} has verified`,
        body: ['Post your state with every question. These five come from the [wildlife control field guide](/fields/wildlife-control/), which has the details and sources:'],
        list: [
          'Texas has no general state wildlife control licence. Relocating an animal takes Texas Parks and Wildlife authorization plus the release-site owner’s permission, with monthly reports.',
          'Washington requires WDFW Wildlife Control Operator certification to trap, harass or control wildlife on someone else’s property for a fee, and body-gripping traps need a special trapping permit.',
          'Florida’s FWC doesn’t license trappers. A proposed rework of nuisance wildlife rule 68A-9.010, covering trap types, glue boards and time limits for animals moved offsite, had its public hearing on July 8, 2026 and a proposed effective date of December 31, 2026. [Florida updates](/wire/regulatory/florida/) tracks it.',
          'California requires a CDFW trapping license to trap for profit. Operators licensed by the Structural Pest Control Board are exempt only for rats, mice, voles, moles and gophers.',
          'South Carolina has no wildlife control operator licence, but trapping or shooting in the closed season takes an SCDNR depredation permit.',
        ],
      },
      {
        heading: 'Birds and the federal law',
        body: [
          'The Migratory Bird Treaty Act protects every species on the federal list, nests and eggs included. The Fish and Wildlife Service names European starlings, rock pigeons, house sparrows and mute swans as non-native species the act doesn’t protect.',
          'For protected birds, [50 CFR 21.14](https://www.fws.gov/program/migratory-bird-permits/authorized-activities-no-permit-required) lets anyone humanely remove a bird from the interior of an occupied building without a permit when it’s disrupting normal use: no glue traps, release it straight away, and close the way back in. It doesn’t cover exteriors such as siding and eaves. Under an FWS memo from January 2025, an inactive nest, one with no viable eggs or young, may be destroyed without a permit, while an in-use nest needs authorization.',
          'Two industry interviews on the [podcast page](/community/podcast/) cover bird work: one from December 2025 on large installation projects and the demand for skilled installers, and one from September 2025 on cellular trap-line monitoring alongside hands-on bird control. The [bird abatement](/fields/bird-abatement/) and [falconry abatement](/fields/falconry-abatement/) field guides cover the routes in.',
        ],
      },
      {
        heading: 'Bats and rabies',
        body: [
          'Bat calls carry a public health side. The CDC’s [bats and rabies page](https://www.cdc.gov/rabies/prevention/bats.html) says most people in the U.S. who die of rabies were exposed to a rabid bat, and that a bite can be very small. When a bat is found inside a home, the CDC advises having animal control or the health department capture it for testing, and not releasing it until you’ve talked with a public health expert.',
          'Bat exclusion also runs into hard seasonal legal limits, so put the state and the month in your post.',
        ],
      },
      {
        heading: 'A wildlife post someone can answer',
        body: ['Pricing for steep roofs and squirrel trapping lives in the [sales and pricing forum](/community/forums/sales-pricing/). For a technical question, include:'],
        list: [
          'State and county.',
          'Where the animal is: living space, attic, crawlspace, chimney or outside.',
          'The species, or photos of the animal, droppings, tracks or damage if you aren’t sure.',
          'The entry points you found, with photos, plus the roof pitch and how you’d reach them.',
          'What happens to the animal after capture. In Texas, relocation alone needs state authorization.',
        ],
      },
    ],
  },

  'mosquito-vector': {
    metaTitles: ['Mosquito and vector control forum for pest pros', 'Mosquito and vector control forum'],
    metaDescription: `Mosquito and vector control talk: surveillance, which trap catches which mosquito, larval control, ticks and heat rules. Ask yours now in the ${D}.`,
    intro:
      'Mosquito and vector covers residential and commercial mosquito service, ticks, and the public health side of the work. ' +
      'There are two routes in. Private companies work under a state licence, while public-sector programs often certify staff ' +
      'through a separate noncommercial or government track, and the two barely talk to each other. The work is seasonal and ' +
      'moves with the weather.',
    sections: [
      {
        heading: 'Surveillance comes first',
        body: [
          'The CDC’s guidance on [integrated mosquito management](https://www.cdc.gov/mosquitoes/php/toolkit/integrated-mosquito-management-1.html) lists its parts as surveillance, source reduction, control of every life stage, insecticide resistance testing, public education, community involvement and evaluation. Surveillance is how a program decides if, when and where control is needed.',
          'A joint EPA and CDC page on [the integrated approach](https://www.epa.gov/mosquitocontrol/success-mosquito-control-integrated-approach) adds that work against eggs and larvae is generally the most effective and least costly, though it rarely gets everything, especially with Aedes aegypti. Larvicides go into the breeding habitat; adulticides go out as ultra-low-volume sprays with very small droplets. The Lab’s page on [RNAi and biologicals](/lab/technology/rnai-and-biologicals/) covers Bti, which the EPA describes as a soil bacterium whose toxins affect only the larvae of mosquitoes, black flies and fungus gnats.',
        ],
      },
      {
        heading: 'Which trap catches which mosquito',
        body: ['A trap samples one slice of the population and counts none of it. The Lab’s [mosquito surveillance traps](/lab/technology/mosquito-surveillance-traps/) page sorts out the choice:'],
        list: [
          'CDC light traps baited with dry ice catch a wide range of Aedes, Anopheles and Culex, but the CDC says Aedes aegypti and Ae. albopictus aren’t efficiently caught by the CDC miniature light trap, the CDC gravid trap or the New Jersey light trap. A zero from the wrong trap tells you nothing.',
          'Gravid traps suit West Nile virus testing in urban Culex, because gravid females have already taken a blood meal.',
          'For Ae. aegypti and Ae. albopictus, the CDC names BG-Sentinel traps and gravid traps such as the autocidal gravid ovitrap as the most commonly used adult traps.',
          'Ovitraps are a cheap presence check, but they need servicing at least weekly, or the trap can turn into a larval site.',
        ],
      },
      {
        heading: 'Gear, and what the label still decides',
        body: [
          'Members running backpack mosquito service have posted on attachments. The FlowZone Vortex runs about $350, is quieter than a blower and is rated for over 70 minutes, or 32 on boost, though the attachment battery dies before the backpack’s (April 2026). On the FlowZone OG fogger, a $10 louvered piece is a must, or you get only about two-thirds of the height (March 2026).',
          'Gear changes how product goes out, not what the label allows. Rate, site, and any restrictions near water or blooming plants still come from the label.',
        ],
      },
      {
        heading: 'Ticks and new arrivals',
        body: [
          'Tick questions belong here too. In April 2026 the Asian longhorned tick was [confirmed on a dog in DeKalb County, Alabama](/wire/asian-longhorned-tick-confirmed-in-alabama/), and by July 2026 it had active detections in 27 states. Females reproduce without mating and lay roughly 1,000 to 2,000 eggs at a time, so a single tick can start a population. The [flies, mosquitoes and ticks ID page](/academy/pest-id/flies-mosquitoes-ticks/) and the ACE module on [biting and stinging pests](/academy/ace/biting-stinging/) cover identification.',
        ],
      },
      {
        heading: 'Licensing and the heat',
        body: [
          'Study with [mosquito and public health exam prep](/academy/exam-prep/mosquito-vector/), and read the [mosquito and vector field guide](/fields/mosquito-vector/) for how the private and public routes differ. In South Carolina, Category 8 is public health pest control.',
          'Because the work is seasonal and weather-driven, OSHA’s heat program matters here. Its National Emphasis Program took effect April 10, 2026 for five years and covers 55 industries, including NAICS 5617, which takes in pest control; inspectors may run heat inspections on heat advisory or warning days. Details are on [regulatory updates](/wire/regulatory/).',
        ],
      },
    ],
  },

  fumigation: {
    metaTitles: ['Fumigation forum: licensing, logs and label changes', 'Fumigation forum for certified applicators'],
    metaDescription: `Fumigation forum for certified applicators: state licence categories, fumigation logs, recertification and label changes. Ask now in the ${D}.`,
    intro:
      'Fumigation is for certified fumigators and people working toward the category: structural and commodity jobs, the ' +
      'licences that cover them, and the records and rule changes that come with every one. It’s the highest-consequence ' +
      'category in pest control, and nobody starts here. This page sticks to licensing, records and regulation. How to fumigate ' +
      'comes from the label, the registrant’s stewardship training and your state lead agency, not from a forum.',
    sections: [
      {
        heading: 'Who may do the work',
        body: [
          'Sulfuryl fluoride, the main residential structural fumigant, is a restricted use pesticide that only certified applicators can use, according to the [EPA](https://epa.gov/pesticides/epa-announces-next-steps-protect-people-sulfuryl-fluoride-used-fumigate-residential) and the [National Pesticide Information Center](https://npic.orst.edu/pest/fumigation.html), a cooperative agreement between Oregon State University and the EPA.',
          'The EPA’s 2017 update to the federal certification rule, [published in the Federal Register](https://www.federalregister.gov/documents/2017/01/04/2016-30332/pesticides-certification-of-pesticide-applicators), made soil fumigation and non-soil fumigation stand-alone categories, set a minimum age of 18 for certification and limited recertification intervals to five years at most. [40 CFR 171.101](https://www.law.cornell.edu/cfr/text/40/171.101) defines non-soil fumigation as fumigating anything other than soil.',
        ],
      },
      {
        heading: 'What the states add',
        body: ['Fumigation is its own licence category everywhere, and each state adds steps of its own:'],
        list: [
          'Texas: SF (structural fumigation) and CF (commodity fumigation), with 40 hours of approved training before you can schedule the exam.',
          'Florida: FUM (fumigation). Amended fumigation and records rules took effect May 18, 2026, with a substantially rewritten fumigation log, FDACS-13000. See [Florida updates](/wire/regulatory/florida/).',
          'California: Branch 1 (fumigation). Since October 1, 2024, fumigations are logged on the Standard Structural Fumigation Log, form 43M-47. See [California updates](/wire/regulatory/california/).',
          'South Carolina: Category 7B (structural fumigation). Rules amended in 2024 require a 7B or 1C licensee on site for all fumigant use, and in the 2024 to 2028 recertification block a 7B-only applicator needs 3 category credits and 10 in total. See [South Carolina updates](/wire/regulatory/south-carolina/).',
        ],
      },
      {
        heading: 'Why the paperwork carries the weight',
        body: [
          'In July 2024 the EPA reported at least 11 deaths and two serious injuries in California and Florida since 2002 after sulfuryl fluoride fumigations, all after homes had been cleared for re-entry. The label changes that followed require no-entry signs and site-specific logs, add registrant stewardship training, lengthen aeration, and drop references to “approved” clearance devices. NPIC notes that occupants aren’t allowed back until the applicator’s checks are complete.',
          'Phosphine labels changed too: the EPA’s June 2024 interim decision added aeration buffer zones and new fumigation management plan language. Both are on [regulatory updates](/wire/regulatory/), and the Lab’s [fumigant monitoring](/lab/technology/fumigant-monitoring/) page covers the instruments. Clearance procedure and thresholds come from your label and your fumigation management plan.',
        ],
      },
      {
        heading: 'Questions that fit here',
        list: [
          'What your state’s licence, recertification credits or on-site rules mean for how a crew is staffed.',
          'How a state fumigation log is filled in, or what an inspector asked to see.',
          'What changed between label versions, and when the new one applies to product on your shelf.',
          'Spanish-language label sections, which restricted use pesticides released for shipment from December 29, 2025 must carry.',
          'How people moved into the work, with the [fumigation field guide](/fields/fumigation/) and [fumigation exam prep](/academy/exam-prep/fumigation/) as background.',
        ],
      },
      {
        heading: 'Where forum answers stop',
        body: [
          'Don’t take tarping, introduction, dosage or clearance steps from a thread, this one included. They come from the label, the registrant’s stewardship training and your state lead agency, which you can find through [state licensing](/academy/licensing/). Under the [house rules](/about/code-of-conduct/), advice that steps off the label or past what a licence allows gets called out and taken down when it needs to be.',
        ],
      },
    ],
  },

  'turf-ornamental': {
    metaTitles: ['Turf and ornamental forum for pest control pros', 'Lawn and ornamental pest forum'],
    metaDescription: `Turf and ornamental pest talk: licence categories, pollinator and endangered species label limits, and invasive pests to watch. Ask now in the ${D}.`,
    intro:
      'Turf and ornamental is for lawns, trees, shrubs and beds: the insects, weeds and diseases on them, and the pesticide rules ' +
      'that apply outdoors. It’s its own licence category almost everywhere, and people come into it from lawn care as often as ' +
      'from pest control. Horticultural knowledge counts for more here than structural knowledge.',
    sections: [
      {
        heading: 'Licence names to know',
        body: [
          'Texas splits the work into LO (lawn and ornamental) and WC (weed control). Florida calls it L&O (lawn and ornamental pest control). South Carolina’s Category 3 is ornamental and turf pest control. In several states you can license through either a structural or an agricultural program. Study with [lawn and ornamental exam prep](/academy/exam-prep/turf-ornamental/) and read the [turf and ornamental field guide](/fields/turf-ornamental/) for how people get into it.',
        ],
      },
      {
        heading: 'Pollinators and endangered species on the label',
        body: [
          'Outdoor labels carry limits that indoor work rarely meets. In 2013 the EPA announced [new bee-protection language for neonicotinoid labels](https://epa.gov/pollinator-protection/new-labeling-neonicotinoid-pesticides), with lines such as “Do not apply this product while bees are foraging” and “Do not apply this product until flowering is complete and all petals have fallen.” Members add a field note: miner and other ground-nesting bees fall under pollinator protection, so leave them unless they’re causing harm (#the-hive-mind, 2025-26).',
          'Some labels also send you to an [Endangered Species Protection Bulletin](https://www.epa.gov/endangered-species/endangered-species-protection-bulletins) through Bulletins Live! Two. When a label references one, the bulletin is enforceable under FIFRA, and you need the bulletin for the place you’re treating, obtained within six months before the application. The EPA’s Insecticide Strategy (April 2025) was written for agricultural uses, but turf and ornamental labels can pick up runoff and drift limits as products are registered or reviewed. It’s on [regulatory updates](/wire/regulatory/).',
        ],
      },
      {
        heading: 'What to include in a turf or plant question',
        list: [
          'The turf species or plant, a photo of the whole area and a close-up of the damage.',
          'Recent weather, irrigation and mowing height.',
          'Everything applied this season, by product and date, fertilizer included.',
          'Whether anything nearby is flowering and whether bees are working it, since that changes what many labels let you do.',
        ],
      },
      {
        heading: 'On the watch list',
        list: [
          'Spotted lanternfly: [first found in the field in New Hampshire](/wire/spotted-lanternfly-first-new-hampshire-detection/), in Salem, in late August 2026, and North Carolina has confirmed breeding populations in seven counties. It feeds on more than 100 plant species, tree of heaven is its favorite host, and the honeydew it leaves grows sooty mold and draws stinging insects.',
          `Moles: the ${S} Director and members run reusable Gopher Hawk traps for recurring mole programs (March 2026).`,
        ],
      },
    ],
  },
};

/** One line per category for the cards on /community/forums/. */
export const FORUM_BLURBS: Record<ForumSlug, string> = {
  'general-household': 'German roach callbacks, ants that come back, spiders and stinging insects on the everyday route.',
  'termite-wdo': 'Inspection reports, swarmer IDs, bait versus liquid, and the licence that sits apart from general pest.',
  'rodents-exclusion': 'Entry points, exclusion materials that hold, rodenticide rules and remote monitoring.',
  'bed-bugs': 'Inspections, heat temperatures, chemical classes, detection dogs and follow-ups.',
  'commercial-food-safety': 'Audited sites: device maps, trend reports, corrective actions and the FDA rule.',
  'sales-pricing': 'Quoting, member price points with dates, door-to-door rules and sales training.',
  'owners-operations': 'Running the company: hiring, insurance, records, software and real numbers.',
  equipment: 'Sprayers members rank, respirator rules, inspection tools and drones.',
  wildlife: 'State trapping rules, migratory birds, bats and rabies, and the exclusion that follows.',
  'mosquito-vector': 'Surveillance, trap choice, larval control, ticks and working through the heat.',
  fumigation: 'Licensing, logs and label changes for certified fumigators. No application walk-throughs.',
  'turf-ornamental': 'Lawns and plantings: licence names, pollinator and endangered species labels, new invasives.',
  rookies: 'First-year questions: licensing exams, pest ID, reading the label, gear and pay.',
};

/** Copy under the category grid on /community/forums/ (rendered by CommunityGuide). */
export const FORUM_HUB_SECTIONS: GuideSection[] = [
  {
    heading: 'How the forums work right now',
    body: [
      'Every category has its own page with a guide written for that kind of work: what gets asked, what a useful post includes, the licence categories involved and where to read further on this site. The thread listing itself isn’t built yet, so you can’t post on this site today.',
      `Until it is, the conversation runs in the ${D}, in channels for shop talk, pest ID help, group training, and business and sales. [Join the Discord](discord) and ask there. It’s free and open to anyone in the trade, with no licence check.`,
    ],
  },
  {
    heading: 'What makes a question answerable',
    body: ['The questions that get real answers carry their context. Whatever the category, put these in the post:'],
    list: [
      'Your state. Licence categories, rodenticide restrictions and wildlife law all change at the state line.',
      'The account: a house, an apartment building, a restaurant, a food plant, a hotel.',
      'The product and formulation by name, and what its label says about the site you’re treating.',
      'Photos of the pest with something in the frame for scale, plus the damage or the entry point.',
      'What you already tried, and what the follow-up showed.',
    ],
  },
  {
    heading: 'The house rules that matter most here',
    body: [
      'The label is the law. Under the [code of conduct](/about/code-of-conduct/), advice that could be unsafe or illegal, such as off-label use or unlicensed work, gets called out and removed when it needs to be. Asking whether something is on-label is always fine.',
      `The Discord is an informal hangout full of professionals, competitors included. Arguing technique is welcome while it stays about the work; if it turns personal, the people involved get separated. The rules of record are ${site.community.rulesLiveIn}.`,
      'This site never quotes the Discord word for word or names a member who hasn’t chosen to be named. When a member’s report appears in a forum guide, it’s paraphrased, dated and credited to a role.',
    ],
  },
];

export function getForumGuide(slug: string): ForumGuide | undefined {
  return FORUM_GUIDES[slug as ForumSlug];
}
