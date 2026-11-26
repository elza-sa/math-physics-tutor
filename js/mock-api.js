import { ApiError } from './api.js';
import { FORMULAS } from './formulas-data.js';

const STORAGE_KEY = 'tutor_mock_db_v2';
const SESSION_KEY = 'tutor_mock_session';
const GUEST_BILLING_KEY = 'tutor_guest_billing';
const FREE_AI_LIMIT = 15;
const MONTHLY_PRICE_EUR = 5;

function initialData() {
  return {
    users: [
      {
        id: 1,
        username: 'Alex Novák',
        email: 'student@tutor.local',
        password: 'student123',
        role: 'student',
        plan: 'free',
        aiQuestionsUsed: 0,
        subscriptionExpiresAt: null,
        created_at: new Date(Date.now() - 14 * 86400000).toISOString(),
      },
      {
        id: 2,
        username: 'Mgr. Eva Procházková',
        email: 'teacher@tutor.local',
        password: 'teacher123',
        role: 'teacher',
        plan: 'pro',
        aiQuestionsUsed: 0,
        subscriptionExpiresAt: new Date(Date.now() + 365 * 86400000).toISOString(),
        created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
      },
      {
        id: 3,
        username: 'Platform Administrator',
        email: 'admin@tutor.local',
        password: 'admin123',
        role: 'admin',
        plan: 'pro',
        aiQuestionsUsed: 0,
        subscriptionExpiresAt: new Date(Date.now() + 365 * 86400000).toISOString(),
        created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
      },
    ],
    payments: [],
    subjects: [
      { id: 'math', name: 'Mathematics', slug: 'math', description: 'Skola 2030 Mathematics from grade 1 to Mathematics II.' },
      { id: 'physics', name: 'Physics', slug: 'physics', description: 'Skola 2030 Physics from grade 8 to Physics II.' },
    ],
    topics: [
      // Mathematics: 1.–3. klase (Sākumskola)
      { id: 'math-1-3-numbers', subject: 'math', gradeLevel: '1.–3. klase (Sākumskola)', title: 'Skaitļi un darbības', difficulty: 'beginner', lessonsCount: 6, summary: 'Skaitļu nosaukumi un sastāvs (līdz 1000), saskaitīšana, atņemšana, reizināšana un dalīšana.' },
      { id: 'math-1-3-fractions', subject: 'math', gradeLevel: '1.–3. klase (Sākumskola)', title: 'Daļas', difficulty: 'beginner', lessonsCount: 4, summary: 'Iepazīšanās ar veselā daļām (puse, ceturtdaļa, trešdaļa).' },
      { id: 'math-1-3-geometry', subject: 'math', gradeLevel: '1.–3. klase (Sākumskola)', title: 'Ģeometrija un mērījumi', difficulty: 'beginner', lessonsCount: 5, summary: 'Plaknes figūras, telpiski modeļi, garuma, masas, tilpuma un laika mērījumi, laika rēķini.' },
      { id: 'math-1-3-algebra-data', subject: 'math', gradeLevel: '1.–3. klase (Sākumskola)', title: 'Algebra un dati', difficulty: 'beginner', lessonsCount: 4, summary: 'Vienkāršas skaitliskas izteiksmes, likumsakarību turpināšana un datu nolasīšana vienkāršās tabulās.' },

      // Mathematics: 4.–6. klase (Pamatskola)
      { id: 'math-4-6-numbers', subject: 'math', gradeLevel: '4.–6. klase (Pamatskola)', title: 'Skaitļi', difficulty: 'beginner', lessonsCount: 6, summary: 'Daudzciparu skaitļi, parastās daļas, decimāldaļas, negatīvi un racionāli skaitļi.' },
      { id: 'math-4-6-percent', subject: 'math', gradeLevel: '4.–6. klase (Pamatskola)', title: 'Procenti un attiecības', difficulty: 'beginner', lessonsCount: 6, summary: 'Proporcijas, mērogs, procentu aprēķināšana un tekstuāli uzdevumi.' },
      { id: 'math-4-6-geometry', subject: 'math', gradeLevel: '4.–6. klase (Pamatskola)', title: 'Ģeometrija', difficulty: 'beginner', lessonsCount: 6, summary: 'Leņķi un to mērīšana, trijstūri un četrstūri, figūru laukums un taisnstūra paralēlskaldņa tilpums.' },
      { id: 'math-4-6-data', subject: 'math', gradeLevel: '4.–6. klase (Pamatskola)', title: 'Dati un varbūtība', difficulty: 'beginner', lessonsCount: 5, summary: 'Vidējais aritmētiskais, diagrammu veidošana un analīze, vienkāršu notikumu varbūtība.' },

      // Mathematics: 7.–9. klase (Pamatskola)
      { id: 'math-7-9-algebra', subject: 'math', gradeLevel: '7.–9. klase (Pamatskola)', title: 'Algebra', difficulty: 'intermediate', lessonsCount: 8, summary: 'Algebriskas izteiksmes, saīsinātās reizināšanas formulas, pakāpes un kvadrātsaknes.' },
      { id: 'math-7-9-equations', subject: 'math', gradeLevel: '7.–9. klase (Pamatskola)', title: 'Vienādojumi un nevienādības', difficulty: 'intermediate', lessonsCount: 9, summary: 'Lineāri un kvadrātvienādojumi (arī Vjeta teorēma), vienādojumu sistēmas ar diviem nezināmajiem, lineāras un kvadrātnevienādības.' },
      { id: 'math-7-9-functions', subject: 'math', gradeLevel: '7.–9. klase (Pamatskola)', title: 'Funkcijas un virknes', difficulty: 'intermediate', lessonsCount: 7, summary: 'Lineāra funkcija, kvadrātfunkcija, apgrieztā proporcionalitāte, skaitļu virknes un aritmētiskā progresija.' },
      { id: 'math-7-9-geometry', subject: 'math', gradeLevel: '7.–9. klase (Pamatskola)', title: 'Planimetrija un stereometrija', difficulty: 'intermediate', lessonsCount: 10, summary: 'Trijstūru vienādība un līdzība, Talesa teorēma, Pitagora teorēma, trigonometrija taisnleņķa trijstūrī (sin, cos, tg), riņķa līnija, daudzstūri, prizma un citi telpiski ķermeņi.' },
      { id: 'math-7-9-stats', subject: 'math', gradeLevel: '7.–9. klase (Pamatskola)', title: 'Statistika un varbūtība', difficulty: 'intermediate', lessonsCount: 5, summary: 'Datu izkliede (moda, mediāna, amplitūda) un varbūtības aprēķini.' },

      // Mathematics: Vidusskola Matemātika I
      { id: 'math-10-12-algebra-fn', subject: 'math', gradeLevel: 'Vidusskola: Matemātika I (Vispārīgais līmenis)', title: 'Algebra un funkcijas', difficulty: 'intermediate', lessonsCount: 10, summary: 'Daļveida funkcija un algebriskas daļas, daļveida vienādojumi un nevienādības, pakāpe ar racionālu kāpinātāju, ģeometriskā progresija, eksponentfunkcija.' },
      { id: 'math-10-12-trig', subject: 'math', gradeLevel: 'Vidusskola: Matemātika I (Vispārīgais līmenis)', title: 'Trigonometrija', difficulty: 'intermediate', lessonsCount: 8, summary: 'Sinusa un kosinusa funkcijas, trigonometriskās izteiksmes un vienādojumi.' },
      { id: 'math-10-12-geometry', subject: 'math', gradeLevel: 'Vidusskola: Matemātika I (Vispārīgais līmenis)', title: 'Ģeometrija', difficulty: 'intermediate', lessonsCount: 9, summary: 'Vektori un kustība, līnijas vienādojums, taisnes un plaknes telpā, daudzskaldņi un rotācijas ķermeņi.' },
      { id: 'math-10-12-combo', subject: 'math', gradeLevel: 'Vidusskola: Matemātika I (Vispārīgais līmenis)', title: 'Kombinatorika, varbūtība un statistika', difficulty: 'intermediate', lessonsCount: 7, summary: 'Kombinatorikas pamatprincipi, varbūtība I un statistika I.' },

      // Mathematics: Vidusskola Matemātika II
      { id: 'math-adv-logic-algebra', subject: 'math', gradeLevel: 'Vidusskola: Matemātika II (Padziļinātais līmenis)', title: 'Loģika un algebra', difficulty: 'advanced', lessonsCount: 10, summary: 'Matemātiskā indukcija, Ņūtona binoms, modulis, pakāpes un logaritmiskā funkcija, daļveida funkcijas un algebriskie pārveidojumi.' },
      { id: 'math-adv-calculus', subject: 'math', gradeLevel: 'Vidusskola: Matemātika II (Padziļinātais līmenis)', title: 'Matemātiskā analīze', difficulty: 'advanced', lessonsCount: 12, summary: 'Funkcijas robeža, atvasinājums un tā lietojums (ekstrēmi, funkciju pētīšana), integrālis un tā lietojums (laukumu un tilpumu aprēķins).' },
      { id: 'math-adv-geometry', subject: 'math', gradeLevel: 'Vidusskola: Matemātika II (Padziļinātais līmenis)', title: 'Padziļinātā ģeometrija un trigonometrija', difficulty: 'advanced', lessonsCount: 11, summary: 'Trigonometrija II, analītiskā ģeometrija, planimetrija II, stereometrija II un kompleksas problēmas ģeometrijā.' },
      { id: 'math-adv-stats', subject: 'math', gradeLevel: 'Vidusskola: Matemātika II (Padziļinātais līmenis)', title: 'Varbūtība un statistika II', difficulty: 'advanced', lessonsCount: 8, summary: 'Gadījuma lielumi, sadalījumi un padziļināta datu analīze.' },

      // Physics: 8. klase
      { id: 'phys-8-intro', subject: 'physics', gradeLevel: '8. klase', title: 'Ievads fizikā', difficulty: 'beginner', lessonsCount: 4, summary: 'Ko mācās fizikā, fizikālie lielumi un mērvienības.' },
      { id: 'phys-8-motion', subject: 'physics', gradeLevel: '8. klase', title: 'Mehāniskā kustība', difficulty: 'beginner', lessonsCount: 6, summary: 'Kā ķermeņi kustas, pārvietojums, ātrums.' },
      { id: 'phys-8-sound', subject: 'physics', gradeLevel: '8. klase', title: 'Skaņa', difficulty: 'beginner', lessonsCount: 4, summary: 'Kā svārstības rada skaņu un kā tā izplatās.' },
      { id: 'phys-8-forces', subject: 'physics', gradeLevel: '8. klase', title: 'Spēki', difficulty: 'beginner', lessonsCount: 6, summary: 'Kāpēc ķermeņi kustas, mijiedarbība, smaguma un berzes spēks.' },
      { id: 'phys-8-pressure', subject: 'physics', gradeLevel: '8. klase', title: 'Spiediens un peldēšana', difficulty: 'beginner', lessonsCount: 5, summary: 'Blīvums, spiediens šķidrumos un gāzēs, Arhimēda spēks.' },
      { id: 'phys-8-work', subject: 'physics', gradeLevel: '8. klase', title: 'Darbs un enerģija', difficulty: 'beginner', lessonsCount: 6, summary: 'Mehāniskais darbs, jauda, kinētiskā un potenciālā enerģija.' },

      // Physics: 9. klase
      { id: 'phys-9-heat', subject: 'physics', gradeLevel: '9. klase', title: 'Siltuma parādības', difficulty: 'intermediate', lessonsCount: 7, summary: 'Siltumkustība, temperatūra, siltuma daudzums, agregātstāvokļu maiņa un siltuma pārnese.' },
      { id: 'phys-9-electric', subject: 'physics', gradeLevel: '9. klase', title: 'Elektriskās parādības', difficulty: 'intermediate', lessonsCount: 6, summary: 'Elektriskie lādiņi, elektriskais lauks, elektriskā strāva un Oma likums.' },
      { id: 'phys-9-circuits', subject: 'physics', gradeLevel: '9. klase', title: 'Elektrība ikdienā', difficulty: 'intermediate', lessonsCount: 6, summary: 'Virknes un paralēlslēgums, strāvas darbs un jauda.' },
      { id: 'phys-9-magnetism', subject: 'physics', gradeLevel: '9. klase', title: 'Magnētisms', difficulty: 'intermediate', lessonsCount: 5, summary: 'Pastāvīgie magnēti, strāvas magnētiskais lauks, elektromagnēti.' },
      { id: 'phys-9-waves-light', subject: 'physics', gradeLevel: '9. klase', title: 'Elektromagnētiskie viļņi un gaisma', difficulty: 'intermediate', lessonsCount: 7, summary: 'Gaismas izplatīšanās, atstarošanās, lūšana, lēcas un elektromagnētisko viļņu skala.' },
      { id: 'phys-9-universe', subject: 'physics', gradeLevel: '9. klase', title: 'Visums', difficulty: 'beginner', lessonsCount: 4, summary: 'Saules sistēma, zvaigznes, galaktikas un Zemes vieta Visumā.' },

      // Physics: Vidusskola Fizika I
      { id: 'phys-1-motion', subject: 'physics', gradeLevel: 'Vidusskola: Fizika I (pamatkurss)', title: 'Kustība un vektori', difficulty: 'intermediate', lessonsCount: 9, summary: 'Vektoru darbības, vienmērīga un vienmērīgi paātrināta taisnlīnijas kustība, kustība pa riņķa līniju, gravitācijas lauks.' },
      { id: 'phys-1-matter-heat', subject: 'physics', gradeLevel: 'Vidusskola: Fizika I (pamatkurss)', title: 'Vielas uzbūve un siltums', difficulty: 'intermediate', lessonsCount: 8, summary: 'Atoma uzbūve, agregātstāvokļi, gāzu likumi un termodinamika.' },
      { id: 'phys-1-forces-waves', subject: 'physics', gradeLevel: 'Vidusskola: Fizika I (pamatkurss)', title: 'Spēki, enerģija un svārstības', difficulty: 'intermediate', lessonsCount: 9, summary: 'Ņūtona likumi, darbs, enerģijas nezūdamības likums, mehāniskās svārstības un viļņi.' },
      { id: 'phys-1-electromagnetism', subject: 'physics', gradeLevel: 'Vidusskola: Fizika I (pamatkurss)', title: 'Elektrība un magnētisms', difficulty: 'intermediate', lessonsCount: 8, summary: 'Elektrostatika, līdzstrāva, elektromagnētiskā indukcija un elektromagnētiskie viļņi.' },

      // Physics: Vidusskola Fizika II
      { id: 'phys-2-mechanics', subject: 'physics', gradeLevel: 'Vidusskola: Fizika II (padziļinātais kurss)', title: 'Padziļināta mehānika', difficulty: 'advanced', lessonsCount: 10, summary: 'Cietā ķermeņa rotācija, impulsa nezūdamības likums, svārstību un viļņu matemātiskais apraksts.' },
      { id: 'phys-2-thermo', subject: 'physics', gradeLevel: 'Vidusskola: Fizika II (padziļinātais kurss)', title: 'Siltumfizika un molekulārfizika', difficulty: 'advanced', lessonsCount: 8, summary: 'Ideālas gāzes kinētiskā teorija, termodinamikas cikli un siltuma mašīnas.' },
      { id: 'phys-2-electrodynamics', subject: 'physics', gradeLevel: 'Vidusskola: Fizika II (padziļinātais kurss)', title: 'Elektrodinamika', difficulty: 'advanced', lessonsCount: 9, summary: 'Maiņstrāva, svārstību kontūrs, elektriskā un magnētiskā lauka mijiedarbība.' },
      { id: 'phys-2-optics-modern', subject: 'physics', gradeLevel: 'Vidusskola: Fizika II (padziļinātais kurss)', title: 'Optika un modernā fizika', difficulty: 'advanced', lessonsCount: 10, summary: 'Viļņu optika (interference, difrakcija), fotoefekts, kvantu un kodolfizika.' },
    ],
    exercises: [
      { id: 1, topicId: 'math-1-3-numbers', subject: 'math', prompt: 'Aprēķini: 345 + 278 = ?', difficulty: 'beginner', correctAnswer: '623', hint: 'Saskaiti simtus, desmitus un vienus atsevišķi (300+200, 40+70, 5+8).', explanation: '5 + 8 = 13 (3 vieni, 1 desmits pārnesumā).\n40 + 70 + 10 = 120.\n300 + 200 + 100 = 600.\nKopā: 623.' },
      { id: 2, topicId: 'math-1-3-fractions', subject: 'math', prompt: 'Cik minūtes ir viena ceturtdaļa (1/4) stundas?', difficulty: 'beginner', correctAnswer: '15', hint: 'Vienā stundā ir 60 minūtes. Izdali 60 ar 4.', explanation: '60 / 4 = 15 minūtes.' },
      { id: 3, topicId: 'math-1-3-geometry', subject: 'math', prompt: 'Kvadrāta malas garums ir 6 cm. Kāds ir tā perimetrs (cm)?', difficulty: 'beginner', correctAnswer: '24', hint: 'Kvadrātam ir 4 vienādas malas: P = 4 · a.', explanation: 'P = 4 · 6 cm = 24 cm.' },
      { id: 4, topicId: 'math-1-3-algebra-data', subject: 'math', prompt: 'Turpini virkni: 4, 8, 12, 16, ... Kāds ir nākamais skaitlis?', difficulty: 'beginner', correctAnswer: '20', hint: 'Katrs nākamais skaitlis palielinās par 4.', explanation: 'Likumsakarība: +4.\n16 + 4 = 20.' },

      { id: 5, topicId: 'math-4-6-numbers', subject: 'math', prompt: 'Aprēķini: 2,5 + 1,75 = ?', difficulty: 'beginner', correctAnswer: '4.25', hint: 'Pieraksti 2,5 kā 2,50 un saskaiti decimāldaļas zem decimāldaļām.', explanation: '2,50 + 1,75 = 4,25.' },
      { id: 6, topicId: 'math-4-6-percent', subject: 'math', prompt: 'Prece maksā 80 EUR. Cik tā maksās pēc 25% atlaides (EUR)?', difficulty: 'beginner', correctAnswer: '60', hint: '25% ir ceturtā daļa no 80 EUR. Atņem atlaidi no sākotnējās cenas.', explanation: '25% no 80 = 0,25 · 80 = 20 EUR.\nJaunā cena: 80 − 20 = 60 EUR.' },
      { id: 7, topicId: 'math-4-6-geometry', subject: 'math', prompt: 'Taisnstūra paralēlskaldņa izmēri ir 3 cm, 4 cm un 5 cm. Kāds ir tā tilpums (cm³)?', difficulty: 'beginner', correctAnswer: '60', hint: 'Tilpums V = a · b · c.', explanation: 'V = 3 · 4 · 5 = 60 cm³.' },
      { id: 8, topicId: 'math-4-6-data', subject: 'math', prompt: 'Skolēna atzīmes ir 6, 8, 10. Kāds ir vidējais aritmētiskais?', difficulty: 'beginner', correctAnswer: '8', hint: 'Saskaiti visus skaitļus un izdali ar skaitļu skaitu (3).', explanation: '(6 + 8 + 10) / 3 = 24 / 3 = 8.' },

      { id: 9, topicId: 'math-7-9-algebra', subject: 'math', prompt: 'Aprēķini izteiksmes vērtību: (10 − 3)(10 + 3)', difficulty: 'intermediate', correctAnswer: '91', hint: 'Izmanto formulu (a − b)(a + b) = a² − b².', explanation: '10² − 3² = 100 − 9 = 91.' },
      { id: 10, topicId: 'math-7-9-equations', subject: 'math', prompt: 'Atrisini kvadrātvienādojumu x² − 5x + 6 = 0 un ievadi mazāko sakni.', difficulty: 'intermediate', correctAnswer: '2', hint: 'Pēc Vjeta teorēmas: x₁ + x₂ = 5 un x₁ · x₂ = 6.', explanation: '(x − 2)(x − 3) = 0.\nSaknes: x₁ = 2, x₂ = 3. Mazākā sakne ir 2.' },
      { id: 11, topicId: 'math-7-9-equations', subject: 'math', prompt: 'Atrisini lineāro vienādojumu: 2x + 5 = 15', difficulty: 'beginner', correctAnswer: '5', hint: 'Atņem 5 no abām pusēm un izdali ar 2.', explanation: '2x = 10 ⇒ x = 5.' },
      { id: 12, topicId: 'math-7-9-functions', subject: 'math', prompt: 'Aritmētiskajā progresijā a₁ = 3 un d = 4. Kāds ir 5. loceklis a₅?', difficulty: 'intermediate', correctAnswer: '19', hint: 'Lieto formulu aₙ = a₁ + (n − 1)d.', explanation: 'a₅ = 3 + (5 − 1) · 4 = 3 + 16 = 19.' },
      { id: 13, topicId: 'math-7-9-geometry', subject: 'math', prompt: 'Taisnleņķa trijstūra katetes ir 6 cm un 8 cm. Cik gara ir hipotenūza (cm)?', difficulty: 'intermediate', correctAnswer: '10', hint: 'Pitagora teorēma: c = √(a² + b²).', explanation: 'c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.' },
      { id: 14, topicId: 'math-7-9-stats', subject: 'math', prompt: 'Dota datu kopa: 3, 7, 5, 9, 11. Kāda ir šīs datu kopas mediāna?', difficulty: 'intermediate', correctAnswer: '7', hint: 'Vispirms sakārto skaitļus augošā secībā un atrodi vidējo.', explanation: 'Sakārtota rinda: 3, 5, 7, 9, 11.\nVidējais elements (mediāna) ir 7.' },

      { id: 15, topicId: 'math-10-12-algebra-fn', subject: 'math', prompt: 'Ģeometriskajā progresijā b₁ = 2 un q = 3. Kāds ir 4. loceklis b₄?', difficulty: 'intermediate', correctAnswer: '54', hint: 'Izmanto bₙ = b₁ · qⁿ⁻¹.', explanation: 'b₄ = 2 · 3³ = 2 · 27 = 54.' },
      { id: 16, topicId: 'math-10-12-trig', subject: 'math', prompt: 'Cik liels ir sin 30° (decimāldaļā)?', difficulty: 'intermediate', correctAnswer: '0.5', hint: '30°–60°–90° trijstūrī pretkatete pret hipotenūzu ir 1/2.', explanation: 'sin 30° = 1/2 = 0.5.' },
      { id: 17, topicId: 'math-10-12-geometry', subject: 'math', prompt: 'Aprēķini vektora a⃗ = (3; 4) garumu (moduli).', difficulty: 'intermediate', correctAnswer: '5', hint: 'Modulis |a⃗| = √(x² + y²).', explanation: '|a⃗| = √(3² + 4²) = √25 = 5.' },
      { id: 18, topicId: 'math-10-12-geometry', subject: 'math', prompt: 'Taisne iet caur punktiem A(1; 3) un B(4; 9). Kāds ir tās slīpuma koeficients k?', difficulty: 'intermediate', correctAnswer: '2', hint: 'k = (y₂ − y₁) / (x₂ − x₁).', explanation: 'k = (9 − 3) / (4 − 1) = 6 / 3 = 2.' },
      { id: 19, topicId: 'math-10-12-combo', subject: 'math', prompt: 'Cik dažādos veidos no 5 skolēniem var izvēlēties 2 dežurantus?', difficulty: 'intermediate', correctAnswer: '10', hint: 'Secībai nav nozīmes — izmanto kombinācijas C₅² = 5! / (2! · 3!).', explanation: 'C₅² = (5 · 4) / (2 · 1) = 10.' },

      { id: 20, topicId: 'math-adv-logic-algebra', subject: 'math', prompt: 'Aprēķini: log₂ 32 = ?', difficulty: 'advanced', correctAnswer: '5', hint: 'Kādā pakāpē jākāpina 2, lai iegūtu 32?', explanation: '2⁵ = 32, tāpēc log₂ 32 = 5.' },
      { id: 21, topicId: 'math-adv-calculus', subject: 'math', prompt: 'Dota funkcija f(x) = x³. Kāda ir atvasinājuma vērtība f\'(2)?', difficulty: 'advanced', correctAnswer: '12', hint: 'Vispirms atvasini: (xⁿ)\' = n·xⁿ⁻¹, tad ievieto x = 2.', explanation: 'f\'(x) = 3x².\nf\'(2) = 3 · 2² = 3 · 4 = 12.' },
      { id: 22, topicId: 'math-adv-geometry', subject: 'math', prompt: 'Vektoru u⃗ = (2; 5) un v⃗ = (3; −1) skalārais reizinājums u⃗ · v⃗ = ?', difficulty: 'advanced', correctAnswer: '1', hint: 'u⃗ · v⃗ = x₁x₂ + y₁y₂.', explanation: '2 · 3 + 5 · (−1) = 6 − 5 = 1.' },
      { id: 23, topicId: 'math-adv-stats', subject: 'math', prompt: 'Dispersija σ² = 16. Kāda ir standartnovirze σ?', difficulty: 'advanced', correctAnswer: '4', hint: 'Standartnovirze ir kvadrātsakne no dispersijas.', explanation: 'σ = √16 = 4.' },

      // Physics exercises (covering every physics topic)
      { id: 24, topicId: 'phys-8-intro', subject: 'physics', prompt: 'Pārveido 2,5 km metros (m).', difficulty: 'beginner', correctAnswer: '2500', hint: 'Priedēklis kilo- nozīmē 1000.', explanation: '2,5 · 1000 m = 2500 m.' },
      { id: 25, topicId: 'phys-8-motion', subject: 'physics', prompt: 'Velosipēdists nobrauc 120 m 15 sekundēs. Kāds ir viņa vidējais ātrums (m/s)?', difficulty: 'beginner', correctAnswer: '8', hint: 'Lieto v = s / t.', explanation: 'v = 120 / 15 = 8 m/s.' },
      { id: 26, topicId: 'phys-8-sound', subject: 'physics', prompt: 'Skaņas ātrums gaisā ir 340 m/s. Kādā attālumā (m) zibens iespēra, ja pērkonu dzirdēja pēc 3 sekundēm?', difficulty: 'beginner', correctAnswer: '1020', hint: 's = v · t.', explanation: 's = 340 m/s · 3 s = 1020 m.' },
      { id: 27, topicId: 'phys-8-forces', subject: 'physics', prompt: 'Ķermeņa masa ir 5 kg. Kāds smaguma spēks (N) uz to darbojas? (g = 10 m/s²)', difficulty: 'beginner', correctAnswer: '50', hint: 'F_g = m · g.', explanation: 'F_g = 5 kg · 10 m/s² = 50 N.' },
      { id: 28, topicId: 'phys-8-pressure', subject: 'physics', prompt: 'Spēks 200 N darbojas uz 0,5 m² lielu virsmu. Kāds ir spiediens (Pa)?', difficulty: 'beginner', correctAnswer: '400', hint: 'p = F / S.', explanation: 'p = 200 / 0,5 = 400 Pa.' },
      { id: 29, topicId: 'phys-8-work', subject: 'physics', prompt: 'Pacēlājs paveic 6000 J darbu 20 sekundēs. Kāda ir tā jauda (W)?', difficulty: 'beginner', correctAnswer: '300', hint: 'N = A / t.', explanation: 'N = 6000 J / 20 s = 300 W.' },

      { id: 30, topicId: 'phys-9-heat', subject: 'physics', prompt: 'Cik kJ siltuma vajag, lai 2 kg ūdens sasildītu par Δt = 5 °C? (c = 4200 J/(kg·K))', difficulty: 'intermediate', correctAnswer: '42', hint: 'Q = c · m · Δt, pēc tam pārvērt džoulus kilodžoulos (/ 1000).', explanation: 'Q = 4200 · 2 · 5 = 42 000 J = 42 kJ.' },
      { id: 31, topicId: 'phys-9-electric', subject: 'physics', prompt: 'Rezistora pretestība ir 6 Ω, un tam pievadīts 12 V spriegums. Kāda strāva (A) tajā plūst?', difficulty: 'intermediate', correctAnswer: '2', hint: 'Oma likums: I = U / R.', explanation: 'I = 12 V / 6 Ω = 2 A.' },
      { id: 32, topicId: 'phys-9-circuits', subject: 'physics', prompt: 'Divi rezistori R₁ = 4 Ω un R₂ = 6 Ω saslēgti virknē. Kāda ir kopējā pretestība (Ω)?', difficulty: 'intermediate', correctAnswer: '10', hint: 'Virknes slēgumā pretestības saskaitās: R = R₁ + R₂.', explanation: 'R = 4 Ω + 6 Ω = 10 Ω.' },
      { id: 33, topicId: 'phys-9-magnetism', subject: 'physics', prompt: 'Uz 0,5 m garu vadu magnētiskajā laukā (B = 0,4 T) ar strāvu I = 5 A perpendikulāri darbojas Ampera spēks. Cik liels tas ir (N)?', difficulty: 'intermediate', correctAnswer: '1', hint: 'F = B · I · l (kad sin 90° = 1).', explanation: 'F = 0,4 · 5 · 0,5 = 1 N.' },
      { id: 34, topicId: 'phys-9-waves-light', subject: 'physics', prompt: 'Savācējlēcas fokusa attālums ir 0,25 m. Kāds ir lēcas optiskais stiprums (dioptrijās)?', difficulty: 'intermediate', correctAnswer: '4', hint: 'D = 1 / F.', explanation: 'D = 1 / 0,25 = 4 D.' },
      { id: 35, topicId: 'phys-9-universe', subject: 'physics', prompt: 'Gaismas ātrums ir 300 000 km/s. Cik minūtēs gaisma no Saules sasniedz Zemi (150 000 000 km)? (noapaļo līdz veselam skaitlim)', difficulty: 'beginner', correctAnswer: '8', hint: 't = s / v sekundēs, tad izdali ar 60.', explanation: 't = 150 000 000 / 300 000 = 500 s ≈ 8.33 min (veselos skaitļos 8).' },

      { id: 36, topicId: 'phys-1-motion', subject: 'physics', prompt: 'Auto paātrinās no miera ar a = 3 m/s² t = 4 s ilgi. Kāds ir beigu ātrums (m/s)?', difficulty: 'intermediate', correctAnswer: '12', hint: 'v = v₀ + a · t, kur v₀ = 0.', explanation: 'v = 0 + 3 · 4 = 12 m/s.' },
      { id: 37, topicId: 'phys-1-matter-heat', subject: 'physics', prompt: 'Izotermiskā procesā gāzes tilpumu samazina 3 reizes. Cik reizes palielinās spiediens?', difficulty: 'intermediate', correctAnswer: '3', hint: 'Boila–Mariota likums: p · V = const.', explanation: 'Tā kā p · V = const, samazinot V 3 reizes, p palielinās 3 reizes.' },
      { id: 38, topicId: 'phys-1-forces-waves', subject: 'physics', prompt: 'Svārsts veic 10 pilnas svārstības 20 sekundēs. Kāds ir svārstību periods (s)?', difficulty: 'intermediate', correctAnswer: '2', hint: 'Periods T = t / N.', explanation: 'T = 20 s / 10 = 2 s.' },
      { id: 39, topicId: 'phys-1-electromagnetism', subject: 'physics', prompt: 'Cik liels elektriskais lādiņš (C) izplūst caur vadu 10 s laikā, ja strāvas stiprums ir 3 A?', difficulty: 'intermediate', correctAnswer: '30', hint: 'q = I · t.', explanation: 'q = 3 A · 10 s = 30 C.' },

      { id: 40, topicId: 'phys-2-mechanics', subject: 'physics', prompt: 'Ķermenis ar masu 3 kg kustas ar ātrumu 6 m/s. Kāds ir tā impulss (kg·m/s)?', difficulty: 'advanced', correctAnswer: '18', hint: 'p = m · v.', explanation: 'p = 3 kg · 6 m/s = 18 kg·m/s.' },
      { id: 41, topicId: 'phys-2-thermo', subject: 'physics', prompt: 'Siltuma mašīna no sildītāja saņem 1000 J siltuma un dzesētājam atdod 600 J. Kāds ir lietderības koeficients (%)?', difficulty: 'advanced', correctAnswer: '40', hint: 'η = ((Q₁ − Q₂) / Q₁) · 100%.', explanation: 'η = ((1000 − 600) / 1000) · 100% = 40%.' },
      { id: 42, topicId: 'phys-2-electrodynamics', subject: 'physics', prompt: 'Maiņstrāvas frekvence Eiropā ir 50 Hz. Kāds ir tās periods (ms)?', difficulty: 'advanced', correctAnswer: '20', hint: 'T = 1 / f sekundēs; 1 s = 1000 ms.', explanation: 'T = 1 / 50 = 0,02 s = 20 ms.' },
      { id: 43, topicId: 'phys-2-optics-modern', subject: 'physics', prompt: 'Radioaktīvā izotopa pussabrukšanas periods ir 4 dienas. Cik % sākotnējo kodolu paliks pēc 8 dienām?', difficulty: 'advanced', correctAnswer: '25', hint: '8 dienas ir 2 pussabrukšanas periodi: (1/2)².', explanation: 'Pēc 1 perioda paliek 50%, pēc 2 periodiem — 25%.' },
    ],
    progress: [
      {
        id: 1,
        userId: 1,
        topicId: 'math-7-9-equations',
        exerciseId: 11,
        prompt: 'Atrisini lineāro vienādojumu: 2x + 5 = 15',
        submittedAnswer: '5',
        isCorrect: true,
        score: 10,
        submittedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      },
      {
        id: 2,
        userId: 1,
        topicId: 'math-10-12-geometry',
        exerciseId: 17,
        prompt: 'Aprēķini vektora a⃗ = (3; 4) garumu (moduli).',
        submittedAnswer: '5',
        isCorrect: true,
        score: 10,
        submittedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      },
      {
        id: 3,
        userId: 1,
        topicId: 'phys-1-motion',
        exerciseId: 36,
        prompt: 'Auto paātrinās no miera ar a = 3 m/s² t = 4 s ilgi. Kāds ir beigu ātrums (m/s)?',
        submittedAnswer: '10',
        isCorrect: false,
        score: 0,
        submittedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
      },
    ],
  };
}

function loadDB() {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) {
    const data = initialData();
    saveDB(data);
    return data;
  }
  try {
    const parsed = JSON.parse(json);
    if (!parsed.payments) parsed.payments = [];
    return parsed;
  } catch {
    const data = initialData();
    saveDB(data);
    return data;
  }
}

function saveDB(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function currentSession() {
  const json = localStorage.getItem(SESSION_KEY);
  return json ? JSON.parse(json) : null;
}

function setSession(user) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

function loadGuestBilling() {
  try {
    const raw = localStorage.getItem(GUEST_BILLING_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupted storage
  }
  return { plan: 'free', aiQuestionsUsed: 0, subscriptionExpiresAt: null, payments: [] };
}

function saveGuestBilling(billing) {
  localStorage.setItem(GUEST_BILLING_KEY, JSON.stringify(billing));
}

function isUserPro(accountOrGuest) {
  if (!accountOrGuest) return false;
  if (accountOrGuest.role === 'teacher' || accountOrGuest.role === 'admin') return true;
  if (accountOrGuest.plan !== 'pro') return false;
  if (!accountOrGuest.subscriptionExpiresAt) return true;
  return new Date(accountOrGuest.subscriptionExpiresAt).getTime() > Date.now();
}

function generateAiReply(question, lang = 'lv') {
  const q = String(question || '').toLowerCase();
  const isLv = lang === 'lv';
  const isCs = lang === 'cs';

  if (/kvadr|quadrat|diskrim|vjet|vieta/.test(q)) {
    if (isLv) return 'Kvadrātvienādojumam ax² + bx + c = 0:\n1) Nosaki koeficientus a, b, c.\n2) Aprēķini diskriminantu D = b² − 4ac.\n3) Ja D ≥ 0, saknes ir x₁,₂ = (−b ± √D) / (2a). Pārbaudi ar Vjeta teorēmu: x₁ + x₂ = −b/a!';
    if (isCs) return 'Pro kvadratickou rovnici ax² + bx + c = 0:\n1) Urči koeficienty a, b, c.\n2) Vypočítej diskriminant D = b² − 4ac.\n3) Kořeny jsou x₁,₂ = (−b ± √D) / (2a). Ověř Viètovými vztahy!';
    return 'For ax² + bx + c = 0:\n1) Identify a, b, c.\n2) Compute discriminant D = b² − 4ac.\n3) Apply x = (−b ± √D) / (2a) and verify with Vieta’s formulas.';
  }
  if (/ņūton|newton|spēk|sila|force|berz|friction/.test(q)) {
    if (isLv) return '2. Ņūtona likums: F_rez = m · a.\n1) Uzzīmē visus spēkus (smaguma F_g = mg, balsta reakciju N, berzi F_b = μN).\n2) Atrodi rezultējošo spēku pa kustības asi.\n3) Izdali ar masu m, lai iegūtu paātrinājumu a.';
    if (isCs) return '2. Newtonův zákon: F_výsl = m · a.\n1) Zakresli síly (tíhovou mg, normálovou N, třecí μN).\n2) Urči výslednou sílu ve směru pohybu.\n3) Vyděl hmotností m a získej zrychlení a.';
    return 'Newton’s 2nd law: F_net = m · a.\n1) Draw a free-body diagram (weight mg, normal force N, friction μN).\n2) Sum forces along the motion axis.\n3) Divide by mass m to find acceleration a.';
  }
  if (/om|ohm|strāv|sprieg|pretest|circuit|proud|napět/.test(q)) {
    if (isLv) return 'Oma likums posmam: I = U / R.\n• Virknes slēgumā strāva I ir vienāda, R_kop = R₁ + R₂.\n• Paralēlslēgumā spriegums U ir vienāds, 1/R_kop = 1/R₁ + 1/R₂.\n• Strāvas jauda P = U · I.';
    if (isCs) return 'Ohmův zákon: I = U / R.\n• V sérii je proud stejný a R = R₁ + R₂.\n• Paralelně je napětí stejné a 1/R = 1/R₁ + 1/R₂.\n• Elektrický výkon P = U · I.';
    return 'Ohm’s law: I = U / R.\n• Series: same current, R_total = R₁ + R₂.\n• Parallel: same voltage, 1/R_total = 1/R₁ + 1/R₂.\n• Electric power P = U · I.';
  }
  if (/vektor|kustīb|ātrum|paātrin|kinem|rychlost|velocity|motion/.test(q)) {
    if (isLv) return 'Kinemātikas stratēģija:\n1) Pieraksti dotos lielumus SI vienībās (v₀, v, a, t, s).\n2) Vienmērīgā kustībā v = s/t.\n3) Vienmērīgi paātrinātā kustībā lieto v = v₀ + at un s = v₀t + at²/2.';
    if (isCs) return 'Strategie pro kinematiku:\n1) Zapiš veličiny v jednotkách SI (v₀, v, a, t, s).\n2) Rovnoměrný pohyb: v = s/t.\n3) Rovnoměrně zrychlený: v = v₀ + at a s = v₀t + at²/2.';
    return 'Kinematics plan:\n1) List known quantities in SI units (v₀, v, a, t, s).\n2) Constant speed: v = s/t.\n3) Constant acceleration: v = v₀ + at and s = v₀t + ½at².';
  }

  if (isLv) {
    return `AI Skolotāja padoms (Skola 2030):\n1) Nosaki, kādi lielumi ir doti un kāds lielums jāatrod.\n2) Pārbaudi mērvienības (SI sistēmā).\n3) Izvēlies atbilstošo sakarību Formulu lapā un vispirms pārveido formulu burtu veidā.\n\nTavs jautājums: "${question}" — ieraksti konkrētus skaitļus, ja vēlies detalizētu pārbaudi!`;
  }
  if (isCs) {
    return `Rada AI učitele (Skola 2030):\n1) Urči známé a hledané veličiny.\n2) Převeď jednotky do SI.\n3) Vyber vhodný vztah z přehledu vzorců a nejprve jej uprav obecně.\n\nTvůj dotaz: "${question}" — napiš konkrétní hodnoty pro podrobnější kontrolu!`;
  }
  return `AI Tutor guidance (Skola 2030):\n1) Identify what is given and what you need to find.\n2) Convert all values into SI units.\n3) Choose the governing relation from the Formula Reference and solve symbolically first.\n\nYour question: "${question}" — share specific numbers if you want step-by-step verification!`;
}

export async function handle(method, path, body) {
  const db = loadDB();
  const session = currentSession();
  const [urlPath, queryString] = path.split('?');
  const params = new URLSearchParams(queryString || '');

  await new Promise((resolve) => setTimeout(resolve, 40));

  // --- AUTH ---
  if (method === 'POST' && urlPath === '/auth/sign-in') {
    const { email, password } = body || {};
    const user = db.users.find((u) => u.email.toLowerCase() === email?.toLowerCase().trim() && u.password === password);
    if (!user) {
      throw new ApiError(401, 'invalid_credentials', 'Invalid email or password');
    }
    const publicUser = { id: user.id, username: user.username, email: user.email, role: user.role, plan: user.plan || 'free', created_at: user.created_at };
    setSession(publicUser);
    return publicUser;
  }

  if (method === 'POST' && urlPath === '/auth/sign-up') {
    const { username, email, password, role } = body || {};
    if (!username || !email || !password) {
      throw new ApiError(400, 'generic', 'Missing required fields');
    }
    if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase().trim())) {
      throw new ApiError(409, 'user_exists', 'User with this email already exists');
    }
    const assignedRole = role === 'teacher' ? 'teacher' : 'student';
    const newUser = {
      id: Date.now(),
      username: username.trim(),
      email: email.trim(),
      password,
      role: assignedRole,
      plan: assignedRole === 'teacher' ? 'pro' : 'free',
      aiQuestionsUsed: 0,
      subscriptionExpiresAt: null,
      created_at: new Date().toISOString(),
    };
    db.users.push(newUser);
    saveDB(db);
    const publicUser = { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role, plan: newUser.plan, created_at: newUser.created_at };
    setSession(publicUser);
    return publicUser;
  }

  if (method === 'POST' && urlPath === '/auth/sign-out') {
    setSession(null);
    return { ok: true };
  }

  if (method === 'GET' && urlPath === '/auth/me') {
    if (!session) {
      throw new ApiError(401, 'unauthorized', 'Not authenticated');
    }
    const user = db.users.find((u) => u.id === session.id);
    return user
      ? { id: user.id, username: user.username, email: user.email, role: user.role, plan: user.plan || 'free', created_at: user.created_at }
      : session;
  }

  if (method === 'POST' && urlPath === '/auth/forgot-password') {
    const { email } = body || {};
    const user = db.users.find((u) => u.email.toLowerCase() === email?.toLowerCase().trim());
    if (!user) {
      throw new ApiError(404, 'user_not_found', 'User not found');
    }
    return { ok: true, message: 'Password reset link sent (simulated).' };
  }

  if (method === 'POST' && urlPath === '/auth/reset-password') {
    return { ok: true, message: 'Password reset successful.' };
  }

  // --- BILLING & SUBSCRIPTION ---
  if (method === 'GET' && urlPath === '/billing/status') {
    if (session) {
      const user = db.users.find((u) => u.id === session.id);
      if (user) {
        const pro = isUserPro(user);
        const used = user.aiQuestionsUsed || 0;
        const payments = db.payments.filter((p) => p.userId === user.id);
        return {
          plan: pro ? 'pro' : 'free',
          isPro: pro,
          aiQuestionsUsed: used,
          aiQuestionsLimit: FREE_AI_LIMIT,
          aiQuestionsRemaining: pro ? null : Math.max(0, FREE_AI_LIMIT - used),
          subscriptionExpiresAt: user.subscriptionExpiresAt || null,
          monthlyPriceEur: MONTHLY_PRICE_EUR,
          payments,
        };
      }
    }
    const guest = loadGuestBilling();
    const pro = isUserPro(guest);
    return {
      plan: pro ? 'pro' : 'free',
      isPro: pro,
      aiQuestionsUsed: guest.aiQuestionsUsed || 0,
      aiQuestionsLimit: FREE_AI_LIMIT,
      aiQuestionsRemaining: pro ? null : Math.max(0, FREE_AI_LIMIT - (guest.aiQuestionsUsed || 0)),
      subscriptionExpiresAt: guest.subscriptionExpiresAt || null,
      monthlyPriceEur: MONTHLY_PRICE_EUR,
      payments: guest.payments || [],
    };
  }

  if (method === 'POST' && urlPath === '/billing/checkout') {
    const { cardHolder = '', cardNumber = '', expiry = '', cvv = '' } = body || {};
    const digits = String(cardNumber).replace(/\s+/g, '');
    if (cardHolder.trim().length < 2 || !/^\d{16}$/.test(digits) || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry.trim()) || !/^\d{3,4}$/.test(cvv.trim())) {
      throw new ApiError(400, 'invalid_payment', 'Invalid payment card details');
    }
    const now = new Date();
    const expires = new Date(now.getTime() + 30 * 86400000).toISOString();
    const payment = {
      id: 'TXN-' + Date.now().toString(36).toUpperCase(),
      userId: session ? session.id : 0,
      plan: 'pro_monthly',
      amountEur: MONTHLY_PRICE_EUR,
      currency: 'EUR',
      cardLast4: digits.slice(-4),
      cardHolder: cardHolder.trim(),
      status: 'paid',
      paidAt: now.toISOString(),
      validUntil: expires,
    };

    if (session) {
      const user = db.users.find((u) => u.id === session.id);
      if (user) {
        user.plan = 'pro';
        user.subscriptionExpiresAt = expires;
        db.payments.unshift(payment);
        saveDB(db);
        setSession({ ...session, plan: 'pro' });
        return {
          payment,
          subscription: {
            plan: 'pro',
            isPro: true,
            aiQuestionsUsed: user.aiQuestionsUsed || 0,
            aiQuestionsLimit: FREE_AI_LIMIT,
            aiQuestionsRemaining: null,
            subscriptionExpiresAt: expires,
            monthlyPriceEur: MONTHLY_PRICE_EUR,
          },
        };
      }
    }

    const guest = loadGuestBilling();
    guest.plan = 'pro';
    guest.subscriptionExpiresAt = expires;
    guest.payments = [payment, ...(guest.payments || [])];
    saveGuestBilling(guest);
    return {
      payment,
      subscription: {
        plan: 'pro',
        isPro: true,
        aiQuestionsUsed: guest.aiQuestionsUsed || 0,
        aiQuestionsLimit: FREE_AI_LIMIT,
        aiQuestionsRemaining: null,
        subscriptionExpiresAt: expires,
        monthlyPriceEur: MONTHLY_PRICE_EUR,
      },
    };
  }

  if (method === 'POST' && urlPath === '/billing/cancel') {
    if (session) {
      const user = db.users.find((u) => u.id === session.id);
      if (user && user.role === 'student') {
        user.plan = 'free';
        user.subscriptionExpiresAt = null;
        saveDB(db);
        setSession({ ...session, plan: 'free' });
      }
    } else {
      const guest = loadGuestBilling();
      guest.plan = 'free';
      guest.subscriptionExpiresAt = null;
      saveGuestBilling(guest);
    }
    return { ok: true };
  }

  // --- FORMULAS ---
  if (method === 'GET' && urlPath === '/formulas') {
    let pro = false;
    if (session) {
      const user = db.users.find((u) => u.id === session.id);
      pro = isUserPro(user);
    } else {
      pro = isUserPro(loadGuestBilling());
    }
    const items = FORMULAS.map((f) => {
      if (pro || f.preview) {
        return { ...f, locked: false };
      }
      return {
        id: f.id,
        subject: f.subject,
        level: f.level,
        preview: f.preview,
        category: f.category,
        title: f.title,
        expression: '••• Pro Plan (€5.00/month) •••',
        locked: true,
      };
    });
    return { isPro: pro, formulas: items };
  }

  // --- AI TUTOR ASK (15 free limit) ---
  if (method === 'POST' && urlPath === '/ai/ask') {
    const { question = '', lang = 'lv' } = body || {};
    if (!String(question).trim()) {
      throw new ApiError(400, 'generic', 'Question cannot be empty');
    }

    if (session) {
      const user = db.users.find((u) => u.id === session.id);
      if (user) {
        const pro = isUserPro(user);
        const used = user.aiQuestionsUsed || 0;
        if (!pro && used >= FREE_AI_LIMIT) {
          throw new ApiError(402, 'quota_exceeded', 'Free limit of 15 AI questions reached. Upgrade to Pro (€5.00/month).');
        }
        user.aiQuestionsUsed = used + 1;
        saveDB(db);
        return {
          answer: generateAiReply(question, lang),
          isPro: pro,
          aiQuestionsUsed: user.aiQuestionsUsed,
          aiQuestionsLimit: FREE_AI_LIMIT,
          aiQuestionsRemaining: pro ? null : Math.max(0, FREE_AI_LIMIT - user.aiQuestionsUsed),
        };
      }
    }

    const guest = loadGuestBilling();
    const pro = isUserPro(guest);
    const used = guest.aiQuestionsUsed || 0;
    if (!pro && used >= FREE_AI_LIMIT) {
      throw new ApiError(402, 'quota_exceeded', 'Free limit of 15 AI questions reached. Upgrade to Pro (€5.00/month).');
    }
    guest.aiQuestionsUsed = used + 1;
    saveGuestBilling(guest);
    return {
      answer: generateAiReply(question, lang),
      isPro: pro,
      aiQuestionsUsed: guest.aiQuestionsUsed,
      aiQuestionsLimit: FREE_AI_LIMIT,
      aiQuestionsRemaining: pro ? null : Math.max(0, FREE_AI_LIMIT - guest.aiQuestionsUsed),
    };
  }

  // --- CURRICULUM & TOPICS ---
  if (method === 'GET' && urlPath === '/subjects') {
    return db.subjects;
  }

  if (method === 'GET' && urlPath === '/topics') {
    const subject = params.get('subject');
    return subject ? db.topics.filter((t) => t.subject === subject) : db.topics;
  }

  if (method === 'POST' && urlPath === '/topics') {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can create topics');
    }
    const newTopic = {
      id: (body.title || 'topic').toLowerCase().replace(/\s+/g, '-').slice(0, 16) + '-' + Date.now().toString().slice(-4),
      subject: body.subject || 'math',
      gradeLevel: body.gradeLevel || 'Skola 2030',
      title: body.title,
      difficulty: body.difficulty || 'intermediate',
      lessonsCount: Number(body.lessonsCount) || 4,
      summary: body.summary || '',
    };
    db.topics.push(newTopic);
    saveDB(db);
    return newTopic;
  }

  if (method === 'DELETE' && urlPath.startsWith('/topics/')) {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can delete topics');
    }
    const id = urlPath.replace('/topics/', '');
    db.topics = db.topics.filter((t) => t.id !== id);
    saveDB(db);
    return { ok: true };
  }

  // --- EXERCISES ---
  if (method === 'GET' && urlPath === '/exercises') {
    const topic = params.get('topic');
    return topic ? db.exercises.filter((e) => e.topicId === topic) : db.exercises;
  }

  if (method === 'POST' && urlPath === '/exercises') {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can create exercises');
    }
    const topic = db.topics.find((t) => t.id === body.topicId);
    const newEx = {
      id: Date.now(),
      topicId: body.topicId,
      subject: topic ? topic.subject : 'math',
      prompt: body.prompt,
      difficulty: body.difficulty || 'intermediate',
      correctAnswer: String(body.correctAnswer).trim(),
      hint: body.hint || '',
      explanation: body.explanation || '',
    };
    db.exercises.push(newEx);
    saveDB(db);
    return newEx;
  }

  if (method === 'DELETE' && urlPath.startsWith('/exercises/')) {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Only instructors can delete exercises');
    }
    const id = Number(urlPath.replace('/exercises/', ''));
    db.exercises = db.exercises.filter((e) => e.id !== id);
    saveDB(db);
    return { ok: true };
  }

  // --- SOLVE EXERCISE ---
  if (method === 'POST' && urlPath === '/exercises/solve') {
    const { exerciseId, submittedAnswer } = body || {};
    const exercise = db.exercises.find((e) => e.id === Number(exerciseId));
    if (!exercise) {
      throw new ApiError(404, 'generic', 'Exercise not found');
    }

    const cleanInput = String(submittedAnswer ?? '').trim().replace(/,/g, '.');
    const cleanTarget = String(exercise.correctAnswer).trim().replace(/,/g, '.');

    const numInput = parseFloat(cleanInput);
    const numTarget = parseFloat(cleanTarget);
    const isNum = !isNaN(numInput) && !isNaN(numTarget);
    const isCorrect = isNum ? Math.abs(numInput - numTarget) < 0.05 : cleanInput.toLowerCase() === cleanTarget.toLowerCase();

    const result = {
      isCorrect,
      score: isCorrect ? 10 : 0,
      hint: exercise.hint,
      explanation: exercise.explanation,
      correctAnswer: exercise.correctAnswer,
    };

    if (session) {
      db.progress.unshift({
        id: Date.now(),
        userId: session.id,
        topicId: exercise.topicId,
        exerciseId: exercise.id,
        prompt: exercise.prompt,
        submittedAnswer: cleanInput,
        isCorrect,
        score: result.score,
        submittedAt: new Date().toISOString(),
      });
      saveDB(db);
    }

    return result;
  }

  // --- PROGRESS & RECOMMENDATIONS ---
  if (method === 'GET' && urlPath === '/me/progress') {
    if (!session) {
      return { history: [], stats: { solved: 0, accuracy: 0, points: 0 } };
    }
    const userHistory = db.progress.filter((p) => p.userId === session.id);
    const solved = userHistory.length;
    const correctCount = userHistory.filter((p) => p.isCorrect).length;
    const accuracy = solved > 0 ? Math.round((correctCount / solved) * 100) : 0;
    const points = userHistory.reduce((acc, p) => acc + (p.score || 0), 0);

    return {
      history: userHistory,
      stats: { solved, accuracy, points },
    };
  }

  if (method === 'GET' && urlPath === '/me/recommendations') {
    const userHistory = session ? db.progress.filter((p) => p.userId === session.id) : [];
    const topicStats = {};
    for (const p of userHistory) {
      if (!topicStats[p.topicId]) topicStats[p.topicId] = { correct: 0, total: 0 };
      topicStats[p.topicId].total++;
      if (p.isCorrect) topicStats[p.topicId].correct++;
    }

    const recs = [];
    for (const topic of db.topics) {
      const stat = topicStats[topic.id];
      if (stat && stat.total > 0) {
        const rate = (stat.correct / stat.total) * 100;
        if (rate < 75) {
          recs.push({ topic, reason: `Accuracy in ${topic.title} is ${Math.round(rate)}%. Targeted review recommended.` });
        }
      } else {
        recs.push({ topic, reason: `New topic ready to explore: ${topic.title}.` });
      }
      if (recs.length >= 3) break;
    }
    return recs;
  }

  // --- INSTRUCTOR ANALYTICS ---
  if (method === 'GET' && urlPath === '/admin/students') {
    if (!session || (session.role !== 'teacher' && session.role !== 'admin')) {
      throw new ApiError(403, 'forbidden', 'Unauthorized access');
    }
    const students = db.users.filter((u) => u.role === 'student');
    return students.map((s) => {
      const records = db.progress.filter((p) => p.userId === s.id);
      const correct = records.filter((p) => p.isCorrect).length;
      const accuracy = records.length > 0 ? Math.round((correct / records.length) * 100) : 0;
      const last = records.length > 0 ? records[0].submittedAt : s.created_at;
      return {
        id: s.id,
        username: s.username,
        email: s.email,
        plan: s.plan || 'free',
        solvedCount: records.length,
        accuracy,
        lastActive: last,
      };
    });
  }

  if (method === 'POST' && urlPath === '/admin/ai/recalibrate') {
    return { ok: true, message: 'AI Recommendation models successfully updated.' };
  }

  // --- SIMULATION ---
  if (method === 'POST' && urlPath === '/simulation/simulate') {
    const { velocity, angle, gravity = 9.81 } = body || {};
    const v0 = Number(velocity) || 20;
    const rad = ((Number(angle) || 45) * Math.PI) / 180;
    const g = Number(gravity) || 9.81;

    const vx = v0 * Math.cos(rad);
    const vy = v0 * Math.sin(rad);
    const flightTime = (2 * vy) / g;
    const range = vx * flightTime;
    const maxHeight = (vy * vy) / (2 * g);

    const steps = 50;
    const trajectory = [];
    for (let i = 0; i <= steps; i++) {
      const t = (flightTime * i) / steps;
      const x = vx * t;
      const y = Math.max(0, vy * t - 0.5 * g * t * t);
      trajectory.push({ t: Number(t.toFixed(3)), x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
    }

    return {
      flightTime: Number(flightTime.toFixed(2)),
      range: Number(range.toFixed(2)),
      maxHeight: Number(maxHeight.toFixed(2)),
      trajectory,
    };
  }

  throw new ApiError(404, 'generic', `Mock route not found: ${method} ${path}`);
}
