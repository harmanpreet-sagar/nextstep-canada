/* NextStep Canada – prototype content.
 * All requirement details, fees and dates below were checked against the
 * official sources listed in SOURCES on the date in LAST_CHECKED.
 * Every text field has an English (en) and French (fr) version.
 */

const LAST_CHECKED = "2026-12-06";

const SOURCES = {
  cnoGuide: {
    name: { en: "CNO – Registration guide: educated outside Canada", fr: "OIIO – Guide d’inscription : formation à l’extérieur du Canada" },
    url: "https://cno.org/become-a-nurse/registration-guides/outside-canada",
    org: "College of Nurses of Ontario",
  },
  cnoFees: {
    name: { en: "CNO – Fees", fr: "OIIO – Droits" },
    url: "https://cno.org/become-a-nurse/fees/fee-increase-faqs",
    org: "College of Nurses of Ontario",
  },
  cnoEca: {
    name: { en: "CNO – Approved credential assessment providers", fr: "OIIO – Fournisseurs d’évaluation des diplômes approuvés" },
    url: "https://cno.org/become-a-nurse/faqs-national-nursing-assessment-service",
    org: "College of Nurses of Ontario",
  },
  cnoLanguage: {
    name: { en: "CNO – Proficiency in English or French", fr: "OIIO – Maîtrise de l’anglais ou du français" },
    url: "https://cno.org/become-a-nurse/registration-requirements/proficiency-in-english-or-french",
    org: "College of Nurses of Ontario",
  },
  cnoPractice: {
    name: { en: "CNO – Evidence of practice", fr: "OIIO – Preuve d’exercice" },
    url: "https://cno.org/become-a-nurse/registration-requirements/evidence-of-practice",
    org: "College of Nurses of Ontario",
  },
  cnoTtp: {
    name: { en: "CNO – Transition to practice", fr: "OIIO – Transition vers la pratique" },
    url: "https://cno.org/become-a-nurse/registration-requirements/transition-to-practice",
    org: "College of Nurses of Ontario",
  },
  cnoPolice: {
    name: { en: "CNO – Police criminal record check", fr: "OIIO – Vérification du casier judiciaire" },
    url: "https://cno.org/become-a-nurse/registration-requirements/past-offences-and-findings--health-and-conduct/police-criminal-record-check",
    org: "College of Nurses of Ontario",
  },
  cnoWork: {
    name: { en: "CNO – Authorization to work", fr: "OIIO – Autorisation de travailler" },
    url: "https://cno.org/become-a-nurse/registration-requirements/authorization-to-work",
    org: "College of Nurses of Ontario",
  },
  cnoJuris: {
    name: { en: "CNO – Jurisprudence examination", fr: "OIIO – Examen de jurisprudence" },
    url: "https://cno.org/become-a-nurse/examinations/jurisprudence-examination",
    org: "College of Nurses of Ontario",
  },
  cnoNclex: {
    name: { en: "CNO – Registered nurse examination", fr: "OIIO – Examens d’inscription" },
    url: "https://cno.org/become-a-nurse/examinations/registered-nurse-examinations",
    org: "College of Nurses of Ontario",
  },
  ncsbnFee: {
    name: { en: "NCSBN – NCLEX fee changes Feb. 1", fr: "NCSBN – Nouveaux droits du NCLEX au 1er février" },
    url: "https://ncsbn.org/news/nclex-fee-changes-feb1",
    org: "NCSBN",
  },
  wesCno: {
    name: { en: "WES – Instructions for CNO applicants", fr: "WES – Instructions pour les demandes à l’OIIO" },
    url: "https://www.wes.org/evaluations-and-fees/education/instructions-for-the-candidates-for-registration-with-the-college-of-nurses-of-ontario/",
    org: "World Education Services",
  },
  peoApply: {
    name: { en: "PEO – Become a professional engineer", fr: "PEO – Obtenir un permis d’ingénieur" },
    url: "https://peo.on.ca/licence-applications/become-professional-engineer",
    org: "Professional Engineers Ontario",
  },
  peoAcademic: {
    name: { en: "PEO – Application process FAQ (academic requirement)", fr: "PEO – FAQ sur la demande (exigence scolaire)" },
    url: "https://www.peo.on.ca/knowledge-centre/frequently-asked-questions/application-process",
    org: "Professional Engineers Ontario",
  },
  peoCba: {
    name: { en: "PEO – Competency-based assessment FAQ", fr: "PEO – FAQ sur l’évaluation fondée sur les compétences" },
    url: "https://www.peo.on.ca/knowledge-centre/frequently-asked-questions/cba-experience",
    org: "Professional Engineers Ontario",
  },
  peoReport: {
    name: { en: "PEO – 2025 Fair Registration Practices Report", fr: "PEO – Rapport 2025 sur les pratiques d’inscription équitables" },
    url: "https://www.peo.on.ca/sites/default/files/2026-05/2025-frp-report.pdf",
    org: "Professional Engineers Ontario",
  },
  stoTea: {
    name: { en: "Skilled Trades Ontario – Trade Equivalency Assessment", fr: "Métiers spécialisés Ontario – Évaluation de l’équivalence" },
    url: "https://www.skilledtradesontario.ca/trade-equivalency/",
    org: "Skilled Trades Ontario",
  },
  stoHours: {
    name: { en: "Skilled Trades Ontario – Apprenticeship programs chart", fr: "Métiers spécialisés Ontario – Tableau des programmes d’apprentissage" },
    url: "https://www.skilledtradesontario.ca/wp-content/uploads/2026/08/Apprenticeship-Programs-Chart-EN.pdf",
    org: "Skilled Trades Ontario",
  },
  stoExam: {
    name: { en: "Ontario.ca – Certifying exam and fee", fr: "Ontario.ca – Examen de certification et droits" },
    url: "https://www.ontario.ca/page/finish-apprenticeship",
    org: "Government of Ontario",
  },
  stoCert: {
    name: { en: "Skilled Trades Ontario – Certification", fr: "Métiers spécialisés Ontario – Certification" },
    url: "https://skilledtradesontario.ca/certification",
    org: "Skilled Trades Ontario",
  },
  octReq: {
    name: { en: "OCT – Requirements to become a teacher", fr: "OEEO – Exigences pour enseigner en Ontario" },
    url: "https://oct.ca/becoming-a-teacher/requirements",
    org: "Ontario College of Teachers",
  },
  octIet: {
    name: { en: "OCT – Internationally educated teachers", fr: "OEEO – Personnel enseignant formé à l’étranger" },
    url: "https://www.oct.ca/becoming-a-teacher/internationally-educated-teachers",
    org: "Ontario College of Teachers",
  },
  octLang: {
    name: { en: "OCT – Language requirements", fr: "OEEO – Exigences linguistiques" },
    url: "https://www.oct.ca/en-ca/becoming-a-teacher/requirements/language-requirements",
    org: "Ontario College of Teachers",
  },
  octCrc: {
    name: { en: "OCT – Criminal record check", fr: "OEEO – Vérification du casier judiciaire" },
    url: "https://www.oct.ca/en-ca/becoming-a-teacher/requirements/criminal-record-check",
    org: "Ontario College of Teachers",
  },
  octSapp: {
    name: { en: "OCT – Sexual Abuse Prevention Program", fr: "OEEO – Programme de prévention des agressions sexuelles" },
    url: "https://www.oct.ca/en-ca/becoming-a-teacher/requirements/sexual-abuse-prevention-program",
    org: "Ontario College of Teachers",
  },
  octFees: {
    name: { en: "OCT – Membership and other fees", fr: "OEEO – Cotisation et autres droits" },
    url: "https://oct.ca/en/members/college-fees",
    org: "Ontario College of Teachers",
  },
  octUpdate: {
    name: { en: "OCT – Update for new applicants (Jan 2024)", fr: "OEEO – Mise à jour pour les candidats (janv. 2024)" },
    url: "https://oct.ca/public/media/announcements/important-update-for-new-college-applicants",
    org: "Ontario College of Teachers",
  },
};

/* Documents the user uploads for the PRELIMINARY assessment in this app.
 * officialRoute explains how CNO wants the real document delivered. */
const RN_DOCS = [
  {
    id: "education",
    mock: "degree",
    required: true,
    name: { en: "Nursing degree and transcripts", fr: "Diplôme en sciences infirmières et relevés de notes" },
    what: {
      en: "Your nursing degree or diploma certificate and the full transcript of courses from your nursing school.",
      fr: "Votre diplôme ou certificat en sciences infirmières et le relevé complet des cours de votre école.",
    },
    example: {
      en: "Example: Bachelor of Nursing certificate and official transcript from a university in Hong Kong.",
      fr: "Exemple : certificat de baccalauréat en sciences infirmières et relevé officiel d’une université de Hong Kong.",
    },
    officialRoute: {
      en: "An approved credential assessment provider (such as WES) must verify these and send them to CNO.",
      fr: "Un fournisseur d’évaluation approuvé (comme WES) doit les vérifier et les envoyer à l’OIIO.",
    },
    source: "cnoEca",
  },
  {
    id: "license",
    mock: "licence",
    required: true,
    name: { en: "Current nursing registration", fr: "Inscription actuelle au registre infirmier" },
    what: {
      en: "Proof that you are (or were) registered as a nurse where you trained.",
      fr: "Preuve de votre inscription (actuelle ou passée) au registre infirmier là où vous avez suivi votre formation.",
    },
    example: {
      en: "Example: registration certificate from the Nursing Council of Hong Kong.",
      fr: "Exemple : certificat d’inscription du Nursing Council of Hong Kong.",
    },
    officialRoute: {
      en: "CNO may ask the regulator to confirm your registration directly.",
      fr: "L’OIIO peut demander à l’organisme de réglementation de confirmer votre inscription directement.",
    },
    source: "cnoPractice",
  },
  {
    id: "practice",
    mock: "employment",
    required: true,
    name: { en: "Proof of recent nursing work", fr: "Preuve de travail infirmier récent" },
    what: {
      en: "A letter or form from your employer showing you worked as a nurse in the past 3 years: your job title, dates, setting and patients.",
      fr: "Une lettre ou un formulaire de votre employeur montrant que vous avez exercé la profession infirmière au cours des 3 dernières années : poste, dates, milieu de travail et clientèle.",
    },
    example: {
      en: "Example: letter from your hospital’s HR office listing your RN role on a medical ward, 2019–2026.",
      fr: "Exemple : lettre des ressources humaines de votre hôpital indiquant votre poste en soins infirmiers dans une unité de médecine, 2019–2026.",
    },
    officialRoute: {
      en: "CNO requires a Verification of Nursing Practice form sent directly by your employer – you cannot send it yourself.",
      fr: "L’OIIO exige un formulaire de vérification de la pratique infirmière envoyé directement par votre employeur – vous ne pouvez pas l’envoyer vous-même.",
    },
    source: "cnoPractice",
  },
  {
    id: "language",
    mock: "language",
    required: false,
    name: { en: "Language test results", fr: "Résultats d’un test de langue" },
    what: {
      en: "Results of an accepted English or French test, if you have taken one. If your nursing education was in English, it may count instead.",
      fr: "Résultats d’un test d’anglais ou de français accepté, si vous en avez passé un. Si votre formation était en anglais, elle peut compter à la place.",
    },
    example: {
      en: "Example: IELTS report with Writing 6.5, Speaking 7, Listening 7, Reading 6.5, overall 7.",
      fr: "Exemple : relevé IELTS – expression écrite 6,5, expression orale 7, compréhension orale 7, compréhension écrite 6,5, note globale 7.",
    },
    officialRoute: {
      en: "Results must be sent to CNO directly by the test provider and be less than 2 years old.",
      fr: "Les résultats doivent être envoyés à l’OIIO directement par le fournisseur du test et dater de moins de 2 ans.",
    },
    source: "cnoLanguage",
  },
  {
    id: "police",
    mock: "police",
    required: true,
    name: { en: "Police criminal record check", fr: "Vérification du casier judiciaire" },
    what: {
      en: "A recent police check. CNO only accepts checks less than 6 months old, so you may need a new one later.",
      fr: "Une vérification policière récente. L’OIIO n’accepte que les vérifications de moins de 6 mois; vous devrez peut-être en refaire une plus tard.",
    },
    example: {
      en: "Example: Certificate of No Criminal Conviction issued in Hong Kong.",
      fr: "Exemple : certificat d’absence de condamnation pénale délivré à Hong Kong.",
    },
    officialRoute: {
      en: "Must be valid (under 6 months old) when CNO reviews it.",
      fr: "Doit être valide (moins de 6 mois) au moment de l’examen par l’OIIO.",
    },
    source: "cnoPolice",
  },
  {
    id: "status",
    mock: "status",
    required: true,
    name: { en: "Proof of immigration status", fr: "Preuve de statut d’immigration" },
    what: {
      en: "Proof that you can work as a nurse in Canada.",
      fr: "Preuve que vous avez le droit d’exercer la profession infirmière au Canada.",
    },
    example: {
      en: "Example: permanent resident card or an open work permit.",
      fr: "Exemple : carte de résident permanent ou permis de travail ouvert.",
    },
    officialRoute: {
      en: "You can send this to CNO at any time during your application.",
      fr: "Vous pouvez l’envoyer à l’OIIO à tout moment pendant votre demande.",
    },
    source: "cnoWork",
  },
];

/* Preliminary assessment results for the demo user.
 * result: met | action | confirm
 * verified: true = we confirmed the requirement against the official source;
 *           false = "Check with CNO" (FR9) */
const RN_REQS = [
  {
    id: "education",
    name: { en: "Nursing education", fr: "Formation infirmière" },
    result: "action",
    meaning: {
      en: "Your Bachelor of Nursing looks comparable to Ontario RN education, but only CNO can decide. Get it assessed by an approved provider first.",
      fr: "Votre baccalauréat semble comparable à la formation d’infirmière autorisée en Ontario, mais seule l’OIIO peut décider. Faites-le d’abord évaluer par un fournisseur approuvé.",
    },
    verified: true,
    source: "cnoEca",
  },
  {
    id: "practice",
    name: { en: "Recent nursing practice (last 3 years)", fr: "Exercice infirmier récent (3 dernières années)" },
    result: "met",
    meaning: {
      en: "You worked as an RN until 2026, which is within the last 3 years. Your employer will still need to send CNO a verification form.",
      fr: "Vous avez exercé la profession infirmière jusqu’en 2026, soit au cours des 3 dernières années. Votre employeur devra tout de même envoyer un formulaire de vérification à l’OIIO.",
    },
    verified: true,
    source: "cnoPractice",
  },
  {
    id: "language",
    name: { en: "English or French proficiency", fr: "Maîtrise de l’anglais ou du français" },
    result: "confirm",
    meaning: {
      en: "Your nursing education was in English, which may meet this requirement without a test. If CNO asks for a test, IELTS needs 6.5 / 7 / 7 / 6.5 (overall 7).",
      fr: "Votre formation était en anglais, ce qui peut satisfaire à cette exigence sans test. Si l’OIIO demande un test, l’IELTS exige 6,5 / 7 / 7 / 6,5 (note globale de 7).",
    },
    verified: false,
    source: "cnoLanguage",
  },
  {
    id: "ttp",
    name: { en: "Transition to practice course", fr: "Cours de transition vers la pratique" },
    result: "action",
    meaning: {
      en: "Internationally educated RNs must complete a CNO-approved online course (7–14 weeks).",
      fr: "Le personnel infirmier formé à l’étranger doit suivre un cours en ligne approuvé par l’OIIO (7 à 14 semaines).",
    },
    verified: true,
    source: "cnoTtp",
  },
  {
    id: "nclex",
    name: { en: "Registration exam (NCLEX-RN)", fr: "Examen d’inscription (NCLEX-RN)" },
    result: "action",
    meaning: {
      en: "You need to pass the NCLEX-RN. The fee goes up on Feb 1, 2027.",
      fr: "Vous devez réussir le NCLEX-RN. Les droits augmentent le 1er février 2027.",
    },
    verified: true,
    source: "cnoNclex",
  },
  {
    id: "juris",
    name: { en: "Jurisprudence exam", fr: "Examen de jurisprudence" },
    result: "action",
    meaning: {
      en: "An online exam on Ontario nursing law. You can take it any time after you apply to CNO.",
      fr: "Un examen en ligne sur le droit infirmier en Ontario. Vous pouvez le passer à tout moment après votre demande à l’OIIO.",
    },
    verified: true,
    source: "cnoJuris",
  },
  {
    id: "police",
    name: { en: "Police criminal record check", fr: "Vérification du casier judiciaire" },
    result: "met",
    meaning: {
      en: "Uploaded. CNO only accepts checks under 6 months old, so plan to renew it if your application takes longer.",
      fr: "Téléversée. L’OIIO n’accepte que les vérifications de moins de 6 mois; prévoyez de la renouveler si votre demande prend plus de temps.",
    },
    verified: true,
    source: "cnoPolice",
  },
  {
    id: "work",
    name: { en: "Authorization to work in Canada", fr: "Autorisation de travailler au Canada" },
    result: "met",
    meaning: {
      en: "Your work permit allows you to work as a nurse in Ontario.",
      fr: "Votre permis de travail vous permet d’exercer la profession infirmière en Ontario.",
    },
    verified: true,
    source: "cnoWork",
  },
];

/* Ordered pathway (FR2) with cost and time for each step (FR4/FR5).
 * cost: number in CAD before tax, or null when the provider sets it.
 * costNote / timeNote: shown under the value. confirmed: FR9 badge. */
const RN_STEPS = [
  {
    id: "eca",
    title: { en: "Get your education assessed", fr: "Faire évaluer votre formation" },
    desc: {
      en: "Order a credential assessment from a CNO-approved provider and add CNO as the recipient.",
      fr: "Commandez une évaluation auprès d’un fournisseur approuvé par l’OIIO et ajoutez l’OIIO comme destinataire.",
    },
    cost: 175,
    costFrom: true,
    costNote: { en: "+ HST with WES. ICES: $200 per credential.", fr: "+ TVH avec WES. ICES : 200 $ par diplôme." },
    time: { en: "Varies by provider", fr: "Variable selon le fournisseur" },
    confirmed: false,
    hard: true,
    hardNote: {
      en: "Many people still follow old guides that say to apply to NNAS first. Since April 1, 2025, CNO uses approved assessment providers instead.",
      fr: "Beaucoup de gens suivent encore d’anciens guides qui disent de passer d’abord par le Service national d’évaluation infirmière (NNAS). Depuis le 1er avril 2025, l’OIIO fait plutôt appel à des fournisseurs d’évaluation approuvés.",
    },
    source: "wesCno",
  },
  {
    id: "apply",
    title: { en: "Apply to CNO and pay the application fee", fr: "Présenter une demande à l’OIIO et payer les droits" },
    desc: {
      en: "Create your CNO account, start a new application and pay the non-refundable fee. CNO starts once it has your fee and assessment.",
      fr: "Créez votre compte OIIO, commencez une demande et payez les droits non remboursables. L’OIIO commence le traitement dès qu’elle reçoit les droits et l’évaluation.",
    },
    cost: 433,
    costNote: { en: "+ 13% HST, non-refundable", fr: "+ TVH de 13 %, non remboursable" },
    time: { en: "About 12 months for CNO to finish (guideline only)", fr: "Environ 12 mois de traitement à l’OIIO (à titre indicatif)" },
    confirmed: true,
    source: "cnoGuide",
  },
  {
    id: "practice",
    title: { en: "Ask your employer to verify your practice", fr: "Demander à votre employeur de vérifier votre pratique" },
    desc: {
      en: "Send your employer the Verification of Nursing Practice form. They must send it to CNO directly.",
      fr: "Envoyez à votre employeur le formulaire de vérification de la pratique. Il doit l’envoyer directement à l’OIIO.",
    },
    cost: 0,
    costNote: { en: "No CNO fee", fr: "Aucuns frais exigés par l’OIIO" },
    time: { en: "Depends on your employer", fr: "Selon votre employeur" },
    confirmed: true,
    hard: true,
    hardNote: {
      en: "Overseas employers can be slow. Ask early and follow up.",
      fr: "Les employeurs à l’étranger peuvent être lents. Faites la demande tôt et relancez-les.",
    },
    source: "cnoPractice",
  },
  {
    id: "language",
    title: { en: "Show English or French proficiency", fr: "Prouver votre maîtrise de l’anglais ou du français" },
    desc: {
      en: "CNO will tell you if your English-language education counts. If not, book an accepted test such as IELTS or CELBAN.",
      fr: "L’OIIO vous dira si votre formation en anglais compte. Sinon, inscrivez-vous à un test accepté comme l’IELTS ou le CELBAN.",
    },
    cost: null,
    costNote: { en: "Set by the test provider", fr: "Fixé par le fournisseur du test" },
    time: { en: "Results must be under 2 years old", fr: "Résultats de moins de 2 ans" },
    confirmed: false,
    source: "cnoLanguage",
  },
  {
    id: "ttp",
    title: { en: "Complete a transition to practice course", fr: "Suivre un cours de transition vers la pratique" },
    desc: {
      en: "Take a CNO-approved online course offered by Ontario colleges and universities.",
      fr: "Suivez un cours en ligne approuvé par l’OIIO, offert par des collèges et universités de l’Ontario.",
    },
    cost: null,
    costNote: { en: "Set by the school", fr: "Fixé par l’établissement" },
    time: { en: "7–14 weeks, online", fr: "7 à 14 semaines, en ligne" },
    confirmed: true,
    source: "cnoTtp",
  },
  {
    id: "juris",
    title: { en: "Write the jurisprudence exam", fr: "Passer l’examen de jurisprudence" },
    desc: {
      en: "An online exam about Ontario nursing law and standards. Available any time after you apply.",
      fr: "Un examen en ligne sur le droit et les normes infirmières en Ontario. Disponible après votre demande.",
    },
    cost: 40,
    costNote: { en: "+ 13% HST", fr: "+ TVH de 13 %" },
    time: { en: "Online, at your own pace", fr: "En ligne, à votre rythme" },
    confirmed: true,
    source: "cnoJuris",
  },
  {
    id: "nclex",
    title: { en: "Write the NCLEX-RN exam", fr: "Passer l’examen NCLEX-RN" },
    desc: {
      en: "Register with the exam provider once CNO says you are eligible, then book a test centre.",
      fr: "Inscrivez-vous auprès du fournisseur de l’examen quand l’OIIO confirme votre admissibilité, puis réservez un centre d’examen.",
    },
    cost: 360,
    costNote: { en: "+ tax if you register before Feb 1, 2027. $570 after.", fr: "+ taxes si vous vous inscrivez avant le 1er février 2027. 570 $ ensuite." },
    time: { en: "Book after CNO confirms eligibility", fr: "À réserver après la confirmation de l’OIIO" },
    confirmed: true,
    changed: true,
    hard: true,
    hardNote: {
      en: "The fee rises by $210 on Feb 1, 2027. Registering before then saves money.",
      fr: "Les droits augmentent de 210 $ le 1er février 2027. S’inscrire avant permet d’économiser.",
    },
    source: "ncsbnFee",
  },
  {
    id: "police",
    title: { en: "Renew your police check if needed", fr: "Renouveler la vérification policière au besoin" },
    desc: {
      en: "Your check must be under 6 months old when CNO reviews it. Get a new one near the end if needed.",
      fr: "Votre vérification doit dater de moins de 6 mois lors de l’examen par l’OIIO. Faites-en une nouvelle vers la fin si nécessaire.",
    },
    cost: null,
    costNote: { en: "Set by the police service", fr: "Fixé par le service de police" },
    time: { en: "Valid for 6 months", fr: "Valide 6 mois" },
    confirmed: true,
    source: "cnoPolice",
  },
  {
    id: "register",
    title: { en: "Pay your registration fee and start working", fr: "Payer les droits d’inscription et commencer à travailler" },
    desc: {
      en: "When CNO approves you, pay the initial registration fee. An annual fee keeps your registration active.",
      fr: "Quand l’OIIO vous approuve, payez les droits d’inscription initiaux. Des droits annuels maintiennent votre inscription.",
    },
    cost: 69,
    costNote: { en: "+ HST. Then $368 + HST each year.", fr: "+ TVH. Puis 368 $ + TVH chaque année." },
    time: { en: "At the end", fr: "À la fin" },
    confirmed: true,
    source: "cnoFees",
  },
];

/* Change history for requirements (FR8 / DR3) */
const RN_CHANGES = [
  {
    id: "nclex-fee-2027",
    stepId: "nclex",
    date: "2026-08-21",
    effective: "2027-02-01",
    title: { en: "NCLEX-RN fee is increasing", fr: "Les droits du NCLEX-RN augmentent" },
    before: { en: "$360 CAD", fr: "360 $ CA" },
    after: { en: "$570 CAD", fr: "570 $ CA" },
    summary: {
      en: "The NCLEX-RN registration fee in Canada rises from $360 to $570 for registrations on or after Feb 1, 2027. The date you register sets the fee, not your exam date.",
      fr: "Les droits d’inscription au NCLEX-RN au Canada passent de 360 $ à 570 $ pour les inscriptions faites à partir du 1er février 2027. C’est la date d’inscription qui compte, pas celle de l’examen.",
    },
    source: "ncsbnFee",
  },
  {
    id: "eca-2025",
    stepId: "eca",
    date: "2025-04-01",
    effective: "2025-04-01",
    title: { en: "First step changed from NNAS to approved assessment providers", fr: "La première étape n’est plus le NNAS, mais un fournisseur approuvé" },
    before: { en: "Apply to NNAS first", fr: "Passer d’abord par le NNAS (Service national d’évaluation infirmière)" },
    after: { en: "Use a CNO-approved credential assessment provider", fr: "Passer par un fournisseur d’évaluation approuvé par l’OIIO" },
    summary: {
      en: "Since April 1, 2025, internationally educated applicants to CNO have their education checked by an approved provider instead of NNAS.",
      fr: "Depuis le 1er avril 2025, les diplômes des personnes formées à l’étranger sont vérifiés par un fournisseur approuvé plutôt que par le NNAS.",
    },
    source: "cnoGuide",
  },
];

const GLOSSARY = [
  { term: { en: "CNO", fr: "OIIO (CNO)" }, def: { en: "College of Nurses of Ontario – the organization that decides who can work as a nurse in Ontario.", fr: "Ordre des infirmières et infirmiers de l’Ontario – l’organisme qui décide qui peut exercer la profession infirmière en Ontario." } },
  { term: { en: "Credential assessment (ECA)", fr: "Évaluation des diplômes (EDE)" }, def: { en: "A report from an approved company that checks your degree is real and compares it to Canadian education.", fr: "Un rapport d’une entreprise approuvée qui vérifie votre diplôme et le compare à la formation canadienne." } },
  { term: { en: "NCLEX-RN", fr: "NCLEX-RN" }, def: { en: "The computer-based exam all new registered nurses in Ontario must pass.", fr: "L’examen informatisé que doit réussir toute personne qui demande l’inscription comme infirmière ou infirmier autorisé en Ontario." } },
  { term: { en: "Jurisprudence exam", fr: "Examen de jurisprudence" }, def: { en: "A short online exam about the laws and standards nurses follow in Ontario.", fr: "Un court examen en ligne sur les lois et les normes que doit respecter le personnel infirmier en Ontario." } },
  { term: { en: "Transition to practice (TTP)", fr: "Transition vers la pratique" }, def: { en: "An online course that prepares internationally educated nurses for nursing in Ontario.", fr: "Un cours en ligne qui prépare le personnel infirmier formé à l’étranger à exercer en Ontario." } },
  { term: { en: "Bridging program", fr: "Programme de transition" }, def: { en: "Extra courses or training that fill gaps between your education and Ontario’s requirements.", fr: "Des cours ou formations qui comblent l’écart entre votre formation et les exigences de l’Ontario." } },
  { term: { en: "Evidence of practice", fr: "Preuve d’exercice" }, def: { en: "Proof that you have worked as a nurse recently (within the last 3 years).", fr: "Preuve que vous avez exercé la profession infirmière récemment (au cours des 3 dernières années)." } },
  { term: { en: "HST", fr: "TVH" }, def: { en: "Harmonized Sales Tax – 13% tax added to most fees in Ontario.", fr: "Taxe de vente harmonisée – taxe de 13 % ajoutée à la plupart des droits en Ontario." } },
];

const FAQ = [
  {
    q: { en: "Is this assessment official?", fr: "Cette évaluation est-elle officielle?" },
    a: { en: "No. NextStep Canada gives you a preliminary picture so you can plan. Only the regulator for your profession makes the final decision, so always confirm with them before you submit anything.", fr: "Non. NextStep Canada vous donne un portrait préliminaire pour planifier. Seul l’organisme de réglementation de votre profession prend la décision finale; vérifiez toujours auprès de lui avant de soumettre quoi que ce soit." },
  },
  {
    q: { en: "Where does your information come from?", fr: "D’où viennent vos informations?" },
    a: { en: "Every requirement links to the official page it came from and shows the date we last checked it. Items marked “Check with regulator” could not be fully confirmed.", fr: "Chaque exigence renvoie à la page officielle d’où elle provient et indique la date de notre dernière vérification. Les éléments « À confirmer auprès de l’organisme » n’ont pas pu être entièrement confirmés." },
  },
  {
    q: { en: "Can someone help me with my plan?", fr: "Quelqu’un peut-il m’aider avec mon plan?" },
    a: { en: "Yes. Use “Share my plan” to send a read-only link or a printable summary to a friend or settlement worker. They do not need an account.", fr: "Oui. Utilisez « Partager mon plan » pour envoyer un lien en lecture seule ou un résumé imprimable à un proche ou à une personne qui vous aide dans vos démarches. Aucun compte n’est requis." },
  },
  {
    q: { en: "What happens if a requirement changes?", fr: "Que se passe-t-il si une exigence change?" },
    a: { en: "We flag the change on your plan, show what it was before, and notify you the way you choose in Notification settings.", fr: "Nous signalons le changement dans votre plan, montrons l’ancienne version et vous avertissons selon vos paramètres de notification." },
  },
  {
    q: { en: "Do you support other professions and provinces?", fr: "Couvrez-vous d’autres professions et provinces?" },
    a: { en: "This version has full pathways in Ontario for registered nurses, professional engineers, construction and maintenance electricians, and teachers. More regulated professions and other provinces are coming soon.", fr: "Cette version offre des parcours complets en Ontario pour les infirmières et infirmiers autorisés, les ingénieurs, les électriciens en construction et entretien et le personnel enseignant. D’autres professions réglementées et provinces arriveront bientôt." },
  },
];

const DEMO_USER = {
  name: "Winnie Cheung",
  email: "winnie.cheung@example.com",
  profile: {
    profession: "rn",
    country: "hk",
    province: "on",
    location: "canada",
    yearLicensed: "2019",
    done: ["police"],
  },
};
