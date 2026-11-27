import { getLang } from './i18n.js';

const GRADES = {
  '1.–3. klase (Sākumskola)': {
    en: 'Grades 1–3 (Primary School)',
    cs: '1.–3. třída (1. stupeň ZŠ)',
    lv: '1.–3. klase (Sākumskola)',
  },
  '4.–6. klase (Pamatskola)': {
    en: 'Grades 4–6 (Basic School)',
    cs: '4.–6. třída (Základní škola)',
    lv: '4.–6. klase (Pamatskola)',
  },
  '7.–9. klase (Pamatskola)': {
    en: 'Grades 7–9 (Basic School)',
    cs: '7.–9. třída (Základní škola)',
    lv: '7.–9. klase (Pamatskola)',
  },
  'Vidusskola: Matemātika I (Vispārīgais līmenis)': {
    en: 'High School: Mathematics I (General Level)',
    cs: 'Střední škola: Matematika I (Základní úroveň)',
    lv: 'Vidusskola: Matemātika I (Vispārīgais līmenis)',
  },
  'Vidusskola: Matemātika II (Padziļinātais līmenis)': {
    en: 'High School: Mathematics II (Advanced Level)',
    cs: 'Střední škola: Matematika II (Rozšířená úroveň)',
    lv: 'Vidusskola: Matemātika II (Padziļinātais līmenis)',
  },
  '8. klase': {
    en: 'Grade 8',
    cs: '8. třída',
    lv: '8. klase',
  },
  '9. klase': {
    en: 'Grade 9',
    cs: '9. třída',
    lv: '9. klase',
  },
  'Vidusskola: Fizika I (pamatkurss)': {
    en: 'High School: Physics I (Core Course)',
    cs: 'Střední škola: Fyzika I (Základní kurz)',
    lv: 'Vidusskola: Fizika I (pamatkurss)',
  },
  'Vidusskola: Fizika II (padziļinātais kurss)': {
    en: 'High School: Physics II (Advanced Course)',
    cs: 'Střední škola: Fyzika II (Rozšířený kurz)',
    lv: 'Vidusskola: Fizika II (padziļinātais kurss)',
  },
};

const TOPICS = {
  // Math 1.-3. klase
  'math-1-3-numbers': {
    en: { title: 'Numbers and Operations', summary: 'Number names and place value (up to 1000), addition, subtraction, multiplication, and division.' },
    cs: { title: 'Čísla a početní operace', summary: 'Názvy a složení čísel (do 1000), sčítání, odčítání, násobení a dělení.' },
  },
  'math-1-3-fractions': {
    en: { title: 'Fractions', summary: 'Introduction to parts of a whole (one half, one quarter, one third).' },
    cs: { title: 'Zlomky', summary: 'Seznámení s částmi celku (polovina, čtvrtina, třetina).' },
  },
  'math-1-3-geometry': {
    en: { title: 'Geometry and Measurement', summary: 'Plane figures, 3D models, length, mass, volume, and time measurements and time calculations.' },
    cs: { title: 'Geometrie a měření', summary: 'Rovinné útvary, prostorové modely, měření délky, hmotnosti, objemu a času, časové výpočty.' },
  },
  'math-1-3-algebra-data': {
    en: { title: 'Algebra and Data', summary: 'Simple numeric expressions, continuing number patterns, and reading data from simple tables.' },
    cs: { title: 'Algebra a data', summary: 'Jednoduché číselné výrazy, pokračování v zákonitostech a čtení dat z jednoduchých tabulek.' },
  },

  // Math 4.-6. klase
  'math-4-6-numbers': {
    en: { title: 'Numbers', summary: 'Multi-digit numbers, common fractions, decimals, negative and rational numbers.' },
    cs: { title: 'Čísla', summary: 'Víceciferná čísla, zlomky, desetinná čísla, záporná a racionální čísla.' },
  },
  'math-4-6-percent': {
    en: { title: 'Percentages and Ratios', summary: 'Proportions, map scale, percentage calculations, and word problems.' },
    cs: { title: 'Procenta a poměry', summary: 'Úměry, měřítko, výpočet procent a slovní úlohy.' },
  },
  'math-4-6-geometry': {
    en: { title: 'Geometry', summary: 'Angles and angle measurement, triangles and quadrilaterals, area of figures, and rectangular prism volume.' },
    cs: { title: 'Geometrie', summary: 'Úhly a jejich měření, trojúhelníky a čtyřúhelníky, obsah útvarů a objem kvádru.' },
  },
  'math-4-6-data': {
    en: { title: 'Data and Probability', summary: 'Arithmetic mean, creating and analyzing charts, and probability of simple events.' },
    cs: { title: 'Data a pravděpodobnost', summary: 'Aritmetický průměr, tvorba a analýza grafů, pravděpodobnost jednoduchých jevů.' },
  },

  // Math 7.-9. klase
  'math-7-9-algebra': {
    en: { title: 'Algebra', summary: 'Algebraic expressions, special factoring/expansion identities, powers, and square roots.' },
    cs: { title: 'Algebra', summary: 'Algebraické výrazy, vzorce pro zkrácené násobení, mocniny a druhé odmocniny.' },
  },
  'math-7-9-equations': {
    en: { title: 'Equations and Inequalities', summary: 'Linear and quadratic equations (including Vieta’s formulas), systems of two equations, linear and quadratic inequalities.' },
    cs: { title: 'Rovnice a nerovnice', summary: 'Lineární a kvadratické rovnice (včetně Viètových vztahů), soustavy rovnic o dvou neznámých, lineární a kvadratické nerovnice.' },
  },
  'math-7-9-functions': {
    en: { title: 'Functions and Sequences', summary: 'Linear function, quadratic function, inverse proportionality, number sequences, and arithmetic progression.' },
    cs: { title: 'Funkce a posloupnosti', summary: 'Lineární funkce, kvadratická funkce, nepřímá úměrnost, číselné posloupnosti a aritmetická posloupnost.' },
  },
  'math-7-9-geometry': {
    en: { title: 'Plane & Solid Geometry', summary: 'Triangle congruence and similarity, Thales’ theorem, Pythagorean theorem, right-triangle trigonometry (sin, cos, tan), circles, polygons, prisms, and 3D solids.' },
    cs: { title: 'Planimetrie a stereometrie', summary: 'Shodnost a podobnost trojúhelníků, Thaletova věta, Pythagorova věta, trigonometrie v pravoúhlém trojúhelníku (sin, cos, tg), kružnice, mnohoúhelníky a prostorová tělesa.' },
  },
  'math-7-9-stats': {
    en: { title: 'Statistics and Probability', summary: 'Data dispersion (mode, median, range) and probability calculations.' },
    cs: { title: 'Statistika a pravděpodobnost', summary: 'Charakteristiky dat (modus, medián, rozpětí) a výpočty pravděpodobnosti.' },
  },

  // Math Vidusskola I
  'math-10-12-algebra-fn': {
    en: { title: 'Algebra and Functions', summary: 'Rational functions and algebraic fractions, rational equations and inequalities, rational exponents, geometric progression, and exponential function.' },
    cs: { title: 'Algebra a funkce', summary: 'Lomené funkce a lomené výrazy, rovnice a nerovnice s neznámou ve jmenovateli, mocnina s racionálním exponentem, geometrická posloupnost, exponenciální funkce.' },
  },
  'math-10-12-trig': {
    en: { title: 'Trigonometry', summary: 'Sine and cosine functions, trigonometric expressions, and trigonometric equations.' },
    cs: { title: 'Trigonometrie', summary: 'Funkce sinus a kosinus, goniometrické výrazy a rovnice.' },
  },
  'math-10-12-geometry': {
    en: { title: 'Geometry', summary: 'Vectors and motion, equation of a line, lines and planes in 3D space, polyhedra, and solids of revolution.' },
    cs: { title: 'Geometrie', summary: 'Vektory a pohyb, rovnice přímky, přímky a roviny v prostoru, mnohostěny a rotační tělesa.' },
  },
  'math-10-12-combo': {
    en: { title: 'Combinatorics, Probability & Statistics', summary: 'Fundamental counting principles, Probability I, and Statistics I.' },
    cs: { title: 'Kombinatorika, pravděpodobnost a statistika', summary: 'Základní principy kombinatoriky, pravděpodobnost I a statistika I.' },
  },

  // Math Vidusskola II
  'math-adv-logic-algebra': {
    en: { title: 'Logic and Algebra', summary: 'Mathematical induction, binomial theorem, absolute value, power and logarithmic functions, rational functions, and algebraic transformations.' },
    cs: { title: 'Logika a algebra', summary: 'Matematická indukce, binomická věta, absolutní hodnota, mocninná a logaritmická funkce, lomené funkce a algebraické úpravy.' },
  },
  'math-adv-calculus': {
    en: { title: 'Mathematical Analysis (Calculus)', summary: 'Limit of a function, derivative and applications (extrema, curve sketching), integral and applications (area and volume).' },
    cs: { title: 'Matematická analýza', summary: 'Limita funkce, derivace a její použití (extrémy, průběh funkce), integrál a jeho použití (výpočet obsahů a objemů).' },
  },
  'math-adv-geometry': {
    en: { title: 'Advanced Geometry & Trigonometry', summary: 'Trigonometry II, analytic geometry, plane geometry II, solid geometry II, and complex geometric problems.' },
    cs: { title: 'Rozšířená geometrie a trigonometrie', summary: 'Trigonometrie II, analytická geometrie, planimetrie II, stereometrie II a komplexní geometrické úlohy.' },
  },
  'math-adv-stats': {
    en: { title: 'Probability and Statistics II', summary: 'Random variables, probability distributions, and advanced data analysis.' },
    cs: { title: 'Pravděpodobnost a statistika II', summary: 'Náhodné veličiny, rozdělení pravděpodobnosti a pokročilá analýza dat.' },
  },

  // Physics 8. klase
  'phys-8-intro': {
    en: { title: 'Introduction to Physics', summary: 'What physics studies, physical quantities, and measurement units.' },
    cs: { title: 'Úvod do fyziky', summary: 'Co zkoumá fyzika, fyzikální veličiny a měřicí jednotky.' },
  },
  'phys-8-motion': {
    en: { title: 'Mechanical Motion', summary: 'How bodies move, displacement, and velocity.' },
    cs: { title: 'Mechanický pohyb', summary: 'Jak se tělesa pohybují, posunutí a rychlost.' },
  },
  'phys-8-sound': {
    en: { title: 'Sound', summary: 'How oscillations produce sound and how sound propagates.' },
    cs: { title: 'Zvuk', summary: 'Jak kmitání vytváří zvuk a jak se zvuk šíří.' },
  },
  'phys-8-forces': {
    en: { title: 'Forces', summary: 'Why bodies move, interactions, gravitational force, and friction.' },
    cs: { title: 'Síly', summary: 'Proč se tělesa pohybují, vzájemné působení, tíhová a třecí síla.' },
  },
  'phys-8-pressure': {
    en: { title: 'Pressure and Buoyancy', summary: 'Density, pressure in liquids and gases, and Archimedes’ principle.' },
    cs: { title: 'Tlak a vztlak', summary: 'Hustota, tlak v kapalinách a plynech, Archimédův zákon.' },
  },
  'phys-8-work': {
    en: { title: 'Work and Energy', summary: 'Mechanical work, power, kinetic energy, and potential energy.' },
    cs: { title: 'Práce a energie', summary: 'Mechanická práce, výkon, kinetická a potenciální energie.' },
  },

  // Physics 9. klase
  'phys-9-heat': {
    en: { title: 'Thermal Phenomena', summary: 'Thermal motion, temperature, heat energy, phase transitions, and heat transfer.' },
    cs: { title: 'Tepelné jevy', summary: 'Tepelný pohyb, teplota, množství tepla, změny skupenství a přenos tepla.' },
  },
  'phys-9-electric': {
    en: { title: 'Electrical Phenomena', summary: 'Electric charges, electric field, electric current, and Ohm’s law.' },
    cs: { title: 'Elektrické jevy', summary: 'Elektrické náboje, elektrické pole, elektrický proud a Ohmův zákon.' },
  },
  'phys-9-circuits': {
    en: { title: 'Electricity in Everyday Life', summary: 'Series and parallel circuits, electrical work, and power.' },
    cs: { title: 'Elektřina v každodenním životě', summary: 'Sériové a paralelní zapojení, práce a výkon elektrického proudu.' },
  },
  'phys-9-magnetism': {
    en: { title: 'Magnetism', summary: 'Permanent magnets, magnetic field of electric current, and electromagnets.' },
    cs: { title: 'Magnetismus', summary: 'Permanentní magnety, magnetické pole proudu a elektromagnety.' },
  },
  'phys-9-waves-light': {
    en: { title: 'Electromagnetic Waves & Light', summary: 'Light propagation, reflection, refraction, lenses, and the electromagnetic spectrum.' },
    cs: { title: 'Elektromagnetické vlny a světlo', summary: 'Šíření světla, odraz, lom, čočky a spektrum elektromagnetických vln.' },
  },
  'phys-9-universe': {
    en: { title: 'The Universe', summary: 'Solar System, stars, galaxies, and Earth’s place in the Universe.' },
    cs: { title: 'Vesmír', summary: 'Sluneční soustava, hvězdy, galaxie a místo Země ve vesmíru.' },
  },

  // Physics Vidusskola I
  'phys-1-motion': {
    en: { title: 'Motion and Vectors', summary: 'Vector operations, uniform and uniformly accelerated linear motion, circular motion, and gravitational field.' },
    cs: { title: 'Pohyb a vektory', summary: 'Operace s vektory, rovnoměrný a rovnoměrně zrychlený přímočarý pohyb, pohyb po kružnici, gravitační pole.' },
  },
  'phys-1-matter-heat': {
    en: { title: 'Structure of Matter & Heat', summary: 'Atomic structure, states of matter, gas laws, and thermodynamics.' },
    cs: { title: 'Stavba látky a teplo', summary: 'Stavba atomu, skupenství látek, plynové zákony a termodynamika.' },
  },
  'phys-1-forces-waves': {
    en: { title: 'Forces, Energy & Oscillations', summary: 'Newton’s laws, work, conservation of energy, mechanical oscillations, and waves.' },
    cs: { title: 'Síly, energie a kmitání', summary: 'Newtonovy zákony, práce, zákon zachování energie, mechanické kmitání a vlnění.' },
  },
  'phys-1-electromagnetism': {
    en: { title: 'Electricity and Magnetism', summary: 'Electrostatics, direct current, electromagnetic induction, and electromagnetic waves.' },
    cs: { title: 'Elektřina a magnetismus', summary: 'Elektrostatika, stejnosměrný proud, elektromagnetická indukce a elektromagnetické vlny.' },
  },

  // Physics Vidusskola II
  'phys-2-mechanics': {
    en: { title: 'Advanced Mechanics', summary: 'Rigid-body rotation, conservation of momentum, and mathematical description of oscillations and waves.' },
    cs: { title: 'Pokročilá mechanika', summary: 'Otáčení tuhého tělesa, zákon zachování hybnosti, matematický popis kmitů a vln.' },
  },
  'phys-2-thermo': {
    en: { title: 'Thermal & Molecular Physics', summary: 'Kinetic theory of an ideal gas, thermodynamic cycles, and heat engines.' },
    cs: { title: 'Termodynamika a molekulová fyzika', summary: 'Kinetická teorie ideálního plynu, termodynamické děje a tepelné stroje.' },
  },
  'phys-2-electrodynamics': {
    en: { title: 'Electrodynamics', summary: 'Alternating current, LC oscillating circuit, and interaction of electric and magnetic fields.' },
    cs: { title: 'Elektrodynamika', summary: 'Střídavý proud, kmitavý obvod, vzájemné působení elektrického a magnetického pole.' },
  },
  'phys-2-optics-modern': {
    en: { title: 'Optics and Modern Physics', summary: 'Wave optics (interference, diffraction), photoelectric effect, quantum physics, and nuclear physics.' },
    cs: { title: 'Optika a moderní fyzika', summary: 'Vlnová optika (interference, difrakce), fotoelektrický jev, kvantová a jaderná fyzika.' },
  },
};

const EXERCISES = {
  'Aprēķini: 345 + 278 = ?': {
    en: { prompt: 'Calculate: 345 + 278 = ?', hint: 'Add hundreds, tens, and ones separately (300+200, 40+70, 5+8).', explanation: '5 + 8 = 13 (3 ones, carry 1 ten).\n40 + 70 + 10 = 120.\n300 + 200 + 100 = 600.\nTotal: 623.' },
    cs: { prompt: 'Vypočítej: 345 + 278 = ?', hint: 'Sečti stovky, desítky a jednotky zvlášť (300+200, 40+70, 5+8).', explanation: '5 + 8 = 13 (přenos 1 desítka).\n40 + 70 + 10 = 120.\n300 + 200 + 100 = 600.\nCelkem: 623.' },
  },
  'Cik minūtes ir viena ceturtdaļa (1/4) stundas?': {
    en: { prompt: 'How many minutes are in one quarter (1/4) of an hour?', hint: 'One hour has 60 minutes. Divide 60 by 4.', explanation: '60 / 4 = 15 minutes.' },
    cs: { prompt: 'Kolik minut je jedna čtvrtina (1/4) hodiny?', hint: 'Jedna hodina má 60 minut. Vyděl 60 čtyřmi.', explanation: '60 / 4 = 15 minut.' },
  },
  'Kvadrāta malas garums ir 6 cm. Kāds ir tā perimetrs (cm)?': {
    en: { prompt: 'A square has a side length of 6 cm. What is its perimeter (in cm)?', hint: 'A square has 4 equal sides: P = 4 · a.', explanation: 'P = 4 · 6 cm = 24 cm.' },
    cs: { prompt: 'Strana čtverce měří 6 cm. Jaký je jeho obvod (v cm)?', hint: 'Čtverec má 4 stejné strany: o = 4 · a.', explanation: 'o = 4 · 6 cm = 24 cm.' },
  },
  'Turpini virkni: 4, 8, 12, 16, ... Kāds ir nākamais skaitlis?': {
    en: { prompt: 'Continue the sequence: 4, 8, 12, 16, ... What is the next number?', hint: 'Each term increases by 4.', explanation: 'Pattern: +4.\n16 + 4 = 20.' },
    cs: { prompt: 'Pokračuj v řadě: 4, 8, 12, 16, ... Jaké je další číslo?', hint: 'Každé další číslo se zvětšuje o 4.', explanation: 'Pravidlo: +4.\n16 + 4 = 20.' },
  },
  'Aprēķini: 2,5 + 1,75 = ?': {
    en: { prompt: 'Calculate: 2.5 + 1.75 = ?', hint: 'Write 2.5 as 2.50 and align the decimal points.', explanation: '2.50 + 1.75 = 4.25.' },
    cs: { prompt: 'Vypočítej: 2,5 + 1,75 = ?', hint: 'Zapiš 2,5 jako 2,50 a srovnej desetinné čárky.', explanation: '2,50 + 1,75 = 4,25.' },
  },
  'Prece maksā 80 EUR. Cik tā maksās pēc 25% atlaides (EUR)?': {
    en: { prompt: 'An item costs 80 EUR. How much will it cost after a 25% discount (in EUR)?', hint: '25% is one quarter of 80 EUR. Subtract the discount from the original price.', explanation: '25% of 80 = 0.25 · 80 = 20 EUR.\nDiscounted price: 80 − 20 = 60 EUR.' },
    cs: { prompt: 'Zboží stojí 80 EUR. Kolik bude stát po 25% slevě (v EUR)?', hint: '25 % je čtvrtina z 80 EUR. Odečti slevu od původní ceny.', explanation: '25 % z 80 = 20 EUR.\nNová cena: 80 − 20 = 60 EUR.' },
  },
  'Taisnstūra paralēlskaldņa izmēri ir 3 cm, 4 cm un 5 cm. Kāds ir tā tilpums (cm³)?': {
    en: { prompt: 'A rectangular prism has dimensions 3 cm, 4 cm, and 5 cm. What is its volume (in cm³)?', hint: 'Volume V = a · b · c.', explanation: 'V = 3 · 4 · 5 = 60 cm³.' },
    cs: { prompt: 'Kvádr má rozměry 3 cm, 4 cm a 5 cm. Jaký je jeho objem (v cm³)?', hint: 'Objem V = a · b · c.', explanation: 'V = 3 · 4 · 5 = 60 cm³.' },
  },
  'Skolēna atzīmes ir 6, 8, 10. Kāds ir vidējais aritmētiskais?': {
    en: { prompt: 'A student’s scores are 6, 8, and 10. What is the arithmetic mean?', hint: 'Add all values together and divide by the count (3).', explanation: '(6 + 8 + 10) / 3 = 24 / 3 = 8.' },
    cs: { prompt: 'Hodnocení žáka je 6, 8 a 10. Jaký je aritmetický průměr?', hint: 'Sečti všechny hodnoty a vyděl jejich počtem (3).', explanation: '(6 + 8 + 10) / 3 = 24 / 3 = 8.' },
  },
  'Aprēķini izteiksmes vērtību: (10 − 3)(10 + 3)': {
    en: { prompt: 'Evaluate the expression: (10 − 3)(10 + 3)', hint: 'Use the difference of squares identity: (a − b)(a + b) = a² − b².', explanation: '10² − 3² = 100 − 9 = 91.' },
    cs: { prompt: 'Vypočítej hodnotu výrazu: (10 − 3)(10 + 3)', hint: 'Použij vzorec (a − b)(a + b) = a² − b².', explanation: '10² − 3² = 100 − 9 = 91.' },
  },
  'Atrisini kvadrātvienādojumu x² − 5x + 6 = 0 un ievadi mazāko sakni.': {
    en: { prompt: 'Solve the quadratic equation x² − 5x + 6 = 0 and enter the smallest root.', hint: 'By Vieta’s formulas: x₁ + x₂ = 5 and x₁ · x₂ = 6.', explanation: '(x − 2)(x − 3) = 0.\nRoots: x₁ = 2, x₂ = 3. The smallest root is 2.' },
    cs: { prompt: 'Vyřeš kvadratickou rovnici x² − 5x + 6 = 0 a zadej menší kořen.', hint: 'Podle Viètových vztahů: x₁ + x₂ = 5 a x₁ · x₂ = 6.', explanation: '(x − 2)(x − 3) = 0.\nKořeny: x₁ = 2, x₂ = 3. Menší kořen je 2.' },
  },
  'Atrisini lineāro vienādojumu: 2x + 5 = 15': {
    en: { prompt: 'Solve the linear equation for x: 2x + 5 = 15', hint: 'Subtract 5 from both sides first, then divide by 2.', explanation: '2x = 10 ⇒ x = 5.' },
    cs: { prompt: 'Vyřeš lineární rovnici pro x: 2x + 5 = 15', hint: 'Nejprve odečti 5 od obou stran, pak vyděl 2.', explanation: '2x = 10 ⇒ x = 5.' },
  },
  'Aritmētiskajā progresijā a₁ = 3 un d = 4. Kāds ir 5. loceklis a₅?': {
    en: { prompt: 'In an arithmetic progression, a₁ = 3 and common difference d = 4. What is the 5th term a₅?', hint: 'Use the formula aₙ = a₁ + (n − 1)d.', explanation: 'a₅ = 3 + (5 − 1) · 4 = 3 + 16 = 19.' },
    cs: { prompt: 'V aritmetické posloupnosti je a₁ = 3 a diference d = 4. Jaký je 5. člen a₅?', hint: 'Použij vzorec aₙ = a₁ + (n − 1)d.', explanation: 'a₅ = 3 + (5 − 1) · 4 = 3 + 16 = 19.' },
  },
  'Taisnleņķa trijstūra katetes ir 6 cm un 8 cm. Cik gara ir hipotenūza (cm)?': {
    en: { prompt: 'A right triangle has legs of 6 cm and 8 cm. How long is the hypotenuse (in cm)?', hint: 'Pythagorean theorem: c = √(a² + b²).', explanation: 'c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.' },
    cs: { prompt: 'Pravoúhlý trojúhelník má odvěsny 6 cm a 8 cm. Jak dlouhá je přepona (v cm)?', hint: 'Pythagorova věta: c = √(a² + b²).', explanation: 'c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.' },
  },
  'Dota datu kopa: 3, 7, 5, 9, 11. Kāda ir šīs datu kopas mediāna?': {
    en: { prompt: 'Given the data set: 3, 7, 5, 9, 11. What is the median?', hint: 'First sort the numbers in ascending order and find the middle value.', explanation: 'Sorted values: 3, 5, 7, 9, 11.\nThe middle value (median) is 7.' },
    cs: { prompt: 'Je dán soubor dat: 3, 7, 5, 9, 11. Jaký je medián?', hint: 'Nejprve čísla seřaď vzestupně a najdi prostřední hodnotu.', explanation: 'Seřazená řada: 3, 5, 7, 9, 11.\nProstřední prvek (medián) je 7.' },
  },
  'Ģeometriskajā progresijā b₁ = 2 un q = 3. Kāds ir 4. loceklis b₄?': {
    en: { prompt: 'In a geometric progression, b₁ = 2 and ratio q = 3. What is the 4th term b₄?', hint: 'Use bₙ = b₁ · qⁿ⁻¹.', explanation: 'b₄ = 2 · 3³ = 2 · 27 = 54.' },
    cs: { prompt: 'V geometrické posloupnosti je b₁ = 2 a kvocient q = 3. Jaký je 4. člen b₄?', hint: 'Použij vzorec bₙ = b₁ · qⁿ⁻¹.', explanation: 'b₄ = 2 · 3³ = 2 · 27 = 54.' },
  },
  'Cik liels ir sin 30° (decimāldaļā)?': {
    en: { prompt: 'What is the value of sin 30° (as a decimal)?', hint: 'In a 30°–60°–90° triangle, opposite over hypotenuse is 1/2.', explanation: 'sin 30° = 1/2 = 0.5.' },
    cs: { prompt: 'Jaká je hodnota sin 30° (jako desetinné číslo)?', hint: 'V trojúhelníku 30°–60°–90° je poměr protilehlé odvěsny k přeponě 1/2.', explanation: 'sin 30° = 1/2 = 0,5.' },
  },
  'Aprēķini vektora a⃗ = (3; 4) garumu (moduli).': {
    en: { prompt: 'Calculate the magnitude (length) of vector a = (3, 4).', hint: 'Magnitude |a| = √(x² + y²).', explanation: '|a| = √(3² + 4²) = √25 = 5.' },
    cs: { prompt: 'Vypočítej velikost (délku) vektoru a = (3; 4).', hint: 'Velikost |a| = √(x² + y²).', explanation: '|a| = √(3² + 4²) = √25 = 5.' },
  },
  'Taisne iet caur punktiem A(1; 3) un B(4; 9). Kāds ir tās slīpuma koeficients k?': {
    en: { prompt: 'A line passes through points A(1, 3) and B(4, 9). What is its slope k?', hint: 'k = (y₂ − y₁) / (x₂ − x₁).', explanation: 'k = (9 − 3) / (4 − 1) = 6 / 3 = 2.' },
    cs: { prompt: 'Přímka prochází body A(1; 3) a B(4; 9). Jaká je její směrnice k?', hint: 'k = (y₂ − y₁) / (x₂ − x₁).', explanation: 'k = (9 − 3) / (4 − 1) = 6 / 3 = 2.' },
  },
  'Cik dažādos veidos no 5 skolēniem var izvēlēties 2 dežurantus?': {
    en: { prompt: 'In how many ways can 2 representatives be chosen from 5 students?', hint: 'Order does not matter — use combinations C(5, 2) = 5! / (2! · 3!).', explanation: 'C(5, 2) = (5 · 4) / (2 · 1) = 10.' },
    cs: { prompt: 'Kolika způsoby lze z 5 studentů vybrat 2 zástupce?', hint: 'Na pořadí nezáleží — použij kombinace C(5, 2) = 5! / (2! · 3!).', explanation: 'C(5, 2) = (5 · 4) / (2 · 1) = 10.' },
  },
  'Aprēķini: log₂ 32 = ?': {
    en: { prompt: 'Evaluate: log₂ 32 = ?', hint: 'To what power must 2 be raised to get 32?', explanation: '2⁵ = 32, therefore log₂ 32 = 5.' },
    cs: { prompt: 'Vypočítej: log₂ 32 = ?', hint: 'Na kolikátou musíme umocnit 2, abychom dostali 32?', explanation: '2⁵ = 32, tedy log₂ 32 = 5.' },
  },
  "Dota funkcija f(x) = x³. Kāda ir atvasinājuma vērtība f'(2)?": {
    en: { prompt: "Given f(x) = x³, what is the derivative value f'(2)?", hint: "Differentiate first: (xⁿ)' = n·xⁿ⁻¹, then substitute x = 2.", explanation: "f'(x) = 3x².\nf'(2) = 3 · 2² = 3 · 4 = 12." },
    cs: { prompt: "Je dána funkce f(x) = x³. Jaká je hodnota derivace f'(2)?", hint: "Nejprve zderivuj: (xⁿ)' = n·xⁿ⁻¹, pak dosaď x = 2.", explanation: "f'(x) = 3x².\nf'(2) = 3 · 2² = 3 · 4 = 12." },
  },
  'Vektoru u⃗ = (2; 5) un v⃗ = (3; −1) skalārais reizinājums u⃗ · v⃗ = ?': {
    en: { prompt: 'Calculate the dot product of vectors u = (2, 5) and v = (3, −1).', hint: 'u · v = x₁x₂ + y₁y₂.', explanation: '2 · 3 + 5 · (−1) = 6 − 5 = 1.' },
    cs: { prompt: 'Vypočítej skalární součin vektorů u = (2; 5) a v = (3; −1).', hint: 'u · v = x₁x₂ + y₁y₂.', explanation: '2 · 3 + 5 · (−1) = 6 − 5 = 1.' },
  },
  'Dispersija σ² = 16. Kāda ir standartnovirze σ?': {
    en: { prompt: 'The variance is σ² = 16. What is the standard deviation σ?', hint: 'Standard deviation is the square root of variance.', explanation: 'σ = √16 = 4.' },
    cs: { prompt: 'Rozptyl je σ² = 16. Jaká je směrodatná odchylka σ?', hint: 'Směrodatná odchylka je druhá odmocnina z rozptylu.', explanation: 'σ = √16 = 4.' },
  },

  // Physics
  'Pārveido 2,5 km metros (m).': {
    en: { prompt: 'Convert 2.5 km into meters (m).', hint: 'The prefix kilo- means 1000.', explanation: '2.5 · 1000 m = 2500 m.' },
    cs: { prompt: 'Převeď 2,5 km na metry (m).', hint: 'Předpona kilo- znamená 1000.', explanation: '2,5 · 1000 m = 2500 m.' },
  },
  'Velosipēdists nobrauc 120 m 15 sekundēs. Kāds ir viņa vidējais ātrums (m/s)?': {
    en: { prompt: 'A cyclist travels 120 m in 15 seconds. What is their average speed (in m/s)?', hint: 'Use v = s / t.', explanation: 'v = 120 / 15 = 8 m/s.' },
    cs: { prompt: 'Cyklista ujede 120 m za 15 sekund. Jaká je jeho průměrná rychlost (v m/s)?', hint: 'Použij v = s / t.', explanation: 'v = 120 / 15 = 8 m/s.' },
  },
  'Skaņas ātrums gaisā ir 340 m/s. Kādā attālumā (m) zibens iespēra, ja pērkonu dzirdēja pēc 3 sekundēm?': {
    en: { prompt: 'The speed of sound in air is 340 m/s. How far away (in m) did lightning strike if thunder was heard 3 seconds later?', hint: 'Use s = v · t.', explanation: 's = 340 m/s · 3 s = 1020 m.' },
    cs: { prompt: 'Rychlost zvuku ve vzduchu je 340 m/s. V jaké vzdálenosti (v m) udeřil blesk, pokud byl hrom slyšet za 3 sekundy?', hint: 'Použij s = v · t.', explanation: 's = 340 m/s · 3 s = 1020 m.' },
  },
  'Ķermeņa masa ir 5 kg. Kāds smaguma spēks (N) uz to darbojas? (g = 10 m/s²)': {
    en: { prompt: 'An object has a mass of 5 kg. What gravitational force (in N) acts on it? (g = 10 m/s²)', hint: 'Use F_g = m · g.', explanation: 'F_g = 5 kg · 10 m/s² = 50 N.' },
    cs: { prompt: 'Těleso má hmotnost 5 kg. Jaká tíhová síla (v N) na něj působí? (g = 10 m/s²)', hint: 'Použij F_g = m · g.', explanation: 'F_g = 5 kg · 10 m/s² = 50 N.' },
  },
  'Spēks 200 N darbojas uz 0,5 m² lielu virsmu. Kāds ir spiediens (Pa)?': {
    en: { prompt: 'A force of 200 N acts on an area of 0.5 m². What is the pressure (in Pa)?', hint: 'Use p = F / S.', explanation: 'p = 200 / 0.5 = 400 Pa.' },
    cs: { prompt: 'Síla 200 N působí na plochu 0,5 m². Jaký je tlak (v Pa)?', hint: 'Použij p = F / S.', explanation: 'p = 200 / 0,5 = 400 Pa.' },
  },
  'Pacēlājs paveic 6000 J darbu 20 sekundēs. Kāda ir tā jauda (W)?': {
    en: { prompt: 'A hoist does 6000 J of work in 20 seconds. What is its power (in W)?', hint: 'Use P = W / t (or N = A / t).', explanation: 'P = 6000 J / 20 s = 300 W.' },
    cs: { prompt: 'Zvedák vykoná práci 6000 J za 20 sekund. Jaký je jeho výkon (ve W)?', hint: 'Použij P = W / t.', explanation: 'P = 6000 J / 20 s = 300 W.' },
  },
  'Cik kJ siltuma vajag, lai 2 kg ūdens sasildītu par Δt = 5 °C? (c = 4200 J/(kg·K))': {
    en: { prompt: 'How much energy (in kJ) is needed to heat 2 kg of water by ΔT = 5 °C? (c = 4200 J/(kg·K))', hint: 'Use Q = c · m · ΔT, then convert Joules to kilojoules (/ 1000).', explanation: 'Q = 4200 · 2 · 5 = 42,000 J = 42 kJ.' },
    cs: { prompt: 'Kolik kJ tepla je potřeba k ohřátí 2 kg vody o Δt = 5 °C? (c = 4200 J/(kg·K))', hint: 'Použij Q = c · m · Δt a převeď jouly na kilojouly (/ 1000).', explanation: 'Q = 4200 · 2 · 5 = 42 000 J = 42 kJ.' },
  },
  'Rezistora pretestība ir 6 Ω, un tam pievadīts 12 V spriegums. Kāda strāva (A) tajā plūst?': {
    en: { prompt: 'A resistor of resistance 6 Ω has 12 V applied across it. What current (in A) flows through it?', hint: 'Ohm’s law: I = U / R.', explanation: 'I = 12 V / 6 Ω = 2 A.' },
    cs: { prompt: 'Rezistor má odpor 6 Ω a je připojen na napětí 12 V. Jaký proud (v A) jím protéká?', hint: 'Ohmův zákon: I = U / R.', explanation: 'I = 12 V / 6 Ω = 2 A.' },
  },
  'Divi rezistori R₁ = 4 Ω un R₂ = 6 Ω saslēgti virknē. Kāda ir kopējā pretestība (Ω)?': {
    en: { prompt: 'Two resistors R₁ = 4 Ω and R₂ = 6 Ω are connected in series. What is the total resistance (in Ω)?', hint: 'In series, resistances add: R = R₁ + R₂.', explanation: 'R = 4 Ω + 6 Ω = 10 Ω.' },
    cs: { prompt: 'Dva rezistory R₁ = 4 Ω a R₂ = 6 Ω jsou zapojeny v sérii. Jaký je celkový odpor (v Ω)?', hint: 'V sériovém zapojení se odpory sčítají: R = R₁ + R₂.', explanation: 'R = 4 Ω + 6 Ω = 10 Ω.' },
  },
  'Uz 0,5 m garu vadu magnētiskajā laukā (B = 0,4 T) ar strāvu I = 5 A perpendikulāri darbojas Ampera spēks. Cik liels tas ir (N)?': {
    en: { prompt: 'A 0.5 m wire carrying I = 5 A sits perpendicular to a B = 0.4 T magnetic field. What magnetic force (in N) acts on it?', hint: 'Use F = B · I · l (since sin 90° = 1).', explanation: 'F = 0.4 · 5 · 0.5 = 1 N.' },
    cs: { prompt: 'Na vodič délky 0,5 m s proudem I = 5 A kolmý k magnetickému poli (B = 0,4 T) působí magnetická síla. Jak je velká (v N)?', hint: 'Použij F = B · I · l (protože sin 90° = 1).', explanation: 'F = 0,4 · 5 · 0,5 = 1 N.' },
  },
  'Savācējlēcas fokusa attālums ir 0,25 m. Kāds ir lēcas optiskais stiprums (dioptrijās)?': {
    en: { prompt: 'A converging lens has focal length F = 0.25 m. What is its optical power (in diopters)?', hint: 'Optical power D = 1 / F.', explanation: 'D = 1 / 0.25 = 4 D.' },
    cs: { prompt: 'Spojná čočka má ohniskovou vzdálenost f = 0,25 m. Jaká je její optická mohutnost (v dioptriích)?', hint: 'Optická mohutnost φ = 1 / f.', explanation: 'φ = 1 / 0,25 = 4 D.' },
  },
  'Gaismas ātrums ir 300 000 km/s. Cik minūtēs gaisma no Saules sasniedz Zemi (150 000 000 km)? (noapaļo līdz veselam skaitlim)': {
    en: { prompt: 'The speed of light is 300,000 km/s. How many minutes does light take to reach Earth from the Sun (150,000,000 km)? (Round to nearest integer)', hint: 'Find t = s / v in seconds, then divide by 60.', explanation: 't = 150,000,000 / 300,000 = 500 s ≈ 8.33 min (nearest integer: 8).' },
    cs: { prompt: 'Rychlost světla je 300 000 km/s. Za kolik minut dorazí světlo ze Slunce na Zemi (150 000 000 km)? (Zaokrouhli na celé číslo)', hint: 'Vypočítej t = s / v v sekundách, pak vyděl 60.', explanation: 't = 150 000 000 / 300 000 = 500 s ≈ 8,33 min (celé číslo: 8).' },
  },
  'Auto paātrinās no miera ar a = 3 m/s² t = 4 s ilgi. Kāds ir beigu ātrums (m/s)?': {
    en: { prompt: 'A car accelerates uniformly from rest at a = 3 m/s² for t = 4 s. What is its final velocity (in m/s)?', hint: 'Use v = v₀ + a · t, where v₀ = 0.', explanation: 'v = 0 + 3 · 4 = 12 m/s.' },
    cs: { prompt: 'Auto zrychluje z klidu se zrychlením a = 3 m/s² po dobu t = 4 s. Jaká je konečná rychlost (v m/s)?', hint: 'Použij v = v₀ + a · t, kde v₀ = 0.', explanation: 'v = 0 + 3 · 4 = 12 m/s.' },
  },
  'Izotermiskā procesā gāzes tilpumu samazina 3 reizes. Cik reizes palielinās spiediens?': {
    en: { prompt: 'In an isothermal process, gas volume is reduced by a factor of 3. By what factor does pressure increase?', hint: 'Boyle’s law: p · V = const.', explanation: 'Since p · V = const, reducing V by 3× increases p by 3×.' },
    cs: { prompt: 'Při izotermickém ději se objem plynu zmenší 3krát. Kolikrát vzroste tlak?', hint: 'Boylův–Mariottův zákon: p · V = konst.', explanation: 'Protože p · V = konst., při 3násobném zmenšení objemu vzroste tlak 3krát.' },
  },
  'Svārsts veic 10 pilnas svārstības 20 sekundēs. Kāds ir svārstību periods (s)?': {
    en: { prompt: 'A pendulum completes 10 full oscillations in 20 seconds. What is the period T (in s)?', hint: 'Period T = t / N.', explanation: 'T = 20 s / 10 = 2 s.' },
    cs: { prompt: 'Kyvadlo vykoná 10 úplných kmitů za 20 sekund. Jaká je perioda T (v s)?', hint: 'Perioda T = t / N.', explanation: 'T = 20 s / 10 = 2 s.' },
  },
  'Cik liels elektriskais lādiņš (C) izplūst caur vadu 10 s laikā, ja strāvas stiprums ir 3 A?': {
    en: { prompt: 'How much electric charge (in C) flows through a wire in 10 s if the current is 3 A?', hint: 'Use q = I · t.', explanation: 'q = 3 A · 10 s = 30 C.' },
    cs: { prompt: 'Jaký elektrický náboj (v C) projde vodičem za 10 s při proudu 3 A?', hint: 'Použij q = I · t.', explanation: 'q = 3 A · 10 s = 30 C.' },
  },
  'Ķermenis ar masu 3 kg kustas ar ātrumu 6 m/s. Kāds ir tā impulss (kg·m/s)?': {
    en: { prompt: 'An object of mass 3 kg moves at 6 m/s. What is its momentum (in kg·m/s)?', hint: 'Use p = m · v.', explanation: 'p = 3 kg · 6 m/s = 18 kg·m/s.' },
    cs: { prompt: 'Těleso o hmotnosti 3 kg se pohybuje rychlostí 6 m/s. Jaká je jeho hybnost (v kg·m/s)?', hint: 'Použij p = m · v.', explanation: 'p = 3 kg · 6 m/s = 18 kg·m/s.' },
  },
  'Siltuma mašīna no sildītāja saņem 1000 J siltuma un dzesētājam atdod 600 J. Kāds ir lietderības koeficients (%)?': {
    en: { prompt: 'A heat engine absorbs 1000 J from the hot reservoir and exhausts 600 J to the cold reservoir. What is its efficiency (%)?', hint: 'η = ((Q₁ − Q₂) / Q₁) · 100%.', explanation: 'η = ((1000 − 600) / 1000) · 100% = 40%.' },
    cs: { prompt: 'Tepelný stroj přijme 1000 J tepla z ohřívače a odevzdá 600 J chladiči. Jaká je jeho účinnost (v %)?', hint: 'η = ((Q₁ − Q₂) / Q₁) · 100 %.', explanation: 'η = ((1000 − 600) / 1000) · 100 % = 40 %.' },
  },
  'Maiņstrāvas frekvence Eiropā ir 50 Hz. Kāds ir tās periods (ms)?': {
    en: { prompt: 'European AC mains frequency is 50 Hz. What is its period (in ms)?', hint: 'T = 1 / f in seconds; 1 s = 1000 ms.', explanation: 'T = 1 / 50 = 0.02 s = 20 ms.' },
    cs: { prompt: 'Frekvence střídavého proudu v Evropě je 50 Hz. Jaká je jeho perioda (v ms)?', hint: 'T = 1 / f v sekundách; 1 s = 1000 ms.', explanation: 'T = 1 / 50 = 0,02 s = 20 ms.' },
  },
  'Radioaktīvā izotopa pussabrukšanas periods ir 4 dienas. Cik % sākotnējo kodolu paliks pēc 8 dienām?': {
    en: { prompt: 'A radioactive isotope has a half-life of 4 days. What % of initial nuclei remain after 8 days?', hint: '8 days equals 2 half-lives: (1/2)².', explanation: 'After 1 half-life 50% remains; after 2 half-lives, 25% remains.' },
    cs: { prompt: 'Poločas rozpadu radioaktivního izotopu je 4 dny. Kolik % původních jader zůstane po 8 dnech?', hint: '8 dní odpovídá 2 poločasům rozpadu: (1/2)².', explanation: 'Po 1 poločasu zůstane 50 %, po 2 poločasech 25 %.' },
  },
  '[CE 9. kl.] Taisnstūra laukums ir 48 cm², bet viena mala ir par 2 cm garāka nekā otra. Cik cm gara ir īsākā mala?': {
    en: { prompt: '[Exam Grade 9] A rectangle has area 48 cm², and one side is 2 cm longer than the other. How long is the shorter side (in cm)?', hint: 'Let the shorter side be x and form x(x + 2) = 48. Check the Quadratic Formula in the Formula Sheet.', explanation: '1) x² + 2x − 48 = 0.\n2) D = 4 + 192 = 196, √D = 14.\n3) x₁ = (−2 + 14)/2 = 6 cm (valid positive root).' },
    cs: { prompt: '[Zkouška 9. tř.] Obsah obdélníku je 48 cm² a jedna strana je o 2 cm delší než druhá. Jak dlouhá je kratší strana (v cm)?', hint: 'Označ kratší stranu x a sestav x(x + 2) = 48. Podívej se do Přehledu vzorců na kvadratickou rovnici.', explanation: '1) x² + 2x − 48 = 0.\n2) D = 196, √D = 14.\n3) x₁ = 6 cm.' },
  },
  '[CE Vidusskola I] Aprēķini taisnleņķa trijstūra hipotenūzas garumu (cm), ja šaurais leņķis ir 30° un tā pretkatete ir 7 cm.': {
    en: { prompt: '[Exam High School I] Find the hypotenuse (in cm) of a right triangle if an acute angle is 30° and its opposite leg is 7 cm.', hint: 'Check Right-Triangle Trigonometry in the Formula Sheet (sin α = opposite / hypotenuse).', explanation: '1) sin 30° = 7 / c.\n2) 0.5 = 7 / c ⇒ c = 14 cm.' },
    cs: { prompt: '[Zkouška SŠ I] Vypočítej délku přepony pravoúhlého trojúhelníku (v cm), je-li ostrý úhel 30° a protilehlá odvěsna 7 cm.', hint: 'Podívej se do Přehledu vzorců na trigonometrii v pravoúhlém trojúhelníku.', explanation: '1) sin 30° = 7 / c.\n2) 0,5 = 7 / c ⇒ c = 14 cm.' },
  },
  '[CE Fizika I] Bumba brīvi krīt no miera stāvokļa 2 sekundes (g = 9,8 m/s²). Cik metrus tā nolido?': {
    en: { prompt: '[Exam Physics I] A ball falls freely from rest for 2 seconds (g = 9.8 m/s²). How many meters does it fall?', hint: 'Check Uniform Acceleration in the Formula Sheet: s = v₀·t + (a·t²)/2 with v₀ = 0 and a = g.', explanation: '1) v₀ = 0, a = 9.8 m/s², t = 2 s.\n2) s = 0.5 · 9.8 · 2² = 19.6 m.' },
    cs: { prompt: '[Zkouška Fyzika I] Míč padá volným pádem z klidu 2 sekundy (g = 9,8 m/s²). Kolik metrů urazí?', hint: 'Podívej se do Přehledu vzorců na rovnoměrně zrychlený pohyb: s = v₀·t + (a·t²)/2.', explanation: '1) v₀ = 0, a = 9,8 m/s², t = 2 s.\n2) s = 0,5 · 9,8 · 4 = 19,6 m.' },
  },
  '[CE Fizika II] Ideālai gāzei pievada 800 J siltuma, un gāze izplešoties paveic 300 J darbu. Par cik J pieaug gāzes iekšējā enerģija?': {
    en: { prompt: '[Exam Physics II] An ideal gas absorbs 800 J of heat and does 300 J of work while expanding. By how many J does its internal energy increase?', hint: 'Check the First Law of Thermodynamics in the Formula Sheet: Q = ΔU + A.', explanation: '1) Q = ΔU + A ⇒ ΔU = Q − A.\n2) ΔU = 800 − 300 = 500 J.' },
    cs: { prompt: '[Zkouška Fyzika II] Ideální plyn přijme 800 J tepla a při rozpínání vykoná práci 300 J. O kolik J vzroste jeho vnitřní energie?', hint: 'Podívej se do Přehledu vzorců na 1. termodynamický zákon: Q = ΔU + A.', explanation: '1) Q = ΔU + A ⇒ ΔU = Q − A.\n2) ΔU = 800 − 300 = 500 J.' },
  },
};

export function locGrade(gradeLevel, lang = getLang()) {
  const entry = GRADES[gradeLevel];
  if (!entry) return gradeLevel || 'Skola 2030';
  return entry[lang] || entry.en || gradeLevel;
}

export function locTopic(topic, lang = getLang()) {
  if (!topic) return { title: '', summary: '', gradeLevel: '' };
  const entry = TOPICS[topic.id]?.[lang];
  return {
    gradeLevel: locGrade(topic.gradeLevel, lang),
    title: entry?.title || topic.title || '',
    summary: entry?.summary || topic.summary || '',
  };
}

export function locExercise(ex, lang = getLang()) {
  if (!ex) return { prompt: '', hint: '', explanation: '' };
  const entry = EXERCISES[ex.prompt]?.[lang];
  return {
    prompt: entry?.prompt || ex.prompt || '',
    hint: entry?.hint || ex.hint || '',
    explanation: entry?.explanation || ex.explanation || '',
  };
}

export function locRecommendationReason(rec, lang = getLang()) {
  const title = locTopic(rec.topic, lang).title;
  const match = String(rec.reason || '').match(/(\d+)%/);
  if (match) {
    const pct = match[1];
    if (lang === 'lv') return `Precizitāte tematā «${title}» ir ${pct}%. Ieteicama mērķtiecīga atkārtošana.`;
    if (lang === 'cs') return `Úspěšnost v tématu „${title}“ je ${pct} %. Doporučujeme cílené opakování.`;
    return `Accuracy in ${title} is ${pct}%. Targeted review recommended.`;
  }
  if (lang === 'lv') return `Jauns temats apguvei: ${title}.`;
  if (lang === 'cs') return `Nové téma k procvičení: ${title}.`;
  return `New topic ready to explore: ${title}.`;
}

