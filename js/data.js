const CURRICULUM = {
  mathIdeas: [
    {
      id: "language",
      en: {
        title: "Mathematical language",
        text: "Name quantities, units, and relations so another person can reconstruct your thinking.",
      },
      lv: {
        title: "Matemātikas valoda",
        text: "Nosauc lielumus, mērvienības un sakarības tā, lai cits cilvēks varētu atkārtot tavu spriešanu.",
      },
    },
    {
      id: "strategies",
      en: {
        title: "Strategies and reasoning",
        text: "Try–check, work backwards, split the problem. Skola 2030 treats these as explicit skills.",
      },
      lv: {
        title: "Stratēģijas un spriešana",
        text: "Mēģinu un pārbaudu, spriežu no beigām, sadalu problēmu daļās — apzinātas prasmes, nevis veiksme.",
      },
    },
    {
      id: "numbers",
      en: {
        title: "Numbers and operations",
        text: "Number sense, fractions, powers, and estimating before calculating.",
      },
      lv: {
        title: "Skaitļi un darbības",
        text: "Skaitļu izjūta, daļas, pakāpes un novērtējums pirms precīza aprēķina.",
      },
    },
    {
      id: "algebra",
      en: {
        title: "Algebra and relationships",
        text: "Functions, equations, sequences. Algebra I: rational expressions and inequalities.",
      },
      lv: {
        title: "Algebra un sakarības",
        text: "Funkcijas, vienādojumi, virknes. Algebra I: daļveida izteiksmes un nevienādības.",
      },
    },
    {
      id: "figures",
      en: {
        title: "Figures and analytic geometry",
        text: "Shapes in the plane, vectors, and the equation of a line — including the integrated topic Vectors and motion.",
      },
      lv: {
        title: "Figūras un analītiskā ģeometrija",
        text: "Plaknes figūras, vektori un taisnes vienādojums, t.sk. integrētais temats Vektori un kustība.",
      },
    },
    {
      id: "data",
      en: {
        title: "Data, combinatorics, probability",
        text: "Read a data story, count cases, and argue with chance — not just compute a mean.",
      },
      lv: {
        title: "Dati, kombinatorika, varbūtība",
        text: "Izstāsti datu stāstu, saskaiti gadījumus un spriež ar varbūtību — ne tikai vidējo aritmētisko.",
      },
    },
  ],
  mathModules: [
    { id: "vectors", idea: "figures", en: "Vectors and motion", lv: "Vektori un kustība" },
    { id: "line", idea: "figures", en: "Equation of a line", lv: "Taisnes vienādojums" },
    { id: "rational", idea: "algebra", en: "Rational equations", lv: "Daļveida vienādojumi" },
    { id: "trig", idea: "algebra", en: "Sine and cosine", lv: "Sinuss un kosinuss" },
    { id: "stats", idea: "data", en: "Statistics I", lv: "Statistika I" },
    { id: "prob", idea: "data", en: "Combinatorics and probability", lv: "Kombinatorika un varbūtība" },
    { id: "calc", idea: "algebra", en: "Derivative as rate of change (Math II)", lv: "Atvasinājums kā izmaiņas ātrums (Matemātika II)" },
  ],
  physics: [
    {
      id: "gravity",
      en: {
        title: "Gravitational field and motion",
        text: "Free fall, g, and force as a vector. Model motion before plugging into a formula.",
      },
      lv: {
        title: "Gravitācijas lauks un kustība",
        text: "Brīvais kritiens, g un spēks kā vektors. Vispirms modelē kustību, tad liec formulā.",
      },
    },
    {
      id: "waves",
      en: {
        title: "Mechanical oscillations and waves",
        text: "Period, frequency, amplitude. Connect graphs of oscillation with the motion itself.",
      },
      lv: {
        title: "Mehāniskās svārstības un viļņi",
        text: "Periods, frekvence, amplitūda. Savieno svārstību grafiku ar pašu kustību.",
      },
    },
    {
      id: "heat",
      en: {
        title: "Heat and thermal processes",
        text: "Energy transfer, temperature change, and what the model Q = mcΔT can and cannot say.",
      },
      lv: {
        title: "Siltums un siltuma procesi",
        text: "Enerģijas pārnese, temperatūras maiņa un tas, ko modelis Q = mcΔT var un nevar pateikt.",
      },
    },
    {
      id: "atom",
      en: {
        title: "Atomic and matter structure",
        text: "Particles, charge, and why models of the atom are tools, not photographs.",
      },
      lv: {
        title: "Atoma un vielas uzbūve",
        text: "Daļiņas, lādiņš un tas, kāpēc atoma modeļi ir rīki, nevis fotogrāfijas.",
      },
    },
    {
      id: "vectors-phys",
      en: {
        title: "Integrated: vectors and motion",
        text: "The same vector language as mathematics: displacement, velocity, resultant force.",
      },
      lv: {
        title: "Integrēti: vektori un kustība",
        text: "Tā pati vektoru valoda kā matemātikā: pārvietojums, ātrums, rezultējošais spēks.",
      },
    },
  ],
};

const EXAMPLES = [
  {
    id: "ex-vector",
    subject: "math",
    module: "vectors",
    answer: "5",
    en: {
      title: "Resultant displacement",
      prompt: "A hiker walks 3 km east, then 4 km north. What is the magnitude of the displacement (km)?",
      formula: "|s| = √(3² + 4²) = 5",
      steps: [
        "Draw east as +x and north as +y.",
        "Displacement vector: (3; 4) km.",
        "Magnitude is the hypotenuse of a right triangle.",
      ],
      hint: "The two legs are perpendicular, so Pythagoras applies. Do not add 3 + 4.",
    },
    lv: {
      title: "Rezultējošais pārvietojums",
      prompt: "Pārgājienā iet 3 km uz austrumiem, tad 4 km uz ziemeļiem. Cik liels ir pārvietojuma modulis (km)?",
      formula: "|s| = √(3² + 4²) = 5",
      steps: [
        "Austrumi = +x, ziemeļi = +y.",
        "Pārvietojuma vektors: (3; 4) km.",
        "Modulis ir taisnleņķa trīsstūra hipotenūza.",
      ],
      hint: "Kāti ir perpendikulāri — der Pitagora teorēma. Nesaskaiti 3 + 4.",
    },
  },
  {
    id: "ex-line",
    subject: "math",
    module: "line",
    answer: "2",
    en: {
      title: "Slope of a line",
      prompt: "A line passes through A(1; 3) and B(4; 9). What is the slope m?",
      formula: "m = (y₂ − y₁) / (x₂ − x₁) = (9 − 3) / (4 − 1) = 2",
      steps: [
        "Slope is rise over run.",
        "Δy = 6, Δx = 3.",
        "So m = 2. The line rises 2 units for each 1 unit right.",
      ],
      hint: "Keep the same order of points in numerator and denominator.",
    },
    lv: {
      title: "Taisnes slīpums",
      prompt: "Taisne iet caur A(1; 3) un B(4; 9). Kāds ir slīpuma koeficients m?",
      formula: "m = (y₂ − y₁) / (x₂ − x₁) = (9 − 3) / (4 − 1) = 2",
      steps: [
        "Slīpums ir kāpums pret skrējienu.",
        "Δy = 6, Δx = 3.",
        "tātad m = 2.",
      ],
      hint: "Skaitītājā un saucējā izmanto to pašu punktu kārtību.",
    },
  },
  {
    id: "ex-rational",
    subject: "math",
    module: "rational",
    answer: "6",
    en: {
      title: "Rational equation",
      prompt: "Solve x / 3 = 8 / 4 for x. (Warm-up before algebraic fractions.)",
      formula: "x = 3 · (8 / 4) = 6",
      steps: [
        "Both sides are fractions: cross-check equivalent ratios.",
        "8/4 = 2, so x/3 = 2.",
        "x = 6. Exclude values that would make a later denominator zero.",
      ],
      hint: "A proportion a/b = c/d means a·d = b·c.",
    },
    lv: {
      title: "Daļveida vienādojums",
      prompt: "Atrisini x / 3 = 8 / 4. (Iesildīšanās pirms algebriskajām daļām.)",
      formula: "x = 3 · (8 / 4) = 6",
      steps: [
        "Proporcija: iekšējo un ārējo reizinājums.",
        "8/4 = 2, tāpēc x/3 = 2.",
        "x = 6. Vēlākajos uzdevumos izslēdz x, kas anulē saucēju.",
      ],
      hint: "a/b = c/d nozīmē a·d = b·c.",
    },
  },
  {
    id: "ex-trig",
    subject: "math",
    module: "trig",
    answer: "0.5",
    en: {
      title: "Sine of 30°",
      prompt: "In a right triangle, opposite/hypotenuse = 1/2. What is sin 30°?",
      formula: "sin 30° = 1/2 = 0.5",
      steps: [
        "Sine is opposite over hypotenuse.",
        "The 30°–60°–90° triangle has sides 1 : √3 : 2.",
        "Opposite 30° is the shortest side.",
      ],
      hint: "Use the exact value from the special triangle, then write the decimal if asked.",
    },
    lv: {
      title: "Sinuss 30°",
      prompt: "Taisnleņķa trīsstūrī pretkatete/hipotenūza = 1/2. Cik ir sin 30°?",
      formula: "sin 30° = 1/2 = 0.5",
      steps: [
        "Sinuss = pretkatete pret hipotenūzu.",
        "30°–60°–90° malas 1 : √3 : 2.",
        "Pret 30° ir īsākā mala.",
      ],
      hint: "Izmanto precīzo vērtību no speciālā trīsstūra.",
    },
  },
  {
    id: "ex-prob",
    subject: "math",
    module: "prob",
    answer: "0.25",
    en: {
      title: "Fair tetrahedron",
      prompt: "A fair 4-sided die is rolled. Probability of a 1? Write as a decimal.",
      formula: "P = 1/4 = 0.25",
      steps: [
        "Equally likely outcomes: {1,2,3,4}.",
        "Favourable: one outcome.",
        "P = n_favourable / n_total.",
      ],
      hint: "Probability is a fraction of equally likely cases unless told otherwise.",
    },
    lv: {
      title: "Taisnīgs tetraedrs",
      prompt: "Met taisnīgu 4 skaldņu kauliņu. Kāda ir varbūtība uzkrist 1? Decimāldaļā.",
      formula: "P = 1/4 = 0.25",
      steps: [
        "Vienādi iespējami iznākumi: {1,2,3,4}.",
        "Labvēlīgs: viens.",
        "P = labvēlīgie / visi.",
      ],
      hint: "Ja nav teikts citādi, visi iznākumi ir vienādi iespējami.",
    },
  },
  {
    id: "ex-stats",
    subject: "math",
    module: "stats",
    answer: "4",
    en: {
      title: "Mean of a small set",
      prompt: "Times (s): 2, 5, 5. What is the arithmetic mean?",
      formula: "x̄ = (2+5+5)/3 = 4",
      steps: [
        "Mean is total divided by count.",
        "Sum = 12, n = 3.",
        "Mean describes the centre, not every value.",
      ],
      hint: "Add first, then divide by how many measurements you have.",
    },
    lv: {
      title: "Vidējais aritmētiskais",
      prompt: "Laiki (s): 2, 5, 5. Kāds ir vidējais aritmētiskais?",
      formula: "x̄ = (2+5+5)/3 = 4",
      steps: [
        "Summa dalīta ar skaitu.",
        "12 / 3 = 4.",
        "Vidējais raksturo centru, ne katru mērījumu.",
      ],
      hint: "Vispirms saskaiti, tad dali ar mērījumu skaitu.",
    },
  },
  {
    id: "ex-deriv",
    subject: "math",
    module: "calc",
    answer: "6",
    en: {
      title: "Derivative as velocity",
      prompt: "s(t) = t² (metres, seconds). Instantaneous speed at t = 3 s? (ds/dt = 2t)",
      formula: "v(3) = 2 · 3 = 6 m/s",
      steps: [
        "Skola 2030 Math II: derivative as rate of change of distance.",
        "If s = t², then v = s' = 2t.",
        "At t = 3, v = 6 m/s. Units matter in the physics reading.",
      ],
      hint: "The derivative of t² is 2t. Then substitute the moment t = 3.",
    },
    lv: {
      title: "Atvasinājums kā ātrums",
      prompt: "s(t) = t² (metri, sekundes). Ātrums momentā t = 3 s? (ds/dt = 2t)",
      formula: "v(3) = 2 · 3 = 6 m/s",
      steps: [
        "Matemātika II: atvasinājums kā ceļa izmaiņas ātrums.",
        "s = t² ⇒ v = 2t.",
        "t = 3 ⇒ v = 6 m/s.",
      ],
      hint: "t² atvasinājums ir 2t; tad ievieto t = 3.",
    },
  },
  {
    id: "ex-g",
    subject: "physics",
    module: "gravity",
    answer: "45",
    en: {
      title: "Free fall distance",
      prompt: "From rest, fall for 3 s with g ≈ 10 m/s². Distance s = (1/2)gt² (metres)?",
      formula: "s = 0.5 · 10 · 9 = 45 m",
      steps: [
        "Start from rest: u = 0.",
        "Model: s = ½ g t² near Earth, no air.",
        "t² = 9, so s = 45 m.",
      ],
      hint: "Do not use v = gt for distance. Distance grows with t squared.",
    },
    lv: {
      title: "Brīvā kritiena ceļš",
      prompt: "No miera 3 s, g ≈ 10 m/s². Ceļš s = (1/2)gt² metros?",
      formula: "s = 0.5 · 10 · 9 = 45 m",
      steps: [
        "Sākums miera stāvoklī: u = 0.",
        "Modelis: s = ½ g t², bez gaisa pretestības.",
        "t² = 9 ⇒ s = 45 m.",
      ],
      hint: "Ceļam nelieto v = gt. Ceļš aug ar t kvadrātā.",
    },
  },
  {
    id: "ex-wave",
    subject: "physics",
    module: "waves",
    answer: "2",
    en: {
      title: "Oscillation period",
      prompt: "A mass completes 10 full oscillations in 20 s. Period T in seconds?",
      formula: "T = t / n = 20 / 10 = 2 s",
      steps: [
        "Period is time for one full cycle.",
        "Frequency f = n/t = 0.5 Hz, and T = 1/f.",
        "Same result: 20/10 = 2 s.",
      ],
      hint: "Period is not the total time — divide by the number of cycles.",
    },
    lv: {
      title: "Svārstību periods",
      prompt: "10 pilnas svārstības 20 s. Periods T sekundēs?",
      formula: "T = t / n = 20 / 10 = 2 s",
      steps: [
        "Periods — laiks vienam ciklam.",
        "Frekvence f = n/t = 0,5 Hz, T = 1/f.",
        "20/10 = 2 s.",
      ],
      hint: "Periodu iegūst, kopējo laiku dalot ar ciklu skaitu.",
    },
  },
  {
    id: "ex-heat",
    subject: "physics",
    module: "heat",
    answer: "8400",
    en: {
      title: "Heating water",
      prompt: "m = 0.2 kg water, c = 4200 J/(kg·°C), ΔT = 10 °C. Energy Q in joules?",
      formula: "Q = mcΔT = 0.2 · 4200 · 10 = 8400 J",
      steps: [
        "Thermal energy model: Q = mcΔT when no phase change.",
        "Multiply mass, specific heat, temperature change.",
        "8400 J is 8.4 kJ. State assumptions: no heat loss.",
      ],
      hint: "Keep SI units: kilograms and °C (or K) differences are the same size.",
    },
    lv: {
      title: "Ūdens sildīšana",
      prompt: "m = 0,2 kg ūdens, c = 4200 J/(kg·°C), ΔT = 10 °C. Enerģija Q džoulos?",
      formula: "Q = mcΔT = 0.2 · 4200 · 10 = 8400 J",
      steps: [
        "Modelis bez fāzes maiņas: Q = mcΔT.",
        "Reizini masu, īpatnējo siltumietilpību un ΔT.",
        "Pieņēmums: zudumu nav.",
      ],
      hint: "SI: kilogrami; °C un K starpība ir tāda pati.",
    },
  },
];
