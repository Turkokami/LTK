/**
 * academy-licensing-guides.ts: "what a newcomer actually does, in order" for individual state
 * licensing pages (/academy/licensing/:state/).
 *
 * Keyed by state slug. The licensing template renders a guide only for a state that has one, so
 * no state carries text written for another. Each guide is written from that state's own agency
 * pages, opened on `verifiedOn`, and the two guides below are deliberately built differently:
 * Texas is a ladder you climb with one employer, California is a choice of regulator and level
 * before anything else. Never copy one guide's wording onto another state.
 *
 * Figures that were NOT re-read on `verifiedOn` are named in `verifiedNote` with the date they
 * were last read, so the page never claims a check that did not happen.
 */

export interface LicensingGuideStep {
  title: string;
  body: string;
}

export interface LicensingGuideTerm {
  term: string;
  body: string;
}

export type LicensingGuideBlock =
  | { kind: 'text'; heading: string; paragraphs: string[] }
  | { kind: 'steps'; heading: string; intro?: string; steps: LicensingGuideStep[] }
  | { kind: 'terms'; heading: string; intro?: string; terms: LicensingGuideTerm[] };

export interface LicensingGuide {
  /** QuickAnswer key fact. Must already be in the state's verified record AND re-read on `verifiedOn`. */
  fact: string;
  /** ISO date the agency pages in `sources` were opened and read. */
  verifiedOn: string;
  /** Anything in the guide that rests on an earlier read, with that date. */
  verifiedNote?: string;
  blocks: LicensingGuideBlock[];
  related: { label: string; href: string }[];
  sources: { label: string; url: string }[];
}

/**
 * TEXAS. Sources opened 2026-11-30: TDA SPCS overview, Structural Pest Control Licensing,
 * Technician and Apprentice Licensing, Certified Applicator Licensing, Exams, and the
 * Structural Pest Control Business page. Every number below is on one of those pages.
 */
const TEXAS: LicensingGuide = {
  fact: 'TDA: certified applicator applicants must pass the General Standards exam plus at least one category exam, scoring 70% or more on each.',
  verifiedOn: '2026-11-30',
  blocks: [
    {
      kind: 'text',
      heading: 'Who has to hold a Texas structural licence',
      paragraphs: [
        'The Structural Pest Control Service licenses businesses and individuals that perform structural pest control for hire. It does not stop at service companies. Noncommercial applicators need a licence too, and TDA’s list includes government employees who apply pesticides and people doing pest control at apartment buildings, day-care centers, hospitals and schools. In TDA’s terms, a commercial applicator runs a pest control business or works for one, while a noncommercial applicator works only on the employer’s own property and never solicits pest control.',
        'The business definition is wide as well. TDA’s business page counts inspection and identification services, and the sale or service of pest control devices, as structural pest control alongside pesticide applications.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From first day to certified applicator, in order',
      intro:
        'This is the order TDA’s apprentice, technician and certified applicator pages set out for someone starting with no licence at all.',
      steps: [
        {
          title: 'Register as an apprentice within 10 days',
          body: 'The Application for Apprentice Registration and Technician License goes in with the $125 fee within 10 days of employment, or of starting pest control work. The apprentice card runs 12 months from the date of hire, and that card is the clock for the next three steps.',
        },
        {
          title: 'Finish the apprentice training',
          body: 'That means 20 classroom hours in the general standards, with at least two hours in each of ten listed subjects, then 8 classroom hours and 40 on-the-job hours in each category you want. Until it is done you may not work without a licensed applicator physically present. Once a category is finished you can work it under direct supervision, with a certified applicator on site at least three days a week for instruction. All of it is logged on the Verifiable Training Record in your personnel file.',
        },
        {
          title: 'Take the technician course, then get prequalified',
          body: 'An SPCS-approved Technician Training Course, six hours at minimum, comes before the exam. TDA has to prequalify you: once it has your paperwork it mails an Examination Eligibility Letter, and only then do you register, pay and schedule with Metro Institute, which administers the exams.',
        },
        {
          title: 'Pass a category exam before the apprentice card expires',
          body: 'Each category exam is $64. You may retest as many times as needed within the 12 months, but the pass has to land before the card runs out. A pass makes you a licensed technician in that category. Adding a category later takes another 8 classroom hours, 40 on-the-job hours, form SPT-415 and that category’s exam.',
        },
        {
          title: 'Work as a technician',
          body: 'Technicians meet in person with the certified applicator responsible for them one day a week. The licence expires with the business licence it sits under rather than on a date of its own.',
        },
        {
          title: 'Qualify as a certified applicator',
          body: 'The common route is six months holding a technician licence plus 12 of the last 24 months working under a licensed certified applicator. TDA also takes an associate or bachelor’s degree in one of ten listed biological sciences, with an official transcript, or a letter from the licensing entity proving 12 months of pest control work in the last 24, out-of-state work included. Then pass the General Standards exam and a category exam and pay the $125 licence fee, unless it was already paid on an earlier application. Structural fumigation applicants first send TDA 40 hours of training for prequalification.',
        },
      ],
    },
    {
      kind: 'text',
      heading: 'When you open your own company',
      paragraphs: [
        'The company holds a separate Commercial Business License, $300, and needs one for each business location, branch offices included. Every licence designates one responsible certified applicator, who supervises that location and cannot be the responsible applicator for any other licence or location. TDA also requires at least $500,000 of bodily injury and property damage coverage with a $1,000,000 aggregate, and employees have to be registered within 10 days of hire.',
      ],
    },
    {
      kind: 'text',
      heading: 'The yearly upkeep',
      paragraphs: [
        'Texas counts training on the calendar year, 1 January to 31 December. Technicians owe 8 hours of verifiable training in the general standards, and up to 2 of those may be on-the-job or hands-on. Certified applicators owe 2 general CEUs plus 1 in each category held, and nothing in the year the licence is first issued. They are different obligations with different records, which is why the Texas CEU page splits them by tier.',
      ],
    },
  ],
  related: [
    { label: 'Texas CEU requirements by tier', href: '/academy/ceu/texas/' },
    { label: 'Starting a pest control company in Texas', href: '/trade/start/texas/' },
    { label: 'General pest exam prep', href: '/academy/exam-prep/general-pest/' },
    { label: 'Texas regulatory updates', href: '/wire/regulatory/texas/' },
  ],
  sources: [
    {
      label: 'TDA: Structural Pest Control Service',
      url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service',
    },
    {
      label: 'TDA SPCS: Structural Pest Control Licensing (who must be licensed, categories)',
      url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Licensing',
    },
    {
      label: 'TDA SPCS: Technician and Apprentice Licensing',
      url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Licensing/SPCS-Technician-and-Apprentice-Licensing',
    },
    {
      label: 'TDA SPCS: Certified Applicator Licensing',
      url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Licensing/SPCS-Certified-Applicator-Licensing',
    },
    {
      label: 'TDA SPCS: Exams (prequalification and Metro Institute)',
      url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Exams',
    },
    {
      label: 'TDA SPCS: Structural Pest Control Business',
      url: 'https://texasagriculture.gov/Regulatory-Programs/Pesticides/Structural-Pest-Control-Service/Structural-Pest-Control-Business',
    },
  ],
};

/**
 * CALIFORNIA. Sources opened 2026-11-30: SPCB "Become licensed", the Applicator, Field
 * Representative and Operator instruction pages, the Exams page, "Renew my license", and DPR's
 * Qualified Applicator License packet. The Operator experience years come from B&P Code s.8562
 * as read for lib/content/start-company.ts on 2026-09-26 (leginfo refused the fetch today), and
 * are flagged in `verifiedNote`.
 */
const CALIFORNIA: LicensingGuide = {
  fact: 'SPCB issues three licence levels, Applicator, Field Representative and Operator, and each one has its own exam.',
  verifiedOn: '2026-11-30',
  verifiedNote:
    'The Operator experience years quote Business and Professions Code s.8562 as read on 26 September 2026 for our California start-a-company page.',
  blocks: [
    {
      kind: 'text',
      heading: 'Board or DPR: settle this before you study',
      paragraphs: [
        'California splits pesticide work between two regulators. The Structural Pest Control Board, part of the Department of Consumer Affairs, licenses structural pest control in three branches: Branch 1 fumigation, Branch 2 general pest, and Branch 3 termites and other wood-destroying organisms. The Department of Pesticide Regulation runs a separate set of licences and certificates, including the Qualified Applicator License (QAL) and the Qualified Applicator Certificate.',
        'DPR draws the line in writing. Its QAL packet excludes from Category A (Residential, Industrial, and Institutional) any structural pest control that has to be done under an SPCB licence or company registration, and points readers to the Board. So if the work is structural, the Board’s exams are the ones to study for. The QAL is a different test altogether: pass the Laws, Regulations and Basic Principles exam and at least one category exam with a score of 70 percent or higher, then carry 20 hours of approved CE every two years.',
      ],
    },
    {
      kind: 'terms',
      heading: 'Pick the level you are applying for',
      intro:
        'All three are SPCB licences and every exam is taken through PSI Exams. Applicator and Field Representative can each be the first licence you hold; Operator cannot.',
      terms: [
        {
          term: 'Applicator',
          body: 'The Board’s entry-level licence. It covers Branch 2 and Branch 3 only, so fumigation is never part of it, and you can work under it only while employed by a registered structural pest control company. Exam application $60, licence $35.',
        },
        {
          term: 'Field Representative',
          body: 'Licensed in Branch 1, 2 or 3, or any combination, and again only while working for a registered company. You do not need an Applicator licence first. Training and experience documents are uploaded with the licence application. Exam application $75, licence $45.',
        },
        {
          term: 'Operator',
          body: 'Does the same work as a Field Representative, but can own and run a company or act as qualifying manager for another owner. Board-approved pre-operator courses (B&P Code s.8565.5) come before the exam, and their certificates are uploaded with the exam application. Under B&P Code s.8562, the experience requirement is 2 years with a registered California company for Branch 1 or 2, or 4 years for Branch 3, and you must also have held a Field Representative licence in that branch for 1 year (Branches 1 and 2) or 2 years (Branch 3). Exam application $100, licence $150.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'The Applicator licence, start to finish',
      intro:
        'The Board’s own sequence. Field Representative and Operator run the same steps with their own fees, and Operator candidates upload pre-operator course certificates with the exam application.',
      steps: [
        {
          title: 'Apply for the exam in Connect',
          body: 'Connect is the Board’s online licensing system. The exam application fee is $60.',
        },
        {
          title: 'Schedule with PSI inside six months',
          body: 'After approval the Board sends your eligibility to PSI Exams, which sends a Candidate Handbook explaining how to book. You have six months to schedule and sit the exam. Miss it and the application expires, so you reapply and pay again.',
        },
        {
          title: 'Sit the exam',
          body: 'Bring a valid government-issued photo ID. Results come straight away. A fail means a re-exam application, another $60 and a 15-day wait before the retake. Field Representative and Operator candidates wait 30 days.',
        },
        {
          title: 'Start the Live Scan early',
          body: 'Download the Live Scan form from Connect. The Board warns that results can take two weeks to two months or more. You can skip it if you already did one for the SPCB, unless your earlier licence was cancelled and you hold no other active one.',
        },
        {
          title: 'Apply for the licence',
          body: 'Upload the completed Live Scan form and pay the $35 licence fee. You may start working as soon as the licence number is issued, and the card follows in two to four weeks. If the application is denied, you have 60 days to send the Board a written request for a hearing, or the right to appeal is lost.',
        },
      ],
    },
    {
      kind: 'text',
      heading: 'Keeping it valid',
      paragraphs: [
        'Renewal opens in May and is due by 30 June, with every CE hour finished by then and the certificates uploaded with the online renewal. Applicators owe 12 hours; Field Representatives and Operators owe 16, 20 or 24, depending on how many branches they hold. Miss 30 June and the licence goes delinquent for up to 90 days with a late fee of $17.50 for an Applicator, $22.50 for a Field Representative or $75 for an Operator. A delinquent licence is not valid, so you cannot work until it is renewed, and one still unrenewed on 30 September is cancelled.',
      ],
    },
  ],
  related: [
    { label: 'California CEU hours by branch', href: '/academy/ceu/california/' },
    { label: 'Registering a pest control company in California', href: '/trade/start/california/' },
    { label: 'Fumigation exam prep', href: '/academy/exam-prep/fumigation/' },
    { label: 'Termite and WDO exam prep', href: '/academy/exam-prep/termite-wdo/' },
  ],
  sources: [
    { label: 'SPCB: How do I become licensed?', url: 'https://www.pestboard.ca.gov/howdoi/lic.shtml' },
    { label: 'SPCB: Applicator licence instructions', url: 'https://www.pestboard.ca.gov/howdoi/app.shtml' },
    { label: 'SPCB: Field Representative licence instructions', url: 'https://www.pestboard.ca.gov/howdoi/fr.shtml' },
    { label: 'SPCB: Operator licence instructions', url: 'https://www.pestboard.ca.gov/howdoi/opr.shtml' },
    { label: 'SPCB: Exams and suggested study material', url: 'https://www.pestboard.ca.gov/exam/index.shtml' },
    { label: 'SPCB: How do I renew my license?', url: 'https://www.pestboard.ca.gov/howdoi/renew.shtml' },
    {
      label: 'DPR: Qualified Applicator License packet (PDF)',
      url: 'https://www.cdpr.ca.gov/wp-content/uploads/2025/06/qal.pdf',
    },
    {
      label: 'B&P Code s.8562: Operator licence qualifications (read 26 September 2026)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=8562',
    },
  ],
};

export const LICENSING_GUIDES: Record<string, LicensingGuide> = {
  texas: TEXAS,
  california: CALIFORNIA,
};

export function getLicensingGuide(slug: string): LicensingGuide | undefined {
  return LICENSING_GUIDES[slug];
}
