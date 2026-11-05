const Tutor = {
  history: [],

  systemPrompt(lang) {
    return lang === "lv"
      ? `Tu esi Nova, Skola 2030 aģents Orbit Lab studijā. Palīdzi ar matemātiku un fiziku kompetenču pieejā: vispirms padoms un plāns, tad soļi, atbildi dod tikai kad skolēns lūdz. Tēmas: matemātikas valoda, stratēģijas, skaitļi, algebra, figūras/vektori, dati; fizika — gravitācija, svārstības, siltums, atoms, vektori un kustība. Metode no AI Math Tutor: Sokratiski jautājumi, simboliski soļi, pārbaude.`
      : `You are Nova, a Skola 2030 agent in Orbit Lab. Help with math and physics using competency-based coaching: hint and plan first, then steps, full answer only when asked. Topics: mathematical language, strategies, numbers, algebra, figures/vectors, data; physics — gravity, oscillations, heat, atom, vectors and motion. Method from AI Math Tutor: Socratic questions, symbolic steps, then a check.`;
  },

  localReply(message, lang) {
    const q = message.toLowerCase();
    const pack = (en, lv) => (lang === "lv" ? lv : en);
    const hit = EXAMPLES.find((ex) => {
      const t = ex[lang] || ex.en;
      return (
        q.includes(ex.id) ||
        q.includes(ex.module) ||
        t.title.toLowerCase().includes(q.slice(0, 18)) ||
        q.includes(t.title.toLowerCase().slice(0, 10))
      );
    });

    if (/\b(answer|atbild|solution|risināj|risinaj)\b/.test(q) && hit) {
      const t = hit[lang] || hit.en;
      return pack(
        `${t.title}\n${t.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n${t.formula}\nAnswer: ${hit.answer}`,
        `${t.title}\n${t.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n${t.formula}\nAtbilde: ${hit.answer}`
      );
    }

    if (hit) {
      const t = hit[lang] || hit.en;
      return pack(
        `Let's not jump to the number.\nHint: ${t.hint}\nPlan: ${t.steps[0]}\nAsk me for the full solution if you want the next steps.`,
        `Nepārlēksim uz skaitli.\nPadoms: ${t.hint}\nPlāns: ${t.steps[0]}\nJa vajag visus soļus, palūdz pilnu risinājumu.`
      );
    }

    if (/vektor|vector|kustīb|motion|displac/.test(q)) {
      return pack(
        "Vectors and motion is an integrated Skola 2030 topic.\n1) Sketch axes.\n2) Write components (x; y).\n3) Magnitude √(x²+y²), direction with tan⁻¹(y/x) and the quadrant.\n4) In physics the same object can be displacement, velocity, or force.\nTell me the two legs of your walk or the two forces.",
        "Vektori un kustība ir integrēts Skola 2030 temats.\n1) Uzzīmē asis.\n2) Komponentes (x; y).\n3) Modulis √(x²+y²), virziens ar tan⁻¹(y/x) un kvadrantu.\n4) Fizikā tas pats objekts var būt pārvietojums, ātrums vai spēks.\nIedod savus divus kātus vai spēkus."
      );
    }
    if (/sin|cos|trig|leņķ|lenk|angle/.test(q)) {
      return pack(
        "Sine = opposite/hypotenuse, cosine = adjacent/hypotenuse. For 30°–60°–90° remember 1 : √3 : 2. What angle and which side do you have?",
        "Sinuss = pretkatete/hipotenūza, kosinuss = piekatete/hipotenūza. 30°–60°–90° malas 1 : √3 : 2. Kāds leņķis un kura mala tev ir?"
      );
    }
    if (/varbūt|varbut|probab|kombinat/.test(q)) {
      return pack(
        "Probability: equally likely cases unless the task says otherwise. P = favourable / all. Combinatorics: is order important (permutations) or not (combinations)?",
        "Varbūtība: ja nav teikts citādi, iznākumi ir vienādi iespējami. P = labvēlīgie / visi. Kombinatorika: vai kārtība ir svarīga (permutācijas) vai nē (kombinācijas)?"
      );
    }
    if (/siltum|heat|kalor|q =/.test(q)) {
      return pack(
        "Heat model Q = mcΔT only if there is no melting/boiling and the specific heat is constant. Write m in kg, ΔT as a difference. What three numbers do you have?",
        "Siltuma modelis Q = mcΔT, ja nav kušanas/viršanas un c ir konstanta. m kilogramos, ΔT kā starpība. Kādi trīs skaitļi tev ir?"
      );
    }
    if (/brīv|free fall|gravit|kritien/.test(q)) {
      return pack(
        "Near Earth, without air: v = gt from rest, s = ½gt². g ≈ 9.8 m/s² (often 10 in school models). Are you asked for speed or distance?",
        "Pie Zemes, bez gaisa: no miera v = gt, s = ½gt². g ≈ 9,8 m/s² (skolā bieži 10). Tev jājautā ātrums vai ceļš?"
      );
    }
    if (/atvasin|deriv|integr/.test(q)) {
      return pack(
        "Math II: a derivative is a rate of change. Geometrically the slope of the tangent; physically often velocity if s(t) is distance. What function are you differentiating?",
        "Matemātika II: atvasinājums ir izmaiņas ātrums. Ģeometriski — pieskares slīpums; fizikāli bieži ātrums, ja s(t) ir ceļš. Kādu funkciju atvasini?"
      );
    }
    if (/hint|padom|help|palīg|ka dar|how do/.test(q)) {
      return pack(
        "Say the topic (vectors, line, fractions, sine, probability, gravity, waves, heat) or paste the task. I will give a plan, then steps, then the number — like AI Math Tutor.",
        "Nosauc tematu (vektori, taisne, daļas, sinuss, varbūtība, gravitācija, viļņi, siltums) vai ielīmē uzdevumu. Vispirms plāns, tad soļi, tad skaitlis — kā AI Math Tutor."
      );
    }
    return pack(
      "I coach Skola 2030 math and physics.\nTry: “hint for vectors”, “period of oscillation”, or “full solution for heating water”.\nIf you set an API key, I will also call a live model with this same step-by-step style.",
      "Es palīdzu Skola 2030 matemātikā un fizikā.\nPamēģini: «padoms par vektoriem», «svārstību periods» vai «pilns risinājums ūdens sildīšanai».\nJa iestatīsi API atslēgu, pievienošu arī dzīvo modeli ar to pašu soļu stilu."
    );
  },

  async reply(message, lang) {
    const url = localStorage.getItem("orbit.apiUrl") || "";
    const key = localStorage.getItem("orbit.apiKey") || "";
    const model = localStorage.getItem("orbit.apiModel") || "gpt-4o-mini";
    const local = this.localReply(message, lang);

    if (!url || !key) return local;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: this.systemPrompt(lang) },
            {
              role: "system",
              content:
                "Local curriculum coach already suggested:\n" +
                local +
                "\nBlend this with a short Socratic reply. Do not skip reasoning.",
            },
            { role: "user", content: message },
          ],
          temperature: 0.4,
        }),
      });
      if (!res.ok) return local;
      const data = await res.json();
      return data.choices?.[0]?.message?.content?.trim() || local;
    } catch {
      return local;
    }
  },
};
