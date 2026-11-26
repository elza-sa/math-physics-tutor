const { transaction } = require('./db');
const { hashPassword } = require('./services/password');

// Development demo data, created only when the database has no users yet.
async function seedDemoData() {
  await transaction(async (client) => {
    const { rows } = await client.query('SELECT count(*)::int AS n FROM users');
    if (rows[0].n > 0) return;

    const studentPwdHash = await hashPassword('student123');
    const teacherPwdHash = await hashPassword('teacher123');
    const adminPwdHash = await hashPassword('admin123');

    const student = await client.query(
      "INSERT INTO users (username, password, email, role, plan) VALUES ('Alex Novák', $1, 'student@tutor.local', 'student', 'free') RETURNING user_id",
      [studentPwdHash],
    );
    const teacher = await client.query(
      "INSERT INTO users (username, password, email, role, plan) VALUES ('Mgr. Eva Procházková', $1, 'teacher@tutor.local', 'teacher', 'pro') RETURNING user_id",
      [teacherPwdHash],
    );
    const admin = await client.query(
      "INSERT INTO users (username, password, email, role, plan) VALUES ('Platform Administrator', $1, 'admin@tutor.local', 'admin', 'pro') RETURNING user_id",
      [adminPwdHash],
    );

    // Seed Subjects
    const mathSub = await client.query(
      "INSERT INTO subjects (name, slug, description) VALUES ('Mathematics', 'math', 'Skola 2030 Mathematics from grade 1 to Mathematics II.') RETURNING subject_id",
    );
    const physSub = await client.query(
      "INSERT INTO subjects (name, slug, description) VALUES ('Physics', 'physics', 'Skola 2030 Physics from grade 8 to Physics II.') RETURNING subject_id",
    );

    const mathId = mathSub.rows[0].subject_id;
    const physId = physSub.rows[0].subject_id;

    // Seed all 41 Skola 2030 Topics (21 Math + 20 Physics)
    const topics = [
      // Math 1.-3. klase
      ['math-1-3-numbers', mathId, '1.–3. klase (Sākumskola)', 'Skaitļi un darbības', 'beginner', 6, 'Skaitļu nosaukumi un sastāvs (līdz 1000), saskaitīšana, atņemšana, reizināšana un dalīšana.'],
      ['math-1-3-fractions', mathId, '1.–3. klase (Sākumskola)', 'Daļas', 'beginner', 4, 'Iepazīšanās ar veselā daļām (puse, ceturtdaļa, trešdaļa).'],
      ['math-1-3-geometry', mathId, '1.–3. klase (Sākumskola)', 'Ģeometrija un mērījumi', 'beginner', 5, 'Plaknes figūras, telpiski modeļi, garuma, masas, tilpuma un laika mērījumi, laika rēķini.'],
      ['math-1-3-algebra-data', mathId, '1.–3. klase (Sākumskola)', 'Algebra un dati', 'beginner', 4, 'Vienkāršas skaitliskas izteiksmes, likumsakarību turpināšana un datu nolasīšana vienkāršās tabulās.'],
      // Math 4.-6. klase
      ['math-4-6-numbers', mathId, '4.–6. klase (Pamatskola)', 'Skaitļi', 'beginner', 6, 'Daudzciparu skaitļi, parastās daļas, decimāldaļas, negatīvi un racionāli skaitļi.'],
      ['math-4-6-percent', mathId, '4.–6. klase (Pamatskola)', 'Procenti un attiecības', 'beginner', 6, 'Proporcijas, mērogs, procentu aprēķināšana un tekstuāli uzdevumi.'],
      ['math-4-6-geometry', mathId, '4.–6. klase (Pamatskola)', 'Ģeometrija', 'beginner', 6, 'Leņķi un to mērīšana, trijstūri un četrstūri, figūru laukums un taisnstūra paralēlskaldņa tilpums.'],
      ['math-4-6-data', mathId, '4.–6. klase (Pamatskola)', 'Dati un varbūtība', 'beginner', 5, 'Vidējais aritmētiskais, diagrammu veidošana un analīze, vienkāršu notikumu varbūtība.'],
      // Math 7.-9. klase
      ['math-7-9-algebra', mathId, '7.–9. klase (Pamatskola)', 'Algebra', 'intermediate', 8, 'Algebriskas izteiksmes, saīsinātās reizināšanas formulas, pakāpes un kvadrātsaknes.'],
      ['math-7-9-equations', mathId, '7.–9. klase (Pamatskola)', 'Vienādojumi un nevienādības', 'intermediate', 9, 'Lineāri un kvadrātvienādojumi (arī Vjeta teorēma), vienādojumu sistēmas ar diviem nezināmajiem, lineāras un kvadrātnevienādības.'],
      ['math-7-9-functions', mathId, '7.–9. klase (Pamatskola)', 'Funkcijas un virknes', 'intermediate', 7, 'Lineāra funkcija, kvadrātfunkcija, apgrieztā proporcionalitāte, skaitļu virknes un aritmētiskā progresija.'],
      ['math-7-9-geometry', mathId, '7.–9. klase (Pamatskola)', 'Planimetrija un stereometrija', 'intermediate', 10, 'Trijstūru vienādība un līdzība, Talesa teorēma, Pitagora teorēma, trigonometrija taisnleņķa trijstūrī (sin, cos, tg), riņķa līnija, daudzstūri, prizma un citi telpiski ķermeņi.'],
      ['math-7-9-stats', mathId, '7.–9. klase (Pamatskola)', 'Statistika un varbūtība', 'intermediate', 5, 'Datu izkliede (moda, mediāna, amplitūda) un varbūtības aprēķini.'],
      // Math Vidusskola I
      ['math-10-12-algebra-fn', mathId, 'Vidusskola: Matemātika I (Vispārīgais līmenis)', 'Algebra un funkcijas', 'intermediate', 10, 'Daļveida funkcija un algebriskas daļas, daļveida vienādojumi un nevienādības, pakāpe ar racionālu kāpinātāju, ģeometriskā progresija, eksponentfunkcija.'],
      ['math-10-12-trig', mathId, 'Vidusskola: Matemātika I (Vispārīgais līmenis)', 'Trigonometrija', 'intermediate', 8, 'Sinusa un kosinusa funkcijas, trigonometriskās izteiksmes un vienādojumi.'],
      ['math-10-12-geometry', mathId, 'Vidusskola: Matemātika I (Vispārīgais līmenis)', 'Ģeometrija', 'intermediate', 9, 'Vektori un kustība, līnijas vienādojums, taisnes un plaknes telpā, daudzskaldņi un rotācijas ķermeņi.'],
      ['math-10-12-combo', mathId, 'Vidusskola: Matemātika I (Vispārīgais līmenis)', 'Kombinatorika, varbūtība un statistika', 'intermediate', 7, 'Kombinatorikas pamatprincipi, varbūtība I un statistika I.'],
      // Math Vidusskola II
      ['math-adv-logic-algebra', mathId, 'Vidusskola: Matemātika II (Padziļinātais līmenis)', 'Loģika un algebra', 'advanced', 10, 'Matemātiskā indukcija, Ņūtona binoms, modulis, pakāpes un logaritmiskā funkcija, daļveida funkcijas un algebriskie pārveidojumi.'],
      ['math-adv-calculus', mathId, 'Vidusskola: Matemātika II (Padziļinātais līmenis)', 'Matemātiskā analīze', 'advanced', 12, 'Funkcijas robeža, atvasinājums un tā lietojums (ekstrēmi, funkciju pētīšana), integrālis un tā lietojums (laukumu un tilpumu aprēķins).'],
      ['math-adv-geometry', mathId, 'Vidusskola: Matemātika II (Padziļinātais līmenis)', 'Padziļinātā ģeometrija un trigonometrija', 'advanced', 11, 'Trigonometrija II, analītiskā ģeometrija, planimetrija II, stereometrija II un kompleksas problēmas ģeometrijā.'],
      ['math-adv-stats', mathId, 'Vidusskola: Matemātika II (Padziļinātais līmenis)', 'Varbūtība un statistika II', 'advanced', 8, 'Gadījuma lielumi, sadalījumi un padziļināta datu analīze.'],

      // Physics 8. klase
      ['phys-8-intro', physId, '8. klase', 'Ievads fizikā', 'beginner', 4, 'Ko mācās fizikā, fizikālie lielumi un mērvienības.'],
      ['phys-8-motion', physId, '8. klase', 'Mehāniskā kustība', 'beginner', 6, 'Kā ķermeņi kustas, pārvietojums, ātrums.'],
      ['phys-8-sound', physId, '8. klase', 'Skaņa', 'beginner', 4, 'Kā svārstības rada skaņu un kā tā izplatās.'],
      ['phys-8-forces', physId, '8. klase', 'Spēki', 'beginner', 6, 'Kāpēc ķermeņi kustas, mijiedarbība, smaguma un berzes spēks.'],
      ['phys-8-pressure', physId, '8. klase', 'Spiediens un peldēšana', 'beginner', 5, 'Blīvums, spiediens šķidrumos un gāzēs, Arhimēda spēks.'],
      ['phys-8-work', physId, '8. klase', 'Darbs un enerģija', 'beginner', 6, 'Mehāniskais darbs, jauda, kinētiskā un potenciālā enerģija.'],
      // Physics 9. klase
      ['phys-9-heat', physId, '9. klase', 'Siltuma parādības', 'intermediate', 7, 'Siltumkustība, temperatūra, siltuma daudzums, agregātstāvokļu maiņa un siltuma pārnese.'],
      ['phys-9-electric', physId, '9. klase', 'Elektriskās parādības', 'intermediate', 6, 'Elektriskie lādiņi, elektriskais lauks, elektriskā strāva un Oma likums.'],
      ['phys-9-circuits', physId, '9. klase', 'Elektrība ikdienā', 'intermediate', 6, 'Virknes un paralēlslēgums, strāvas darbs un jauda.'],
      ['phys-9-magnetism', physId, '9. klase', 'Magnētisms', 'intermediate', 5, 'Pastāvīgie magnēti, strāvas magnētiskais lauks, elektromagnēti.'],
      ['phys-9-waves-light', physId, '9. klase', 'Elektromagnētiskie viļņi un gaisma', 'intermediate', 7, 'Gaismas izplatīšanās, atstarošanās, lūšana, lēcas un elektromagnētisko viļņu skala.'],
      ['phys-9-universe', physId, '9. klase', 'Visums', 'beginner', 4, 'Saules sistēma, zvaigznes, galaktikas un Zemes vieta Visumā.'],
      // Physics Vidusskola I
      ['phys-1-motion', physId, 'Vidusskola: Fizika I (pamatkurss)', 'Kustība un vektori', 'intermediate', 9, 'Vektoru darbības, vienmērīga un vienmērīgi paātrināta taisnlīnijas kustība, kustība pa riņķa līniju, gravitācijas lauks.'],
      ['phys-1-matter-heat', physId, 'Vidusskola: Fizika I (pamatkurss)', 'Vielas uzbūve un siltums', 'intermediate', 8, 'Atoma uzbūve, agregātstāvokļi, gāzu likumi un termodinamika.'],
      ['phys-1-forces-waves', physId, 'Vidusskola: Fizika I (pamatkurss)', 'Spēki, enerģija un svārstības', 'intermediate', 9, 'Ņūtona likumi, darbs, enerģijas nezūdamības likums, mehāniskās svārstības un viļņi.'],
      ['phys-1-electromagnetism', physId, 'Vidusskola: Fizika I (pamatkurss)', 'Elektrība un magnētisms', 'intermediate', 8, 'Elektrostatika, līdzstrāva, elektromagnētiskā indukcija un elektromagnētiskie viļņi.'],
      // Physics Vidusskola II
      ['phys-2-mechanics', physId, 'Vidusskola: Fizika II (padziļinātais kurss)', 'Padziļināta mehānika', 'advanced', 10, 'Cietā ķermeņa rotācija, impulsa nezūdamības likums, svārstību un viļņu matemātiskais apraksts.'],
      ['phys-2-thermo', physId, 'Vidusskola: Fizika II (padziļinātais kurss)', 'Siltumfizika un molekulārfizika', 'advanced', 8, 'Ideālas gāzes kinētiskā teorija, termodinamikas cikli un siltuma mašīnas.'],
      ['phys-2-electrodynamics', physId, 'Vidusskola: Fizika II (padziļinātais kurss)', 'Elektrodinamika', 'advanced', 9, 'Maiņstrāva, svārstību kontūrs, elektriskā un magnētiskā lauka mijiedarbība.'],
      ['phys-2-optics-modern', physId, 'Vidusskola: Fizika II (padziļinātais kurss)', 'Optika un modernā fizika', 'advanced', 10, 'Viļņu optika (interference, difrakcija), fotoefekts, kvantu un kodolfizika.'],
    ];

    for (const row of topics) {
      await client.query(
        'INSERT INTO topics (topic_id, subject_id, grade_level, title, difficulty, lessons_count, summary) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        row,
      );
    }

    // Seed Exercises across all topics
    const exercises = [
      ['math-1-3-numbers', 'Aprēķini: 345 + 278 = ?', 'beginner', '623', 'Saskaiti simtus, desmitus un vienus atsevišķi.', '300+200 + 40+70 + 5+8 = 623.'],
      ['math-1-3-fractions', 'Cik minūtes ir viena ceturtdaļa (1/4) stundas?', 'beginner', '15', 'Izdali 60 ar 4.', '60 / 4 = 15 minūtes.'],
      ['math-1-3-geometry', 'Kvadrāta malas garums ir 6 cm. Kāds ir tā perimetrs (cm)?', 'beginner', '24', 'P = 4 · a.', 'P = 4 · 6 = 24 cm.'],
      ['math-1-3-algebra-data', 'Turpini virkni: 4, 8, 12, 16, ... Kāds ir nākamais skaitlis?', 'beginner', '20', 'Katrs nākamais skaitlis palielinās par 4.', '16 + 4 = 20.'],
      ['math-4-6-numbers', 'Aprēķini: 2,5 + 1,75 = ?', 'beginner', '4.25', 'Pieraksti 2,5 kā 2,50.', '2,50 + 1,75 = 4,25.'],
      ['math-4-6-percent', 'Prece maksā 80 EUR. Cik tā maksās pēc 25% atlaides (EUR)?', 'beginner', '60', '25% no 80 ir 20.', '80 − 20 = 60 EUR.'],
      ['math-4-6-geometry', 'Taisnstūra paralēlskaldņa izmēri ir 3 cm, 4 cm un 5 cm. Kāds ir tilpums (cm³)?', 'beginner', '60', 'V = a · b · c.', 'V = 3 · 4 · 5 = 60 cm³.'],
      ['math-4-6-data', 'Skolēna atzīmes ir 6, 8, 10. Kāds ir vidējais aritmētiskais?', 'beginner', '8', '(6 + 8 + 10) / 3.', '24 / 3 = 8.'],
      ['math-7-9-algebra', 'Aprēķini izteiksmes vērtību: (10 − 3)(10 + 3)', 'intermediate', '91', '(a − b)(a + b) = a² − b².', '100 − 9 = 91.'],
      ['math-7-9-equations', 'Atrisini kvadrātvienādojumu x² − 5x + 6 = 0 un ievadi mazāko sakni.', 'intermediate', '2', 'Pēc Vjeta teorēmas: x₁ + x₂ = 5 un x₁ · x₂ = 6.', '(x − 2)(x − 3) = 0. Mazākā sakne ir 2.'],
      ['math-7-9-equations', 'Atrisini lineāro vienādojumu: 2x + 5 = 15', 'beginner', '5', 'Atņem 5, tad izdali ar 2.', '2x = 10 => x = 5.'],
      ['math-7-9-functions', 'Aritmētiskajā progresijā a₁ = 3 un d = 4. Kāds ir 5. loceklis a₅?', 'intermediate', '19', 'aₙ = a₁ + (n−1)d.', '3 + 4·4 = 19.'],
      ['math-7-9-geometry', 'Taisnleņķa trijstūra katetes ir 6 cm un 8 cm. Cik gara ir hipotenūza (cm)?', 'intermediate', '10', 'c = √(a² + b²).', '√(36 + 64) = 10 cm.'],
      ['math-7-9-stats', 'Dota datu kopa: 3, 7, 5, 9, 11. Kāda ir šīs datu kopas mediāna?', 'intermediate', '7', 'Sakārto augošā secībā.', '3, 5, 7, 9, 11 => mediāna 7.'],
      ['math-10-12-algebra-fn', 'Ģeometriskajā progresijā b₁ = 2 un q = 3. Kāds ir 4. loceklis b₄?', 'intermediate', '54', 'bₙ = b₁ · qⁿ⁻¹.', '2 · 27 = 54.'],
      ['math-10-12-trig', 'Cik liels ir sin 30° (decimāldaļā)?', 'intermediate', '0.5', '1/2 = 0.5.', 'sin 30° = 0.5.'],
      ['math-10-12-geometry', 'Aprēķini vektora a⃗ = (3; 4) garumu (moduli).', 'intermediate', '5', '|a⃗| = √(3² + 4²).', '√25 = 5.'],
      ['math-10-12-geometry', 'Taisne iet caur punktiem A(1; 3) un B(4; 9). Kāds ir tās slīpuma koeficients k?', 'intermediate', '2', 'k = (y₂ − y₁) / (x₂ − x₁).', 'k = (9 − 3) / (4 − 1) = 2.'],
      ['math-10-12-combo', 'Cik dažādos veidos no 5 skolēniem var izvēlēties 2 dežurantus?', 'intermediate', '10', 'C₅² = 5·4 / 2.', '10 veidi.'],
      ['math-adv-logic-algebra', 'Aprēķini: log₂ 32 = ?', 'advanced', '5', '2⁵ = 32.', 'log₂ 32 = 5.'],
      ['math-adv-calculus', 'Dota funkcija f(x) = x³. Kāda ir atvasinājuma vērtība f\'(2)?', 'advanced', '12', 'f\'(x) = 3x².', '3 · 4 = 12.'],
      ['math-adv-geometry', 'Vektoru u⃗ = (2; 5) un v⃗ = (3; −1) skalārais reizinājums u⃗ · v⃗ = ?', 'advanced', '1', '2·3 + 5·(−1).', '6 − 5 = 1.'],
      ['math-adv-stats', 'Dispersija σ² = 16. Kāda ir standartnovirze σ?', 'advanced', '4', 'σ = √16.', '4.'],
      ['phys-8-intro', 'Pārveido 2,5 km metros (m).', 'beginner', '2500', '1 km = 1000 m.', '2500 m.'],
      ['phys-8-motion', 'Velosipēdists nobrauc 120 m 15 sekundēs. Kāds ir viņa vidējais ātrums (m/s)?', 'beginner', '8', 'v = s / t.', '120 / 15 = 8 m/s.'],
      ['phys-8-sound', 'Skaņas ātrums gaisā ir 340 m/s. Kādā attālumā (m) zibens iespēra, ja pērkonu dzirdēja pēc 3 sekundēm?', 'beginner', '1020', 's = v · t.', '340 · 3 = 1020 m.'],
      ['phys-8-forces', 'Ķermeņa masa ir 5 kg. Kāds smaguma spēks (N) uz to darbojas? (g = 10 m/s²)', 'beginner', '50', 'F_g = m · g.', '5 · 10 = 50 N.'],
      ['phys-8-pressure', 'Spēks 200 N darbojas uz 0,5 m² lielu virsmu. Kāds ir spiediens (Pa)?', 'beginner', '400', 'p = F / S.', '200 / 0.5 = 400 Pa.'],
      ['phys-8-work', 'Pacēlājs paveic 6000 J darbu 20 sekundēs. Kāda ir tā jauda (W)?', 'beginner', '300', 'N = A / t.', '6000 / 20 = 300 W.'],
      ['phys-9-heat', 'Cik kJ siltuma vajag, lai 2 kg ūdens sasildītu par Δt = 5 °C? (c = 4200 J/(kg·K))', 'intermediate', '42', 'Q = c·m·Δt / 1000.', '42 kJ.'],
      ['phys-9-electric', 'Rezistora pretestība ir 6 Ω, un tam pievadīts 12 V spriegums. Kāda strāva (A) tajā plūst?', 'intermediate', '2', 'I = U / R.', '12 / 6 = 2 A.'],
      ['phys-9-circuits', 'Divi rezistori R₁ = 4 Ω un R₂ = 6 Ω saslēgti virknē. Kāda ir kopējā pretestība (Ω)?', 'intermediate', '10', 'R = R₁ + R₂.', '4 + 6 = 10 Ω.'],
      ['phys-9-magnetism', 'Uz 0,5 m garu vadu magnētiskajā laukā (B = 0,4 T) ar strāvu I = 5 A perpendikulāri darbojas Ampera spēks. Cik liels tas ir (N)?', 'intermediate', '1', 'F = B · I · l.', '0.4 · 5 · 0.5 = 1 N.'],
      ['phys-9-waves-light', 'Savācējlēcas fokusa attālums ir 0,25 m. Kāds ir lēcas optiskais stiprums (dioptrijās)?', 'intermediate', '4', 'D = 1 / F.', '1 / 0.25 = 4 D.'],
      ['phys-9-universe', 'Gaismas ātrums ir 300 000 km/s. Cik minūtēs gaisma no Saules sasniedz Zemi (150 000 000 km)? (noapaļo līdz veselam skaitlim)', 'beginner', '8', '150 000 000 / 300 000 = 500 s.', '500 / 60 ≈ 8 min.'],
      ['phys-1-motion', 'Auto paātrinās no miera ar a = 3 m/s² t = 4 s ilgi. Kāds ir beigu ātrums (m/s)?', 'intermediate', '12', 'v = v₀ + a · t.', '0 + 3 · 4 = 12 m/s.'],
      ['phys-1-matter-heat', 'Izotermiskā procesā gāzes tilpumu samazina 3 reizes. Cik reizes palielinās spiediens?', 'intermediate', '3', 'p · V = const.', '3 reizes.'],
      ['phys-1-forces-waves', 'Svārsts veic 10 pilnas svārstības 20 sekundēs. Kāds ir svārstību periods (s)?', 'intermediate', '2', 'T = t / N.', '20 / 10 = 2 s.'],
      ['phys-1-electromagnetism', 'Cik liels elektriskais lādiņš (C) izplūst caur vadu 10 s laikā, ja strāvas stiprums ir 3 A?', 'intermediate', '30', 'q = I · t.', '3 · 10 = 30 C.'],
      ['phys-2-mechanics', 'Ķermenis ar masu 3 kg kustas ar ātrumu 6 m/s. Kāds ir tā impulss (kg·m/s)?', 'advanced', '18', 'p = m · v.', '3 · 6 = 18 kg·m/s.'],
      ['phys-2-thermo', 'Siltuma mašīna no sildītāja saņem 1000 J siltuma un dzesētājam atdod 600 J. Kāds ir lietderības koeficients (%)?', 'advanced', '40', 'η = (Q₁ − Q₂) / Q₁ · 100%.', '40%.'],
      ['phys-2-electrodynamics', 'Maiņstrāvas frekvence Eiropā ir 50 Hz. Kāds ir tās periods (ms)?', 'advanced', '20', 'T = 1 / f.', '0.02 s = 20 ms.'],
      ['phys-2-optics-modern', 'Radioaktīvā izotopa pussabrukšanas periods ir 4 dienas. Cik % sākotnējo kodolu paliks pēc 8 dienām?', 'advanced', '25', '2 periodi: (1/2)².', '25%.'],
    ];

    for (const ex of exercises) {
      await client.query(
        'INSERT INTO exercises (topic_id, question_prompt, difficulty, correct_answer, hint_text, explanation_text) VALUES ($1, $2, $3, $4, $5, $6)',
        ex,
      );
    }

    const studentId = student.rows[0].user_id;
    await client.query(
      `INSERT INTO progress (user_id, topic_id, submitted_answer, is_correct, score) VALUES
        ($1, 'math-7-9-equations', '5', true, 10),
        ($1, 'math-10-12-geometry', '5', true, 10),
        ($1, 'phys-1-motion', '10', false, 0)`,
      [studentId],
    );

    console.log(`[seed] Math-Physics Tutor demo data created: Student #${studentId}, Teacher #${teacher.rows[0].user_id}, Admin #${admin.rows[0].user_id}`);
  });
}

module.exports = { seedDemoData };
