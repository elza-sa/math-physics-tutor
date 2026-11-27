// Pedagogical DEMO exam tasks. These are original examples, not VIAA originals.
// Official VIAA papers must be imported through tools/viaa-import after a rights check.

export const KNOWN_FORMULA_IDS = [
  'math-percent',
  'math-pythagoras',
  'math-short-mult',
  'math-quadratic',
  'math-linear-fn',
  'math-right-trig',
  'math-circle-area',
  'math-progression',
  'math-vectors',
  'math-trig-laws',
  'math-combinatorics',
  'math-logarithms',
  'math-calculus',
  'phys-velocity',
  'phys-forces',
  'phys-energy',
  'phys-heat',
  'phys-electricity',
  'phys-waves-optics',
  'phys-thermo-gas',
  'phys-modern-constants',
];

export const EXAM_DOCUMENTS = [
  {
    id: 'viaa-index',
    subject: null,
    year: null,
    grade: null,
    examLevel: null,
    filename: null,
    tasksPdfUrl: null,
    criteriaPdfUrl: null,
    sourceIndexUrl: 'https://www.viaa.gov.lv/lv/valsts-parbaudes-darbu-uzdevumi',
    importStatus: 'awaiting_manual_pdf',
    notes: 'VIAA documents are not bundled. Place PDFs in tools/viaa-import/inbox/ and run extract_pdf.py.',
  },
];

function formulaHint(id, whyLv) {
  const titles = {
    'math-quadratic': { lv: 'Kvadrātvienādojuma sakņu formula', en: 'Quadratic formula', cs: 'Vzorec kvadratické rovnice' },
    'math-pythagoras': { lv: 'Pitagora teorēma', en: 'Pythagorean theorem', cs: 'Pythagorova věta' },
    'math-right-trig': { lv: 'Trigonometrija taisnleņķa trijstūrī', en: 'Right-triangle trigonometry', cs: 'Trigonometrie pravoúhlého trojúhelníku' },
    'phys-velocity': { lv: 'Vienmērīgi paātrināta kustība', en: 'Uniformly accelerated motion', cs: 'Rovnoměrně zrychlený pohyb' },
  };
  const expressions = {
    'math-quadratic': 'x = \\dfrac{-b \\pm \\sqrt{b^{2}-4ac}}{2a}',
    'math-pythagoras': 'a^{2} + b^{2} = c^{2}',
    'math-right-trig': '\\sin\\alpha = \\dfrac{\\text{pretkatete}}{\\text{hipotenūza}}',
    'phys-velocity': 's = v_{0}t + \\dfrac{at^{2}}{2}',
  };
  const sections = {
    'math-quadratic': { lv: 'Algebra / vienādojumi', en: 'Algebra / equations', cs: 'Algebra / rovnice' },
    'math-pythagoras': { lv: 'Planimetrija', en: 'Plane geometry', cs: 'Planimetrie' },
    'math-right-trig': { lv: 'Trigonometrija', en: 'Trigonometry', cs: 'Trigonometrie' },
    'phys-velocity': { lv: 'Mehānika / kinemātika', en: 'Mechanics / kinematics', cs: 'Mechanika / kinematika' },
  };
  if (!id) {
    return {
      formulaId: null,
      unresolved: true,
      title: null,
      latex: null,
      section: null,
      href: null,
      why: whyLv,
    };
  }
  return {
    formulaId: id,
    unresolved: false,
    title: titles[id] || { lv: id, en: id, cs: id },
    latex: expressions[id] || '',
    section: sections[id] || { lv: '', en: '', cs: '' },
    href: `formulas.html?formula=${encodeURIComponent(id)}`,
    why: whyLv,
  };
}

export const DEMO_EXAM_TASKS = [
  {
    id: 'demo-math-9-equations-01',
    status: 'published',
    isDemo: true,
    source: {
      organization: 'VIAA',
      year: 2024,
      pdfTitle: null,
      originalUrl: 'https://www.viaa.gov.lv/lv/valsts-parbaudes-darbu-uzdevumi',
      tasksPdfUrl: null,
      criteriaPdfUrl: null,
      page: null,
      rightsCheck: 'DEMO materiāls (nav VIAA oriģināls). Publiskai VIAA uzdevumu pārpublicēšanai vispirms jāpārbauda izmantošanas tiesības.',
    },
    metadata: {
      subject: 'math',
      grade: 9,
      examLevel: 'DEMO · 9. klase (pedagoģisks paraugs)',
      topics: ['vienādojumi', 'algebra', 'funkcijas'],
      difficulty: 'medium',
      skola2030: '7.–9. klase · Vienādojumi un nevienādības',
    },
    task: {
      title: 'DEMO · Kvadrāta malas palielināšana',
      number: 'D1',
      prompt: 'Kvadrāta malas garums ir palielināts par 3 cm, un jaunā kvadrāta laukums ir 64 cm². Cik centimetru gara bija sākotnējā kvadrāta mala?\n\nIevadi tikai skaitlisko vērtību (bez mērvienības).',
      images: [],
      answerType: 'numeric',
      maxPoints: 4,
      correctAnswer: '5',
    },
    criteria: [
      {
        id: 'c1',
        name: 'Modeļa sastādīšana',
        explanation: 'Apzīmē sākotnējo malu ar x un pieraksta (x + 3)² = 64.',
        points: 1,
        stepRef: 1,
        alternatives: 'Pieļaujams arī x² pēc palielināšanas, ja mainīgie ir skaidri definēti.',
      },
      {
        id: 'c2',
        name: 'Kvadrātvienādojums',
        explanation: 'Izkārto kanoniskā formā x² + 6x − 55 = 0 vai ekvivalenti x + 3 = ±8 ar ģeometrisko ierobežojumu.',
        points: 1,
        stepRef: 2,
        alternatives: 'Drīkst ņemt aritmētisko kvadrātsakni, ja pamato, ka mala ir pozitīva.',
      },
      {
        id: 'c3',
        name: 'Sakņu atrašana',
        explanation: 'Atrisina vienādojumu un iegūst x = 5 (nederīgā sakne tiek noraidīta).',
        points: 1,
        stepRef: 3,
        alternatives: null,
      },
      {
        id: 'c4',
        name: 'Atbilde',
        explanation: 'Norāda sākotnējo malu 5 cm.',
        points: 1,
        stepRef: 4,
        alternatives: null,
      },
    ],
    solution: [
      {
        step: 1,
        explanation: 'Apzīmē sākotnējo kvadrāta malu ar x (cm). Pēc palielināšanas mala ir x + 3, un laukums ir 64 cm².',
        latex: '(x + 3)^{2} = 64',
        calculation: '',
        result: null,
        criterionRef: 'c1',
        points: 1,
      },
      {
        step: 2,
        explanation: 'Tā kā mala ir pozitīva, ņemam nenegatīvo kvadrātsakni. Izkārtojam arī kvadrātvienādojumu, lai pārbaudītu.',
        latex: 'x + 3 = 8 \\quad \\text{vai} \\quad x^{2} + 6x - 55 = 0',
        calculation: '(x+3)^{2} - 64 = x^{2} + 6x + 9 - 64 = x^{2} + 6x - 55',
        result: null,
        criterionRef: 'c2',
        points: 1,
      },
      {
        step: 3,
        explanation: 'Atrisina: x + 3 = 8 ⇒ x = 5. Kvadrātvienādojuma diskriminants D = 36 + 220 = 256, saknes x = 5 un x = −11. Ģeometriski der tikai x = 5.',
        latex: 'x = \\dfrac{-6 \\pm 16}{2}',
        calculation: 'x_{1} = 5,\\; x_{2} = -11',
        result: '5',
        criterionRef: 'c3',
        points: 1,
      },
      {
        step: 4,
        explanation: 'Sākotnējā mala ir 5 cm. Pārbaude: (5 + 3)² = 64.',
        latex: '(5 + 3)^{2} = 64',
        calculation: '8^{2} = 64',
        result: '5',
        criterionRef: 'c4',
        points: 1,
      },
    ],
    formulaHints: [
      formulaHint('math-quadratic', {
        lv: 'Ja pēc izvēršanas iegūsti ax² + bx + c = 0, saknes meklē ar diskriminantu.',
        en: 'After expanding, use the discriminant if you obtain ax² + bx + c = 0.',
        cs: 'Po rozepsání použij diskriminant, pokud vznikne ax² + bx + c = 0.',
      }),
    ],
    hints: {
      1: {
        title: { lv: 'Sākuma padoms', en: 'Starter hint', cs: 'Úvodní nápověda' },
        formulaSection: { lv: 'Algebra / vienādojumi', en: 'Algebra / equations', cs: 'Algebra / rovnice' },
        formulaName: { lv: 'Kvadrātvienādojuma sakņu formula', en: 'Quadratic formula', cs: 'Vzorec kvadratické rovnice' },
        latex: 'x = \\dfrac{-b \\pm \\sqrt{b^{2}-4ac}}{2a}',
        href: 'formulas.html?formula=math-quadratic',
        text: {
          lv: 'Apzīmē sākotnējo malu ar x un uzraksti laukuma vienādojumu jaunajam kvadrātam. Gala atbildi vēl neatklājam.',
          en: 'Let the original side be x and write an area equation for the new square. The final answer is not revealed yet.',
          cs: 'Označ původní stranu x a sestav rovnici obsahu nového čtverce. Výsledek zatím neodhalujeme.',
        },
      },
      2: {
        title: { lv: 'Papildu palīdzība', en: 'Further help', cs: 'Další nápověda' },
        text: {
          lv: 'Ievieto: (x + 3)² = 64. Atver iekavas: x² + 6x + 9 = 64 ⇒ x² + 6x − 55 = 0. Bieža kļūda: aizmirst, ka mala nevar būt negatīva, tāpēc x = −11 neder.',
          en: 'Substitute (x + 3)² = 64. Expand: x² + 6x − 55 = 0. A common mistake is keeping the negative root; a length cannot be negative.',
          cs: 'Dosad (x + 3)² = 64. Po úpravě x² + 6x − 55 = 0. Častá chyba: záporný kořen délky strany.',
        },
      },
      3: {
        title: { lv: 'Pilns risinājums', en: 'Full solution', cs: 'Úplné řešení' },
        unlockSolution: true,
      },
    },
  },
  {
    id: 'demo-math-12-geometry-01',
    status: 'published',
    isDemo: true,
    source: {
      organization: 'VIAA',
      year: 2023,
      pdfTitle: null,
      originalUrl: 'https://www.viaa.gov.lv/lv/valsts-parbaudes-darbu-uzdevumi',
      tasksPdfUrl: null,
      criteriaPdfUrl: null,
      page: null,
      rightsCheck: 'DEMO materiāls (nav VIAA oriģināls). Publiskai VIAA uzdevumu pārpublicēšanai vispirms jāpārbauda izmantošanas tiesības.',
    },
    metadata: {
      subject: 'math',
      grade: 12,
      examLevel: 'DEMO · Matemātika I (pedagoģisks paraugs)',
      topics: ['ģeometrija', 'trigonometrija'],
      difficulty: 'easy',
      skola2030: 'Vidusskola · Ģeometrija / Pitagora teorēma',
    },
    task: {
      title: 'DEMO · Taisnleņķa trijstūra hipotenūza',
      number: 'D2',
      prompt: 'Taisnleņķa trijstūra katetes ir 5 cm un 12 cm. Aprēķini hipotenūzas garumu centimetros.\n\nIevadi tikai skaitlisko vērtību.',
      images: [],
      answerType: 'numeric',
      maxPoints: 3,
      correctAnswer: '13',
    },
    criteria: [
      {
        id: 'c1',
        name: 'Teorēmas izvēle',
        explanation: 'Norāda, ka der Pitagora teorēma, jo trijstūris ir taisnleņķa.',
        points: 1,
        stepRef: 1,
        alternatives: null,
      },
      {
        id: 'c2',
        name: 'Aprēķins',
        explanation: 'Pareizi ievieto a = 5, b = 12 un aprēķina c² = 169.',
        points: 1,
        stepRef: 2,
        alternatives: null,
      },
      {
        id: 'c3',
        name: 'Atbilde',
        explanation: 'c = 13 cm (pozitīvā sakne).',
        points: 1,
        stepRef: 3,
        alternatives: null,
      },
    ],
    solution: [
      {
        step: 1,
        explanation: 'Taisnleņķa trijstūrī saistību starp katetēm un hipotenūzu dod Pitagora teorēma.',
        latex: 'a^{2} + b^{2} = c^{2}',
        calculation: '',
        result: null,
        criterionRef: 'c1',
        points: 1,
      },
      {
        step: 2,
        explanation: 'Ievieto dotos garumus. Hipotenūza ir pret taisno leņķi — tā ir meklējamais c, nevis kāda no katetēm.',
        latex: '5^{2} + 12^{2} = c^{2}',
        calculation: '25 + 144 = 169',
        result: null,
        criterionRef: 'c2',
        points: 1,
      },
      {
        step: 3,
        explanation: 'Garums ir pozitīvs, tāpēc c = √169 = 13 cm.',
        latex: 'c = \\sqrt{169} = 13',
        calculation: '',
        result: '13',
        criterionRef: 'c3',
        points: 1,
      },
    ],
    formulaHints: [
      formulaHint('math-pythagoras', {
        lv: 'Taisnleņķa trijstūrī, ja zināmas abas katetes, hipotenūzu atrod ar a² + b² = c².',
        en: 'In a right triangle, two legs determine the hypotenuse via a² + b² = c².',
        cs: 'V pravoúhlém trojúhelníku určí přeponu vztah a² + b² = c².',
      }),
      formulaHint('math-right-trig', {
        lv: 'Ja būtu dots leņķis, varētu lietot sin/cos; šajā uzdevumā leņķis nav dots, tāpēc pietiek ar Pitagoru.',
        en: 'Trigonometry would help if an acute angle were given; here Pythagoras is enough.',
        cs: 'Goniometrie by pomohla při známém úhlu; zde stačí Pythagorova věta.',
      }),
    ],
    hints: {
      1: {
        title: { lv: 'Sākuma padoms', en: 'Starter hint', cs: 'Úvodní nápověda' },
        formulaSection: { lv: 'Planimetrija', en: 'Plane geometry', cs: 'Planimetrie' },
        formulaName: { lv: 'Pitagora teorēma', en: 'Pythagorean theorem', cs: 'Pythagorova věta' },
        latex: 'a^{2} + b^{2} = c^{2}',
        href: 'formulas.html?formula=math-pythagoras',
        text: {
          lv: ' vispirms Formulu lapas sadaļā «Planimetrija» atver Pitagora teorēmu. Identificē, kura mala ir hipotenūza.',
          en: 'Open the Pythagorean theorem in the Formula sheet (Plane geometry) and identify the hypotenuse.',
          cs: 'Otevři Pythagorovu větu v přehledu vzorců a urči přeponu.',
        },
      },
      2: {
        title: { lv: 'Papildu palīdzība', en: 'Further help', cs: 'Další nápověda' },
        text: {
          lv: 'Ievieto a = 5 un b = 12: c² = 25 + 144. Nejauc kateti ar hipotenūzu (c vienmēr pret 90°). Ņem tikai pozitīvo kvadrātsakni.',
          en: 'Substitute a = 5 and b = 12: c² = 25 + 144. Do not swap a leg with the hypotenuse. Keep the positive root.',
          cs: 'Dosad a = 5, b = 12: c² = 169. Nepřehazuj odvěsnu s přeponou a ber kladný kořen.',
        },
      },
      3: {
        title: { lv: 'Pilns risinājums', en: 'Full solution', cs: 'Úplné řešení' },
        unlockSolution: true,
      },
    },
  },
  {
    id: 'demo-phys-12-mechanics-01',
    status: 'published',
    isDemo: true,
    source: {
      organization: 'VIAA',
      year: 2025,
      pdfTitle: null,
      originalUrl: 'https://www.viaa.gov.lv/lv/valsts-parbaudes-darbu-uzdevumi',
      tasksPdfUrl: null,
      criteriaPdfUrl: null,
      page: null,
      rightsCheck: 'DEMO materiāls (nav VIAA oriģināls). Publiskai VIAA uzdevumu pārpublicēšanai vispirms jāpārbauda izmantošanas tiesības.',
    },
    metadata: {
      subject: 'physics',
      grade: 12,
      examLevel: 'DEMO · Fizika (pedagoģisks paraugs)',
      topics: ['mehānika', 'kinemātika'],
      difficulty: 'medium',
      skola2030: 'Vidusskola · Kustība un vektori',
    },
    task: {
      title: 'DEMO · Vienmērīgi paātrināta kustība no miera',
      number: 'D3',
      prompt: 'Ķermenis sāk kustēties no miera stāvokļa ar paātrinājumu 2 m/s². Cik metrus tas nobrauc 5 sekundēs?\n\nIevadi ceļu metros (tikai skaitli).',
      images: [],
      answerType: 'numeric',
      maxPoints: 3,
      correctAnswer: '25',
    },
    criteria: [
      {
        id: 'c1',
        name: 'Dotie lielumi',
        explanation: 'Identificē v₀ = 0, a = 2 m/s², t = 5 s un izvēlas ceļa formulu.',
        points: 1,
        stepRef: 1,
        alternatives: null,
      },
      {
        id: 'c2',
        name: 'Ievietošana',
        explanation: 'Pareizi ievieto formulā s = v₀t + at²/2.',
        points: 1,
        stepRef: 2,
        alternatives: 'Drīkst lietot s = at²/2, ja skaidri norādīts, ka v₀ = 0.',
      },
      {
        id: 'c3',
        name: 'Skaitliskā atbilde',
        explanation: 's = 25 m.',
        points: 1,
        stepRef: 3,
        alternatives: null,
      },
    ],
    solution: [
      {
        step: 1,
        explanation: 'No miera stāvokļa nozīmē sākuma ātrumu v₀ = 0. Kustība ir vienmērīgi paātrināta, tāpēc lietojam kinemātikas ceļa formulu.',
        latex: 's = v_{0}t + \\dfrac{a t^{2}}{2}',
        calculation: 'v_{0} = 0,\\; a = 2\\,\\mathrm{m/s^{2}},\\; t = 5\\,\\mathrm{s}',
        result: null,
        criterionRef: 'c1',
        points: 1,
      },
      {
        step: 2,
        explanation: 'Ievieto skaitļus SI vienībās. Bieža kļūda: aizmirst dalīt ar 2 vai sajaukt s = vt ar paātrināto kustību.',
        latex: 's = 0 \\cdot 5 + \\dfrac{2 \\cdot 5^{2}}{2}',
        calculation: 's = 2 \\cdot 25 / 2',
        result: null,
        criterionRef: 'c2',
        points: 1,
      },
      {
        step: 3,
        explanation: 'Ceļš ir 25 m.',
        latex: 's = 25\\,\\mathrm{m}',
        calculation: '50 / 2 = 25',
        result: '25',
        criterionRef: 'c3',
        points: 1,
      },
    ],
    formulaHints: [
      formulaHint('phys-velocity', {
        lv: 'Vienmērīgi paātrinātai kustībai ceļu rēķina ar s = v₀t + at²/2, nevis tikai s = vt.',
        en: 'Use s = v₀t + ½at² for constant acceleration, not s = vt.',
        cs: 'Pro rovnoměrné zrychlení použij s = v₀t + ½at², ne s = vt.',
      }),
    ],
    hints: {
      1: {
        title: { lv: 'Sākuma padoms', en: 'Starter hint', cs: 'Úvodní nápověda' },
        formulaSection: { lv: 'Mehānika / kinemātika', en: 'Mechanics / kinematics', cs: 'Mechanika / kinematika' },
        formulaName: { lv: 'Vienmērīgi paātrināta kustība', en: 'Uniformly accelerated motion', cs: 'Rovnoměrně zrychlený pohyb' },
        latex: 's = v_{0}t + \\dfrac{at^{2}}{2}',
        href: 'formulas.html?formula=phys-velocity',
        text: {
          lv: 'Formulu lapā atver sadaļu par ātrumu un paātrinātu kustību. «No miera» nozīmē v₀ = 0. Gala skaitli vēl neatklājam.',
          en: 'Open the kinematics formulas. “From rest” means v₀ = 0. The numeric answer is not revealed yet.',
          cs: 'Otevři kinematické vzorce. „Z klidu“ znamená v₀ = 0. Číselný výsledek zatím neukazujeme.',
        },
      },
      2: {
        title: { lv: 'Papildu palīdzība', en: 'Further help', cs: 'Další nápověda' },
        text: {
          lv: 'Ievieto a = 2 un t = 5: s = 0·5 + (2·25)/2. Tipiska kļūda ir s = a·t = 10 m vai s = v·t bez paātrinājuma formulām.',
          en: 'Plug in a = 2 and t = 5: s = (2·25)/2. Avoid s = a·t or s = vt without acceleration.',
          cs: 'Dosad a = 2, t = 5: s = (2·25)/2. Vyhni se s = a·t nebo s = vt.',
        },
      },
      3: {
        title: { lv: 'Pilns risinājums', en: 'Full solution', cs: 'Úplné řešení' },
        unlockSolution: true,
      },
    },
  },
];

export function locField(field, lang = 'lv') {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.lv || field.en || field.cs || '';
}

const TOPIC_TRANSLATIONS = {
  vienādojumi: { lv: 'vienādojumi', en: 'equations', cs: 'rovnice' },
  algebra: { lv: 'algebra', en: 'algebra', cs: 'algebra' },
  funkcijas: { lv: 'funkcijas', en: 'functions', cs: 'funkce' },
  ģeometrija: { lv: 'ģeometrija', en: 'geometry', cs: 'geometrie' },
  trigonometrija: { lv: 'trigonometrija', en: 'trigonometry', cs: 'goniometrie' },
  mehānika: { lv: 'mehānika', en: 'mechanics', cs: 'mechanika' },
  kinemātika: { lv: 'kinemātika', en: 'kinematics', cs: 'kinematika' },
};

const EXAM_TASK_TRANSLATIONS = {
  'demo-math-9-equations-01': {
    en: {
      title: 'DEMO · Increasing the side of a square',
      examLevel: 'DEMO · Grade 9 (pedagogical sample)',
      skola2030: 'Grades 7–9 · Equations and Inequalities',
      rightsCheck: 'DEMO material (not a VIAA original). Publicly republishing official VIAA tasks requires verifying usage rights first.',
      prompt: 'The side length of a square is increased by 3 cm, and the area of the new square is 64 cm². How many centimeters long was the side of the original square?\n\nEnter only the numeric value (without units).',
      criteria: {
        c1: { name: 'Setting up the model', explanation: 'Denotes the original side by x and writes (x + 3)² = 64.', alternatives: 'Using x² after the increase is also acceptable if variables are clearly defined.' },
        c2: { name: 'Quadratic equation', explanation: 'Writes in standard form x² + 6x − 55 = 0 or equivalently x + 3 = ±8 with geometric constraint.', alternatives: 'Taking the principal square root directly is allowed if positivity of the side is justified.' },
        c3: { name: 'Finding the roots', explanation: 'Solves the equation and obtains x = 5 (rejects the invalid negative root).', alternatives: null },
        c4: { name: 'Final answer', explanation: 'States the original side length is 5 cm.', alternatives: null },
      },
      solution: {
        1: 'Let the original side of the square be x (cm). After increasing it by 3 cm, the side is x + 3, and the area is 64 cm².',
        2: 'Since a side length is positive, take the non-negative square root. We also expand the quadratic equation to verify.',
        3: 'Solving x + 3 = 8 gives x = 5. For the quadratic equation, discriminant D = 36 + 220 = 256, giving roots x = 5 and x = −11. Geometrically only x = 5 is valid.',
        4: 'The original side is 5 cm. Check: (5 + 3)² = 64.',
      },
    },
    cs: {
      title: 'DEMO · Zvětšení strany čtverce',
      examLevel: 'DEMO · 9. ročník (ukázková úloha)',
      skola2030: '7.–9. ročník · Rovnice a nerovnice',
      rightsCheck: 'DEMO materiál (nejde o originál VIAA). Před veřejným publikováním úloh VIAA je nutné ověřit práva k použití.',
      prompt: 'Strana čtverce se zvětšila o 3 cm a obsah nového čtverce je 64 cm². Kolik centimetrů měřila strana původního čtverce?\n\nZadejte pouze číselnou hodnotu (bez jednotek).',
      criteria: {
        c1: { name: 'Sestavení modelu', explanation: 'Označí původní stranu x a zapíše (x + 3)² = 64.', alternatives: 'Přípustné je i jiné jasně definované označení proměnných.' },
        c2: { name: 'Kvadratická rovnice', explanation: 'Upraví do tvaru x² + 6x − 55 = 0 nebo ekvivalentně x + 3 = ±8 s geometrickou podmínkou.', alternatives: 'Lze přímo odmocnit, pokud je zdůvodněna kladnost délky strany.' },
        c3: { name: 'Určení kořenů', explanation: 'Vyřeší rovnici a získá x = 5 (záporný kořen vyloučí).', alternatives: null },
        c4: { name: 'Odpověď', explanation: 'Uvede původní délku strany 5 cm.', alternatives: null },
      },
      solution: {
        1: 'Označme původní stranu čtverce x (cm). Po zvětšení je strana x + 3 a obsah je 64 cm².',
        2: 'Protože délka strany je kladná, vezmeme nezápornou odmocninu. Pro kontrolu můžeme rovnici také roznásobit.',
        3: 'Řešením x + 3 = 8 dostaneme x = 5. Diskriminant kvadratické rovnice je D = 36 + 220 = 256, kořeny x = 5 a x = −11. Geometricky vyhovuje pouze x = 5.',
        4: 'Původní strana je 5 cm. Zkouška: (5 + 3)² = 64.',
      },
    },
  },
  'demo-math-12-geometry-01': {
    en: {
      title: 'DEMO · Hypotenuse of a right triangle',
      examLevel: 'DEMO · Mathematics I (pedagogical sample)',
      skola2030: 'High School · Geometry / Pythagorean Theorem',
      rightsCheck: 'DEMO material (not a VIAA original). Publicly republishing official VIAA tasks requires verifying usage rights first.',
      prompt: 'The legs of a right-angled triangle are 5 cm and 12 cm. Calculate the length of the hypotenuse in centimeters.\n\nEnter only the numeric value.',
      criteria: {
        c1: { name: 'Choice of theorem', explanation: 'States that the Pythagorean theorem applies because the triangle is right-angled.', alternatives: null },
        c2: { name: 'Calculation', explanation: 'Correctly substitutes a = 5, b = 12 and computes c² = 169.', alternatives: null },
        c3: { name: 'Final answer', explanation: 'c = 13 cm (positive root).', alternatives: null },
      },
      solution: {
        1: 'In a right-angled triangle, the relationship between the legs and the hypotenuse is given by the Pythagorean theorem.',
        2: 'Substitute the given lengths. The hypotenuse is opposite the right angle — it is the unknown c, not one of the legs.',
        3: 'Length is positive, so c = √169 = 13 cm.',
      },
    },
    cs: {
      title: 'DEMO · Přepona pravoúhlého trojúhelníku',
      examLevel: 'DEMO · Matematika I (ukázková úloha)',
      skola2030: 'Střední škola · Geometrie / Pythagorova věta',
      rightsCheck: 'DEMO materiál (nejde o originál VIAA). Před veřejným publikováním úloh VIAA je nutné ověřit práva k použití.',
      prompt: 'Odvěsny pravoúhlého trojúhelníku měří 5 cm a 12 cm. Vypočítejte délku přepony v centimetrech.\n\nZadejte pouze číselnou hodnotu.',
      criteria: {
        c1: { name: 'Volba věty', explanation: 'Uvede Pythagorovu větu, protože trojúhelník je pravoúhlý.', alternatives: null },
        c2: { name: 'Výpočet', explanation: 'Správně dosadí a = 5, b = 12 a vypočítá c² = 169.', alternatives: null },
        c3: { name: 'Odpověď', explanation: 'c = 13 cm (kladný kořen).', alternatives: null },
      },
      solution: {
        1: 'V pravoúhlém trojúhelníku platí mezi odvěsnami a přeponou Pythagorova věta.',
        2: 'Dosadíme zadané délky. Přepona leží proti pravému úhlu — je to hledaná strana c.',
        3: 'Délka je kladná, proto c = √169 = 13 cm.',
      },
    },
  },
  'demo-phys-12-mechanics-01': {
    en: {
      title: 'DEMO · Uniformly accelerated motion from rest',
      examLevel: 'DEMO · Physics (pedagogical sample)',
      skola2030: 'High School · Motion and Vectors',
      rightsCheck: 'DEMO material (not a VIAA original). Publicly republishing official VIAA tasks requires verifying usage rights first.',
      prompt: 'A body starts moving from rest with an acceleration of 2 m/s². How many meters does it travel in 5 seconds?\n\nEnter the distance in meters (number only).',
      criteria: {
        c1: { name: 'Given quantities', explanation: 'Identifies v₀ = 0, a = 2 m/s², t = 5 s and selects the displacement formula.', alternatives: null },
        c2: { name: 'Substitution', explanation: 'Correctly substitutes into s = v₀t + at²/2.', alternatives: 'Using s = at²/2 is allowed if v₀ = 0 is explicitly stated.' },
        c3: { name: 'Numeric answer', explanation: 's = 25 m.', alternatives: null },
      },
      solution: {
        1: 'Starting from rest means initial velocity v₀ = 0. The motion is uniformly accelerated, so we use the kinematics displacement formula.',
        2: 'Substitute the values in SI units. A common mistake is forgetting to divide by 2 or using s = vt instead of accelerated motion.',
        3: 'The distance traveled is 25 m.',
      },
    },
    cs: {
      title: 'DEMO · Rovnoměrně zrychlený pohyb z klidu',
      examLevel: 'DEMO · Fyzika (ukázková úloha)',
      skola2030: 'Střední škola · Pohyb a vektory',
      rightsCheck: 'DEMO materiál (nejde o originál VIAA). Před veřejným publikováním úloh VIAA je nutné ověřit práva k použití.',
      prompt: 'Těleso se začíná pohybovat z klidu se zrychlením 2 m/s². Kolik metrů urazí za 5 sekund?\n\nZadejte dráhu v metrech (pouze číslo).',
      criteria: {
        c1: { name: 'Zadané veličiny', explanation: 'Určí v₀ = 0, a = 2 m/s², t = 5 s a zvolí vzorec pro dráhu.', alternatives: null },
        c2: { name: 'Dosazení', explanation: 'Správně dosadí do vzorce s = v₀t + at²/2.', alternatives: 'Lze použít s = at²/2, pokud je výslovně uvedeno v₀ = 0.' },
        c3: { name: 'Číselná odpověď', explanation: 's = 25 m.', alternatives: null },
      },
      solution: {
        1: 'Pohyb z klidu znamená počáteční rychlost v₀ = 0. Pohyb je rovnoměrně zrychlený, proto použijeme kinematický vzorec pro dráhu.',
        2: 'Dosadíme hodnoty v jednotkách SI. Častá chyba je zapomenout dělit dvěma nebo použít s = vt.',
        3: 'Uražená dráha je 25 m.',
      },
    },
  },
};

export function locExamTopic(topic, lang = 'lv') {
  const entry = TOPIC_TRANSLATIONS[topic];
  return entry ? (entry[lang] || entry.lv || topic) : topic;
}

export function locExamTask(task, lang = 'lv') {
  if (!task || lang === 'lv') return task;
  const tr = EXAM_TASK_TRANSLATIONS[task.id]?.[lang];
  if (!tr) return task;
  if (task.task) {
    return {
      ...task,
      source: task.source ? { ...task.source, rightsCheck: tr.rightsCheck || task.source.rightsCheck } : task.source,
      metadata: task.metadata
        ? {
            ...task.metadata,
            examLevel: tr.examLevel || task.metadata.examLevel,
            skola2030: tr.skola2030 || task.metadata.skola2030,
          }
        : task.metadata,
      task: {
        ...task.task,
        title: tr.title || task.task.title,
        prompt: tr.prompt || task.task.prompt,
      },
    };
  }
  return {
    ...task,
    title: tr.title || task.title,
    examLevel: tr.examLevel || task.examLevel,
  };
}

export function locExamSolution(taskId, payload, lang = 'lv') {
  if (!payload || lang === 'lv') return payload;
  const tr = EXAM_TASK_TRANSLATIONS[taskId]?.[lang];
  if (!tr) return payload;
  return {
    ...payload,
    solution: (payload.solution || []).map((step) => ({
      ...step,
      explanation: tr.solution?.[step.step] || step.explanation,
    })),
    criteria: (payload.criteria || []).map((c) => ({
      ...c,
      name: tr.criteria?.[c.id]?.name || c.name,
      explanation: tr.criteria?.[c.id]?.explanation || c.explanation,
      alternatives: tr.criteria?.[c.id] && 'alternatives' in tr.criteria[c.id] ? tr.criteria[c.id].alternatives : c.alternatives,
    })),
  };
}

export function toCatalogItem(task, progress = null) {
  return {
    id: task.id,
    status: task.status,
    isDemo: Boolean(task.isDemo),
    title: task.task?.title || task.id,
    number: task.task?.number || '',
    subject: task.metadata?.subject,
    grade: task.metadata?.grade,
    year: task.source?.year,
    examLevel: task.metadata?.examLevel,
    topics: task.metadata?.topics || [],
    difficulty: task.metadata?.difficulty,
    maxPoints: task.task?.maxPoints || 0,
    solveStatus: progress?.solveStatus || 'unsolved',
  };
}
