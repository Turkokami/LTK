/**
 * academy-resources-notes.ts: what we found when we opened each resource the crew recommends
 * on /academy/resources/, and the free primary references the pest ID library cites.
 *
 * The member's own description stays in lib/content/community.ts (RESOURCES), dated to when it
 * was shared. A note here is keyed by the resource's exact `name` there and renders only when the
 * names match. Every note is written from a page opened on RESOURCES_CHECKED_ON and links to it.
 * Where the page and the member's tip differ, the note says so; nothing here is the member's claim
 * restated as ours.
 */

export const RESOURCES_CHECKED_ON = '2026-11-30';

export interface ResourceCheck {
  /** What the page we opened says, in our words. */
  found: string;
  /** Who it helps and for what. A stated position, not a review. */
  goodFor: string;
  /** Pages opened for this note. External only; shown as links under the note. */
  checked?: { label: string; url: string }[];
  /** Internal routes that cover the same ground on this site. */
  onSite?: { label: string; href: string }[];
}

export const RESOURCE_CHECKS: Record<string, ResourceCheck> = {
  'The BCE Podcast': {
    found:
      'PMP magazine (December 2025) describes a show hosted by Adam Holt, BCE, and Chelle Hartzer, BCE, PCQI. Each episode features a current Board Certified Entomologist answering the same four questions about studying for and sitting the exam. PMP notes the podcast is not affiliated with the Entomological Society of America, which runs the BCE program.',
    goodFor:
      'Anyone weighing the BCE who wants first-hand accounts of the exam before committing to it.',
    checked: [{ label: 'PMP: the BCE Podcast', url: 'https://www.mypmp.net/bce-podcast-career-boost-professionalism/' }],
  },
  'NPMA PRO Certified': {
    found:
      'NPMA’s February 2025 release sets the bar at one year of experience at a pest management company plus a two-hour exam, run by the Foundation for Professional Pest Management, on safety protocols, regulatory compliance, customer service and treatment methods. It is open whether or not your employer is an NPMA member or QualityPro accredited, and the credential renews every 3 years. NPMA’s certification page still carried an interest form (“you’ll be contacted when NPMA begins accepting applications”), so confirm the application status with NPMA before you plan around it.',
    goodFor:
      'A tech with a year or more on the route who wants an industry credential on top of the state license.',
    checked: [
      {
        label: 'NPMA: applications open (February 2025)',
        url: 'https://npmapestworld.org/content-pages/press-releases/npma-pro-certified-applications-now-open-for-pest-management-professionals',
      },
      {
        label: 'NPMA: PRO individual certification',
        url: 'https://npmapestworld.org/your-team-tools/certification/npma-pro-individual-certification',
      },
    ],
  },
  'PestPosse TV: Food Manufacturing course': {
    found:
      'We did not find a public page for the food manufacturing course itself, so its lesson count, price and certificate rest on the member’s word. PCT magazine describes Pest Posse Academy, from the Pest Posse (founded in 2017 by Culley Christensen, joined in 2018 by Foster Brusca), as video training built for small and mid-sized companies, with four courses a month covering safety, pest ID, label reading and application technique.',
    goodFor: 'Managers who want a monthly video training calendar for a small or mid-sized crew.',
    checked: [{ label: 'PCT: Pest Posse Academy', url: 'https://www.pctonline.com/news/pest-posse-academy-video-based-training' }],
  },
  'Pest Daily sales training': {
    found:
      'Pest Daily’s profile in Trainual’s consultant directory lists custom SOPs, e-learning, consulting and investment services for pest control companies, covering sales alongside operations, accounting, finance, HR and marketing analytics. The profile names no staff and shows no prices.',
    goodFor: 'Owners and managers building a sales process who can budget for outside training.',
    checked: [{ label: 'Trainual: Pest Daily profile', url: 'https://trainual.com/consultant/seth-garber' }],
  },
  'German roach video walkthroughs': {
    found: 'These were shared inside #training-grounds on the Discord and are not on a public page.',
    goodFor:
      'Watching how another tech works a German cockroach account. For the ID side, the cockroach page in the pest ID library covers the striped small roaches and their lookalikes.',
    onSite: [
      { label: 'Cockroach ID guide', href: '/academy/pest-id/cockroaches/' },
      { label: 'ACE module 5: cockroaches', href: '/academy/ace/cockroaches/' },
    ],
  },
  'NCSU pest tools': {
    found:
      'The link lands on the e-store of NC State’s Structural Pest Management Training and Research Facility. It listed NOCS x SPERT field scopes (a removable microscope lens, with holster and forceps), a handmade cockroach resin kit, a termite ID kit and vintage PCT field guides. The page showed no prices and did not say where the proceeds go.',
    goodFor:
      'Field magnification for the IDs a phone photo can’t settle, such as the fringe hairs that separate a bat bug from a bed bug.',
    checked: [{ label: 'NC State SPM training facility: e-store', url: 'https://pesttraining.cals.ncsu.edu/e-store/' }],
    onSite: [{ label: 'Bed bug ID guide', href: '/academy/pest-id/bed-bugs/' }],
  },
  'Name Dat Bug': {
    found:
      'The landing page describes a subscription web app that identifies pests from a single photo with Google Gemini AI vision, shows a percentage confidence score with each ID, links product listings to EPA label documents and exports inspection reports. It lists monthly and lifetime plans and calls itself an educational and guidance tool. It did not mention a free tier or a separate label and SDS library. The crew-picks entry for the app credits BCE Adam Holt, who also co-hosts the BCE Podcast.',
    goodFor:
      'A fast first guess and a report template. Treat the confidence score as a cue to check the specimen, not as the ID.',
    checked: [{ label: 'Name Dat Bug', url: 'https://app.namedatbug.com' }],
  },
  'Pomerix EPA pesticide search': {
    found:
      'A search across U.S. EPA-registered pesticides by product, pest, site or commodity and active ingredient, with a filter for active or inactive products. The page did not name its data source, say how often it updates, or say whether searching is free.',
    goodFor:
      'Finding which registered products list a pest or a site. Read the label in hand before you apply: the label is the law.',
    checked: [{ label: 'Pomerix pesticide search', url: 'https://pomerix.com/pesticides' }],
  },
  'BPCA UK job board': {
    found:
      'The jobs page on the British Pest Control Association’s site. It listed eight vacancies, all technician roles in England and Wales, most with a salary posted in pounds, and at least one with a closing date that had already passed.',
    goodFor: 'Seeing what UK firms advertise for technician roles before you look across the Atlantic.',
    checked: [{ label: 'BPCA: jobs', url: 'https://bpca.org.uk/jobs' }],
  },
};

export interface PrimaryReference {
  name: string;
  url: string;
  goodFor: string;
}

/**
 * Free primary references behind the pest ID guides, opened on RESOURCES_CHECKED_ON. Each line
 * says what the page is for; the facts themselves live in the guides that cite them.
 */
export const PRIMARY_REFERENCES: PrimaryReference[] = [
  {
    name: 'UC IPM Pest Notes: Cockroaches (Publication 7467)',
    url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html',
    goodFor:
      'Two tables that key the common species by adult size, color and pronotum, plus egg case detail and where to set sticky traps. The fastest single page for a cockroach ID.',
  },
  {
    name: 'NC State Extension: Biology and behavior of the German cockroach',
    url: 'https://content.ces.ncsu.edu/biology-behavior-of-the-german-cockroach',
    goodFor: 'Life-cycle numbers for the roach you see most, in a fact sheet dated January 2025.',
  },
  {
    name: 'EPA: Bed bugs appearance and life cycle',
    url: 'https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle',
    goodFor: 'Sizes for every stage from a 1 mm egg to a 4.5 mm fifth-stage nymph, and what each looks like fed and unfed.',
  },
  {
    name: 'CDC: About bed bugs',
    url: 'https://www.cdc.gov/bed-bugs/about/index.html',
    goodFor:
      'Short and plain. Handy for the questions a property manager asks: whether bed bugs spread disease (CDC says they are not known to) and how long bite marks can take to show.',
  },
  {
    name: 'University of Kentucky Entomology: Bed bugs (ENTFACT-636)',
    url: 'https://entomology.mgcafe.uky.edu/ef636',
    goodFor:
      'The long read on bed bug biology and inspection, revised in March 2026: survival without feeding, where they hide past the bed, and why odor is not a sign to rely on.',
  },
  {
    name: 'Colorado State University Extension: Bat bugs, bed bugs and relatives (fact sheet 5.574)',
    url: 'https://www.extension.colostate.edu/docs/pubs/insect/05574.pdf',
    goodFor:
      'Bat bugs, swallow bugs and poultry bugs with their hosts and a figure that keys them apart. Pull it up when bites start in late winter in a house with old swallow nests.',
  },
];
