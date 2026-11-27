// Pedagogical DEMO exam tasks. These are original examples, not VIAA originals.
// Official VIAA papers must be imported through tools/viaa-import after a rights check.

const KNOWN_FORMULA_IDS = [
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

const EXAM_DOCUMENTS = [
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

const DEMO_EXAM_TASKS = [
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

function locField(field, lang = 'lv') {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.lv || field.en || field.cs || '';
}

function toCatalogItem(task, progress = null) {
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

module.exports = { KNOWN_FORMULA_IDS, EXAM_DOCUMENTS, DEMO_EXAM_TASKS, locField, toCatalogItem };
