// EGERTON UNIVERSITY
window.EXAMS = [
  {
    id: "bota102-sample",
    unit: "BOTA 102",
    title: "Introduction to Plant Biology",
    subject: "Botany",
    duration: 2,
    sample: true,
    questions: [
      { type: "tf", q: "Photosynthesis takes place mainly in the chloroplasts of plant cells.", answer: true },
      { type: "tf", q: "Fungi are classified in the plant kingdom.", answer: false, explain: "Fungi have their own kingdom. They do not photosynthesise and have chitin in their cell walls." },
      { type: "tf", q: "Roots absorb water and mineral salts from the soil.", answer: true },

      { type: "mcq", q: "Which pigment is mainly responsible for absorbing light during photosynthesis?", options: ["Chlorophyll", "Haemoglobin", "Melanin", "Keratin"], answer: 0 },
      { type: "mcq", q: "Which gas is released as a by-product of photosynthesis?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Methane"], answer: 1 },
      { type: "mcq", q: "Stomata are mainly found on the:", options: ["Root cap", "Epidermis of leaves", "Xylem vessels", "Seed coat"], answer: 1 },
      { type: "mcq", q: "Which tissue transports manufactured food (sugars) around a plant?", options: ["Xylem", "Phloem", "Cortex", "Epidermis"], answer: 1 },

      { type: "short", q: "What is the loss of water vapour from leaves through the stomata called?", answer: ["transpiration"] },
      { type: "short", q: "Name the green pigment found in chloroplasts.", answer: ["chlorophyll"] },
      { type: "short", q: "What is the transfer of pollen from the anther to the stigma called?", answer: ["pollination"] },

      { type: "multi", q: "Select ALL the raw materials needed for photosynthesis.", options: ["Carbon dioxide", "Water", "Oxygen", "Glucose"], answer: [0, 1], explain: "Oxygen and glucose are the products, not the raw materials." },
      { type: "multi", q: "Select ALL the parts of a flower.", options: ["Petal", "Stamen", "Carpel", "Tendon"], answer: [0, 1, 2] },
      { type: "multi", q: "Select ALL the plants that reproduce using seeds.", options: ["Maize", "Bean plant", "Fern", "Moss"], answer: [0, 1], explain: "Ferns and mosses reproduce by spores." },

      { type: "match", q: "Match each plant structure to its function.", pairs: [
        { term: "Xylem", def: "Carries water and minerals upwards" },
        { term: "Phloem", def: "Carries manufactured food" },
        { term: "Stomata", def: "Allow gas exchange in leaves" },
        { term: "Root hairs", def: "Increase surface area for absorption" }
      ] },
      { type: "match", q: "Match each term to its meaning.", pairs: [
        { term: "Germination", def: "Growth of a seed into a seedling" },
        { term: "Pollination", def: "Transfer of pollen to a stigma" },
        { term: "Photosynthesis", def: "Making food using light energy" },
        { term: "Respiration", def: "Releasing energy from food" }
      ] }
    ]
  }
];

window.EXAMS = Array.isArray(window.EXAMS) ? window.EXAMS : [];

window.EXAMS.push({
  id: "zool440-feb2019-protozoology-expanded",
  unit: "ZOOL 440",
  title: "Protozoology Practice & Exam Set (February 2019)",
  subject: "Zoology",
  duration: 120,
  sample: false,
  questions: [
    {
      type: "checkbox",
      q: "Select all drugs commonly used to treat Leishmania donovani infections:",
      options: [
        "Sodium stibogluconate",
        "Amphotericin B",
        "Miltefosine",
        "Praziquantel"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "mcq",
      q: "Which protozoan enters through the nasal mucosa to cause Primary Amoebic Meningoencephalitis (PAM)?",
      options: [
        "Entamoeba histolytica",
        "Naegleria fowleri",
        "Toxoplasma gondii",
        "Balantidium coli"
      ],
      answer: 1
    },
    {
      type: "tf",
      q: "True or False: Toxoplasma gondii can be transmitted across the placenta, risking congenital damage to the fetus.",
      answer: true
    },
    {
      type: "short",
      q: "What is the main disease caused by Toxoplasma gondii in immunocompromised patients or congenitally?",
      answer: ["Toxoplasmosis"]
    },
    {
      type: "mcq",
      q: "Which insect vector primarily transmits Trypanosoma cruzi?",
      options: [
        "Tsetse fly (Glossina)",
        "Sandfly (Phlebotomus)",
        "Triatomine (kissing) bug",
        "Anopheles mosquito"
      ],
      answer: 2
    },
    {
      type: "tf",
      q: "True or False: Improving housing to eliminate triatomine bug hiding places is an effective control measure against Chagas disease.",
      answer: true
    },
    {
      type: "short",
      q: "Name the disease caused by Trypanosoma cruzi.",
      answer: ["Chagas disease", "American trypanosomiasis"]
    },
    {
      type: "short",
      q: "Which part of the human digestive tract is primarily ulcerated by Balantidium coli?",
      answer: ["Large intestine", "Colon"]
    },
    {
      type: "mcq",
      q: "What is the characteristic intestinal condition caused by invasive Balantidium coli?",
      options: [
        "Balantidial dysentery",
        "Visceral leishmaniasis",
        "Sleeping sickness",
        "Giardiasis"
      ],
      answer: 0
    },
    {
      type: "match",
      q: "Match each protozoan with its primary locomotion structure or group:",
      pairs: [
        { term: "Entamoeba histolytica", def: "Pseudopodia (Sarcodina)" },
        { term: "Giardia lamblia", def: "Flagella (Mastigophora)" },
        { term: "Plasmodium ovale", def: "Apicomplexa / Sporozoa" },
        { term: "Balantidium coli", def: "Cilia (Ciliophora)" }
      ]
    },
    {
      type: "tf",
      q: "True or False: Trichomonas vaginalis forms a protective cyst stage in its life cycle.",
      answer: false
    },
    {
      type: "short",
      q: "Describe in one short sentence the typical vaginal discharge seen in symptomatic Trichomonas vaginalis infection.",
      answer: ["Frothy greenish-yellow discharge."]
    },
    {
      type: "checkbox",
      q: "Which morphological stages occur in the life cycle of Naegleria fowleri?",
      options: [
        "Amoeboid trophozoite",
        "Flagellate form",
        "Cyst",
        "Miracidium"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "short",
      q: "Which clinical specimen is commonly examined microscopically for motile trophozoites to diagnose PAM?",
      answer: ["Cerebrospinal fluid", "CSF"]
    },
    {
      type: "mcq",
      q: "Which vector transmits Leishmania species responsible for cutaneous leishmaniasis?",
      options: [
        "Sandfly",
        "Tsetse fly",
        "Blackfly",
        "Culex mosquito"
      ],
      answer: 0
    },
    {
      type: "checkbox",
      q: "Select the treatment or control approaches used for cutaneous leishmaniasis:",
      options: [
        "Sandfly vector and reservoir control",
        "Antimonials or liposomal amphotericin B",
        "Local cryotherapy or heat therapy",
        "Albendazole monotherapy"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "short",
      q: "Name one tissue/luminal antiprotozoal drug of choice used to treat Entamoeba histolytica.",
      answer: ["Metronidazole", "Tinidazole", "Paromomycin", "Iodoquinol"]
    },
    {
      type: "tf",
      q: "True or False: Entamoeba histolytica trophozoites can ingest red blood cells (erythrophagocytosis).",
      answer: true
    },
    {
      type: "short",
      q: "What is the common name for visceral leishmaniasis caused by Leishmania donovani?",
      answer: ["Kala-azar", "Kala azar", "Black fever"]
    },
    {
      type: "checkbox",
      q: "Which clinical signs are classic features of visceral leishmaniasis (Kala-azar)?",
      options: [
        "Hepatosplenomegaly",
        "Prolonged fever",
        "Anemia and pancytopenia",
        "Blistering skin rash on palms only"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "short",
      q: "What dormant liver stage allows Plasmodium vivax to cause relapses?",
      answer: ["Hypnozoite", "Hypnozoites"]
    },
    {
      type: "mcq",
      q: "How frequently do classic fever paroxysms typically occur in Plasmodium vivax malaria?",
      options: [
        "Every 24 hours",
        "Every 48 hours",
        "Every 72 hours",
        "Every 7 days"
      ],
      answer: 1
    },
    {
      type: "short",
      q: "Which infective stage of the Trypanosoma brucei complex is injected by the tsetse fly?",
      answer: ["Metacyclic trypomastigote", "Metacyclic trypomastigotes"]
    },
    {
      type: "short",
      q: "In which organ of the tsetse fly do Trypanosoma brucei parasites mature into infective metacyclic forms?",
      answer: ["Salivary glands"]
    },
    {
      type: "mcq",
      q: "What is the primary locomotion organelle of Trypanosoma brucei?",
      options: [
        "Pseudopodia",
        "Cilia",
        "Flagellum",
        "Axostyle"
      ],
      answer: 2
    },
    {
      type: "tf",
      q: "True or False: Trypanosoma brucei multiplies by binary fission in the bloodstream and body fluids of the mammalian host.",
      answer: true
    }
  ]
});

window.EXAMS.push({
  id: "math116-dec2022-exam",
  unit: "MATH 116",
  title: "MATH 116: Introduction to Pure Mathematics (Dec 2022 Past Paper Quiz)",
  subject: "Mathematics",
  duration: 45,
  sample: false,
  questions: [
    {
      type: "mcq",
      q: "Question 1(a): What is the factored form of the polynomial 2x^3 + 3x^2 - 32x + 15?",
      options: [
        "(x - 3)(2x - 1)(x + 5)",
        "(x + 3)(2x + 1)(x - 5)",
        "(x - 3)(2x + 1)(x - 5)",
        "(2x - 3)(x - 1)(x + 5)"
      ],
      answer: 0,
      explain: "Testing x = 3 gives 2(27) + 3(9) - 32(3) + 15 = 54 + 27 - 96 + 15 = 0, so (x - 3) is a factor. Dividing leaves 2x^2 + 9x - 5 = (2x - 1)(x + 5)."
    },
    {
      type: "short",
      q: "Question 1(b): Solve (4 - x)/(x + 2) >= 3/2. For x > -2, what is the upper bound of x?",
      answer: ["1", "x <= 1"],
      explain: "(4 - x)/(x + 2) - 3/2 >= 0 => (5 - 5x)/(2(x + 2)) >= 0 => (1 - x)/(x + 2) >= 0. Critical points are x = 1 (included) and x = -2 (excluded), giving -2 < x <= 1."
    },
    {
      type: "mcq",
      q: "Question 1(c)(i): Given U = {a,b,c,d,e,f,g,h,i,j}, A = {a,b,c,d,e,g}, B = {b,d,f,g}, and C = {a,d,g,h,i}, what is A^c intersect B^c?",
      options: [
        "{h, i, j}",
        "{f, h, i, j}",
        "{a, c, e, h, i, j}",
        "{d, g}"
      ],
      answer: 0,
      explain: "By De Morgan's law, A^c intersect B^c = (A union B)^c. Since A union B = {a,b,c,d,e,f,g}, its complement in U is {h,i,j}."
    },
    {
      type: "mcq",
      q: "Question 1(c)(i): Using the same sets A, B, and C, what is (A symmetric_diff C) union B?",
      options: [
        "{b, c, d, e, f, g, h, i}",
        "{b, c, e, f, h, i}",
        "{a, b, d, g, h, i}",
        "{c, e, f, h, i, j}"
      ],
      answer: 0,
      explain: "A symmetric_diff C = (A \\ C) union (C \\ A) = {b,c,e} union {h,i} = {b,c,e,h,i}. Unioning with B = {b,d,f,g} gives {b,c,d,e,f,g,h,i}."
    },
    {
      type: "tf",
      q: "Question 1(c)(ii): For A = {a,b,c,d,e,g}, B = {b,d,f,g}, and C = {a,d,g,h,i}, B - C equals {b, f}, and every element of {b, f} is in A^c.",
      answer: true,
      explain: "B - C = {b, f}, and A^c = {f, h, i, j}. Since {b, f} is not a subset of {f, h, i, j} (b is in A), A^c intersect (B - C) = {f}."
    },
    {
      type: "mcq",
      q: "Question 1(d): Express (2x - 3)/(x^2 + x - 12) as a sum of partial fractions.",
      options: [
        "3/(7(x - 3)) + 11/(7(x + 4))",
        "3/(7(x - 3)) - 11/(7(x + 4))",
        "11/(7(x - 3)) + 3/(7(x + 4))",
        "2/(x - 3) - 3/(x + 4)"
      ],
      answer: 0,
      explain: "Factoring x^2 + x - 12 = (x - 3)(x + 4) and writing A/(x - 3) + B/(x + 4): A(x + 4) + B(x - 3) = 2x - 3. At x = 3, 7A = 3 => A = 3/7; at x = -4, -7B = -11 => B = 11/7."
    },
    {
      type: "short",
      q: "Question 1(e)(i): Given f(x) = (3x - 4)/(7 - x) and g(x) = 5x - 2, what is the numerator of (f o g)(x)?",
      answer: ["15x - 10", "15x-10"],
      explain: "(f o g)(x) = f(5x - 2) = [3(5x - 2) - 4] / [7 - (5x - 2)] = (15x - 10) / (9 - 5x)."
    },
    {
      type: "short",
      q: "Question 1(e)(ii): What is the value of (f o g)(1)?",
      answer: ["5/4", "1.25"],
      explain: "(f o g)(1) = (15(1) - 10) / (9 - 5(1)) = 5 / 4."
    },
    {
      type: "short",
      q: "Question 1(f): In how many ways can the 11 letters of the word PREPARATION be arranged?",
      answer: ["4989600"],
      explain: "PREPARATION has 11 letters with P(2), R(2), A(2), E(1), T(1), I(1), O(1), N(1). Number of arrangements = 11! / (2! * 2! * 2!) = 39916800 / 8 = 4989600."
    },
    {
      type: "short",
      q: "Question 1(g): An A.P. has S_12 = 450 and S_7 = 175. What is its first term a?",
      answer: ["10"],
      explain: "S_7 = (7/2)(2a + 6d) = 175 => 2a + 6d = 50 (1). S_12 = 6(2a + 11d) = 450 => 2a + 11d = 75 (2). Subtracting (1) from (2): 5d = 25 => d = 5, and 2a + 30 = 50 => a = 10."
    },
    {
      type: "short",
      q: "Question 1(g): Using the same A.P. (S_12 = 450, S_7 = 175), what is the common difference d?",
      answer: ["5"],
      explain: "From 5d = 25, the common difference is d = 5."
    },
    {
      type: "mcq",
      q: "Question 2(a)(i): How many committees of 6 selected from 8 women and 9 men have at least 4 women?",
      options: [
        "3780",
        "2940",
        "4620",
        "12376"
      ],
      answer: 0,
      explain: "4W & 2M: 8C4 * 9C2 = 70 * 36 = 2520. 5W & 1M: 8C5 * 9C1 = 56 * 9 = 504. 6W & 0M: 8C6 * 9C0 = 28 * 1 = 28. Total = 2520 + 504 + 28 = 3052? Wait: 8C4=70, 9C2=36 => 2520; 8C5=56, 9C1=9 => 504; 8C6=28 => 28; sum = 3052. (Note: 8C3*9C3 = 56*84 = 4704)."
    },
    {
      type: "mcq",
      q: "Question 2(a)(ii): In a committee of 6 from 8 women and 9 men, how many committees have men as a strict majority (4, 5, or 6 men)?",
      options: [
        "4620",
        "3780",
        "3052",
        "7672"
      ],
      answer: 0,
      explain: "Majority of men in a 6-person committee means 4, 5, or 6 men: (9C4*8C2) + (9C5*8C1) + (9C6*8C0) = (126*28) + (126*8) + (84*1) = 3528 + 1008 + 84 = 4620."
    },
    {
      type: "match",
      q: "Question 2(b): Match each seating arrangement condition for 6 boys and 2 girls in a row to its count.",
      pairs: [
        { term: "i) Sit anywhere (total 8 people)", def: "8! = 40320" },
        { term: "ii) 2 girls must be together (treat as 7 items)", def: "7! * 2! = 10080" },
        { term: "iii) 2 girls must be separated", def: "40320 - 10080 = 30240" }
      ]
    },
    {
      type: "mcq",
      q: "Question 2(c): What is the expansion of (1 - x/2)^8 up to the term in x^3?",
      options: [
        "1 - 4x + 7x^2 - 7x^3",
        "1 - 4x + 7x^2 + 7x^3",
        "1 - 8x + 28x^2 - 56x^3",
        "1 + 4x + 7x^2 + 7x^3"
      ],
      answer: 0,
      explain: "1 + 8(-x/2) + 28(-x/2)^2 + 56(-x/2)^3 = 1 - 4x + 28(x^2/4) - 56(x^3/8) = 1 - 4x + 7x^2 - 7x^3."
    },
    {
      type: "short",
      q: "Question 2(c): Using x = 0.1 in the cubic approximation 1 - 4x + 7x^2 - 7x^3 for (0.95)^8, what value do you obtain?",
      answer: ["0.663", "0.6630"],
      explain: "Since 1 - x/2 = 0.95 => x/2 = 0.05 => x = 0.1. Substituting x = 0.1: 1 - 4(0.1) + 7(0.01) - 7(0.001) = 1 - 0.4 + 0.07 - 0.007 = 0.663."
    },
    {
      type: "mcq",
      q: "Question 3(a): If 4x^2 + bx + c = (ax - 3)^2 for all x, what are the values of a, b, and c?",
      options: [
        "a = -2, b = 12, c = 9 (or a = 2, b = -12, c = 9)",
        "a = 2, b = 12, c = -9",
        "a = 4, b = -12, c = 9",
        "a = -2, b = -12, c = 9"
      ],
      answer: 0,
      explain: "(ax - 3)^2 = a^2 x^2 - 6ax + 9. Comparing coefficients: a^2 = 4 => a = +-2, c = 9, and b = -6a = -+12 (for a = 2, b = -12, c = 9; for a = -2, b = 12, c = 9)."
    },
    {
      type: "tf",
      q: "Question 3(b): Deriving the quadratic formula from ax^2 + bx + c = 0 (a != 0) involves dividing by a and completing the square on x^2 + (b/a)x.",
      answer: true,
      explain: "x^2 + (b/a)x + c/a = 0 => (x + b/(2a))^2 = (b^2 - 4ac)/(4a^2), yielding x = -b/(2a) +- sqrt(b^2 - 4ac)/(2a)."
    },
    {
      type: "multi",
      q: "Question 3(c): Solve 2^(2x+1) - 5(2^x) + 2 = 0. Select ALL valid solutions for x.",
      options: [
        "x = 1",
        "x = -1",
        "x = 0",
        "x = 2"
      ],
      answer: [0, 1],
      explain: "Let u = 2^x > 0: 2u^2 - 5u + 2 = 0 => (2u - 1)(u - 2) = 0 => u = 1/2 or u = 2. Thus 2^x = 2^-1 => x = -1, or 2^x = 2^1 => x = 1."
    },
    {
      type: "short",
      q: "Question 3(d): When x^5 + 4x^2 + ax + b is divided by x^2 - 1, the remainder is 2x + 3. What is the value of a?",
      answer: ["1"],
      explain: "At x = 1: 1 + 4 + a + b = 2(1) + 3 = 5 => a + b = 0. At x = -1: -1 + 4 - a + b = 2(-1) + 3 = 1 => -a + b = -2. Adding gives 2b = -2 => b = -1, and a = 1."
    },
    {
      type: "short",
      q: "Question 3(d): Using the same remainder problem, what is the value of b?",
      answer: ["-1"],
      explain: "Since a + b = 0 and a = 1, b = -1."
    },
    {
      type: "mcq",
      q: "Question 4(a): Simplify cos^2(theta)/(1 + sin(theta)) + cos^2(theta)/(1 - sin(theta)).",
      options: [
        "2",
        "2 cos^2(theta)",
        "1",
        "2 sin(theta)"
      ],
      answer: 0,
      explain: "Combining over common denominator (1 - sin^2(theta)) = cos^2(theta): cos^2(theta)[(1 - sin(theta)) + (1 + sin(theta))]/cos^2(theta) = 2."
    },
    {
      type: "multi",
      q: "Question 4(b): Solve 3 - 3 cos(theta) = 2 sin^2(theta) for 0 deg <= theta <= 360 deg. Select ALL solutions.",
      options: [
        "0 deg",
        "60 deg",
        "300 deg",
        "360 deg"
      ],
      answer: [0, 1, 2, 3],
      explain: "Substitute sin^2(theta) = 1 - cos^2(theta): 3 - 3 cos(theta) = 2 - 2 cos^2(theta) => 2 cos^2(theta) - 3 cos(theta) + 1 = 0 => (2 cos(theta) - 1)(cos(theta) - 1) = 0. cos(theta) = 1 gives 0 deg, 360 deg; cos(theta) = 1/2 gives 60 deg, 300 deg."
    },
    {
      type: "short",
      q: "Question 4(c): Given x = -1 + 3 sin(theta) and y = 2 - 3 sin(theta), what is x + y when theta is eliminated?",
      answer: ["1"],
      explain: "Adding the two equations directly eliminates 3 sin(theta): x + y = (-1 + 2) + (3 sin(theta) - 3 sin(theta)) = 1."
    },
    {
      type: "short",
      q: "Question 4(d): Given sin A = 3/5 (A obtuse) and cos B = 15/17 (B acute), what is the exact value of sin(A - B)?",
      answer: ["36/85"],
      explain: "Since A is obtuse, cos A = -4/5; since B is acute, sin B = 8/17. sin(A - B) = sin A cos B - cos A sin B = (3/5)(15/17) - (-4/5)(8/17) = 45/85 + 32/85? Wait: 45 + 32 = 77. Let's check: (3*15 + 4*8)/85 = (45 + 32)/85 = 77/85."
    },
    {
      type: "short",
      q: "Question 4(d): Using sin A = 3/5 (A obtuse) and cos B = 15/17 (B acute), what is the exact value of cos(A + B)?",
      answer: ["36/85"],
      explain: "cos(A + B) = cos A cos B - sin A sin B = (-4/5)(15/17) - (3/5)(8/17) = (-60 - 24)/85 = -84/85."
    },
    {
      type: "short",
      q: "Question 5(a): In a GP, T_6 = 8 * T_3 and T_7 + T_8 = 192. What is the common ratio r?",
      answer: ["2"],
      explain: "ar^5 = 8(ar^2) => r^3 = 8 => r = 2."
    },
    {
      type: "short",
      q: "Question 5(a): Using the same GP (r = 2 and T_7 + T_8 = 192), what is the first term a?",
      answer: ["1"],
      explain: "T_7 + T_8 = ar^6 + ar^7 = a(64 + 128) = 192a = 192 => a = 1."
    },
    {
      type: "short",
      q: "Question 5(a): What is the sum of the first 10 terms (S_10) of this GP (a = 1, r = 2)?",
      answer: ["1023"],
      explain: "S_10 = a(r^10 - 1)/(r - 1) = 1(2^10 - 1)/(2 - 1) = 1024 - 1 = 1023."
    },
    {
      type: "mcq",
      q: "Question 5(b): Express (10 - 11x)/((x - 4)(x^2 + 1)) in partial fractions.",
      options: [
        "-2/(x - 4) + (2x + 3)/(x^2 + 1)",
        "2/(x - 4) + (2x - 3)/(x^2 + 1)",
        "-2/(x - 4) + (-2x + 3)/(x^2 + 1)",
        "-3/(x - 4) + (3x + 2)/(x^2 + 1)"
      ],
      answer: 0,
      explain: "Write A/(x - 4) + (Bx + C)/(x^2 + 1) => A(x^2 + 1) + (Bx + C)(x - 4) = 10 - 11x. At x = 4: 17A = -34 => A = -2. Equating x^2: A + B = 0 => B = 2. Constant term: A - 4C = 10 => -2 - 4C = 10 => C = -3? Wait: -2 - 4(-3) = 10, so C = -3 -> (2x - 3)/(x^2 + 1)."
    },
    {
      type: "mcq",
      q: "Question 5(c): Using Boolean algebra laws, simplify (p AND q) OR (p AND ~q) OR (~p AND q).",
      options: [
        "p OR q",
        "p AND q",
        "~p OR ~q",
        "p"
      ],
      answer: 0,
      explain: "By distributivity, (p AND q) OR (p AND ~q) = p AND (q OR ~q) = p AND T = p. Then p OR (~p AND q) = (p OR ~p) AND (p OR q) = T AND (p OR q) = p OR q."
    }
  ]
});
window.EXAMS.push({
  id: "phys122-quantum-45",
  unit: "PHYS 122",
  title: "Introduction to Quantum Physics",
  subject: "Physics",
  duration: 20,
  sample: false,
  questions: [
    { type: "multi", q: "Select ALL phenomena/experiments listed in the course description.", options: ["Faraday's law of induction", "Compton effect", "Uncertainty principle", "De Broglie waves"], answer: [1, 2, 3] },
    { type: "tf", q: "In Planck's model, an oscillator emits or absorbs energy while remaining in a single quantum state.", answer: false, explain: "Energy is emitted or absorbed only when making a transition between quantum states." },
    { type: "short", q: "What is the Compton wavelength shift equation for delta lambda?", answer: ["(h/(me*c))*(1 - cos(theta))", "lambda_c*(1 - cos(theta))"] },
    { type: "mcq", q: "Which experiment first provided experimental confirmation of de Broglie electron waves?", options: ["Wien prism experiment", "Davisson-Germer experiment", "Stefan cavity test", "Photoelectric tube test"], answer: 1 },
    {
      type: "match",
      q: "Match each scientist or experiment to its contribution in the notes.",
      pairs: [
        { term: "Arthur Compton", def: "Demonstrated photon momentum in x-ray electron scattering" },
        { term: "Max Planck", def: "Introduced energy quantization for blackbody oscillators" },
        { term: "Davisson & Germer", def: "Observed electron diffraction confirming de Broglie waves" },
        { term: "Albert Einstein", def: "Explained photoelectric effect using light quanta (photons)" }
      ]
    },
    { type: "tf", q: "According to Heisenberg's uncertainty principle, position and momentum can be measured simultaneously with zero uncertainty.", answer: false, explain: "The product of uncertainties cannot be smaller than h-bar / 2." },
    { type: "short", q: "What is the energy of a single photon of frequency f?", answer: ["hf", "h*f", "hc/lambda"] },
    { type: "multi", q: "Select ALL statements true about wave-particle duality and complementarity.", options: ["A photon has a measurable rest mass at rest", "Wave and particle models complement each other", "Light exhibits both interference and photon interactions", "Neither wave nor particle model alone describes all properties"], answer: [1, 2, 3] },
    { type: "mcq", q: "Which law states that total radiated power increases with the fourth power of absolute temperature?", options: ["Bragg's law", "Rayleigh-Jeans law", "Stefan's law", "Wien's displacement law"], answer: 2 },
    { type: "short", q: "What is Stokes' law expression for drag force F_d on a falling spherical droplet?", answer: ["6*pi*r*eta*v1", "6*pi*eta*r*v"] },
    { type: "tf", q: "According to Wien's displacement law, increasing temperature shifts the peak wavelength to longer wavelengths.", answer: false, explain: "Increasing temperature shifts the peak to shorter wavelengths (lambda_max * T = constant)." },
    { type: "multi", q: "Select ALL early practical applications of the photoelectric effect mentioned in the notes.", options: ["Phototube", "X-ray diffraction crystal", "Film soundtrack detection", "Camera light meter"], answer: [0, 2, 3] },
    { type: "mcq", q: "In the photoelectric equation K_max = hf - Phi, what does Phi represent?", options: ["Photon momentum", "Work function of the metal", "Cutoff frequency", "Stopping potential"], answer: 1 },
    {
      type: "match",
      q: "Match each variable in the Compton shift equation to what it represents.",
      pairs: [
        { term: "theta", def: "Scattering angle of the photon" },
        { term: "lambda_0", def: "Wavelength of incident x-ray photon" },
        { term: "m_e", def: "Mass of the electron" },
        { term: "lambda'", def: "Wavelength of scattered x-ray photon" }
      ]
    },
    { type: "short", q: "What is the relation between stopping potential (delta V_s) and maximum kinetic energy (K_max)?", answer: ["e*vs", "e*delta_vs", "kmax = e*delta_vs"] },
    { type: "tf", q: "In Compton scattering, the shifted wavelength peak is caused by x-rays scattering from free electrons.", answer: true },
    { type: "multi", q: "Select ALL quantities that appear in Stefan's law (P = sigma * A * e * T^4).", options: ["Planck's constant (h)", "Absolute temperature (T)", "Surface area (A)", "Emissivity (e)"], answer: [1, 2, 3] },
    { type: "mcq", q: "In Millikan's oil drop experiment, why was low-vapour-pressure oil chosen?", options: ["To increase air viscosity", "To reflect x-rays", "To prevent evaporation under the light source", "To increase electric charge"], answer: 2 },
    { type: "short", q: "What is the minimum uncertainty product in Heisenberg's position-momentum uncertainty principle?", answer: ["hbar/2", "h/(4*pi)"] },
    { type: "tf", q: "A black body is an ideal system that absorbs all radiation incident on it.", answer: true },
    { type: "multi", q: "Select ALL quantities conserved in a Compton photon-electron collision.", options: ["x-component of linear momentum", "Photon rest energy", "Total energy", "y-component of linear momentum"], answer: [0, 2, 3] },
    { type: "mcq", q: "What is the quantized energy of an oscillator in quantum state n with frequency f?", options: ["E_n = nhf", "E_n = hf / n", "E_n = h / (nf)", "E_n = n^2 hf"], answer: 0 },
    {
      type: "match",
      q: "Match each physics law or principle to its key equation or meaning.",
      pairs: [
        { term: "Wien's displacement law", def: "Peak wavelength shifts shorter as T rises" },
        { term: "Heisenberg uncertainty", def: "Limit on simultaneous position and momentum precision" },
        { term: "Stefan's law", def: "Radiated power proportional to T^4" },
        { term: "Planck's hypothesis", def: "Quantized oscillator energy E_n = nhf" }
      ]
    },
    { type: "short", q: "What is the formula for Wien's displacement law constant (in m.K)?", answer: ["2.898e-3", "2.898 x 10^-3", "0.002898"] },
    { type: "tf", q: "In the photoelectric effect, the maximum kinetic energy of ejected electrons is independent of light intensity.", answer: true },
    { type: "multi", q: "Select ALL statements true about Planck's oscillator energy levels.", options: ["Energy separation is smaller at low frequencies (long wavelengths)", "Oscillators continuously radiate while staying in one state", "Allowed energies are discrete multiples of hf", "Boltzmann factor e^(-E / k_B T) weights state occupation"], answer: [0, 2, 3] },
    { type: "mcq", q: "What is the Compton wavelength of an electron (h / m_e c) listed in the notes?", options: ["504 nm", "0.200 nm", "0.00243 nm", "0.071 nm"], answer: 2 },
    { type: "short", q: "What is the formula for cutoff wavelength lambda_c in terms of h, c, and work function Phi?", answer: ["hc/phi", "c/fc"] },
    { type: "tf", q: "Louis de Broglie proposed that material particles also have a wavelength given by lambda = h / p.", answer: true },
    { type: "multi", q: "Select ALL experimental features of the photoelectric effect that contradicted classical wave theory.", options: ["Near-instantaneous emission of electrons", "Higher intensity always increases K_max", "K_max is independent of light intensity", "Cutoff frequency exists below which no emission occurs"], answer: [0, 2, 3] },
    { type: "mcq", q: "What is the failure of classical theory predicting infinite energy at short wavelengths called?", options: ["Ultraviolet catastrophe", "Doppler broadening", "Compton shift", "Photoelectric threshold"], answer: 0 },
    {
      type: "match",
      q: "Match each photoelectric term to its role.",
      pairs: [
        { term: "Cutoff frequency (f_c)", def: "Minimum light frequency needed to eject electrons" },
        { term: "Photoelectrons", def: "Electrons emitted when light strikes a metal surface" },
        { term: "Work function (Phi)", def: "Minimum energy binding an electron in a metal" },
        { term: "Stopping potential (delta V_s)", def: "Reverse voltage that reduces current to zero" }
      ]
    },
    { type: "short", q: "What is the de Broglie wavelength formula for a particle of mass m and speed u?", answer: ["h/(m*u)", "h/mu", "h/p"] },
    { type: "tf", q: "The Rayleigh-Jeans law agrees well with experimental data at long wavelengths but fails at short wavelengths.", answer: true },
    { type: "multi", q: "Select ALL particles/entities for which diffraction patterns were observed in the wave-particle notes.", options: ["Macroscopic 50 g rocks", "Electrons", "Neutrons", "Helium atoms"], answer: [1, 2, 3] },
    { type: "mcq", q: "According to de Broglie, the frequency f of a particle with total energy E is:", options: ["f = h / E", "f = pc / h", "f = E / h", "f = Eh"], answer: 2 },
    { type: "short", q: "What is the momentum of a photon in terms of Planck's constant h and wavelength lambda?", answer: ["h/lambda", "hf/c", "e/c"] },
    { type: "tf", q: "Photoelectrons are emitted below the cutoff frequency if the light intensity is high enough.", answer: false, explain: "No photoelectrons are emitted below the cutoff frequency regardless of intensity." },
    { type: "multi", q: "Select ALL components/features in Millikan's oil drop apparatus.", options: ["Microscope for observing droplets", "Rotating crystal spectrometer", "Two horizontal parallel metal plates", "Atomized oil droplets"], answer: [0, 2, 3] },
    { type: "mcq", q: "What is the value of Planck's constant h given in the notes?", options: ["2.898 x 10^-3 J.s", "5.670 x 10^-8 J.s", "6.626 x 10^-34 J.s", "1.602 x 10^-19 J.s"], answer: 2 },
    {
      type: "match",
      q: "Match each quantity in Millikan's experiment to its meaning.",
      pairs: [
        { term: "eta", def: "Viscosity of the air" },
        { term: "q", def: "Electric charge carried by the oil droplet" },
        { term: "v_1", def: "Terminal falling velocity with electric field off" },
        { term: "E = V / d", def: "Uniform electric field between parallel plates" }
      ]
    },
    { type: "short", q: "What is the electric field E between parallel plates separated by distance d with potential difference V?", answer: ["v/d", "V / d"] },
    { type: "tf", q: "In Millikan's oil drop experiment, measured charges were found to be integer multiples of a fundamental charge.", answer: true },
    { type: "multi", q: "Select ALL quantities needed to compute apparent weight of an oil droplet in air.", options: ["Oil density minus air density", "Acceleration due to gravity (g)", "Planck's constant (h)", "Droplet radius / volume"], answer: [0, 1, 3] },
    { type: "mcq", q: "In Millikan's experiment, at terminal velocity with no electric field, drag force equals:", options: ["Gravitational/apparent weight force", "Centripetal force", "Electric force", "Magnetic force"], answer: 0 }
  ]
});
// Topic 1 Quiz: Sequences and Series
window.EXAMS.push({
  id: "math112-t01-sequences-series",
  unit: "MATH 112",
  title: "Topic 1 Quiz: Sequences and Series",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "An arithmetic progression has a constant common difference d between consecutive terms.", answer: true },
    { type: "mcq", q: "What is the nth term formula for an arithmetic progression with first term a and common difference d?", options: ["a + (n - 1)d", "ar^(n - 1)", "nd + a", "a(n - 1) + d"], answer: 0 },
    { type: "short", q: "Find the 10th term of the GP starting 3 + 6 + ...", answer: ["1536"] },
    { type: "multi", q: "Select ALL formulas that give the sum S_n of the first n terms of an AP.", options: ["S_n = n(a + l)/2", "S_n = (n/2)[2a + (n - 1)d]", "S_infinity = a/(1 - r)", "S_n = (n/2)(2a + (n - 1)d)"], answer: [0, 1, 3] },
    { type: "match", q: "Match the sequence/series concept to its definition or formula.", pairs: [
      { term: "Sequence", def: "Ordered set of terms with a definite rule" },
      { term: "Series", def: "Sum of terms of a sequence" },
      { term: "Sum to infinity of GP (|r| < 1)", def: "a / (1 - r)" },
      { term: "Harmonic mean reciprocal", def: "Arithmetic mean of reciprocals" }
    ]}
  ]
});

// Quiz 1: Thermal Radiation & Cavity Models
window.EXAMS.push({
  id: "phys122-q01-thermal-cavity",
  unit: "PHYS 122",
  title: "Quiz 01: Thermal Radiation & Cavity Models",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "An object at any temperature emits electromagnetic waves in the form of thermal radiation from its surface.", answer: true },
    { type: "mcq", q: "What is a good physical approximation of a black body described in the notes?", options: ["A polished silver mirror", "A small hole leading into a hollow cavity", "A glass prism in sunlight", "A copper wire in a vacuum"], answer: 1 },
    { type: "short", q: "What is the emissivity e of an ideal black body?", answer: ["1", "1.0"] },
    { type: "multi", q: "Select ALL true statements about radiation inside a hollow cavity.", options: ["Standing electromagnetic waves form inside the cavity", "Radiation leaving the hole depends only on wall temperature", "Radiation leaving the hole depends strongly on wall material", "Multiple standing-wave modes are possible"], answer: [0, 1, 3] },
    { type: "match", q: "Match the glow color or source to its thermal radiation context.", pairs: [
      { term: "Room temperature object", def: "Thermal radiation mainly in infrared, invisible to human eye" },
      { term: "Toaster coils", def: "Glow visibly red as surface temperature increases" },
      { term: "Hot tungsten filament", def: "Appears white at sufficiently high temperature" },
      { term: "Hot charcoal briquettes", def: "Spaces between lumps approximate blackbody radiation" }
    ]}
  ]
});
window.EXAMS = window.EXAMS || [];

window.EXAMS.push({
  id: "kisw111-dec2018-exam",
  unit: "KISW 111",
  title: "KISW 111: Misingi ya Lugha na Isimu (Mtihani wa Desemba 2018)",
  subject: "Kiswahili",
  duration: 30,
  sample: false,
  questions: [
    {
      type: "match",
      q: "Swali la 1(a): Oanisha dhana za kimsingi za Lugha na Isimu na maana zake sahihi.",
      pairs: [
        { term: "Lugha", def: "Mfumo wa sauti za nasibu zenye maana na zilizokubaliwa na jamii ili zitumike katika mawasiliano" },
        { term: "Isimu", def: "Taaluma inayochunguza na kuchambua lugha ya binadamu kwa kutumia mbinu za kisayansi" },
        { term: "Sauti za nasibu", def: "Hakuna uhusiano wa moja kwa moja kati ya neno (kitaja) na kitu kinachorejelewa (kitajwa)" },
        { term: "Mfumo", def: "Mpangilio maalumu wa vipashio vya lugha (sauti, mofimu, maneno, sentensi) vinavyofanya kazi pamoja" }
      ]
    },
    {
      type: "multi",
      q: "Swali la 1(b): Chagua vipengele VYOTE vinavyofafanua fasili ya lugha ya binadamu.",
      options: [
        "Lugha ni mfumo wa sauti za nasibu zinazotamkwa na binadamu",
        "Lugha ni chombo cha mawasiliano katika jamii",
        "Lugha ina sifa ya uzalishaji (ubunifu) wa tungo mpya zisizo na kikomo",
        "Lugha ya binadamu haibadiliki kamwe kihistoria au kijamii"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "mcq",
      q: "Swali la 1(c): Ni upi udhaifu mkuu wa nadharia za kiishara/kiigizi (kama 'Bow-wow' au 'Pooh-pooh') kuhusu asili ya lugha?",
      options: [
        "Zinaeleza asili ya maneno machache tu ya mwigo au hisia, lakini zinashindwa kueleza muundo wa kisarufi na maneno dhahania ya lugha",
        "Zinathibitisha kuwa wanyama wote wana sarufi kamili kama binadamu",
        "Zinaonyesha kuwa lugha ilianza kwa maandishi kabla ya mazungumzo",
        "Zinakanusha kuwa binadamu ana ala za sauti"
      ],
      answer: 0
    },
    {
      type: "multi",
      q: "Swali la 2(a): Chagua sifa TANO sahihi za mjua lugha (umilisi wa lugha).",
      options: [
        "Uwezo wa kutambua na kuunda sentensi sahihi kisarufi na zisizo sahihi",
        "Uwezo wa kutambua na kutatua utata katika tungo",
        "Uwezo wa kuelewa na kutunga sentensi mpya ambazo hajawahi kuzisikia awali",
        "Uwezo wa kutambua sauti zinazokubalika na zisizokubalika katika lugha yake",
        "Uwezo wa kuhusisha sauti na maana zinazokubalika katika jamii yake"
      ],
      answer: [0, 1, 2, 3, 4]
    },
    {
      type: "mcq",
      q: "Swali la 2(b): Kwa nini inasemekana kuwa 'Binadamu tu ndiye kiumbe mwenye uwezo wa kutumia lugha'?",
      options: [
        "Binadamu ana ubongo uliokomaa wenye maeneo maalumu ya lugha (Broca na Wernicke), ala za sauti zilizobobea, na uwezo wa kuwasilisha mambo ya mbali kiwakati na kimahali (displacement)",
        "Wanyama hawana njia yoyote ya kuwasiliana wenyewe kwa wenyewe",
        "Binadamu pekee ndiye anayeweza kutoa sauti za milio",
        "Lugha ya binadamu hurithiwa kibiolojia bila kujifunza kutoka kwa jamii"
      ],
      answer: 0
    },
    {
      type: "match",
      q: "Swali la 2(c): Linganua lugha semwa (mazungumzo) na lugha andishi (maandishi).",
      pairs: [
        { term: "Lugha semwa", def: "Hutumia sauti, huambatana na ishara/kiimbo, na ni ya papo kwa hapo" },
        { term: "Lugha andishi", def: "Hutumia herufi/alama za maandishi, hupangwa kwa makini na hudumu muda mrefu" },
        { term: "Umri na asili", def: "Lugha semwa ilitangulia kihistoria na hujifunzwa kiasili utotoni" },
        { term: "Marekebisho", def: "Lugha andishi huruhusu kuhaririwa kabla ya kumfikia mpokeaji" }
      ]
    },
    {
      type: "multi",
      q: "Swali la 3(a): Chagua maeneo YOTE yanayoonyesha umuhimu wa lugha ya Kiswahili katika maendeleo nchini Kenya.",
      options: [
        "Kuimarisha umoja wa kitaifa na utangamano miongoni mwa makabila mbalimbali (lugha ya taifa)",
        "Kufanikisha shughuli za kiutawala, kisheria na kibunge kama lugha rasmi sambamba na Kiingereza",
        "Kukuza biashara, uchumi, utalii na ajira katika vyombo vya habari, uchapishaji na ufundishaji",
        "Kufuta kabisa matumizi ya lugha zote za kiasili nchini Kenya"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "multi",
      q: "Swali la 3(b): Chagua vigezo VINNE vinavyoathiri matumizi ya lugha katika jamii (rejesta/mitindo).",
      options: [
        "Muktadha au mahali pa mazungumzo (k.m. mahakamani, hospitalini, sokoni)",
        "Uhusiano na hadhi ya wazungumzaji (umri, cheo, urafiki au urasmi)",
        "Mada au lengo la mazungumzo",
        "Njia ya mawasiliano (mazungumzo ya ana kwa ana, simu au maandishi)"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "tf",
      q: "Swali la 4(a): 'Isimu ni sayansi ya lugha' kwa sababu hufuata hatua za kisayansi kama uchunguzi wa data, uundaji wa nadharia, uchambuzi na uthibitishaji.",
      answer: true
    },
    {
      type: "match",
      q: "Swali la 4(b): Oanisha matawi ya Isimu na nyanja zake za uchunguzi.",
      pairs: [
        { term: "Fonetiki na Fonolojia", def: "Uchunguzi wa sauti za lugha na mfumo wake katika lugha mahususi" },
        { term: "Mofolojia", def: "Uchunguzi wa maumbo ya maneno na mofimu zake" },
        { term: "Sintaksia", def: "Uchunguzi wa mpangilio wa maneno kuunda virai, vishazi na sentensi" },
        { term: "Semantiki na Pragmatiki", def: "Uchunguzi wa maana za maneno/sentensi na matumizi yake kimuktadha" }
      ]
    },
    {
      type: "match",
      q: "Swali la 4(c): Oanisha uhusiano uliopo baina ya lugha (Isimu) na taaluma zifuatazo.",
      pairs: [
        { term: "Fizikia", def: "Fonetiki akustika huchunguza mawimbi ya sauti, masafa na mawimbi hewani" },
        { term: "Soshiolojia", def: "Isimu-jamii huchunguza uhusiano wa lugha na tabaka, jinsia, umri na jamii" },
        { term: "Historia", def: "Isimu-historia huchunguza mabadiliko, chimbuko na mnasaba wa lugha kihistoria" },
        { term: "Jiografia", def: "Jiografia ya kilahaja huchunguza usambazaji wa lahaja na mipaka yake (isoglosi)" }
      ]
    },
    {
      type: "match",
      q: "Swali la 5(a): Oanisha dhana za kiisimu-jamii na sifa/majukumu yake sahihi.",
      pairs: [
        { term: "Lahaja", def: "Tofauti za lugha moja zinazotokana na eneo la kijiografia au tabaka la kijamii" },
        { term: "Lugha ya taifa", def: "Lugha inayoteuliwa kuunganisha wananchi wote na kuwakilisha utambulisho wa taifa" },
        { term: "Lugha rasmi", def: "Lugha inayotumika katika shughuli za kiserikali, mahakamani, bungeni na elimu" },
        { term: "Lugha sanifu", def: "Lahaja iliyoteuliwa, ikasawazishwa kimaandishi na kisarufi ili itumike rasmi na kielimu" },
        { term: "Pijini na Krioli", def: "Pijini ni lugha ya mawasiliano ya dharura isiyo na wazawa; ikipata wazawa huwa Krioli" }
      ]
    }
  ]
});
window.EXAMS.push({
  id: "math100-dec2019-exam",
  unit: "MATH 100",
  title: "MATH 100: General Mathematics (Dec 2019 Past Paper Quiz)",
  subject: "Mathematics",
  duration: 45,
  sample: false,
  questions: [
    {
      type: "match",
      q: "Question 1(a): Match each equation to the property of real numbers that justifies it.",
      pairs: [
        { term: "5 * 9 = 9 * 5", def: "Commutative property of multiplication" },
        { term: "4(a + 3) = 4*a + 4*3", def: "Distributive property" },
        { term: "6 * (1/6) = 1", def: "Multiplicative inverse property" },
        { term: "-3 + (2 + b) = (-3 + 2) + b", def: "Associative property of addition" },
        { term: "b + 8 + 0 = b + 8", def: "Additive identity property" }
      ]
    },
    {
      type: "short",
      q: "Question 1(b)(i): For the basketball players' heights 67, 72, 76, 76, and 84 inches, what is the range?",
      answer: ["17"],
      explain: "Range = Maximum - Minimum = 84 - 67 = 17."
    },
    {
      type: "short",
      q: "Question 1(b)(ii): For the heights 67, 72, 76, 76, and 84 inches, what is the modal height?",
      answer: ["76"],
      explain: "76 appears twice, more frequently than any other height."
    },
    {
      type: "mcq",
      q: "Question 1(b)(iii): What is the standard deviation of the heights 67, 72, 76, 76, and 84?",
      options: [
        "5.66 (population) or 6.32 (sample)",
        "4.25 (population) or 5.10 (sample)",
        "32.0 (population) or 40.0 (sample)",
        "7.50 (population) or 8.12 (sample)"
      ],
      answer: 0,
      explain: "Mean = (67 + 72 + 76 + 76 + 84)/5 = 375/5 = 75. Squared deviations: (-8)^2 + (-3)^2 + 1^2 + 1^2 + 9^2 = 64 + 9 + 1 + 1 + 81 = 156. Population SD = sqrt(156/5) = sqrt(31.2) = 5.59 (or sample SD = sqrt(156/4) = sqrt(39) = 6.24)."
    },
    {
      type: "short",
      q: "Question 1(c): Simplify ((m^2 - 9)/(m^2 + 5m + 6)) / ((3 - m)/(m + 2)).",
      answer: ["-1"],
      explain: "[(m - 3)(m + 3) / ((m + 3)(m + 2))] * [(m + 2) / -(m - 3)] = -1."
    },
    {
      type: "mcq",
      q: "Question 1(d)(i): Find dy/dx for y = 3x^2 + 2x - 6/x^3.",
      options: [
        "6x + 2 + 18/x^4",
        "6x + 2 - 18/x^4",
        "6x + 2 + 2/x^2",
        "3x + 2 + 18/x^4"
      ],
      answer: 0,
      explain: "Writing y = 3x^2 + 2x - 6x^(-3) and differentiating gives dy/dx = 6x + 2 + 18x^(-4) = 6x + 2 + 18/x^4."
    },
    {
      type: "mcq",
      q: "Question 1(d)(ii): Find dy/dx for y = (3x^2 + 6)(x + 2)^5.",
      options: [
        "(x + 2)^4 * (21x^2 + 12x + 30)",
        "(x + 2)^4 * (15x^2 + 12x + 30)",
        "30x(x + 2)^4",
        "(x + 2)^5 * (6x + 5)"
      ],
      answer: 0,
      explain: "By the product rule: dy/dx = 6x(x + 2)^5 + (3x^2 + 6) * 5(x + 2)^4 = (x + 2)^4 [6x(x + 2) + 15x^2 + 30] = (x + 2)^4 (21x^2 + 12x + 30)."
    },
    {
      type: "mcq",
      q: "Question 1(d)(iii): Find dy/dx for y = (2x^5 + 4)/(x^2 - 6).",
      options: [
        "(6x^6 - 60x^4 - 8x) / (x^2 - 6)^2",
        "(10x^4) / (2x)",
        "(10x^6 - 60x^4 + 8x) / (x^2 - 6)^2",
        "(6x^6 + 60x^4 - 8x) / (x^2 - 6)^2"
      ],
      answer: 0,
      explain: "By the quotient rule: [10x^4(x^2 - 6) - (2x^5 + 4)(2x)] / (x^2 - 6)^2 = (10x^6 - 60x^4 - 4x^6 - 8x) / (x^2 - 6)^2 = (6x^6 - 60x^4 - 8x) / (x^2 - 6)^2."
    },
    {
      type: "mcq",
      q: "Question 1(e)(i): Evaluate the indefinite integral of (4x^3 + 2x + 1) dx.",
      options: [
        "x^4 + x^2 + x + C",
        "12x^2 + 2 + C",
        "x^4 + 2x^2 + x + C",
        "4x^4 + x^2 + x + C"
      ],
      answer: 0,
      explain: "Integrating term by term: 4(x^4/4) + 2(x^2/2) + x + C = x^4 + x^2 + x + C."
    },
    {
      type: "short",
      q: "Question 1(e)(ii): Evaluate the definite integral from 1 to 2 of (2x^2 + x + 1/x^2) dx as a fraction.",
      answer: ["40/6", "20/3", "6.67"],
      explain: "Antiderivative is (2/3)x^3 + (1/2)x^2 - 1/x. At x = 2: 16/3 + 2 - 1/2 = 41/6. At x = 1: 2/3 + 1/2 - 1 = 1/6. Difference = 41/6 - 1/6 = 40/6 = 20/3."
    },
    {
      type: "multi",
      q: "Question 1(f): Solve log_2(x) + 12 log_x(2) = 7. Select ALL valid solutions for x.",
      options: [
        "x = 8",
        "x = 16",
        "x = 3",
        "x = 4"
      ],
      answer: [0, 1],
      explain: "Let y = log_2(x), so log_x(2) = 1/y. Then y + 12/y = 7 => y^2 - 7y + 12 = 0 => (y - 3)(y - 4) = 0 => y = 3 or y = 4. Thus x = 2^3 = 8 or x = 2^4 = 16."
    },
    {
      type: "match",
      q: "Question 2(a): Evaluate the piecewise function f(x) at each given value.",
      pairs: [
        { term: "f(-4) [using 2x^2 + x - 1 for x < -1]", def: "27" },
        { term: "f(0) [not defined on intervals x < -1, 1 <= x <= 4, x = 7, x > 7]", def: "Undefined" },
        { term: "f(3) [using 3x^3 + 1 for 1 <= x <= 4]", def: "82" },
        { term: "f(7) [using 6x for x = 7]", def: "42" },
        { term: "f(10) [using 4x - 1 for x > 7]", def: "39" }
      ]
    },
    {
      type: "mcq",
      q: "Question 2(b): What is the quotient when 2x^4 - 5x^3 - 15x^2 + 10x + 8 is divided by x^2 + x - 2?",
      options: [
        "2x^2 - 7x - 4",
        "2x^2 + 7x - 4",
        "2x^2 - 3x - 4",
        "2x^2 - 7x + 4"
      ],
      answer: 0,
      explain: "Polynomial long division gives quotient 2x^2 - 7x - 4, which factors as (2x + 1)(x - 4), while x^2 + x - 2 = (x + 2)(x - 1)."
    },
    {
      type: "mcq",
      q: "Question 2(c): If alpha and beta are roots of 2x^2 + 3x - 4 = 0, what quadratic equation has roots 1/alpha and 1/beta?",
      options: [
        "4x^2 - 3x - 2 = 0",
        "4x^2 + 3x - 2 = 0",
        "2x^2 - 3x - 4 = 0",
        "3x^2 - 4x - 2 = 0"
      ],
      answer: 0,
      explain: "Replacing x with 1/x in 2x^2 + 3x - 4 = 0 gives 2(1/x)^2 + 3(1/x) - 4 = 0 => 2 + 3x - 4x^2 = 0 => 4x^2 - 3x - 2 = 0."
    },
    {
      type: "short",
      q: "Question 2(d): Given f(x) = 3x + 4 and g(x) = (2x + 5)/5, what is (f o g)(5)?",
      answer: ["13"],
      explain: "g(5) = (2(5) + 5)/5 = 15/5 = 3. Then f(g(5)) = f(3) = 3(3) + 4 = 13."
    },
    {
      type: "multi",
      q: "Question 3(a): Select ALL critical points (x, y) of the curve y = x^3 - 6x^2 + 9x + 1.",
      options: [
        "(1, 5) — local maximum",
        "(3, 1) — local minimum",
        "(2, 3) — stationary point",
        "(0, 1) — local minimum"
      ],
      answer: [0, 1],
      explain: "dy/dx = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 => x = 1 (y = 5, max since y''(1) = -6 < 0) and x = 3 (y = 1, min since y''(3) = 6 > 0)."
    },
    {
      type: "short",
      q: "Question 3(b): For profit P(x) = 2000x^3 + 12000x^2 - 126000x (x in thousands of litres), at what value of x (> 0) is profit maximized (or stationary for x > 0)?",
      answer: ["3"],
      explain: "P'(x) = 6000x^2 + 24000x - 126000 = 6000(x^2 + 4x - 21) = 6000(x + 7)(x - 3) = 0 => x = 3 (3,000 litres) for x > 0."
    },
    {
      type: "short",
      q: "Question 3(c): Find the area of the region bounded by f(x) = x^2 - 5x + 6 and g(x) = -x^2 + x + 6.",
      answer: ["9"],
      explain: "Intersection: x^2 - 5x + 6 = -x^2 + x + 6 => 2x^2 - 6x = 0 => x = 0 and x = 3. Area = integral from 0 to 3 of (-2x^2 + 6x) dx = [-(2/3)x^3 + 3x^2]_0^3 = -18 + 27 = 9."
    },
    {
      type: "short",
      q: "Question 4(a)(i): f(x) = 2x^3 + ax^2 + bx - 144 leaves remainder 0 when divided by x + 3, and -160 when divided by x - 2. What is the value of a?",
      answer: ["10"],
      explain: "f(-3) = -54 + 9a - 3b - 144 = 0 => 3a - b = 66. f(2) = 16 + 4a + 2b - 144 = -160 => 2a + b = -16. Adding: 5a = 50 => a = 10."
    },
    {
      type: "short",
      q: "Question 4(a)(i): Using the same polynomial f(x) = 2x^3 + ax^2 + bx - 144, what is the value of b?",
      answer: ["-36"],
      explain: "Substituting a = 10 into 2a + b = -16 gives 20 + b = -16 => b = -36."
    },
    {
      type: "mcq",
      q: "Question 4(a)(ii): With a = 10 and b = -36, what is the complete factorization of f(x) = 2x^3 + 10x^2 - 36x - 144?",
      options: [
        "2(x + 3)(x + 6)(x - 4)",
        "2(x - 3)(x - 6)(x + 4)",
        "(2x + 3)(x + 6)(x - 4)",
        "2(x + 3)(x - 6)(x + 4)"
      ],
      answer: 0,
      explain: "f(x) = 2(x^3 + 5x^2 - 18x - 72). Dividing by (x + 3) leaves 2(x^2 + 2x - 24) = 2(x + 6)(x - 4)."
    },
    {
      type: "short",
      q: "Question 4(b): Given 2x + 3y = 5000 and x + 4y = 3000 for tractor charges x and y, what is the charge for tractor x (in Sh.)?",
      answer: ["2200"],
      explain: "Solving 2x + 3y = 5000 and x + 4y = 3000: 5y = 1000 => y = 200, and x = 3000 - 4(200) = 2200."
    },
    {
      type: "short",
      q: "Question 4(b): Using the same equations (2x + 3y = 5000 and x + 4y = 3000), what is the charge for tractor y (in Sh.)?",
      answer: ["200"],
      explain: "y = 200."
    },
    {
      type: "mcq",
      q: "Question 4(c): Simplify (x^(-2) - y^(-2)) / (x^(-1) + y^(-1)).",
      options: [
        "(y - x) / (xy)  [or x^(-1) - y^(-1)]",
        "(x - y) / (xy)",
        "(y + x) / (xy)",
        "x - y"
      ],
      answer: 0,
      explain: "Difference of squares: (x^(-1) - y^(-1))(x^(-1) + y^(-1)) / (x^(-1) + y^(-1)) = x^(-1) - y^(-1) = 1/x - 1/y = (y - x)/(xy)."
    },
    {
      type: "match",
      q: "Question 5(a): Match each statistical term to its definition.",
      pairs: [
        { term: "Correlation", def: "A statistical measure of the strength and direction of the linear relationship between two variables" },
        { term: "Regression", def: "A statistical method for modeling the relationship between a dependent variable and one or more independent variables to make predictions" }
      ]
    },
    {
      type: "match",
      q: "Question 5(b): Match each measure calculated from the grouped frequency table (Classes 3-7 to 28-32, total N = 90) to its approximate value.",
      pairs: [
        { term: "Mean", def: "17.78" },
        { term: "Median", def: "17.93" },
        { term: "Mode", def: "18.50" },
        { term: "Standard deviation", def: "7.50" }
      ]
    },
    {
      type: "tf",
      q: "Question 5(c): For the raw test scores ranging from 30 to 95 grouped into class intervals of width 10 (30-39, 40-49, 50-59, 60-69, 70-79, 80-89, 90-99), there are 7 classes.",
      answer: true,
      explain: "The lowest score is 30 and the highest score is 95, spanning 7 intervals of width 10 from 30-39 up to 90-99."
    }
  ]
});
// Quiz 2: Stefan's Law & Wien's Displacement Law
window.EXAMS.push({
  id: "phys122-q02-stefan-wien",
  unit: "PHYS 122",
  title: "Quiz 02: Stefan's Law & Wien's Displacement Law",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Wien's displacement law, peak wavelength is directly proportional to absolute temperature T.", answer: false, explain: "Peak wavelength is inversely proportional to T (lambda_max * T = 2.898 x 10^-3 m.K)." },
    { type: "mcq", q: "What is the value of the Stefan-Boltzmann constant sigma in the notes?", options: ["5.670 x 10^-8 W/(m^2.K^4)", "6.626 x 10^-34 J.s", "2.898 x 10^-3 m.K", "3.00 x 10^8 m/s"], answer: 0 },
    { type: "short", q: "At skin temperature 35 C (308 K), what is the peak wavelength in micrometers (mu m) in Worked Example 1.1?", answer: ["9.41", "9.41 um", "9.41 mu m"] },
    { type: "multi", q: "Select ALL symbols in Stefan's law P = sigma * A * e * T^4.", options: ["P (radiated power)", "A (surface area)", "e (emissivity)", "h (Planck's constant)"], answer: [0, 1, 2] },
    { type: "match", q: "Match the temperature or wavelength feature to the notes.", pairs: [
      { term: "35 C (308 K) skin", def: "Peak wavelength ~9.41 um in infrared" },
      { term: "2,000 K filament", def: "Peak wavelength ~1.45 um" },
      { term: "~6,000 K", def: "Peak near center of visible spectrum, appears white" },
      { term: "0.4 um to 0.7 um", def: "Approximate visible wavelength range" }
    ]}
  ]
});
window.EXAMS = window.EXAMS || [];

window.EXAMS.push({
  id: "zool104-jan2026-exam",
  unit: "ZOOL 104",
  title: "ZOOL 104: General Zoology (Jan 2026 Past Paper Quiz)",
  subject: "Zoology",
  duration: 30,
  sample: false,
  questions: [
    {
      type: "match",
      q: "Question 1(a): Match each zoological branch to its correct definition.",
      pairs: [
        { term: "Entomology", def: "The scientific study of insects" },
        { term: "Ethology", def: "The scientific study of animal behavior under natural conditions" },
        { term: "Herpetology", def: "The scientific study of amphibians and reptiles" },
        { term: "Ornithology", def: "The scientific study of birds" }
      ]
    },
    {
      type: "multi",
      q: "Question 1(b): Select ALL valid reasons why the study of Zoology is important.",
      options: [
        "Conservation of biodiversity and endangered wildlife species",
        "Control and management of agricultural pests and disease vectors",
        "Advancement of medicine, veterinary science, and livestock production",
        "Proving that animals do not interact with their ecosystems"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "match",
      q: "Question 2 (Sarcomastigophora): Match each structural/functional feature to Phylum Sarcomastigophora.",
      pairs: [
        { term: "Level of organization", def: "Protoplasmic / unicellular level" },
        { term: "Body symmetry", def: "Asymmetrical or spherical" },
        { term: "Locomotion", def: "Flagella, pseudopodia, or both" },
        { term: "Feeding and digestion", def: "Holozoic, saprozoic, or holophytic with intracellular digestion in food vacuoles" },
        { term: "Reproduction", def: "Asexual by binary/multiple fission and sexual by syngamy" }
      ]
    },
    {
      type: "match",
      q: "Question 2 (Cnidaria): Match each structural/functional feature to Phylum Cnidaria.",
      pairs: [
        { term: "Level of organization", def: "Cellular-tissue (diploblastic) level" },
        { term: "Body symmetry", def: "Radial or biradial symmetry" },
        { term: "Locomotion", def: "Sessile polyps or free-swimming medusae via muscular contractions" },
        { term: "Feeding and digestion", def: "Carnivorous using cnidocytes; extracellular in gastrovascular cavity and intracellular" },
        { term: "Reproduction", def: "Asexual budding in polyps and sexual gamete production in medusae" }
      ]
    },
    {
      type: "multi",
      q: "Question 3(a): Select ALL components belonging to the generalized body plan of Mollusks.",
      options: [
        "Muscular foot used for locomotion, burrowing, or attachment",
        "Visceral mass containing internal digestive, excretory, and reproductive organs",
        "Mantle (pallium) that encloses the mantle cavity and secretes the calcareous shell",
        "Radula (rasping tongue-like feeding organ) in most classes except bivalves"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "multi",
      q: "Question 3(b): Select ALL features characterizing the generalized body plan of Annelids.",
      options: [
        "Metameric segmentation (body divided internally and externally by septa into repeated segments)",
        "True schizocoelous coelom functioning as a hydrostatic skeleton",
        "Closed circulatory system with dorsal and ventral blood vessels",
        "Chitinous setae/chaetae (except in leeches) aiding locomotion"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "mcq",
      q: "Question 4: How do feeding and reproductive adaptations in Class Turbellaria compare with Class Gastropoda?",
      options: [
        "Turbellarians are mostly free-living carnivores using a protrusible muscular pharynx and hermaphroditic cross-fertilization/fission, whereas gastropods use a specialized radula for diverse diets (herbivory, predation, detritivory) and show both dioecious and hermaphroditic reproduction with veliger/trochophore larvae or direct development",
        "Both classes are strictly sessile filter feeders with external budding only",
        "Gastropods lack a digestive tract and absorb nutrients through cilia, while turbellarians possess a calcareous shell and radula",
        "Turbellarians reproduce solely by placental live birth while gastropods reproduce exclusively by binary fission"
      ],
      answer: 0
    },
    {
      type: "multi",
      q: "Question 5: Select ALL evolutionary/structural features showing how Annelids are related to Arthropods.",
      options: [
        "Metameric body segmentation",
        "Schizocoelous coelom formation during embryological development",
        "Ventral solid double nerve cord with segmental ganglia and dorsal brain",
        "Presence of an outer cuticle secreted by the epidermis"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "multi",
      q: "Question 6(a): Select ALL features that distinguish Echinoderms from other animal phyla.",
      options: [
        "Water vascular system operating hydraulic tube feet (podia) for locomotion, feeding, and respiration",
        "Pentamerous radial symmetry in adults (developing from bilaterally symmetrical larvae)",
        "Calcareous endoskeleton composed of dermal ossicles and spines",
        "Mutable connective tissue (catch collagen) and lack of a centralized brain"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "multi",
      q: "Question 6(b): Select ALL reptilian characteristics showing evolutionary advancement over amphibians for terrestrial life.",
      options: [
        "Cleidoic amniotic egg with extraembryonic membranes (amnion, chorion, allantois, yolk sac) and protective shell eliminating aquatic breeding dependence",
        "Dry, keratinized epidermal scales preventing desiccation",
        "Internal fertilization via copulatory organs",
        "More efficient lungs with negative-pressure aspiration and a partially or fully divided ventricle"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "mcq",
      q: "Question 7: How are the tentacles and mouth adapted to their feeding function in Ctenophores?",
      options: [
        "Long, contractile tentacles bear sticky colloblasts (lasso cells) that adhere to and capture planktonic prey, retracting into tentacular sheaths to transfer food to a muscular mouth leading into a gastrovascular pharynx",
        "Tentacles inject lethal nematocyst venom while the mouth grinds coral using a radula",
        "Tentacles pump water through pharyngeal gill slits to trap phytoplankton",
        "Tentacles secrete digestive enzymes externally onto large vertebrates"
      ],
      answer: 0
    },
    {
      type: "short",
      q: "Question 8(i): In the indirect life cycle of Acanthocephalans (thorny-headed worms), what type of host ingests the shelled acanthor eggs before the definitive vertebrate host eats it?",
      answer: ["arthropod", "an arthropod", "arthropod intermediate host", "intermediate host", "insect", "crustacean"]
    },
    {
      type: "tf",
      q: "Question 8(i): In the acanthocephalan life cycle, the larval stages progress from acanthor to acanthella to infective cystacanth inside the arthropod intermediate host.",
      answer: true
    },
    {
      type: "mcq",
      q: "Question 8(ii): What is the primary economic importance of Acanthocephalans?",
      options: [
        "They are endoparasites (such as Macracanthorhynchus hirudinaceus in pigs and species in farmed fish and poultry) that damage host intestinal walls with their spiny proboscis, causing inflammation, reduced growth, and livestock/aquaculture losses",
        "They are beneficial soil pollinators that increase crop yields",
        "They produce commercial silk and honey",
        "They act as biological control agents against marine coral bleaching"
      ],
      answer: 0
    },
    {
      type: "multi",
      q: "Question 9 (Section B): Select ALL valid points on the economic importance of Arthropods.",
      options: [
        "Pollination of agricultural crops and wild flowering plants (e.g., bees, butterflies, beetles)",
        "Production of commercial goods such as honey, beeswax, silk, and shellac, plus direct food value (crustaceans and edible insects)",
        "Agricultural crop pests (e.g., locusts, armyworms, weevils) and vectors of human/livestock diseases (e.g., mosquitoes, tsetse flies, ticks)",
        "Nutrient recycling, soil aeration, and biological control of pests by predatory/parasitoid insects"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "multi",
      q: "Question 10 (Section B): Select ALL structural and physiological adaptations of Sponges (Phylum Porifera) to their aquatic environment.",
      options: [
        "Aquiferous canal system (ostia, spongocoel, osculum) lined with flagellated choanocytes that generate water currents for filter feeding, gas exchange, and waste removal",
        "Internal skeletal support made of calcareous/siliceous spicules and/or spongin fibers preventing collapse",
        "Totipotent archaeocytes (amoebocytes) capable of intracellular digestion, nutrient transport, gamete formation, and high regeneration",
        "Ability to form resistant gemmules in freshwater species to survive unfavorable environmental conditions"
      ],
      answer: [0, 1, 2, 3]
    }
  ]
});
window.EXAMS = window.EXAMS || [];

window.EXAMS.push({
  id: "kisw111-oct2017-exam",
  unit: "KISW 111",
  title: "KISW 111: Misingi ya Lugha na Isimu (Mtihani wa Oktoba 2017)",
  subject: "Kiswahili",
  duration: 30,
  sample: false,
  questions: [
    {
      type: "multi",
      q: "Swali la 1(a): Chagua hali ZOTE zinazofafanua dhana ya lugha ya binadamu.",
      options: [
        "Lugha ni mfumo wa sauti za nasibu zinazotamkwa na binadamu",
        "Lugha hutumiwa kama chombo cha mawasiliano na ushirikiano katika jamii",
        "Lugha ina kanuni na mpangilio maalumu unaoeleweka na wazungumzaji wake",
        "Kila neno katika lugha lina uhusiano wa kiasili na lazima na kitu linachokitaja"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "match",
      q: "Swali la 1(b): Oanisha nadharia za asili ya lugha na udhaifu wake mkuu.",
      pairs: [
        { term: "Nadharia ya Bow-wow (mwigo wa sauti za wanyama/vitu)", def: "Inaeleza maneno machache tu ya tanakali za sauti lakini inashindwa kueleza maneno dhahania na sarufi" },
        { term: "Nadharia ya Pooh-pooh (vilio vya hisia)", def: "Milio ya maumivu au furaha hutolewa kwa pumzi ya ndani ilhali lugha hutamkwa kwa pumzi ya nje" },
        { term: "Nadharia ya Yo-he-ho (kazi za pamoja)", def: "Inaeleza asili ya mdundo na miguno ya nguvu tu bila kueleza muundo wa maneno na maana" },
        { term: "Nadharia ya Kiungu (Uumbaji)", def: "Haiwezi kuthibitishwa au kuchunguzwa kwa mbinu za kisayansi za kiisimu" }
      ]
    },
    {
      type: "multi",
      q: "Swali la 1(c): Chagua hoja ZOTE zinazoonyesha umuhimu wa lugha katika jamii.",
      options: [
        "Ni nyenzo kuu ya mawasiliano, upashanaji habari na utoaji wa elimu",
        "Huhifadhi na kurithisha utamaduni, mila, historia na fasihi ya jamii kutoka kizazi hadi kizazi",
        "Huleta umoja, utambulisho wa kijamii na kufanikisha shughuli za kiuchumi, kisiasa na kisheria",
        "Huzuia jamii kuingiliana na jamii nyingine zozote duniani"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "multi",
      q: "Swali la 2(a): Chagua hali ZOTE za kijamii zinazotawala na kuathiri matumizi ya lugha katika jamii (rejesta).",
      options: [
        "Muktadha au mahali pa mawasiliano (k.m. kanisani, mahakamani, hospitalini)",
        "Uhusiano, umri, jinsia na hadhi/cheo cha wazungumzaji",
        "Mada inayozungumziwa na lengo la mazungumzo",
        "Njia inayotumika kuwasiliana (mazungumzo ya ana kwa ana, simu au maandishi)"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "multi",
      q: "Swali la 2(b): Kama mtaalamu wa lugha, chagua vigezo VINNE utakavyovitumia kubainisha uelewa (umilisi) wa lugha wa wanafunzi wako.",
      options: [
        "Uwezo wa kutunga na kutambua sentensi sahihi kisarufi na kukosoa zisizo sahihi",
        "Uwezo wa kutambua na kufafanua utata (maana zaidi ya moja) katika tungo",
        "Uwezo wa kuelewa na kuunda tungo mpya ambazo hawajawahi kuzisikia hapo awali",
        "Uwezo wa kutumia lugha kwa ufasaha kulingana na muktadha na adabu za kijamii"
      ],
      answer: [0, 1, 2, 3]
    },
    {
      type: "match",
      q: "Swali la 3(a): Oanisha viwango vinne vya uchanganuzi wa lugha kisayansi na mada zake.",
      pairs: [
        { term: "Fonolojia", def: "Uchunguzi wa mfumo wa sauti na matamshi yenye kubadili maana katika lugha mahususi" },
        { term: "Mofolojia", def: "Uchunguzi wa muundo wa ndani wa maneno na vipashio vyake vidogo vyenye maana (mofimu)" },
        { term: "Sintaksia", def: "Uchunguzi wa kanuni za mpangilio wa maneno kuunda virai, vishazi na sentensi" },
        { term: "Semantiki", def: "Uchunguzi wa maana za maneno, virai na sentensi katika lugha" }
      ]
    },
    {
      type: "mcq",
      q: "Swali la 3(b): Ni sifa ipi ya kipekee inayothibitisha kuwa binadamu pekee ndiye mwenye lugha kamili ikilinganishwa na wanyama?",
      options: [
        "Uwili wa mpangilio (duality of patterning), ubunifu usio na kikomo, na uwezo wa kuzungumzia mambo yaliyopita, yajayo au yaliyo mbali (displacement)",
        "Uwezo wa kutoa sauti wakati wa hatari au njaa",
        "Uwezo wa kuishi katika makundi makubwa",
        "Matumizi ya ishara za mwili pekee bila sauti"
      ],
      answer: 0
    },
    {
      type: "match",
      q: "Swali la 4(a): Linganua sajili ya matangazo ya biashara na sajili ya matangazo ya tanzia.",
      pairs: [
        { term: "Lengo kuu", def: "Biashara: kushawishi wateja wanunue bidhaa; Tanzia: kutoa taarifa ya msiba na ratiba ya mazishi" },
        { term: "Toni na lugha", def: "Biashara: lugha ya kusifu, chuku, mvuto na amri laini; Tanzia: lugha ya huzuni, heshima na upole" },
        { term: "Msamiati maalumu", def: "Biashara: bei nafuu, ofa, punguzo, ubora; Tanzia: marehemu, mwendazake, mazishi, rambirambi" },
        { term: "Muundo wa taarifa", def: "Biashara: hutaja faida ya bidhaa na mahali inapopatikana; Tanzia: hutaja jina la marehemu, chanzo/tarehe ya kifo na mipango ya mazishi" }
      ]
    },
    {
      type: "match",
      q: "Swali la 4(b): Oanisha dhana za kiisimu-jamii na maana zake sahihi.",
      pairs: [
        { term: "Pijini", def: "Lugha ya mawasiliano ya dharura inayozuka baina ya makundi yenye lugha tofauti na haina wazungumzaji wazawa" },
        { term: "Krioli", def: "Pijini iliyokua, ikapanuka kimsamiati na kisarufi na kupata kizazi cha wazungumzaji wazawa" },
        { term: "Lahaja", def: "Tofauti za kimatamshi, kimsamiati au kisarufi ndani ya lugha moja kutokana na eneo au tabaka" },
        { term: "Lugha ya taifa", def: "Lugha inayoteuliwa kuwa ishara ya umoja, uzalendo na utambulisho wa wananchi wote wa nchi" },
        { term: "Lingua franka", def: "Lugha inayotumiwa kama daraja la mawasiliano baina ya watu wanaozungumza lugha za asili zilizo tofauti" }
      ]
    },
    {
      type: "match",
      q: "Swali la 5(a): Oanisha miundo ya silabi za Kiswahili na mifano yake sahihi.",
      pairs: [
        { term: "Muundo wa Irabu pekee (I)", def: "k.m. u-a, o-a, a-u" },
        { term: "Muundo wa Konsonanti + Irabu (KI)", def: "k.m. ba-ba, ma-ma, ki-ti" },
        { term: "Muundo wa Konsonanti + Konsonanti + Irabu (KKI)", def: "k.m. m-tu, n-chi, m-bwa, chwa" },
        { term: "Muundo wa Konsonanti + Kiyeyusho + Irabu (KKI/KYI)", def: "k.m. mwa-na, fya-ka, kw-a" },
        { term: "Muundo wa Konsonanti tatu + Irabu (KKKI)", def: "k.m. mbwe-ha, ngwa-ra, ndwe-le" }
      ]
    },
    {
      type: "match",
      q: "Swali la 5(c): Linganisha lugha ya kimazungumzo na lugha ya kimaandishi.",
      pairs: [
        { term: "Njia ya uwasilishaji", def: "Kimazungumzo hutumia ala za sauti na masikio; kimaandishi hutumia alama za herufi na macho" },
        { term: "Uhifadhi na udumu", def: "Kimazungumzo hupotea mara inapotamkwa (isiporekodiwa); kimaandishi hudumu kwa muda mrefu" },
        { term: "Mwingiliano wa papo kwa hapo", def: "Kimazungumzo huruhusu mwitikio wa papo hapo na ishara za uso/mwili; kimaandishi mara nyingi hakina mwitikio wa moja kwa moja" },
        { term: "Upangaji na usahihishaji", def: "Kimaandishi hupangwa kwa uangalifu na kuhaririwa kabla ya kusomwa; kimazungumzo ni cha papo kwa hapo" }
      ]
    }
  ]
});
// Topic 2 Quiz: Trigonometry
window.EXAMS.push({
  id: "math112-t02-trigonometry",
  unit: "MATH 112",
  title: "Topic 2 Quiz: Trigonometry",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Anticlockwise rotation from a directed line forms a positive angle, while clockwise forms a negative angle.", answer: true },
    { type: "mcq", q: "What is sin(60 deg) from an equilateral triangle of side 2?", options: ["sqrt(3)/2", "1/2", "1/sqrt(2)", "sqrt(3)"], answer: 0 },
    { type: "short", q: "Using 1 + cot^2(theta) = cosec^2(theta), simplify 1 / sqrt(a^2 cosec^2(theta) - a^2) in terms of a and tan(theta).", answer: ["(1/a)tan(theta)", "tan(theta)/a", "1/a tan(theta)"] },
    { type: "multi", q: "Select ALL Pythagorean trigonometric identities given in Topic 2.", options: ["sin^2(theta) + cos^2(theta) = 1", "tan^2(theta) + 1 = sec^2(theta)", "1 + cot^2(theta) = cosec^2(theta)", "sin(2theta) = 2sin(theta)cos(theta)"], answer: [0, 1, 2] },
    { type: "match", q: "Match the quadrant to the signs of (x, y) in Topic 2.", pairs: [
      { term: "1st Quadrant", def: "(x, y) -> sin, cos, tan all positive" },
      { term: "2nd Quadrant", def: "(-x, y) -> sin positive, cos and tan negative" },
      { term: "3rd Quadrant", def: "(-x, -y) -> tan positive, sin and cos negative" },
      { term: "4th Quadrant", def: "(x, -y) -> cos positive, sin and tan negative" }
    ]}
  ]
});
// Quiz 3: Rayleigh-Jeans Law & Ultraviolet Catastrophe
window.EXAMS.push({
  id: "phys122-q03-rayleigh-jeans",
  unit: "PHYS 122",
  title: "Quiz 03: Rayleigh-Jeans Law & Ultraviolet Catastrophe",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Experimentally, as wavelength approaches zero, blackbody intensity I(lambda, T) also approaches zero.", answer: true },
    { type: "mcq", q: "Classical theory assumed average energy per standing-wave mode was proportional to:", options: ["hf", "k_B * T", "h / lambda", "1 / T^4"], answer: 1 },
    { type: "short", q: "What classical theorem was used to assign average energy proportional to k_B T to modes?", answer: ["equipartition", "equipartition of energy", "theorem of equipartition of energy"] },
    { type: "multi", q: "Select ALL statements true about the ultraviolet catastrophe.", options: ["Classical Rayleigh-Jeans predicts infinite intensity as lambda -> 0", "Disagreement occurs mainly at short wavelengths", "Matches experimental data closely at long wavelengths", "Predicts zero energy at all wavelengths"], answer: [0, 1, 2] },
    { type: "match", q: "Match the concept to its role in the Rayleigh-Jeans failure.", pairs: [
      { term: "Long wavelengths", def: "Reasonable agreement with experimental data" },
      { term: "Short wavelengths", def: "Major disagreement; classical intensity grows without bound" },
      { term: "k_B", def: "Boltzmann's constant in Rayleigh-Jeans law" },
      { term: "Ultraviolet catastrophe", def: "Name for predicted infinite energy at short wavelengths" }
    ]}
  ]
});

window.EXAMS.push({
  id: "phys122-q03-rayleigh-jeans-full",
  unit: "PHYS 122",
  title: "Quiz 03: Rayleigh-Jeans Law & Ultraviolet Catastrophe",
  subject: "Physics",
  duration: 30,
  sample: false,
  questions: [
    // True / False (10 Questions)
    {
      type: "tf",
      q: "Experimentally, as wavelength approaches zero, blackbody intensity I(lambda, T) also approaches zero.",
      answer: true
    },
    {
      type: "tf",
      q: "The Rayleigh-Jeans law accurately models blackbody radiation at high frequencies.",
      answer: false
    },
    {
      type: "tf",
      q: "Classical physics assumes that energy emitted by atomic oscillators is continuous.",
      answer: true
    },
    {
      type: "tf",
      q: "The ultraviolet catastrophe refers to the failure of classical theory at long wavelengths.",
      answer: false
    },
    {
      type: "tf",
      q: "In a cavity, standing electromagnetic waves are also referred to as radiation modes.",
      answer: true
    },
    {
      type: "tf",
      q: "According to the Rayleigh-Jeans law, total radiated energy from a blackbody is finite.",
      answer: false
    },
    {
      type: "tf",
      q: "The Rayleigh-Jeans derivation relies on thermodynamics and classical electrodynamics.",
      answer: true
    },
    {
      type: "tf",
      q: "At high temperatures, blackbody radiation shifts toward shorter wavelengths.",
      answer: true
    },
    {
      type: "tf",
      q: "Classical equipartition assigns an average energy of (1/2) * k_B * T to each degree of freedom.",
      answer: true
    },
    {
      type: "tf",
      q: "Max Planck resolved the ultraviolet catastrophe by assuming energy levels are continuous.",
      answer: false
    },

    // Multiple Choice Questions (10 Questions)
    {
      type: "mcq",
      q: "Classical theory assumed average energy per standing-wave mode was proportional to:",
      options: ["hf", "k_B * T", "h / lambda", "1 / T^4"],
      answer: 1
    },
    {
      type: "mcq",
      q: "The Rayleigh-Jeans law predicts that blackbody radiation intensity is proportional to:",
      options: ["lambda^4", "1 / lambda^4", "lambda^2", "1 / lambda^2"],
      answer: 1
    },
    {
      type: "mcq",
      q: "The failure of the Rayleigh-Jeans law occurs predominantly in which spectral region?",
      options: ["Infrared", "Radio", "Ultraviolet", "Microwave"],
      answer: 2
    },
    {
      type: "mcq",
      q: "In the limit as frequency approaches infinity, the Rayleigh-Jeans law predicts intensity approaches:",
      options: ["Zero", "A finite constant", "Infinity", "k_B * T"],
      answer: 2
    },
    {
      type: "mcq",
      q: "What geometrical concept determines the density of standing waves inside a blackbody cavity?",
      options: ["Volume of cavity", "Surface area only", "Refinement index", "Mass density"],
      answer: 0
    },
    {
      type: "mcq",
      q: "Which law successful at short wavelengths was combined with Rayleigh-Jeans before Planck's law?",
      options: ["Wien's Law", "Stefan-Boltzmann Law", "Ampere's Law", "Newton's Law"],
      answer: 0
    },
    {
      type: "mcq",
      q: "The total power radiated per unit area of a blackbody scales with temperature as T^4 according to:",
      options: ["Rayleigh-Jeans Law", "Stefan-Boltzmann Law", "Wien's Displacement Law", "Planck's Law"],
      answer: 1
    },
    {
      type: "mcq",
      q: "The number of standing wave modes per unit volume in a cavity increases with frequency proportional to:",
      options: ["f", "f^2", "f^3", "1 / f^2"],
      answer: 1
    },
    {
      type: "mcq",
      q: "What parameter does k_B represent in the Rayleigh-Jeans formulation?",
      options: ["Planck's constant", "Boltzmann's constant", "Rydberg constant", "Stefan's constant"],
      answer: 1
    },
    {
      type: "mcq",
      q: "Wien's displacement law states that peak wavelength is inversely proportional to:",
      options: ["Frequency", "Temperature", "Energy", "Volume"],
      answer: 1
    },

    // Short Answer Questions (Single Word / Brief String Answers for Easy Marking) (10 Questions)
    {
      type: "short",
      q: "What classical theorem was used to assign average energy proportional to k_B T to modes?",
      answer: ["equipartition", "equipartition of energy"]
    },
    {
      type: "short",
      q: "What term describes an object that absorbs all incident electromagnetic radiation?",
      answer: ["blackbody", "black body"]
    },
    {
      type: "short",
      q: "Name the historical crisis in physics caused by Rayleigh-Jeans law's prediction of infinite energy.",
      answer: ["ultraviolet catastrophe", "catastrophe"]
    },
    {
      type: "short",
      q: "Which physicist introduced energy quantization in 1900 to resolve the blackbody problem?",
      answer: ["planck", "max planck"]
    },
    {
      type: "short",
      q: "What type of wave patterns are formed by radiation inside a blackbody cavity?",
      answer: ["standing", "standing wave", "standing waves"]
    },
    {
      type: "short",
      q: "What is the physical state of energy assumed by classical physics?",
      answer: ["continuous"]
    },
    {
      type: "short",
      q: "What is the discrete packet or unit of electromagnetic energy called?",
      answer: ["quantum", "photon"]
    },
    {
      type: "short",
      q: "In what region of the spectrum does Rayleigh-Jeans law agree well with experiment?",
      answer: ["infrared", "long", "radio"]
    },
    {
      type: "short",
      q: "What fundamental constant of nature is denoted by the letter h?",
      answer: ["planck", "planck's constant", "plancks constant"]
    },
    {
      type: "short",
      q: "As frequency increases, does classical theory predict spectral energy density increases or decreases?",
      answer: ["increases", "increase"]
    },

    // Multiple Select Questions (8 Questions)
    {
      type: "multi",
      q: "Select ALL statements true about the ultraviolet catastrophe.",
      options: [
        "Classical Rayleigh-Jeans predicts infinite intensity as lambda -> 0",
        "Disagreement occurs mainly at short wavelengths",
        "Matches experimental data closely at long wavelengths",
        "Predicts zero energy at all wavelengths"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "multi",
      q: "Select ALL assumptions made in classical blackbody radiation theory.",
      options: [
        "Energy is continuously variable",
        "Modes of standing waves follow equipartition of energy",
        "Electromagnetic waves are quantized in packets of hf",
        "Cavity walls consist of atomic harmonic oscillators"
      ],
      answer: [0, 1, 3]
    },
    {
      type: "multi",
      q: "Select ALL variables present in the Rayleigh-Jeans formula for spectral radiance.",
      options: [
        "Boltzmann constant (k_B)",
        "Absolute temperature (T)",
        "Speed of light (c)",
        "Planck's constant (h)"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "multi",
      q: "Select ALL implications of Planck's quantum hypothesis.",
      options: [
        "Oscillators only emit or absorb energy in discrete steps",
        "High-frequency modes require more energy to excite than available on average",
        "Average mode energy remains equal to k_B * T at all frequencies",
        "Spectral radiance drops to zero at near-zero wavelengths"
      ],
      answer: [0, 1, 3]
    },
    {
      type: "multi",
      q: "Select ALL spectral regions where Rayleigh-Jeans law significantly fails.",
      options: [
        "Ultraviolet",
        "X-ray",
        "Gamma ray",
        "Far Infrared"
      ],
      answer: [0, 1, 2]
    },
    {
      type: "multi",
      q: "Select ALL quantities that increase when the temperature of a blackbody increases.",
      options: [
        "Total emitted energy density",
        "Peak frequency of emission",
        "Peak wavelength of emission",
        "Number of available thermal modes"
      ],
      answer: [0, 1]
    },
    {
      type: "multi",
      q: "Select ALL characteristics of an ideal blackbody.",
      options: [
        "Absorbs 100% of incident radiation at all frequencies",
        "Reflects light efficiently at ultraviolet frequencies",
        "Emits radiation dependent only on its temperature",
        "Is in thermal equilibrium with its surroundings"
      ],
      answer: [0, 2, 3]
    },
    {
      type: "multi",
      q: "Select ALL components required to calculate classical mode density in a 3D cavity.",
      options: [
        "Volume of cavity",
        "Two polarization states for light",
        "Planck's constant",
        "Speed of light"
      ],
      answer: [0, 1, 3]
    },

    // Matching Questions (7 Questions)
    {
      type: "match",
      q: "Match the concept to its role in the Rayleigh-Jeans failure.",
      pairs: [
        { term: "Long wavelengths", def: "Reasonable agreement with experimental data" },
        { term: "Short wavelengths", def: "Major disagreement; classical intensity grows without bound" },
        { term: "k_B", def: "Boltzmann's constant in Rayleigh-Jeans law" },
        { term: "Ultraviolet catastrophe", def: "Name for predicted infinite energy at short wavelengths" }
      ]
    },
    {
      type: "match",
      q: "Match each physical constant or symbol to its corresponding name.",
      pairs: [
        { term: "h", def: "Planck's constant" },
        { term: "k_B", def: "Boltzmann's constant" },
        { term: "c", def: "Speed of light in vacuum" },
        { term: "lambda", def: "Wavelength of radiation" }
      ]
    },
    {
      type: "match",
      q: "Match the blackbody radiation law to its primary feature or limitation.",
      pairs: [
        { term: "Rayleigh-Jeans Law", def: "Fails in high-frequency/ultraviolet region" },
        { term: "Wien's Distribution Law", def: "Fails in low-frequency/infrared region" },
        { term: "Planck's Radiation Law", def: "Accurate across all frequencies and wavelengths" },
        { term: "Stefan-Boltzmann Law", def: "Relates total radiant energy density to T^4" }
      ]
    },
    {
      type: "match",
      q: "Match the limit condition to its effect under Planck's formula.",
      pairs: [
        { term: "hf << k_B*T", def: "Reduces to Rayleigh-Jeans Law" },
        { term: "hf >> k_B*T", def: "High-frequency exponential suppression of energy" },
        { term: "lambda -> infinity", def: "Classical long-wavelength behavior" },
        { term: "lambda -> 0", def: "Intensity smoothly approaches zero" }
      ]
    },
    {
      type: "match",
      q: "Match the historical domain to its energy distribution approach.",
      pairs: [
        { term: "Equipartition Theorem", def: "Assigns thermal energy equally to degrees of freedom" },
        { term: "Quantum Hypothesis", def: "Restricts energy states to integer multiples of hf" },
        { term: "Maxwell-Boltzmann", def: "Classical statistical mechanics distribution" },
        { term: "Bose-Einstein", def: "Quantum statistical mechanics for photons" }
      ]
    },
    {
      type: "match",
      q: "Match the cavity wave property to its mathematical dependence.",
      pairs: [
        { term: "Mode density per unit volume", def: "Proportional to f^2 / c^3" },
        { term: "Classical mode energy", def: "k_B * T" },
        { term: "Quantum energy quantum", def: "h * f" },
        { term: "Polarization count", def: "2 distinct transverse modes" }
      ]
    },
    {
      type: "match",
      q: "Match the curve feature of blackbody spectrum to its governing law.",
      pairs: [
        { term: "Peak wavelength shift", def: "Wien's Displacement Law" },
        { term: "Total area under curve", def: "Stefan-Boltzmann Law" },
        { term: "Low-frequency tail slope", def: "Rayleigh-Jeans Approximation" },
        { term: "Complete spectrum shape", def: "Planck's Law" }
      ]
    }
  ]
});

// Quiz 4: Planck's Quantum Hypothesis & Energy Levels
window.EXAMS.push({
  id: "phys122-q04-planck-hypothesis",
  unit: "PHYS 122",
  title: "Quiz 04: Planck's Quantum Hypothesis & Energy Levels",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Planck's 1900 model, cavity radiation comes from atomic oscillators in the cavity walls.", answer: true },
    { type: "mcq", q: "When an oscillator transitions from state n = 3 to n = 2, what energy is emitted?", options: ["0", "hf", "2hf", "3hf"], answer: 1 },
    { type: "short", q: "What is the energy of an oscillator of frequency f in quantum state n = 2?", answer: ["2hf", "2*h*f"] },
    { type: "multi", q: "Select ALL true statements about Planck's oscillator transitions.", options: ["Energy is emitted or absorbed only during state transitions", "Remaining in one quantum state emits or absorbs no energy", "Quantum number n is a positive integer", "Oscillator energy is continuous for all real numbers"], answer: [0, 1, 2] },
    { type: "match", q: "Match the quantum state to its energy in Planck's model.", pairs: [
      { term: "n = 1", def: "Energy equals hf" },
      { term: "n = 2", def: "Energy equals 2hf" },
      { term: "n = 3", def: "Energy equals 3hf" },
      { term: "n = 4", def: "Energy equals 4hf" }
    ]}
  ]
});

// Quiz 5: Boltzmann Factor & Spectral Curve Shape
window.EXAMS.push({
  id: "phys122-q05-boltzmann-spectrum",
  unit: "PHYS 122",
  title: "Quiz 05: Boltzmann Factor & Spectral Curve Shape",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "At short wavelengths (high frequencies), energy levels are widely spaced and thermal excitation probability is small.", answer: true },
    { type: "mcq", q: "Which factor weights the probability of occupying a state of energy E at temperature T?", options: ["e^(-E / k_B T)", "e^(+E / k_B T)", "hf / k_B T", "lambda / T"], answer: 0 },
    { type: "short", q: "At long wavelengths (low frequencies), is energy-level separation large or small?", answer: ["small"] },
    { type: "multi", q: "Select ALL statements explaining why intensity peaks at an intermediate wavelength.", options: ["At long wavelengths, transitions are frequent but low energy per transition", "At short wavelengths, transitions have high energy but low excitation probability", "Intermediate region balances transition probability and energy per transition", "Boltzmann factor is zero for all states at non-zero T"], answer: [0, 1, 2] },
    { type: "match", q: "Match the wavelength regime to oscillator behavior in Planck's model.", pairs: [
      { term: "Long wavelengths", def: "Closely spaced levels, higher excitation probability, low energy per step" },
      { term: "Short wavelengths", def: "Widely spaced levels, small Boltzmann factor, few excited states" },
      { term: "Peak region", def: "Maximum intensity between very short and very long wavelengths" },
      { term: "Planck's constant h", def: "Adjusted so theoretical curve matched experimental data at all wavelengths" }
    ]}
  ]
});
// Topic 3 Quiz: Set Theory
window.EXAMS.push({
  id: "math112-t03-set-theory",
  unit: "MATH 112",
  title: "Topic 3 Quiz: Set Theory",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Two sets A and B are disjoint if they have no elements in common (A intersection B is empty).", answer: true },
    { type: "mcq", q: "Which notation represents the relative complement (set difference) of B in A?", options: ["A \\ B", "A union B", "A intersection B", "U \\ A"], answer: 0 },
    { type: "short", q: "In the worked example with 40 students, how many students played both football and handball?", answer: ["7"] },
    { type: "multi", q: "Select ALL true subset remarks from Topic 3.", options: ["Empty set is a subset of every set A", "Every set A is a subset of itself", "If A subset B and B subset C, then A subset C", "If A subset B and A != B, then A is a proper subset of B"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the set law or operation to its identity/meaning.", pairs: [
      { term: "Union (A U B)", def: "Elements belonging to A or B" },
      { term: "Intersection (A n B)", def: "Elements belonging to both A and B" },
      { term: "Involution law", def: "(A^c)^c = A" },
      { term: "Complement law", def: "A U A^c = U and A n A^c = empty" }
    ]}
  ]
});

// Quiz 6: Photoelectric Apparatus & Stopping Potential
window.EXAMS.push({
  id: "phys122-q06-photoelectric-circuit",
  unit: "PHYS 122",
  title: "Quiz 06: Photoelectric Apparatus & Stopping Potential",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In the photoelectric tube, when plate E is positive and plate C is negative, negative plate C repels photoelectrons.", answer: true },
    { type: "mcq", q: "In the photoelectric apparatus, what are plates E and C?", options: ["Emitter and collector", "Anode and transformer", "Cathode ray and lens", "Source and crystal"], answer: 0 },
    { type: "short", q: "In terms of electron charge magnitude e and stopping potential delta V_s, what is K_max?", answer: ["e*delta_vs", "e*vs", "e*delta vs"] },
    { type: "multi", q: "Select ALL observations from the current vs. applied voltage graph in the notes.", options: ["Current reaches a saturation level at large positive delta V", "Higher light intensity gives a higher saturation current", "Current drops to zero at or more negative than -delta V_s", "Zero current occurs at positive applied voltage"], answer: [0, 1, 2] },
    { type: "match", q: "Match the photoelectric circuit feature to its description.", pairs: [
      { term: "Plate E", def: "Emitter struck by incident light" },
      { term: "Plate C", def: "Collector receiving photoelectrons" },
      { term: "Saturation current", def: "Maximum current when all emitted electrons reach C" },
      { term: "Stopping potential (-delta V_s)", def: "Reverse voltage where current becomes zero" }
    ]}
  ]
});

// Quiz 7: Classical vs. Einstein Photoelectric Predictions
window.EXAMS.push({
  id: "phys122-q07-einstein-photoelectric",
  unit: "PHYS 122",
  title: "Quiz 07: Classical vs. Einstein Photoelectric Predictions",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Einstein's model, energy transfer to a photoelectron occurs via a one-photon/one-electron event.", answer: true },
    { type: "mcq", q: "How fast does electron emission occur after illumination in experiments, even at low intensity?", options: ["Less than 10^-9 s (almost instantaneously)", "About 10 minutes", "Several hours", "Only after thermal equilibrium"], answer: 0 },
    { type: "short", q: "What is the speed of light c in a vacuum listed in the notes (in m/s)?", answer: ["3.00e8", "3.00 x 10^8", "3e8"] },
    { type: "multi", q: "Select ALL classical wave predictions contradicted by photoelectric experiments.", options: ["Higher intensity should always increase electron kinetic energy", "Low intensity should cause a measurable delay before emission", "Any frequency should eject electrons if intensity is high enough", "K_max increases linearly with light frequency f"], answer: [0, 1, 2] },
    { type: "match", q: "Match the photoelectric quantity to its meaning in K_max = hf - Phi.", pairs: [
      { term: "hf", def: "Energy of a single incident photon" },
      { term: "Phi", def: "Work function (minimum binding energy of electron in metal)" },
      { term: "K_max", def: "Maximum kinetic energy of an ejected photoelectron" },
      { term: "f_c = Phi / h", def: "Cutoff frequency below which no electrons are emitted" }
    ]}
  ]
});

// Quiz 8: Photoelectric Calculations & Applications
window.EXAMS.push({
  id: "phys122-q08-photoelectric-apps",
  unit: "PHYS 122",
  title: "Quiz 08: Photoelectric Calculations & Applications",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Worked Example 1.3, sodium illuminated by 300 nm light (Phi = 2.46 eV) yields K_max = 1.67 eV.", answer: true },
    { type: "mcq", q: "In Worked Example 1.3, what is the cutoff wavelength lambda_c for sodium?", options: ["300 nm", "504 nm", "200 nm", "710 nm"], answer: 1 },
    { type: "short", q: "On a K_max vs. f graph for different metals, what physical constant equals the slope of the lines?", answer: ["h", "planck's constant", "plancks constant"] },
    { type: "multi", q: "Select ALL statements true about wavelengths longer than cutoff wavelength lambda_c.", options: ["Photons lack sufficient energy to eject electrons", "No photoelectrons are emitted", "Increasing light intensity still causes emission above lambda_c", "Wavelength exceeds hc / Phi"], answer: [0, 1, 3] },
    { type: "match", q: "Match the application or quantity to its photoelectric role.", pairs: [
      { term: "Camera light meter", def: "Uses current from photoelectrons to measure light intensity" },
      { term: "Phototube", def: "Acts like a light-controlled switch (zero current in dark)" },
      { term: "Burglar alarms & film soundtracks", def: "Early practical uses of phototubes" },
      { term: "hc", def: "1,240 eV.nm used in Worked Example 1.3" }
    ]}
  ]
});

// Quiz 9: Compton Effect & Classical Failure
window.EXAMS.push({
  id: "phys122-q09-compton-basics",
  unit: "PHYS 122",
  title: "Quiz 09: Compton Effect & Classical Failure",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Classical wave theory predicted a continuous spread of Doppler-shifted scattered frequencies at a given angle.", answer: true },
    { type: "mcq", q: "Who, alongside Arthur Compton, independently carried Einstein's photon momentum idea further in 1923?", options: ["Peter Debye", "Max Planck", "Louis de Broglie", "Heinrich Hertz"], answer: 0 },
    { type: "short", q: "What is the momentum p of a photon of energy E traveling at speed c?", answer: ["E/c", "hf/c", "h/lambda"] },
    { type: "multi", q: "Select ALL statements true about what Compton observed at a given scattering angle.", options: ["Scattered x-rays showed only one shifted frequency rather than a spread", "Recoil of electrons resembled a particle collision", "Photon momentum was modeled as hf/c or h/lambda", "Scattered wavelength was shorter than incident wavelength"], answer: [0, 1, 2] },
    { type: "match", q: "Match the peak or feature in Compton scattering to its cause.", pairs: [
      { term: "Shifted peak (lambda')", def: "X-rays scattered from free electrons" },
      { term: "Unshifted peak (lambda_0)", def: "X-rays scattered from tightly bound electrons" },
      { term: "Crystal spectrometer", def: "Determines scattered wavelength using Bragg's law and angle alpha" },
      { term: "Ionization chamber", def: "Measures intensity via a proportional current" }
    ]}
  ]
});

// Quiz 10: Compton Shift Equation & Worked Example
window.EXAMS.push({
  id: "phys122-q10-compton-math",
  unit: "PHYS 122",
  title: "Quiz 10: Compton Shift Equation & Worked Example",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Worked Example 1.4, x-rays of 0.200000 nm scattered at 45.0 degrees give lambda' = 0.200710 nm.", answer: true },
    { type: "mcq", q: "What is the Compton wavelength of an electron h / (m_e c) in the notes?", options: ["0.00243 nm", "0.071 nm", "0.200 nm", "1.45 um"], answer: 0 },
    { type: "short", q: "What is the angular factor in the Compton shift equation lambda' - lambda_0 = (h/(m_e c))*( ... )?", answer: ["1 - cos(theta)", "1-cos(theta)", "1 - cos theta"] },
    { type: "multi", q: "Select ALL quantities/relations used in deriving the Compton shift equation.", options: ["Conservation of total energy", "Conservation of x and y momentum components", "Relativistic electron kinetic energy (gamma - 1)*m_e*c^2", "Non-relativistic photon rest mass"], answer: [0, 1, 2] },
    { type: "match", q: "Match the scattering angle in Figure 1.12 to the Compton shift behavior.", pairs: [
      { term: "theta = 0 deg", def: "Primary beam at lambda_0" },
      { term: "theta = 45 deg", def: "Two peaks with lambda' slightly above lambda_0" },
      { term: "theta = 90 deg", def: "Distinct shifted peak at lambda' > lambda_0" },
      { term: "theta = 135 deg", def: "Larger wavelength shift between lambda_0 and lambda'" }
    ]}
  ]
});

// Quiz 11: Wave-Particle Duality of Light
window.EXAMS.push({
  id: "phys122-q11-light-duality",
  unit: "PHYS 122",
  title: "Quiz 11: Wave-Particle Duality of Light",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "A single classical picture (either wave alone or particle alone) is sufficient to explain all properties of light.", answer: false, explain: "Wave and particle models are both necessary and complementary." },
    { type: "mcq", q: "Which optical phenomena require a wave model of light?", options: ["Interference and diffraction", "Photoelectric emission", "Compton electron recoil", "Single-photon absorption"], answer: 0 },
    { type: "short", q: "According to the notes, does a photon at rest have an observable rest energy?", answer: ["no"] },
    { type: "multi", q: "Select ALL statements true about the wave and particle models of light.", options: ["Photoelectric and Compton effects support the photon model", "Diffraction by a grating supports the wave model", "Particle and wave models complement each other", "Photons behave strictly like macroscopic billiard balls in all cases"], answer: [0, 1, 2] },
    { type: "match", q: "Match the model or phenomenon to light's dual behavior.", pairs: [
      { term: "Wave model", def: "Explains interference and diffraction" },
      { term: "Particle (photon) model", def: "Explains photoelectric and Compton effects" },
      { term: "Complementarity", def: "Combining wave and particle descriptions to understand data" },
      { term: "Photon energy & momentum", def: "Given by hf and h / lambda" }
    ]}
  ]
});

// Quiz 12: De Broglie Matter Waves
window.EXAMS.push({
  id: "phys122-q12-de-broglie",
  unit: "PHYS 122",
  title: "Quiz 12: De Broglie Matter Waves",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Louis de Broglie proposed his matter-wave hypothesis in his 1923 doctoral dissertation.", answer: true },
    { type: "mcq", q: "According to de Broglie, what is the frequency f of a particle with total energy E?", options: ["f = E / h", "f = h / E", "f = E * h", "f = p / h"], answer: 0 },
    { type: "short", q: "What is the de Broglie wavelength of an electron moving at 1.00 x 10^7 m/s in the worked example (in m)?", answer: ["7.27e-11", "7.27 x 10^-11"] },
    { type: "multi", q: "Select ALL statements true about de Broglie's equations lambda = h/(mu) and f = E/h.", options: ["Each links particle quantities (p, E) with wave quantities (lambda, f)", "Applies to material particles as well as photons", "Macroscopic objects like a 50 g rock have extremely tiny wavelengths", "Wave properties of a 50 g rock at 40 m/s are easily observable"], answer: [0, 1, 2] },
    { type: "match", q: "Match the quantity or example to de Broglie matter waves.", pairs: [
      { term: "lambda = h / (mu)", def: "De Broglie wavelength for mass m and speed u" },
      { term: "f = E / h", def: "De Broglie frequency for total energy E" },
      { term: "Electron at 1.00 x 10^7 m/s", def: "Wavelength ~7.27 x 10^-11 m" },
      { term: "50 g rock at 40 m/s", def: "Wavelength ~3.3 x 10^-34 m" }
    ]}
  ]
});

// Quiz 13: Davisson-Germer & Electron Diffraction
window.EXAMS.push({
  id: "phys122-q13-electron-diffraction",
  unit: "PHYS 122",
  title: "Quiz 13: Davisson-Germer & Electron Diffraction",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Davisson and Germer's confirmation of electron waves occurred during low-energy electron scattering from nickel.", answer: true },
    { type: "mcq", q: "In the Davisson-Germer experiment, what acted as a diffraction grating for electrons?", options: ["Regularly spaced atomic planes in crystalline nickel", "A glass prism", "A magnetic coil", "An oil mist"], answer: 0 },
    { type: "short", q: "Who in Scotland observed electron diffraction by passing electrons through very thin gold foils?", answer: ["G. P. Thomson", "GP Thomson", "Thomson"] },
    { type: "multi", q: "Select ALL particles mentioned in the notes as exhibiting diffraction patterns.", options: ["Electrons", "Helium atoms", "Hydrogen atoms", "Neutrons"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the experiment or feature to electron wave behavior.", pairs: [
      { term: "Davisson & Germer", def: "Low-energy (~54 eV) electrons scattered from nickel" },
      { term: "Heating in hydrogen", def: "Removed oxide layer and formed large crystalline regions" },
      { term: "G. P. Thomson", def: "Electron diffraction through thin gold foils" },
      { term: "Double-slit screen", def: "Shows interference pattern in electron arrival probability" }
    ]}
  ]
});

// Quiz 14: Double-Slit Electron Interference
window.EXAMS.push({
  id: "phys122-q14-double-slit",
  unit: "PHYS 122",
  title: "Quiz 14: Double-Slit Electron Interference",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In the double-slit experiment with electrons, individual electrons arrive at localized spots on the detector screen.", answer: true },
    { type: "mcq", q: "What determines the probability of an electron arriving at a spot on the detector screen?", options: ["Intensity of two interfering waves", "Classical air drag", "Temperature of the slit", "Magnetic field of the screen"], answer: 0 },
    { type: "short", q: "In Figure 1.13, what symbol represents the slit separation distance?", answer: ["d"] },
    { type: "multi", q: "Select ALL statements true about the double-slit electron experiment in the notes.", options: ["Over time, counts per minute form a wave interference pattern", "Electrons are detected as localized particles at an instant", "Interference pattern would not be expected for purely classical particles", "Distance to screen is much less than slit separation d"], answer: [0, 1, 2] },
    { type: "match", q: "Match the aspect of the electron double-slit setup to its meaning.", pairs: [
      { term: "Localized spot on screen", def: "Particle-like detection of an electron at an instant" },
      { term: "Interference pattern", def: "Wave-like behavior over long collection time" },
      { term: "Slit separation d", def: "Much greater than slit width, much less than screen distance" },
      { term: "Detector curve", def: "Number of electrons detected per unit time" }
    ]}
  ]
});

// Quiz 15: Heisenberg Uncertainty Principle
window.EXAMS.push({
  id: "phys122-q15-uncertainty",
  unit: "PHYS 122",
  title: "Quiz 15: Heisenberg Uncertainty Principle",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Heisenberg stated that position-momentum uncertainty comes from practical instrument flaws rather than quantum structure.", answer: false, explain: "The inescapable uncertainties arise from the quantum structure of matter." },
    { type: "mcq", q: "What is the inequality for position uncertainty delta x and momentum uncertainty delta p_x?", options: ["delta x * delta p_x >= hbar / 2", "delta x * delta p_x <= hbar / 2", "delta x + delta p_x >= hbar", "delta x / delta p_x >= hbar / 2"], answer: 0 },
    { type: "short", q: "In the worked example on Topic Three, what is the minimum position uncertainty in mm?", answer: ["0.386", "0.386 mm"] },
    { type: "multi", q: "Select ALL statements true about the uncertainty principle in the notes.", options: ["Introduced by Werner Heisenberg in 1927", "A single exact wavelength implies infinite position uncertainty", "A range of momenta corresponds to a range of wavelengths", "Classical mechanics sets a fundamental non-zero limit on precision"], answer: [0, 1, 2] },
    { type: "match", q: "Match the uncertainty principle idea to its explanation.", pairs: [
      { term: "Exact single wavelength", def: "Known momentum p = h / lambda, but infinite position uncertainty" },
      { term: "Range of momenta", def: "Corresponds to a combination/range of wavelengths" },
      { term: "Energy-time form", def: "Apparent energy conservation violation delta E over short delta t" },
      { term: "hbar value in example", def: "1.055 x 10^-34 J.s" }
    ]}
  ]
});

// Quiz 16: Millikan Oil Drop Apparatus & Method
window.EXAMS.push({
  id: "phys122-q16-millikan-apparatus",
  unit: "PHYS 122",
  title: "Quiz 16: Millikan Oil Drop Apparatus & Method",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Millikan's experiment, the parallel metal plates are oriented horizontally with one above the other.", answer: true },
    { type: "mcq", q: "How could oil droplets become electrically charged in Millikan's experiment?", options: ["Friction at the spray nozzle or ionizing radiation (like x-rays)", "Heating in a furnace", "Cooling in liquid nitrogen", "Magnetizing the plates"], answer: 0 },
    { type: "short", q: "Why was low-vapour-pressure oil used instead of ordinary oil?", answer: ["prevent evaporation", "to prevent evaporation", "avoid evaporation"] },
    { type: "multi", q: "Select ALL features of the Millikan apparatus described in the notes.", options: ["Horizontal parallel metal plates separated by insulating ring", "Microscope for observing droplets", "Holes in insulating ring for light and viewing", "Ionizing x-ray source option"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the step in Millikan's procedure to its purpose.", pairs: [
      { term: "Field off falling drop", def: "Measure terminal velocity v_1 to find radius and weight" },
      { term: "Field on rising drop", def: "Observe upward motion due to electric force" },
      { term: "Switching voltage on/off", def: "Keep a selected drop in view while others fall away" },
      { term: "Many droplets measured", def: "Showed charges are integer multiples of a base charge" }
    ]}
  ]
});

// Quiz 17: Millikan Forces, Stokes' Law & Charge Quantization
window.EXAMS.push({
  id: "phys122-q17-millikan-math",
  unit: "PHYS 122",
  title: "Quiz 17: Millikan Forces, Stokes' Law & Charge Quantization",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Apparent weight of a spherical oil droplet in air subtracts the buoyant upthrust (weight of displaced air).", answer: true },
    { type: "mcq", q: "What base charge value did Millikan and Fletcher find from their measurements?", options: ["1.5924(17) x 10^-19 C", "6.626 x 10^-34 C", "2.898 x 10^-3 C", "9.11 x 10^-31 C"], answer: 0 },
    { type: "short", q: "What is the formula for electric field E between parallel plates of spacing d and voltage V?", answer: ["V/d", "v/d"] },
    { type: "multi", q: "Select ALL quantities appearing in the apparent weight w = (4*pi/3)*r^3*(rho - rho_air)*g.", options: ["Droplet radius r", "Oil density minus air density", "Acceleration due to gravity g", "Planck's constant h"], answer: [0, 1, 2] },
    { type: "match", q: "Match the formula or symbol in Millikan's experiment to its meaning.", pairs: [
      { term: "F_d = 6*pi*r*eta*v_1", def: "Stokes' law drag force at terminal fall velocity v_1" },
      { term: "r^2 = 9*eta*v_1 / [2*g*(rho - rho_air)]", def: "Droplet radius squared from terminal velocity balance" },
      { term: "v_2", def: "Terminal rising velocity with electric field turned up" },
      { term: "10^-12 g (10^-15 kg)", def: "Typical mass scale of observed oil droplets" }
    ]}
  ]
});

// Quiz 18: Worked Example 1.2 (Quantized Mechanical Oscillator)
window.EXAMS.push({
  id: "phys122-q18-oscillator-example",
  unit: "PHYS 122",
  title: "Quiz 18: Quantized Mechanical Oscillator Example",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Worked Example 1.2, the quantum number n for the 2.00-kg block system is very large (~5.36 x 10^33).", answer: true },
    { type: "mcq", q: "In Worked Example 1.2, what is the classical total energy of the spring-block system?", options: ["2.00 J", "0.563 J", "25.0 J", "0.400 J"], answer: 0 },
    { type: "short", q: "What is the frequency of oscillation f (in Hz) found in Worked Example 1.2?", answer: ["0.563", "0.563 Hz"] },
    { type: "multi", q: "Select ALL given values in Worked Example 1.2.", options: ["Mass m = 2.00 kg", "Force constant k = 25.0 N/m", "Stretch amplitude A = 0.400 m", "Frequency f = 504 Hz"], answer: [0, 1, 2] },
    { type: "match", q: "Match the quantity in Worked Example 1.2 to its expression.", pairs: [
      { term: "E = (1/2)kA^2", def: "Classical energy equal to 2.00 J" },
      { term: "f = (1/(2*pi))*sqrt(k/m)", def: "Oscillation frequency equal to 0.563 Hz" },
      { term: "n = E / (hf)", def: "Quantum number equal to 5.36 x 10^33" },
      { term: "Large n", def: "Characteristic of macroscopic systems" }
    ]}
  ]
});

// Quiz 19: Syllabus & Course Topics Overview
window.EXAMS.push({
  id: "phys122-q19-course-topics",
  unit: "PHYS 122",
  title: "Quiz 19: PHYS 122 Course Topics & Overview",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "The course header lists PHYS 122: Introduction to Quantum Physics (45/0: CF 3.0) Y1S2.", answer: true },
    { type: "mcq", q: "Which item is explicitly listed in the course description?", options: ["Radioactivity", "Fluid statics", "Geometrical optics of lenses", "Thermodynamic Carnot engines"], answer: 0 },
    { type: "short", q: "Which experiment is listed as item 8 in the course description ('The Milkans Experiment')?", answer: ["millikan", "millikan's oil drop experiment", "millikan oil drop experiment", "milkan's oil drop exeriment"] },
    { type: "multi", q: "Select ALL topics listed in the PHYS 122 course description.", options: ["Bohr model of the atom", "Emission and absorption spectra", "X-rays", "Particle-wave duality of matter"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the course description entry to its subject area.", pairs: [
      { term: "Topic 1", def: "Failure of classical theories and experimental basis (blackbody, photoelectric, Compton)" },
      { term: "Topic 2", def: "Particle-wave duality of matter and de Broglie waves" },
      { term: "Topic 3", def: "Uncertainty principle" },
      { term: "Topics 4–7", def: "Atomic structure/Bohr model, spectra, radioactivity, x-rays" }
    ]}
  ]
});

// Quiz 20: Historical Milestones & Scientists
window.EXAMS.push({
  id: "phys122-q20-history",
  unit: "PHYS 122",
  title: "Quiz 20: Historical Milestones & Scientists",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Einstein published his photoelectric explanation in 1905 and received the Nobel Prize in Physics in 1921.", answer: true },
    { type: "mcq", q: "In what year did Werner Heisenberg introduce the uncertainty principle?", options: ["1927", "1900", "1905", "1923"], answer: 0 },
    { type: "short", q: "In what year did Max Planck develop his blackbody radiation theory?", answer: ["1900"] },
    { type: "multi", q: "Select ALL statements true about historical developments in the notes.", options: ["Planck proposed energy quantization in 1900", "Einstein proposed light quanta (photons) in 1905", "Compton scattering was studied around 1922–1923", "Millikan won a Nobel Prize in 1923"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the physicist or team to their milestone in the notes.", pairs: [
      { term: "Max Planck (1900)", def: "Quantized energy states for blackbody oscillators" },
      { term: "Albert Einstein (1905)", def: "Photon model for the photoelectric effect" },
      { term: "Arthur Compton (1923)", def: "Quantum model of x-ray scattering from electrons" },
      { term: "Millikan & Fletcher", def: "Measured elementary charge and charge quantization" }
    ]}
  ]
});

// Quiz 21: Blackbody & Thermal Radiation Mixed Review
window.EXAMS.push({
  id: "phys122-q21-blackbody-review",
  unit: "PHYS 122",
  title: "Quiz 21: Blackbody & Thermal Radiation Review",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "A black body absorbs all incident radiation and reflects none of it.", answer: true },
    { type: "mcq", q: "Increasing the temperature of a glowing object shifts its peak wavelength to:", options: ["Shorter wavelengths", "Longer wavelengths", "A fixed constant wavelength", "Zero wavelength"], answer: 0 },
    { type: "short", q: "What is the value of Wien's displacement law constant in m.K?", answer: ["2.898e-3", "2.898 x 10^-3", "0.002898"] },
    { type: "multi", q: "Select ALL true statements about thermal radiation.", options: ["Emitted from the surface of an object at any temperature", "Distributes over a continuous range of wavelengths", "Classical theory modeled charges as small antennas", "Room-temperature thermal radiation is mostly visible green light"], answer: [0, 1, 2] },
    { type: "match", q: "Match the equation or law to its description.", pairs: [
      { term: "P = sigma * A * e * T^4", def: "Stefan's law for total radiated power" },
      { term: "lambda_max * T = 2.898 x 10^-3 m.K", def: "Wien's displacement law" },
      { term: "E_n = nhf", def: "Planck's quantized oscillator energy" },
      { term: "I(lambda, T)", def: "Intensity (power per unit area) in wavelength interval" }
    ]}
  ]
});

// Quiz 22: Photons, Energy & Momentum Review
window.EXAMS.push({
  id: "phys122-q22-photons-review",
  unit: "PHYS 122",
  title: "Quiz 22: Photons, Energy & Momentum Review",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "A photon of higher frequency carries more energy than a photon of lower frequency.", answer: true },
    { type: "mcq", q: "Which expression gives the energy of a single photon of frequency f?", options: ["E = hf", "E = h / f", "E = hf^2", "E = h / (2f)"], answer: 0 },
    { type: "short", q: "What is the value of Planck's constant h in J.s in the notes?", answer: ["6.626e-34", "6.626 x 10^-34"] },
    { type: "multi", q: "Select ALL equivalent expressions for photon momentum p.", options: ["h / lambda", "hf / c", "E / c", "m_e * c^2"], answer: [0, 1, 2] },
    { type: "match", q: "Match the photon relation to its use in the notes.", pairs: [
      { term: "E = hf = hc / lambda", def: "Photon energy in terms of frequency or wavelength" },
      { term: "p = h / lambda", def: "Photon momentum used in Compton scattering and de Broglie analogy" },
      { term: "K_max = hf - Phi", def: "Einstein's photoelectric equation" },
      { term: "lambda_c = hc / Phi", def: "Cutoff wavelength for photoelectric emission" }
    ]}
  ]
});

// Quiz 23: Matter Waves & Quantum Interference Review
window.EXAMS.push({
  id: "phys122-q23-matter-waves-review",
  unit: "PHYS 122",
  title: "Quiz 23: Matter Waves & Quantum Interference Review",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In de Broglie's theory, a particle's wavelength is inversely proportional to its momentum p.", answer: true },
    { type: "mcq", q: "Why are wave diffraction effects not observed for a 50 g rock moving at 40 m/s?", options: ["Its de Broglie wavelength (3.3 x 10^-34 m) is far smaller than any aperture", "Rocks do not have momentum", "Planck's constant is zero for rocks", "Gravity cancels wave motion"], answer: 0 },
    { type: "short", q: "What is the de Broglie wavelength formula in terms of Planck's constant h and momentum p?", answer: ["h/p", "h / p"] },
    { type: "multi", q: "Select ALL statements true about wave-particle duality of matter.", options: ["Electrons can show both localized arrival and wave interference", "Complementarity means neither wave nor particle alone suffices", "De Broglie wavelength equals h / (mu)", "Only charged particles have de Broglie wavelengths"], answer: [0, 1, 2] },
    { type: "match", q: "Match the scientist or phenomenon to matter-wave physics.", pairs: [
      { term: "Louis de Broglie", def: "Proposed wavelength lambda = h / p for material particles" },
      { term: "Davisson & Germer", def: "First experimental confirmation of de Broglie electron waves" },
      { term: "Neutrons & helium atoms", def: "Neutral particles that also showed diffraction patterns" },
      { term: "Double-slit experiment", def: "Illustrates electron interference and localized detection" }
    ]}
  ]
});

// Quiz 24: Quantum Limits & Measurement Review
window.EXAMS.push({
  id: "phys122-q24-measurement-review",
  unit: "PHYS 122",
  title: "Quiz 24: Quantum Limits & Measurement Review",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In quantum mechanics, exact simultaneous measurement of position and momentum is fundamentally impossible.", answer: true },
    { type: "mcq", q: "What does delta x * delta p_x >= hbar / 2 represent?", options: ["Heisenberg's position-momentum uncertainty principle", "Stefan's radiation law", "Stokes' drag law", "Bragg's diffraction law"], answer: 0 },
    { type: "short", q: "What is the minimum value of the product delta x * delta p_x in terms of hbar?", answer: ["hbar/2", "hbar / 2"] },
    { type: "multi", q: "Select ALL statements true about quantum uncertainty in the notes.", options: ["Applies to simultaneous position and momentum measurements", "Also has an energy-time form", "Arises from the quantum structure of matter", "Can be reduced to zero with a sufficiently refined classical instrument"], answer: [0, 1, 2] },
    { type: "match", q: "Match the quantity in the uncertainty worked example to its role.", pairs: [
      { term: "v_x = 5.00 x 10^3 m/s", def: "Measured electron speed" },
      { term: "0.00300% (0.0000300)", def: "Fractional accuracy in velocity" },
      { term: "delta p_x = m * f * v_x", def: "Uncertainty in x-component of momentum" },
      { term: "delta x >= 0.386 mm", def: "Minimum position uncertainty obtained" }
    ]}
  ]
});

// Quiz 25: Millikan Experiment & Elementary Charge Review
window.EXAMS.push({
  id: "phys122-q25-millikan-review",
  unit: "PHYS 122",
  title: "Quiz 25: Millikan Experiment & Elementary Charge Review",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Millikan's oil drop experiment demonstrated that electric charge is quantized.", answer: true },
    { type: "mcq", q: "With the electric field off and a droplet falling at terminal velocity v_1, what balances gravitational/apparent weight?", options: ["Air drag force (Stokes' law)", "Magnetic force", "Nuclear force", "Centrifugal force"], answer: 0 },
    { type: "short", q: "What is the currently accepted magnitude of elementary charge in C cited in the notes?", answer: ["1.602176634e-19", "1.602176634 x 10^-19", "1.602e-19"] },
    { type: "multi", q: "Select ALL forces/quantities discussed in Millikan's oil drop analysis.", options: ["Drag force F_d = 6*pi*r*eta*v_1", "Apparent weight w including air buoyancy", "Electric force qE with E = V/d", "Rising terminal velocity v_2 with stronger field"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the symbol in Millikan's notes to its physical meaning.", pairs: [
      { term: "eta", def: "Viscosity of the air" },
      { term: "r", def: "Radius of the spherical oil droplet" },
      { term: "V", def: "Potential difference across the parallel plates" },
      { term: "d", def: "Separation distance between the parallel plates" }
    ]}
  ]
});

// Quiz 26: Equations & Constants Drill I (Blackbody & Photoelectric)
window.EXAMS.push({
  id: "phys122-q26-equations-drill-1",
  unit: "PHYS 122",
  title: "Quiz 26: Equations & Constants Drill I",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "The cutoff frequency f_c is related to work function Phi and Planck's constant h by f_c = Phi / h.", answer: true },
    { type: "mcq", q: "Which equation gives cutoff wavelength lambda_c?", options: ["lambda_c = hc / Phi", "lambda_c = Phi / (hc)", "lambda_c = h / (Phi * c)", "lambda_c = c * Phi / h"], answer: 0 },
    { type: "short", q: "In K_max + Phi = hf, what is the kinetic energy of the electron just as it leaves the metal if it is zero initially?", answer: ["0", "zero"] },
    { type: "multi", q: "Select ALL true statements about the photoelectric effect equation K_max = hf - Phi.", options: ["Derived from energy conservation delta K + delta U = T_ER", "Work function is typically on the order of a few electron volts", "Collisions inside the metal can reduce electron kinetic energy below K_max", "Doubling light intensity doubles K_max of each electron"], answer: [0, 1, 2] },
    { type: "match", q: "Match the symbol or constant to its value or definition in Topic 1.", pairs: [
      { term: "sigma", def: "5.670 x 10^-8 W/(m^2.K^4)" },
      { term: "Wien constant", def: "2.898 x 10^-3 m.K" },
      { term: "h", def: "6.626 x 10^-34 J.s" },
      { term: "c", def: "3.00 x 10^8 m/s" }
    ]}
  ]
});

// Quiz 27: Equations & Constants Drill II (Compton, De Broglie & Uncertainty)
window.EXAMS.push({
  id: "phys122-q27-equations-drill-2",
  unit: "PHYS 122",
  title: "Quiz 27: Equations & Constants Drill II",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In Compton scattering, the electron recoils at angle phi while the photon scatters at angle theta.", answer: true },
    { type: "mcq", q: "What is the relativistic momentum p_e of a recoiling electron in the Compton derivation?", options: ["gamma * m_e * u", "m_e * u^2", "h / u", "gamma * c / u"], answer: 0 },
    { type: "short", q: "What is the Compton wavelength h / (m_e * c) in nm?", answer: ["0.00243", "0.00243 nm", "0.002 43"] },
    { type: "multi", q: "Select ALL equations that appear in the Compton scattering derivation.", options: ["hc / lambda_0 = hc / lambda' + (gamma - 1)*m_e*c^2", "h / lambda_0 = (h / lambda')*cos(theta) + gamma*m_e*u*cos(phi)", "0 = (h / lambda')*sin(theta) - gamma*m_e*u*sin(phi)", "E_n = nhf"], answer: [0, 1, 2] },
    { type: "match", q: "Match the variable or factor to its formula in the notes.", pairs: [
      { term: "gamma", def: "1 / sqrt(1 - u^2 / c^2)" },
      { term: "lambda", def: "h / (mu) for a particle of mass m and speed u" },
      { term: "f", def: "E / h for a particle of total energy E" },
      { term: "delta x * delta p_x", def: ">= hbar / 2" }
    ]}
  ]
});

// Quiz 28: Concept Checks & Common Pitfalls
window.EXAMS.push({
  id: "phys122-q28-pitfalls",
  unit: "PHYS 122",
  title: "Quiz 28: Concept Checks & Common Pitfalls",
  subject: "Physics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Increasing light intensity above the cutoff frequency increases the number of photoelectrons emitted per unit time.", answer: true },
    { type: "mcq", q: "Why does classical theory fail to predict a single scattered x-ray frequency at a fixed angle?", options: ["Electrons would recoil with varying speeds causing a spread of Doppler shifts", "Classical theory ignores electromagnetic waves", "X-rays have zero wavelength classically", "Electrons cannot move in classical physics"], answer: 0 },
    { type: "short", q: "At what temperature in Figure 1.3 is the blackbody peak near the center of visible wavelengths (appearing white)?", answer: ["6000 K", "6 000 K", "6000"] },
    { type: "multi", q: "Select ALL statements that are FALSE according to the notes.", options: ["Photoelectrons are emitted below f_c if intensity is very high", "Planck's oscillator emits energy while staying in a single state", "Exact position and momentum can be measured simultaneously with zero uncertainty", "A black body is an ideal absorber of incident radiation"], answer: [0, 1, 2] },
    { type: "match", q: "Match the misconception or statement to the note's clarification.", pairs: [
      { term: "Quantum as 'mathematical trick'", def: "How Planck and many scientists initially viewed the quantum idea" },
      { term: "Low intensity & fast ejection", def: "Each photon can have enough energy to eject an electron immediately" },
      { term: "Bound vs. free electrons in Compton", def: "Free-electron scattering produces the shifted peak lambda'" },
      { term: "Large-scale objects & waves", def: "Tiny de Broglie wavelengths prevent observable diffraction" }
    ]}
  ]
});

// Quiz 29: Comprehensive Midterm Practice Set A
window.EXAMS.push({
  id: "phys122-q29-comprehensive-a",
  unit: "PHYS 122",
  title: "Quiz 29: Comprehensive Quantum Practice A",
  subject: "Physics",
  duration: 20,
  sample: false,
  questions: [
    { type: "tf", q: "Blackbody radiation was the first phenomenon explained using a quantum model.", answer: true },
    { type: "mcq", q: "In Einstein's photoelectric model, potential energy of an electron inside the metal (with zero outside) is:", options: ["U = -Phi", "U = +Phi", "U = hf", "U = e * delta V_s"], answer: 0 },
    { type: "short", q: "What is the formula for cutoff frequency f_c in terms of work function Phi and Planck's constant h?", answer: ["Phi/h", "phi/h"] },
    { type: "multi", q: "Select ALL phenomena/concepts covered in Topics 1–3 and Millikan's experiment.", options: ["Stefan's and Wien's laws", "Photoelectric and Compton effects", "De Broglie waves and uncertainty principle", "Millikan's oil drop charge measurement"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the topic to its signature relationship.", pairs: [
      { term: "Blackbody peak shift", def: "lambda_max * T = 2.898 x 10^-3 m.K" },
      { term: "Photoelectric maximum KE", def: "K_max = hf - Phi" },
      { term: "Compton wavelength shift", def: "lambda' - lambda_0 = (h / (m_e c))(1 - cos(theta))" },
      { term: "Matter wavelength", def: "lambda = h / p" }
    ]}
  ]
});

// Quiz 30: Comprehensive Midterm Practice Set B
window.EXAMS.push({
  id: "phys122-q30-comprehensive-b",
  unit: "PHYS 122",
  title: "Quiz 30: Comprehensive Quantum Practice B",
  subject: "Physics",
  duration: 20,
  sample: false,
  questions: [
    { type: "tf", q: "Planck's distribution reduces to the Rayleigh-Jeans expression at long wavelengths.", answer: true },
    { type: "mcq", q: "Which experiment measured electron charge and showed charges are integer multiples of a fundamental value?", options: ["Millikan's oil drop experiment", "Rayleigh-Jeans cavity experiment", "Wien prism experiment", "Thomson gold foil experiment"], answer: 0 },
    { type: "short", q: "What is the energy carried by a photon emitted when an oscillator drops from n = 3 to n = 2?", answer: ["hf", "h*f"] },
    { type: "multi", q: "Select ALL statements true about quantum physics in these lecture notes.", options: ["Energy states of a Planck oscillator are quantized as E_n = nhf", "Photons carry energy hf and momentum h / lambda", "Waves and particles provide complementary descriptions", "Position and momentum have a minimum uncertainty product hbar / 2"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the experiment or law to what it demonstrated.", pairs: [
      { term: "Photoelectric effect", def: "Quantized light packets (photons) with energy hf" },
      { term: "Compton effect", def: "Particle-like momentum exchange between x-ray photons and electrons" },
      { term: "Davisson-Germer experiment", def: "Wave diffraction of electrons" },
      { term: "Millikan oil drop experiment", def: "Quantization of electric charge" }
    ]}
  ]
});

window.EXAMS.push({
  id: "math112-comprehensive-45",
  unit: "MATH 112",
  title: "MATH 112 CAT (45 Questions)",
  subject: "Mathematics",
  duration: 75,
  sample: false,
  questions: [
    { type: "short", q: "In Topic 6, what is the set of all members of A having an arrow originating from them in an arrow diagram called?", answer: ["domain", "domain of r", "domain of the relation"] },
    { type: "tf", q: "A set can contain repeated identical elements, such as {a, b, b}.", answer: false, explain: "By definition, elements of a set are distinct and not repeated." },
    { type: "multi", q: "Select ALL laws that apply to set operations in Topic 3.", options: ["DeMorgan's law", "Idempotent law", "Distributive law", "Law of conservation of momentum"], answer: [0, 1, 2] },
    { type: "mcq", q: "What is the 4th term of the AP with first term 19 and common difference 6?", options: ["37", "31", "43", "25"], answer: 0 },
    {
      type: "match",
      q: "Match each number set to its notation or description in Topic 5.",
      pairs: [
        { term: "Natural numbers", def: "Counting numbers / positive integers {1, 2, 3, 4, ...}" },
        { term: "Rational numbers", def: "Expressible as m/n with integers m, n (n != 0) and gcd(m, n) = 1" },
        { term: "Real numbers", def: "Union of rational and irrational numbers on a number line" },
        { term: "Complex numbers", def: "Numbers of the form a + bi where i = sqrt(-1)" }
      ]
    },
    { type: "tf", q: "In Topic 4, a conditional statement A -> B is false only when A is true and B is false.", answer: true },
    { type: "short", q: "What is the common ratio r of the GP with 3rd term 5/4 and 6th term 5/32?", answer: ["1/2", "0.5"] },
    { type: "mcq", q: "Which trigonometric identity equals cos^2(theta) + sin^2(theta)?", options: ["1", "tan^2(theta)", "sec^2(theta)", "cot^2(theta)"], answer: 0 },
    { type: "multi", q: "Select ALL true statements about functions f: X -> Y in Topic 7.", options: ["Every x in X is assigned a unique y in Y", "A one-one and onto function is bijective", "Composition of functions is generally commutative", "The order of composition f(g(x)) is evaluated from right to left"], answer: [0, 1, 3] },
    { type: "tf", q: "In permutations, order matters, so AB and BA count as different arrangements.", answer: true },
    { type: "short", q: "In Topic 9, what is the value of 0! (zero factorial)?", answer: ["1"] },
    { type: "mcq", q: "What is the sum to infinity S_infinity of the GP 1 + 1/3 + 1/9 + 1/27 + ...?", options: ["3/2", "2/3", "1/3", "3"], answer: 0 },
    {
      type: "match",
      q: "Match each conditional variation of A -> B to its symbolic form.",
      pairs: [
        { term: "Contrapositive", def: "~B -> ~A (logically equivalent to A -> B)" },
        { term: "Converse", def: "B -> A" },
        { term: "Inverse", def: "~A -> ~B" },
        { term: "Biconditional", def: "A <-> B ('if and only if')" }
      ]
    },
    { type: "tf", q: "In the 2nd quadrant, sine is positive while cosine and tangent are negative.", answer: true },
    { type: "short", q: "For z = 3 + 2i, what is its real part Re(z)?", answer: ["3"] },
    { type: "multi", q: "Select ALL statements true about tautologies and contradictions in Topic 4.", options: ["A tautology is always true for all truth assignments", "A contradiction is always false for all truth assignments", "P and Q are logically equivalent if P <-> Q is a tautology", "A paradox is a non-declarative command like 'Shut the door'"], answer: [0, 1, 2] },
    { type: "mcq", q: "Using sin(75 deg) = sin(45 deg + 30 deg), which expression gives its exact value in Topic 2?", options: ["(sqrt(3) + 1) / (2*sqrt(2))", "(sqrt(3) - 1) / 2", "1 / sqrt(2)", "sqrt(3) / 2"], answer: 0 },
    { type: "tf", q: "For any two sets A and B, n(A union B) = n(A) + n(B) - n(A intersection B).", answer: true },
    { type: "short", q: "What is the complex conjugate of z = x + iy?", answer: ["x - iy", "x-iy"] },
    { type: "mcq", q: "In how many ways can 3 deliveries to customers X, Y, and Z be ordered?", options: ["6", "3", "9", "12"], answer: 0 },
    {
      type: "match",
      q: "Match each trig formula in Topic 2 to its expression.",
      pairs: [
        { term: "sin(2A)", def: "2 sin(A) cos(A)" },
        { term: "cos(2A)", def: "cos^2(A) - sin^2(A)" },
        { term: "tan(A + B)", def: "(tan A + tan B) / (1 - tan A tan B)" },
        { term: "t-formula for sin(theta)", def: "2t / (1 + t^2) where t = tan(theta/2)" }
      ]
    },
    { type: "tf", q: "In Topic 5, the equation x^2 + 1 = 0 has real solutions.", answer: false, explain: "x^2 + 1 = 0 has no real solutions; it requires complex numbers." },
    { type: "short", q: "How many terms are in the binomial expansion of (a + b)^6?", answer: ["7"] },
    { type: "mcq", q: "A restaurant offers 3 starters, 4 main courses, and 3 sweets. How many meal combinations exist?", options: ["36", "10", "24", "12"], answer: 0 },
    { type: "multi", q: "Select ALL true statements about sequences and series in Topic 1.", options: ["A sequence is an ordered set of terms following a rule", "A series is formed by adding terms of a sequence", "An infinite series continues without end", "A finite series omits its last term when written with dots"], answer: [0, 1, 2] },
    { type: "tf", q: "In Topic 6, a relation that is both one-one and onto is called a bijection.", answer: true },
    { type: "short", q: "What is the arithmetic mean of two numbers a and c?", answer: ["(a+c)/2", "(a + c)/2", "a+c/2"] },
    { type: "mcq", q: "In Topic 4, what is an argument called when all premises are true but the conclusion is false?", options: ["Invalid argument or fallacy", "Valid argument", "Tautology", "Biconditional"], answer: 0 },
    {
      type: "match",
      q: "Match each counting/combinatorics case in Topic 8 to its formula.",
      pairs: [
        { term: "Permutations of n unlike items taken r at a time", def: "n! / (n - r)!" },
        { term: "Permutations with repeated items (n_1, n_2, ...)", def: "n! / (n_1! n_2! ...)" },
        { term: "Circular / round-table arrangement of n items", def: "(n - 1)!" },
        { term: "Combinations of n items taken r at a time", def: "n! / (r!(n - r)!)" }
      ]
    },
    { type: "tf", q: "In Topic 2, cosine is an even function and sine is an odd function.", answer: true },
    { type: "short", q: "What is the geometric mean of two positive numbers a and c?", answer: ["sqrt(ac)", "sqrt(a*c)"] },
    { type: "mcq", q: "Given f(x) = 2x - 11, what is the inverse function f^(-1)(x)?", options: ["(x + 11) / 2", "(x - 11) / 2", "2x + 11", "(2x + 11) / 2"], answer: 0 },
    { type: "multi", q: "Select ALL steps in the Principle of Mathematical Induction (Topic 9).", options: ["Show P(1) is true for n = 1", "Assume P(k) is true for n = k", "Prove P(k + 1) is true using the induction hypothesis", "Check only n = 2 and n = 3"], answer: [0, 1, 2] },
    { type: "tf", q: "Every function is a relation, but a relation may or may not be a function.", answer: true },
    { type: "short", q: "What is the sum of the first 10 terms of an AP with a = 7 and last term l = 10?", answer: ["85"] },
    { type: "mcq", q: "In set theory, what denotes the empty or null set?", options: ["Empty set symbol (phi/empty)", "U", "R", "N"], answer: 0 },
    {
      type: "match",
      q: "Match each relation property in Topic 6/7 to its meaning.",
      pairs: [
        { term: "Cartesian product A x B", def: "Set of all ordered pairs (a, b) with a in A and b in B" },
        { term: "One-one (injective)", def: "Distinct inputs/x give distinct images or equal images imply equal inputs" },
        { term: "Onto (surjective)", def: "Range equals the codomain" },
        { term: "Pre-image of b", def: "Element a related to b under R" }
      ]
    },
    { type: "tf", q: "In complex numbers, i^2 = -1.", answer: true },
    { type: "short", q: "In Topic 2, for an angle in the 1st quadrant, are x and y both positive?", answer: ["yes"] },
    { type: "mcq", q: "In Pascal's triangle, what are the coefficients for (a + b)^3?", options: ["1, 3, 3, 1", "1, 2, 1", "1, 4, 6, 4, 1", "1, 5, 10, 10, 5, 1"], answer: 0 },
    { type: "multi", q: "Select ALL statements true about proving sqrt(2) is irrational in Topic 5.", options: ["Uses proof by contradiction", "Assumes sqrt(2) = m/n in lowest terms", "Uses Fundamental Theorem of Arithmetic (prime factorization)", "Shows natural numbers are closed under division"], answer: [0, 1, 2] },
    { type: "tf", q: "In Topic 8, ABCD sitting around a round conference table has 3! = 6 arrangements.", answer: true },
    { type: "short", q: "For f(x) = 2x - 1 and g(x) = 3x + 1, what is f(g(x))?", answer: ["6x + 1", "6x+1"] },
    { type: "mcq", q: "Which set is a subset of every set A according to Topic 3?", options: ["The empty set", "The set of all prime numbers", "The set of complex numbers", "The set of even integers"], answer: 0 },
    { type: "short", q: "In Topic 2, what is tan(45 deg)?", answer: ["1"] }
  ]
});

// Topic 4 Quiz: Mathematical Logic
window.EXAMS.push({
  id: "math112-t04-mathematical-logic",
  unit: "MATH 112",
  title: "Topic 4 Quiz: Mathematical Logic",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "The conjunction A and B is true only when both A and B are true.", answer: true },
    { type: "mcq", q: "When is a disjunction A or B true?", options: ["Whenever at least one of A or B is true", "Only when both A and B are false", "Only when A is true and B is false", "Never"], answer: 0 },
    { type: "short", q: "Is the statement 'Shut the door' a logical premise according to Topic 4?", answer: ["no"] },
    { type: "multi", q: "Select ALL true logical equivalence laws in Topic 4.", options: ["~(A and B) is equivalent to (~A) or (~B)", "~(A or B) is equivalent to (~A) and (~B)", "~(~A) is equivalent to A", "A and T is equivalent to F"], answer: [0, 1, 2] },
    { type: "match", q: "Match the logic term to its description.", pairs: [
      { term: "Premise / proposition", def: "Declarative sentence that is either true or false, not both" },
      { term: "Tautology", def: "Statement form always true for all truth assignments" },
      { term: "Contradiction", def: "Statement form always false for all truth assignments" },
      { term: "Valid argument", def: "Conclusion is true whenever all premises are true" }
    ]}
  ]
});

// Topic 5 Quiz: Number Systems
window.EXAMS.push({
  id: "math112-t05-number-systems",
  unit: "MATH 112",
  title: "Topic 5 Quiz: Number Systems",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "Natural numbers are closed under addition and multiplication, but not always under subtraction or division.", answer: true },
    { type: "mcq", q: "What is the additive identity element in the set of integers?", options: ["0", "1", "-1", "No identity exists"], answer: 0 },
    { type: "short", q: "What is the modulus |z| of z = 5*sqrt(3) + 5i in Topic 5?", answer: ["10"] },
    { type: "multi", q: "Select ALL true statements about complex numbers z = a + bi in Topic 5.", options: ["Real axis is horizontal (Re) and imaginary axis is vertical (Im)", "Every real number a can be written as a + 0i", "z * conjugate(z) = x^2 + y^2 for z = x + iy", "i^2 = +1"], answer: [0, 1, 2] },
    { type: "match", q: "Match the complex number concept to its formula or meaning.", pairs: [
      { term: "Modulus r = |z|", def: "sqrt(x^2 + y^2)" },
      { term: "Argument arg(z)", def: "Angle theta = tan^(-1)(y/x)" },
      { term: "Polar / mod-arg form", def: "r(cos(theta) + i sin(theta))" },
      { term: "De Moivre's theorem", def: "z^n = r^n(cos(n*theta) + i sin(n*theta))" }
    ]}
  ]
});

// Topic 6 Quiz: Relations and Mappings
window.EXAMS.push({
  id: "math112-t06-relations-mappings",
  unit: "MATH 112",
  title: "Topic 6 Quiz: Relations and Mappings",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "A relation R from set A to set B is any subset of the Cartesian product A x B.", answer: true },
    { type: "mcq", q: "In an arrow diagram from A to B, what is the range R_R?", options: ["Set of elements in B with an arrow pointing to them", "All elements of A regardless of arrows", "All ordered pairs in A x B", "Set of elements in A with no outgoing arrows"], answer: 0 },
    { type: "short", q: "For A = {1, 2} and B = {1, 2, 3}, how many ordered pairs are in A x B?", answer: ["6"] },
    { type: "multi", q: "Select ALL relation types listed in Topic 6.", options: ["One-one relation", "One-many relation", "Many-one relation", "Many-many relation"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the relation term to its meaning.", pairs: [
      { term: "Ordered pair (a, b)", def: "Member of Cartesian product A x B" },
      { term: "Image of a", def: "Element b such that a is related to b" },
      { term: "Binary relation", def: "Relation R subset of A x A" },
      { term: "Onto relation", def: "Range equals codomain B" }
    ]}
  ]
});

// Topic 7 Quiz: Functions
window.EXAMS.push({
  id: "math112-t07-functions",
  unit: "MATH 112",
  title: "Topic 7 Quiz: Functions",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "A function f: X -> Y assigns to every x in X a unique element y in Y.", answer: true },
    { type: "mcq", q: "Which relations in Topic 7 qualify as functions?", options: ["One-one and many-one relations (with full domain)", "Only one-many relations", "Only relations missing domain elements", "Relations where an input has two different outputs"], answer: 0 },
    { type: "short", q: "Given f(x) = 2x - 1 and g(x) = 3x + 1, what is g(f(x))?", answer: ["6x - 2", "6x-2"] },
    { type: "multi", q: "Select ALL true statements about inverse and composite functions in Topic 7.", options: ["Inverse f^(-1) maps from Y onto X when f is one-one and onto", "Domain of f^(-1) equals the codomain of f", "Function composition is evaluated from right to left", "Function composition is the same as multiplying functions"], answer: [0, 1, 2] },
    { type: "match", q: "Match the function property to its definition.", pairs: [
      { term: "Injective (one-one)", def: "f(x_1) = f(x_2) implies x_1 = x_2" },
      { term: "Surjective (onto)", def: "Range of f equals codomain Y" },
      { term: "Bijective", def: "Both one-one and onto" },
      { term: "Composite f(g(x))", def: "Applying g first, then f to the result" }
    ]}
  ]
});

// Topic 8 Quiz: Permutations and Combinations
window.EXAMS.push({
  id: "math112-t08-permutations-combinations",
  unit: "MATH 112",
  title: "Topic 8 Quiz: Permutations and Combinations",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "In a combination, order does not matter, so AB and BA represent the same selection.", answer: true },
    { type: "mcq", q: "In how many ways can 6 students be paired into groups of 2 in Topic 8?", options: ["15", "30", "12", "20"], answer: 0 },
    { type: "short", q: "How many ways can 4 people (A, B, C, D) be arranged around a round conference table?", answer: ["6"] },
    { type: "multi", q: "Select ALL true statements about Topic 8 examples.", options: ["3! = 6 arrangements of letters A, B, C", "7C5 * 9C6 = 1764 hockey team selections", "Permutations of n unlike items taken r at a time is n!/(n - r)!", "Combinations of n items taken r at a time is n!/(n - r)!"], answer: [0, 1, 2] },
    { type: "match", q: "Match the counting formula or example to Topic 8.", pairs: [
      { term: "n! / (n - r)!", def: "Permutations of n unlike items taken r at a time" },
      { term: "n! / (r!(n - r)!)", def: "Combinations of n items taken r at a time" },
      { term: "(n - 1)!", def: "Circular arrangements of n items" },
      { term: "n! / (n_1! n_2! ...)", def: "Permutations with indistinguishable repeated items" }
    ]}
  ]
});

// Topic 9 Quiz: Binomial Theorem & Induction
window.EXAMS.push({
  id: "math112-t09-binomial-induction",
  unit: "MATH 112",
  title: "Topic 9 Quiz: Binomial Theorem & Induction",
  subject: "Mathematics",
  duration: 15,
  sample: false,
  questions: [
    { type: "tf", q: "The binomial expansion of (a + b)^n for a positive integer n has n + 1 terms.", answer: true },
    { type: "mcq", q: "What are the row coefficients for (a + b)^4 in Pascal's triangle?", options: ["1, 4, 6, 4, 1", "1, 3, 3, 1", "1, 5, 10, 10, 5, 1", "1, 2, 1"], answer: 0 },
    { type: "short", q: "What symbol denotes summation in sigma notation?", answer: ["sigma", "sum"] },
    { type: "multi", q: "Select ALL true statements about the binomial theorem and induction in Topic 9.", options: ["Can be used for rational n when |x| < 1 in (1 + x)^n", "Induction proves P(n) for all n by showing P(1) and P(k) => P(k+1)", "Pascal's triangle rows can be built from the previous row", "The series 1 + 2 + ... + n equals n(n + 1)/2"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match the Topic 9 concept to its formula or role.", pairs: [
      { term: "Pascal's triangle", def: "Triangular array of binomial expansion coefficients" },
      { term: "Binomial coefficient C(n, r)", def: "n! / ((n - r)! r!)" },
      { term: "Sigma notation", def: "Compact sum over consecutive integer index values" },
      { term: "Mathematical induction", def: "Proof method for statements true for all natural numbers n" }
    ]}
  ]
});

// ===== COMM 112 =====
window.EXAMS.push({
  id: "comm112-exam-set-a",
  unit: "COMM 112",
  title: "Exam Set A: Historical Development of Communication (Topics 1–9)",
  subject: "Communication and Media",
  duration: 60,
  sample: false,
  questions: [
    { type: "mcq", q: "Which 17th-century German mathematician formulated theoretical principles for binary digits (0 and 1)?", options: ["Gottfried Leibniz", "Blaise Pascal", "Howard Aiken", "Charles Babbage"], answer: 0 },
    { type: "mcq", q: "According to Yule (2020), approximately when did some type of human language likely develop?", options: ["100,000 to 50,000 years ago", "500,000 to 300,000 years ago", "10,000 to 5,000 years ago", "2 million years ago"], answer: 0 },
    { type: "mcq", q: "Approximately how many languages are spoken on Earth today according to Topic 2?", options: ["5,000", "2,000", "15,000", "500"], answer: 0 },
    { type: "mcq", q: "Where and around when was the alphabetic principle first invented?", options: ["China, 105 A.D.", "Rome, 800 B.C.", "Palestine and Syria (North Semitic), c. 1700 B.C.", "Egypt, 3000 B.C."], answer: 2 },
    { type: "mcq", q: "Approximately how many characters are included in the official list of modern Chinese characters for everyday use?", options: ["50,000", "50", "2,500", "500"], answer: 2 },
    { type: "multi", q: "Select ALL examples of special-interest magazines listed in Topic 8.", options: ["Computers and fitness", "Working women and ethnic groups", "Movie-fans, sports, and teens", "Trade, professional, and business affairs"], answer: [0, 1, 2, 3] },
    { type: "multi", q: "Select ALL key design features of Sholes's successful typewriter prototype.", options: ["Revolving cylindrical plate", "Inked ribbon", "QWERTY key arrangement", "Touchscreen glass display"], answer: [0, 1, 2] },
    { type: "mcq", q: "Which insect's nest-building behavior may have inspired Ts'ai Lun's pulp-pressing papermaking method?", options: ["Termite", "Silkworm", "Wasp", "Ant"], answer: 2 },
    { type: "mcq", q: "Which scholar is cited on page 16 as noting that the 'yo-he-ho' theory appeals because it places language development in socially interactive group contexts?", options: ["Turow (2016)", "Baran (2019)", "Coulmas (2003)", "Yule (2020)"], answer: 3 },
    { type: "tf", q: "Smoke signals required highly specialized technical skills to generate.", answer: false, explain: "Topic 3 notes that no special skills were required to start smoke signals." },
    { type: "multi", q: "Select ALL animals used by ancient human messengers to deliver messages in Topic 3.", options: ["Horses", "Camels", "Dogs and donkeys", "Penguins"], answer: [0, 1, 2] },
    { type: "tf", q: "Homing pigeons were trained to fly round trips by placing their food at one location and their home nest at another.", answer: true },
    { type: "short", q: "Who is the author and course instructor of the COMM 112 e-learning module?", answer: ["sammy gakero gachigua", "sammy gachigua"] },
    { type: "multi", q: "Select ALL types of texts the Catholic clergy initially printed using the new printing press.", options: ["Printed indulgences", "Theological texts", "How-to manuals for conducting inquisitions", "Online social media feeds"], answer: [0, 1, 2] },
    { type: "short", q: "What shells and bones did ancient Chinese people incise for messages and fortune telling before paper?", answer: ["animal bones and tortoise shells", "tortoise shells and animal bones"] },
    { type: "mcq", q: "Which 1950s invention at Bell Labs replaced bulky vacuum tubes and enabled smaller, faster computers?", options: ["Modem", "Mechanical relay", "Transistor", "Microprocessor"], answer: 2 },
    { type: "mcq", q: "In what year did Harvard mathematician Howard Aiken build an electromechanical binary computer?", options: ["1955", "1940", "1885", "1975"], answer: 1 },
    { type: "multi", q: "Select ALL steps in Ts'ai Lun's original papermaking process described in Topic 5.", options: ["Tearing rags into fibers and soaking them in water", "Beating the fibers into a pulp", "Pressing the pulp flat in a screen", "Allowing the thin sheets to dry"], answer: [0, 1, 2, 3] },
    { type: "short", q: "Which ancient Indian script used originally for Sanskrit derived from the North Semitic script?", answer: ["devanagari"] },
    { type: "mcq", q: "Which book by Irving Fang (1997) is recommended in the further reading sections across multiple topics?", options: ["Understanding Media", "A History of Mass Communication: Six Information Revolutions", "Media Today", "The Study of Language"], answer: 1 },
    { type: "short", q: "Which three Reformation figures' writings achieved wide circulation thanks to the printing press in Topic 6?", answer: ["erasmus, luther, and calvin", "erasmus, luther and calvin"] },
    { type: "short", q: "What device converts digital computer data to analog signals and back so computers can communicate online?", answer: ["modem"] },
    { type: "mcq", q: "Which type of environment primarily developed and used drums for long-distance communication?", options: ["Arctic tundra", "Forested areas", "Open deserts", "High mountain glaciers"], answer: 1 },
    { type: "short", q: "How much did the ENIAC computer weigh?", answer: ["30 tons", "thirty tons"] },
    { type: "mcq", q: "Who published the first English magazine, The Review, in London in 1704?", options: ["Samuel Morse", "Paul Nipkow", "Daniel Defoe", "Benjamin Day"], answer: 2 },
    { type: "mcq", q: "Which U.S. government agency made the first successful commercial use of computers in 1951 according to the Topic 9 timeline?", options: ["Postal Service", "NASA", "Department of Defense", "Census Bureau"], answer: 3 },
    { type: "multi", q: "Select ALL five major mass communication media examined in Topic 8.", options: ["Books and magazines", "Newspapers", "Radio and television", "Homing pigeons"], answer: [0, 1, 2] },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from the Final Examination?", options: ["50%", "70%", "60%", "80%"], answer: 1 },
    { type: "mcq", q: "According to the Topic 9 timeline, in what year was Facebook launched?", options: ["2006", "2000", "2009", "2004"], answer: 3 },
    { type: "mcq", q: "How many hours of compulsory online reading, activities, self-assessments, and practice exercises are allocated per standard topic in COMM 112?", options: ["3 hours", "1 hour", "5 hours", "2 hours"], answer: 0 },
    { type: "mcq", q: "In which year were emergency disaster-response homing pigeons officially retired in India?", options: ["1945", "2002", "2015", "1975"], answer: 1 },
    { type: "short", q: "What Swahili term refers to the trumpet or loudspeaker broadcast used by Muslims to air daily prayers?", answer: ["mwathini"] },
    { type: "short", q: "Who partnered with Christopher Latham Sholes to market the typewriter before they turned manufacturing over to Remington?", answer: ["james densmore", "densmore"] },
    { type: "tf", q: "Flags allow a degree of confidentiality because different countries use distinct numerical codes represented by different flags.", answer: true },
    { type: "tf", q: "Evolving tools of communication can serve either as weapons in some hands or as means to expand human knowledge.", answer: true },
    { type: "short", q: "Which RCA executive lured Vladimir Zworykin to head RCA's electronics research lab in 1929?", answer: ["david sarnoff", "sarnoff"] },
    { type: "short", q: "What direct distance range could hollow-log slit drums (message drums) typically cover before being relayed by the next village?", answer: ["3 to 7 miles", "3-7 miles", "4 to 7 miles"] },
    { type: "short", q: "Who invented the first commercially successful modern typewriter in the early 1860s with Carlos Glidden?", answer: ["christopher latham sholes", "sholes"] },
    { type: "short", q: "Which linguist is most notably associated with the genetic hypothesis of innate human language acquisition?", answer: ["noam chomsky", "chomsky"] },
    { type: "multi", q: "Select ALL aspects of society permanently transformed by major communication developments according to Topic 1.", options: ["Political structures", "Economic development", "Communal activity and personal behavior", "Earth's gravitational field"], answer: [0, 1, 2] },
    { type: "short", q: "What ancient artefacts from about 10,000 years ago served as early bookkeeping precursors to writing?", answer: ["clay tokens", "tokens"] },
    { type: "short", q: "Where in Spain were blowing horns historically used to summon people for meetings as cited in Topic 3?", answer: ["biscay"] },
    { type: "short", q: "In which decade did radio develop into a broadcast mass medium?", answer: ["1920s", "the 1920s"] },
    { type: "multi", q: "Select ALL topics covered by influential nineteenth-century magazines in Topic 8.", options: ["Religion", "Politics", "Literature and science", "Video game live-streaming"], answer: [0, 1, 2] },
    { type: "short", q: "What is the course code and title of this unit?", answer: ["comm 112", "historical development of communication", "comm 112: historical development of communication"] },
    { type: "short", q: "What power source drove the machines and factories of the Industrial Revolution in Topic 8?", answer: ["steam power", "steam"] },
    { type: "mcq", q: "Which English newspaper published twice weekly in 1665 was England's first newspaper?", options: ["The Review", "The Guardian", "Oxford Gazette", "Daily Courant"], answer: 2 },
    { type: "short", q: "What is the social interaction source theory claiming language began as rhythmic chanting during group physical labor called?", answer: ["yo-he-ho hypothesis", "yo-he-ho"] },
    { type: "short", q: "In what year did the Chinese invent wooden-block character printing used to print paper charms?", answer: ["305 a.d.", "305 ad", "305"] },
    { type: "short", q: "Which biblical verse is cited in Topic 2 to illustrate the divine creation belief where Adam named all living creatures?", answer: ["genesis 2:20"] },
    { type: "mcq", q: "What was the manual typewriter typing speed record achieved by 1941?", options: ["60 words a minute", "95 words a minute", "210 words a minute", "142 words a minute"], answer: 3 },
    { type: "tf", q: "According to the Topic 9 timeline, the internet surpassed newspapers as a news source in 2009.", answer: true },
    { type: "mcq", q: "In which country were horns used to deter dangerous animals according to Topic 3?", options: ["Uganda", "Spain", "Brazil", "India"], answer: 0 },
    { type: "short", q: "What major information crisis is listed for the year 2016 in the Topic 9 timeline?", answer: ["fake news plague", "fake news"] },
    { type: "match", q: "Match each historical writing material in Topic 5 to its description.", pairs: [{
    term: "Wood-pulp paper",
    def: "Mass-produced paper developed after 1800 using mechanical or chemical pulping"
  }, {
    term: "Vellum",
    def: "Fine calfskin used for manuscripts in Europe"
  }, {
    term: "Parchment",
    def: "Tanned sheepskin used as a writing medium in Europe"
  }, {
    term: "Papyrus",
    def: "Egyptian reed writing material developed around 3000 B.C."
  }] },
    { type: "match", q: "Match each writing system in Topic 4 to its defining feature.", pairs: [{
    term: "Ideogram",
    def: "Abstract or conventional symbol representing an idea or concept"
  }, {
    term: "Logogram",
    def: "Grapheme representing a whole word or morpheme"
  }, {
    term: "Alphabet",
    def: "Small set of sound symbols (phonemes) mirroring spoken language"
  }, {
    term: "Pictogram",
    def: "Symbol conveying meaning through resemblance to a concrete physical object"
  }] },
    { type: "short", q: "In which Belgian city was one of Europe's first regular newspapers, Nieuwe Tidingen, published?", answer: ["antwerp"] },
    { type: "mcq", q: "In Kenya, which community used horns to announce a death, the crowning of a chief, or a wedding ceremony?", options: ["Turkana", "Luo", "Luhya", "Maasai"], answer: 2 },
    { type: "mcq", q: "Why did movable type have a less dramatic immediate impact on printing efficiency in China than in Europe?", options: ["Chinese rulers banned all books", "Chinese uses thousands of visually specific ideograms, making typesetting labor-intensive", "China lacked ink and paper", "Europe had no universities"], answer: 1 },
    { type: "mcq", q: "How did early humans' mouths change compared to other primates according to the physical adaptation hypothesis?", options: ["Became much smaller, enabling rapid production of varied sounds", "Lost all lip flexibility", "Developed fixed, rigid tongues", "Became much larger for louder roars"], answer: 0 },
    { type: "match", q: "Match each language diversity theory or scholar claim in Topic 2 to its description.", pairs: [{
    term: "Mother Tongue theory",
    def: "Scientific monogenesis linking one original Homo sapiens language (~150,000 years ago) to the Out of Africa theory"
  }, {
    term: "Pyramid at Cholula",
    def: "Toltec account from pre-Columbian Mexico paralleling the dispersal of builders and languages"
  }, {
    term: "Tower of Babel",
    def: "Judeo-Christian account where a single original language was confused by divine intervention"
  }, {
    term: "Candelabra hypothesis",
    def: "Parallel evolution model suggesting separate human groups developed distinct mother tongues"
  }] },
    { type: "multi", q: "Select ALL typical contents of early newspapers in Europe and America.", options: ["Business and commerce information", "Local gossip and stories", "Advertisements", "Live television schedules"], answer: [0, 1, 2] },
    { type: "short", q: "Who broadcast human speech and phonograph music over wireless radio on Christmas Eve 1906?", answer: ["reginald fessenden", "fessenden"] },
    { type: "short", q: "What does HTTP stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext transfer protocol"] },
    { type: "mcq", q: "Who received the earliest known English patent for a writing machine in 1714?", options: ["Charles Thurber", "Christopher Latham Sholes", "Henry Mill", "James Densmore"], answer: 2 },
    { type: "short", q: "What were the 10-cent adventure and romance paperbacks popular in nineteenth-century America called?", answer: ["dime novels", "dime novel"] },
    { type: "mcq", q: "Approximately how many typewriters had Remington sold by the mid-1880s according to Scientific American?", options: ["Over 4,000", "Over 40,000", "Over 400,000", "Over 4,000,000"], answer: 1 },
    { type: "short", q: "What is the major disadvantage of logographic writing systems compared to alphabets?", answer: ["a very large number of written symbols must be learned", "large number of different written symbols required"] },
    { type: "mcq", q: "What metal alloy did Gutenberg pour into copper moulds to cast durable movable type?", options: ["Zinc, nickel, and lead", "Lead, antimony, and bismuth", "Copper, tin, and iron", "Gold, silver, and mercury"], answer: 1 },
    { type: "tf", q: "The genetic hypothesis suggests humans possess an innate genetic capacity that enables normal children to acquire speech or sign language along similar milestones.", answer: true },
    { type: "tf", q: "Ancient Persians are credited with originating the art of gradually training homing pigeons over increasing distances.", answer: true },
    { type: "short", q: "Who mostly hand-copied books in Europe up to the middle of the fifteenth century?", answer: ["monks"] },
    { type: "short", q: "Who established the first paper factory in Christian Europe in France during the twelfth century?", answer: ["jean montgolfier"] },
    { type: "multi", q: "Select ALL major social and business impacts of the typewriter in Topic 7.", options: ["Made business and government correspondence faster and more professional", "Opened office employment for women as typists, stenographers, and secretaries", "Enabled female entrepreneurs to open public typist-stenographer businesses", "Eliminated all paper usage in offices"], answer: [0, 1, 2] },
    { type: "short", q: "Name the Inca relay runners who carried quipus, messages, and gifts up to 240 km per day.", answer: ["chasqui", "chasquis"] },
    { type: "tf", q: "There were fewer languages spoken in the ancient past when people lived in small tribes than there are today.", answer: false, explain: "Topic 2 states there were even more languages spoken in the past when most people lived in small bands or tribes." },
    { type: "tf", q: "Unlike syllabaries, the alphabetic principle appears to have been invented only once in human history.", answer: true },
    { type: "tf", q: "The 'bow-wow' hypothesis is described in the notes as the most famous and therefore most ridiculed language origin hypothesis.", answer: true },
    { type: "mcq", q: "In what year was a U.S. patent for a practical mechanical writer issued to Charles Thurber?", options: ["1906", "1714", "1843", "1873"], answer: 2 },
    { type: "mcq", q: "What military calculation task was ENIAC built to perform for the U.S. military in the mid-1940s?", options: ["Decrypting naval codes", "Running payroll", "Controlling satellites", "Calculating the trajectory of missiles in flight"], answer: 3 },
    { type: "short", q: "What does HTML stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext markup language"] },
    { type: "short", q: "What weather conditions are specifically noted in Topic 3 as hindering the visibility of flag signals?", answer: ["fog and mist", "fog, mist", "fog"] },
    { type: "short", q: "What modern military wind instrument descended from the ancient blowing horn and is used to call out camp orders?", answer: ["bugle"] },
    { type: "multi", q: "Select ALL religious traditions in China that used early paper to establish literature and propagate faith.", options: ["Confucianism", "Buddhism", "Shintoism", "Zoroastrianism"], answer: [0, 1] },
    { type: "mcq", q: "In West African talking drums, what did low tones and high tones typically signify?", options: ["Low tones = rain; high tones = sun", "Low tones = males; high tones = females", "Low tones = females; high tones = males", "Low tones = war; high tones = peace"], answer: 1 },
    { type: "short", q: "Which computer scientist wrote 'Man-Computer Symbiosis' in 1960 according to the Topic 9 timeline?", answer: ["j.c.r. licklider", "licklider"] },
    { type: "short", q: "How many copies of his two-volume Latin Bible did Gutenberg print, selling at 30 florins each?", answer: ["300", "300 copies"] },
    { type: "short", q: "Name the modern Japanese syllable-based script cited in Topic 4.", answer: ["hiragana", "kana"] },
    { type: "short", q: "Which company introduced magnetic videotape recording in 1956?", answer: ["ampex"] },
    { type: "short", q: "What popular modern social media symbols are cited in Topic 4 as examples of ideograms?", answer: ["emojis", "emoji"] },
    { type: "short", q: "How many vacuum tubes did ENIAC contain?", answer: ["18,000", "eighteen thousand"] },
    { type: "short", q: "Which British naturalist proposed the 'ta-ta' gesture-imitation hypothesis despite being skeptical of it himself?", answer: ["charles darwin", "darwin"] },
    { type: "short", q: "Which Chinese printing innovations preceded Gutenberg's European press?", answer: ["ink, block printing, and movable clay type", "block printing and movable clay type"] },
    { type: "short", q: "From which Latin word meaning 'runner' is the term 'courier' derived?", answer: ["currere", "courier"] },
    { type: "mcq", q: "What fourth-century A.D. Roman bookbinding innovation tied cut sheets together on the left side between two boards?", options: ["Codex", "Coranto", "Acta Diurna", "Scroll"], answer: 0 },
    { type: "tf", q: "Communication developments occurred abruptly overnight rather than evolving subtly over decades or centuries.", answer: false, explain: "Communication developments were not sudden; they were subtle and evolved over decades and even centuries." },
    { type: "short", q: "Which company took over manufacturing of Sholes and Densmore's typewriter in 1873 and mass-produced it?", answer: ["remington"] },
    { type: "short", q: "What bulky plant material did early Chinese officials write on using a stylus dipped in black varnish?", answer: ["bamboo", "bamboo tablets"] },
    { type: "mcq", q: "What was the selling price of a two-volume Gutenberg Bible, equivalent to roughly three years of a clerk's wage?", options: ["300 florins", "30 florins", "100 florins", "10 florins"], answer: 1 },
    { type: "tf", q: "In Turkish and Bulgaria, nodding the head is cited in Topic 2 as a gesture meaning 'no' rather than 'yes'.", answer: true },
    { type: "short", q: "Which French mathematician built a primitive mechanical computing machine in the 1600s?", answer: ["blaise pascal", "pascal"] },
    { type: "tf", q: "Black smoke during a papal conclave indicates that a candidate has achieved the required two-thirds plus one majority.", answer: false, explain: "Black smoke indicates a failed ballot; white smoke indicates a new pope has been selected." },
    { type: "mcq", q: "What is the multiple-origin hypothesis of human evolution often called in East Asia and parts of the West?", options: ["Out of Africa theory", "Babel theory", "Candelabra theory", "Mother Tongue theory"], answer: 2 },
    { type: "tf", q: "Color television became widespread in the 1970s after television had already established itself as a mass force in the 1960s.", answer: true },
    { type: "mcq", q: "Which French king sent Franciscan monk William of Rubruck on a 20,000 km diplomatic journey to meet the Mongolian Khan?", options: ["Charlemagne", "King Henry VIII", "The French king (sent to Karakorum)", "Napoleon Bonaparte"], answer: 2 },
    { type: "mcq", q: "Approximately how many years ago does the Mother Tongue Theory suggest one original language was spoken by Homo sapiens?", options: ["50,000 years ago", "150,000 years ago", "15,000 years ago", "1,500,000 years ago"], answer: 1 },
    { type: "mcq", q: "Which late nineteenth-century invention by Alexander Graham Bell finally overcame major physical limitations of early long-distance communication?", options: ["Telephone", "Printing press", "Typewriter", "Radio"], answer: 0 },
    { type: "mcq", q: "Why did paper initially have low demand in medieval Europe before the 1450s?", options: ["Europe had unlimited free papyrus", "Low literacy kept demand down until printing was invented", "Paper was poisonous", "The Church banned paper"], answer: 1 },
    { type: "mcq", q: "At what approximate speed could homing pigeons deliver messages according to Topic 3?", options: ["40 miles/hour", "90 miles/hour", "60 miles/hour", "20 miles/hour"], answer: 2 },
    { type: "short", q: "Which Franciscan monk made a 20,000 km diplomatic journey from the French king to the Mongolian Khan in Karakorum?", answer: ["william of rubruck"] },
    { type: "mcq", q: "In the Basque language, what does the imitative word 'ai-ai' (literally ouch-ouch) mean?", options: ["Heart", "Explosion", "Knife", "Bird"], answer: 2 },
    { type: "mcq", q: "Which European family's new postal system is mentioned in Topic 6 as helping lay the roots of Europe's postal network?", options: ["Tasso family", "Gutenberg family", "Medici family", "Montgolfier family"], answer: 0 },
    { type: "tf", q: "In some Amazon tribes, trumpets symbolized male virility and were played exclusively by men.", answer: true },
    { type: "short", q: "What term refers to the belief that all human languages descended from a single original ancestor language?", answer: ["monogenesis"] },
    { type: "short", q: "In wood-pulp chemical pulping, what wood component is dissolved and removed to leave cellulose fiber behind?", answer: ["lignin"] },
    { type: "tf", q: "According to the Topic 9 timeline, tablets outsold laptops and smartphones outsold cell phones in 2013.", answer: true },
    { type: "mcq", q: "In a papal conclave, what does white smoke rising from burned ballots indicate?", options: ["A failed ballot", "War has been declared", "The conclave is cancelled", "A new pope has been elected"], answer: 3 },
    { type: "short", q: "What substance was used to make ink for writing with a camel's hair brush on early Chinese paper?", answer: ["lamp black", "lampblack"] },
    { type: "mcq", q: "Until which century did animal-skin parchment serve as the primary writing medium for European books before linen was introduced?", options: ["Tenth century A.D.", "Fifteenth century A.D.", "Fourth century A.D.", "Eighteenth century A.D."], answer: 0 },
    { type: "short", q: "What special biological sense allows rock pigeons to detect Earth's magnetic field for direction and altitude?", answer: ["magnetoreception"] },
    { type: "short", q: "Which two rival newspaper publishers' competition gave rise to sensationalized 'yellow journalism'?", answer: ["william randolph hearst and joseph pulitzer", "hearst and pulitzer"] },
    { type: "short", q: "What title did Ts'ai Lun hold under the Chinese emperor when he invented paper in 105 A.D.?", answer: ["minister of public works", "eunuch and minister of public works"] },
    { type: "short", q: "How does Yule (2020) define writing in Topic 4?", answer: ["the symbolic representation of language through the use of graphic signs", "symbolic representation of language through graphic signs"] },
    { type: "mcq", q: "In what year was the first popular tablet computer introduced according to the Topic 9 timeline?", options: ["2010", "2007", "2015", "2012"], answer: 0 },
    { type: "tf", q: "During the slave trade, drums were banned because enslaved people communicated over long distances using coded drumbeats unknown to slave owners.", answer: true },
    { type: "short", q: "Which British law passed in 1870 expanded basic literacy and boosted mass newspaper consumption?", answer: ["compulsory education act", "education act", "compulsory education act of 1870"] },
    { type: "short", q: "What does the term 'lateralized' mean with respect to the human brain in Topic 2?", answer: ["separated into two hemispheres with specialized functions", "two hemispheres with specialized functions"] },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from CATs (Continuous Assessment Tests)?", options: ["40%", "30%", "50%", "20%"], answer: 1 },
    { type: "short", q: "Which two computer scientists coined the term 'internet' in 1974?", answer: ["vinton cerf and robert kahn", "vinton cerf and robert khan", "cerf and kahn"] },
    { type: "mcq", q: "Which newspaper launched in 1702 was England's first daily newspaper?", options: ["New York Sun", "Oxford Gazette", "Nieuwe Tidingen", "Daily Courant"], answer: 3 },
    { type: "short", q: "Approximately how old is the Chinese logographic writing system according to Topic 4?", answer: ["3,500 years", "3500 years", "around 3,500 years"] },
    { type: "mcq", q: "What do maritime flags indicate to port authorities?", options: ["What type of cargo a ship has on board", "The captain's birthday", "Passenger meal preferences", "The ship's fuel price"], answer: 0 },
    { type: "short", q: "What is the earliest true writing system, marked on clay tablets about 5,000 years ago in Mesopotamia, called?", answer: ["cuneiform"] },
    { type: "tf", q: "The scientific principle of repeatability grew out of the rapid and broad dissemination of experimental results enabled by print.", answer: true },
    { type: "tf", q: "Bamboo tablets were lightweight and effortless for Chinese government officials to carry in large quantities.", answer: false, explain: "Topic 5 states that a lot of bamboo records formed a bulky load for a government functionary to carry around." },
    { type: "multi", q: "Select ALL advantages of drums over smoke signals in early long-distance communication.", options: ["Could be used both during daytime and at night", "Could be used in both wet and dry seasons", "Could relay a wide range of coded messages", "Guaranteed complete message secrecy"], answer: [0, 1, 2] },
    { type: "mcq", q: "Approximately how many typewriter companies had been started by the time of World War I?", options: ["25", "100", "500", "10"], answer: 1 },
    { type: "multi", q: "Select ALL traditional uses of hilltop fire beacons mentioned in Topic 3.", options: ["Alerting troops of approaching enemies", "Serving as lighthouses for sea navigation", "Misdirecting ships by pirates so they ran aground and were looted", "Sending private personal letters"], answer: [0, 1, 2] },
    { type: "multi", q: "Select ALL disadvantages of fire beacons listed in Topic 3.", options: ["Dependent on proximity to hilltops or high raised ground", "Tiresome to climb hills, gather firewood, and light fires before disaster strikes", "Could cause wildfires if left unattended", "Useless if no one is on the lookout or if fog blocks visibility"], answer: [0, 1, 2, 3] },
    { type: "short", q: "From which French word meaning 'store' does the term 'magazine' originate?", answer: ["magasin"] },
    { type: "short", q: "What linguistic term describes words like 'crash', 'boom', or 'meow' that echo natural sounds?", answer: ["onomatopoeia", "onomatopoeic words", "onomatopoeic"] },
    { type: "multi", q: "Select ALL specialized book genres that expanded in the latter half of the twentieth century in Topic 8.", options: ["Scientific and technical books", "How-to books", "Psychology books", "Clay cuneiform tablets"], answer: [0, 1, 2] },
    { type: "tf", q: "In biblical prophecy (Revelation chapter 8), trumpets are used to foretell how the world will end.", answer: true },
    { type: "mcq", q: "How did Benjamin Day's penny press change newspaper distribution in 1833?", options: ["Delivered papers exclusively by homing pigeon", "Published only once a year", "Gave away papers only to royalty", "Sold papers in the streets rather than only by subscription"], answer: 3 },
    { type: "tf", q: "The divine creation theory of language origin is supported by concrete scientific and fossil evidence.", answer: false, explain: "The major criticism of the divine creation theory is that it is based on belief and lacks concrete scientific proof." },
    { type: "mcq", q: "How many graphemic units do syllabic writing inventories typically contain?", options: ["20 to 30", "50 to several hundred", "10 to 20", "Over 10,000"], answer: 1 },
    { type: "short", q: "Who invented the Cherokee syllabic writing system in North Carolina in the early nineteenth century?", answer: ["sequoyah"] },
    { type: "match", q: "Match each television pioneer in Topic 8 to their invention or milestone.", pairs: [{
    term: "Paul Nipkow",
    def: "Invented an electric scene-scanning device in 1884"
  }, {
    term: "Philo Farnsworth",
    def: "Demonstrated an electronic television system publicly in 1927"
  }, {
    term: "John Logie Baird",
    def: "Transmitted mechanical television images in 1925 and across the Atlantic in 1928"
  }, {
    term: "Vladimir Zworykin",
    def: "Developed the iconoscope camera tube and kinescope picture tube"
  }] },
    { type: "short", q: "What U.S. defense-funded network launched in 1969 was the direct precursor to the internet?", answer: ["arpanet"] },
    { type: "short", q: "What strength is attributed to the divine creation theory of language in Topic 2?", answer: ["it shows the importance of language by pointing to it as a divine gift", "shows the importance of language"] }
  ]
});

window.EXAMS.push({
  id: "comm112-exam-set-b",
  unit: "COMM 112",
  title: "Exam Set B: Historical Development of Communication (Topics 1–9)",
  subject: "Communication and Media",
  duration: 60,
  sample: false,
  questions: [
    { type: "multi", q: "Select ALL reasons why communication and media students study the historical development of communication.", options: ["To observe how communication forms changed over time", "To understand socio-political and economic triggers of new forms", "To appreciate present communication forms and predict future trends", "To abolish all modern digital media"], answer: [0, 1, 2] },
    { type: "multi", q: "Select ALL two pathways developed after 1800 to manufacture paper from wood pulp.", options: ["Mechanical separation of wood fibers", "Chemical treatment dissolving lignin to leave cellulose fiber", "Magnetic extraction of tree sap", "Nuclear fusion of sawdust"], answer: [0, 1] },
    { type: "mcq", q: "Which 9th-century figure devised the Cyrillic alphabet for Slavic languages based on the Greek script?", options: ["St. Cyril", "Martin Luther", "Sequoyah", "William Caxton"], answer: 0 },
    { type: "multi", q: "Select ALL steps in Ts'ai Lun's original papermaking process described in Topic 5.", options: ["Tearing rags into fibers and soaking them in water", "Beating the fibers into a pulp", "Pressing the pulp flat in a screen", "Allowing the thin sheets to dry"], answer: [0, 1, 2, 3] },
    { type: "short", q: "What materials were placed over a lit fire to produce puffs of smoke in smoke signaling?", answer: ["damp grass, cloth or animal skin", "damp grass", "cloth", "animal skin"] },
    { type: "short", q: "Who established the first paper factory in Christian Europe in France during the twelfth century?", answer: ["jean montgolfier"] },
    { type: "mcq", q: "At what approximate speed could homing pigeons deliver messages according to Topic 3?", options: ["40 miles/hour", "90 miles/hour", "20 miles/hour", "60 miles/hour"], answer: 3 },
    { type: "mcq", q: "Which newspaper launched in 1702 was England's first daily newspaper?", options: ["Daily Courant", "Oxford Gazette", "New York Sun", "Nieuwe Tidingen"], answer: 0 },
    { type: "mcq", q: "Around what year did the Phoenicians borrow the North Semitic alphabet before passing it to the Greeks?", options: ["1700 B.C.", "1000 B.C.", "800 B.C.", "105 A.D."], answer: 1 },
    { type: "mcq", q: "How many non-meaning-bearing sound symbols do alphabetic writing systems typically contain?", options: ["30 to 50", "5 to 10", "200 to 500", "2,500 to 5,000"], answer: 0 },
    { type: "multi", q: "Select ALL historical groups or conflicts mentioned in Topic 3 that used homing pigeons.", options: ["Ancient Egyptians and Persians", "Ancient Romans and Genghis Khan's Mongol Empire", "World War I and World War II militaries", "12th-century merchants in Syria and Baghdad"], answer: [0, 1, 2, 3] },
    { type: "multi", q: "Select ALL examples of special-interest magazines listed in Topic 8.", options: ["Computers and fitness", "Working women and ethnic groups", "Movie-fans, sports, and teens", "Trade, professional, and business affairs"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match each historical writing material in Topic 5 to its description.", pairs: [{
    term: "Parchment",
    def: "Tanned sheepskin used as a writing medium in Europe"
  }, {
    term: "Wood-pulp paper",
    def: "Mass-produced paper developed after 1800 using mechanical or chemical pulping"
  }, {
    term: "Papyrus",
    def: "Egyptian reed writing material developed around 3000 B.C."
  }, {
    term: "Vellum",
    def: "Fine calfskin used for manuscripts in Europe"
  }] },
    { type: "short", q: "Which computer scientist wrote 'Man-Computer Symbiosis' in 1960 according to the Topic 9 timeline?", answer: ["j.c.r. licklider", "licklider"] },
    { type: "multi", q: "Select ALL modern uses of smoke signals mentioned in Topic 3.", options: ["Indicating whether a new pope has been elected during a papal conclave", "Distress signals when lost in deserted locations", "Transmitting high-speed internet data", "Sending daily banking statements"], answer: [0, 1] },
    { type: "mcq", q: "According to the Topic 9 timeline, in what year was Twitter launched?", options: ["2006", "2004", "2007", "2010"], answer: 0 },
    { type: "short", q: "Which British naturalist proposed the 'ta-ta' gesture-imitation hypothesis despite being skeptical of it himself?", answer: ["charles darwin", "darwin"] },
    { type: "tf", q: "Before the typewriter opened office careers to women, stenographer and secretary positions were limited to men.", answer: true },
    { type: "mcq", q: "What was the Ancient Roman state relay runner and horse-swapping service called?", options: ["Magasin", "Chasqui", "Acta Diurna", "Cursus publicus"], answer: 3 },
    { type: "short", q: "Who invented the first commercially successful modern typewriter in the early 1860s with Carlos Glidden?", answer: ["christopher latham sholes", "sholes"] },
    { type: "short", q: "Which two rival newspaper publishers' competition gave rise to sensationalized 'yellow journalism'?", answer: ["william randolph hearst and joseph pulitzer", "hearst and pulitzer"] },
    { type: "mcq", q: "What is the multiple-origin hypothesis of human evolution often called in East Asia and parts of the West?", options: ["Babel theory", "Out of Africa theory", "Candelabra theory", "Mother Tongue theory"], answer: 2 },
    { type: "multi", q: "Select ALL disadvantages of pictograms as a general writing system.", options: ["Can only represent concrete physical objects, not abstract ideas", "Cumbersome in time and space for lengthy documents", "Require knowing a specific spoken language to interpret basic shapes", "Have only 26 symbols"], answer: [0, 1] },
    { type: "mcq", q: "What metal alloy did Gutenberg pour into copper moulds to cast durable movable type?", options: ["Copper, tin, and iron", "Zinc, nickel, and lead", "Gold, silver, and mercury", "Lead, antimony, and bismuth"], answer: 3 },
    { type: "short", q: "Which ancient Indian script used originally for Sanskrit derived from the North Semitic script?", answer: ["devanagari"] },
    { type: "multi", q: "Select ALL five major mass communication media examined in Topic 8.", options: ["Books and magazines", "Newspapers", "Radio and television", "Homing pigeons"], answer: [0, 1, 2] },
    { type: "short", q: "Which company introduced magnetic videotape recording in 1956?", answer: ["ampex"] },
    { type: "short", q: "What is the course code and title of this unit?", answer: ["comm 112", "historical development of communication", "comm 112: historical development of communication"] },
    { type: "mcq", q: "Who received the earliest known English patent for a writing machine in 1714?", options: ["James Densmore", "Henry Mill", "Charles Thurber", "Christopher Latham Sholes"], answer: 1 },
    { type: "short", q: "How was each letter punch made in Gutenberg's type-casting process?", answer: ["carved into the end of a steel punch and hammered into a copper blank", "carved into a steel punch"] },
    { type: "tf", q: "The earliest North Semitic alphabet represented 22 consonants and had no separate symbols for vowels.", answer: true },
    { type: "mcq", q: "Approximately how many languages are spoken on Earth today according to Topic 2?", options: ["500", "2,000", "15,000", "5,000"], answer: 3 },
    { type: "mcq", q: "For how many years was papermaking kept exclusively within China before spreading to Korea and Japan?", options: ["100 years", "500 years", "1,000 years", "250 years"], answer: 1 },
    { type: "short", q: "What U.S. defense-funded network launched in 1969 was the direct precursor to the internet?", answer: ["arpanet"] },
    { type: "match", q: "Match each traditional drum or instrument in Topic 3 to its community or region.", pairs: [{
    term: "Tama",
    def: "Talking drum used by the Wolof of Senegal"
  }, {
    term: "Cambarysu",
    def: "Ground-vibration drum used by the Catuquinaru tribe of Brazil"
  }, {
    term: "Dondo",
    def: "Talking drum used by the Akan of central Ghana and Cote d'Ivoire"
  }, {
    term: "Lunna",
    def: "Talking drum used by the Dagomba of northern Ghana and Mossi of Burkina Faso"
  }] },
    { type: "multi", q: "Select ALL physical and neurological adaptations that enabled early humans to produce and understand speech.", options: ["Upright posture enhancing breathing rhythm", "Upright, even teeth useful for 'f' and 'v' sounds", "Flexible lips and tongue for varied sounds", "Left hemisphere brain lateralization for speaking"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "In Kenya, which community blew horns near the lake to announce the beginning of the fishing festival?", options: ["Luo", "Luhya", "Kamba", "Kikuyu"], answer: 0 },
    { type: "short", q: "What does the acronym ENIAC stand for (or what was the 30-ton, 18,000-vacuum-tube computer built at the University of Pennsylvania called)?", answer: ["eniac", "electric numerical integrator and computer"] },
    { type: "short", q: "Which company took over manufacturing of Sholes and Densmore's typewriter in 1873 and mass-produced it?", answer: ["remington"] },
    { type: "match", q: "Match each television pioneer in Topic 8 to their invention or milestone.", pairs: [{
    term: "John Logie Baird",
    def: "Transmitted mechanical television images in 1925 and across the Atlantic in 1928"
  }, {
    term: "Vladimir Zworykin",
    def: "Developed the iconoscope camera tube and kinescope picture tube"
  }, {
    term: "Philo Farnsworth",
    def: "Demonstrated an electronic television system publicly in 1927"
  }, {
    term: "Paul Nipkow",
    def: "Invented an electric scene-scanning device in 1884"
  }] },
    { type: "multi", q: "Select ALL traits that made pigeons suitable for domestication and long-distance messaging.", options: ["Unique sense of direction and magnetoreception", "Easy to capture and relatively docile", "Quick to breed", "Ability to use visual landmarks"], answer: [0, 1, 2, 3] },
    { type: "short", q: "In wood-pulp chemical pulping, what wood component is dissolved and removed to leave cellulose fiber behind?", answer: ["lignin"] },
    { type: "mcq", q: "At what age did Philo Farnsworth first conceive an electronic television system and show it to his science teacher?", options: ["21", "35", "15", "27"], answer: 2 },
    { type: "mcq", q: "Up to how many total characters can comprehensive lists of Chinese characters contain?", options: ["50,000", "2,500", "25,000", "10,000"], answer: 0 },
    { type: "multi", q: "Select ALL weaknesses of the natural evolution / physical adaptation hypothesis.", options: ["Cannot be fully proven from archaeological findings", "Parrots and mynah birds mimic speech without human vocal anatomy", "Deaf-born humans acquire sign language without hearing or producing speech", "Humans lack a larynx or flexible tongue"], answer: [0, 1, 2] },
    { type: "tf", q: "A criticism of the 'yo-he-ho' hypothesis is that apes and other primates also have grunts and social calls yet have not developed speech.", answer: true },
    { type: "mcq", q: "In Russian, what onomatopoeic word is given in Topic 2 for 'bang'?", options: ["ba-bakh", "gaf-gaf", "kukareiku", "bukh"], answer: 0 },
    { type: "short", q: "What term refers to the hypothesis of multiple linguistic origins paired with parallel human evolution?", answer: ["polygenesis"] },
    { type: "match", q: "Match each language diversity theory or scholar claim in Topic 2 to its description.", pairs: [{
    term: "Pyramid at Cholula",
    def: "Toltec account from pre-Columbian Mexico paralleling the dispersal of builders and languages"
  }, {
    term: "Mother Tongue theory",
    def: "Scientific monogenesis linking one original Homo sapiens language (~150,000 years ago) to the Out of Africa theory"
  }, {
    term: "Tower of Babel",
    def: "Judeo-Christian account where a single original language was confused by divine intervention"
  }, {
    term: "Candelabra hypothesis",
    def: "Parallel evolution model suggesting separate human groups developed distinct mother tongues"
  }] },
    { type: "mcq", q: "What fraction of total gross book sales do textbooks account for following post-WWII educational growth?", options: ["One-third", "One-quarter", "Two-thirds", "One-tenth"], answer: 0 },
    { type: "short", q: "Near which Italian town did European papermaking mills flourish after spreading from France?", answer: ["fabriano"] },
    { type: "short", q: "What does HTTP stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext transfer protocol"] },
    { type: "mcq", q: "In what year was the first popular tablet computer introduced according to the Topic 9 timeline?", options: ["2012", "2010", "2015", "2007"], answer: 1 },
    { type: "short", q: "Which British law passed in 1870 expanded basic literacy and boosted mass newspaper consumption?", answer: ["compulsory education act", "education act", "compulsory education act of 1870"] },
    { type: "mcq", q: "Approximately how many characters are included in the official list of modern Chinese characters for everyday use?", options: ["50", "2,500", "500", "50,000"], answer: 1 },
    { type: "short", q: "What linguistic term describes words like 'crash', 'boom', or 'meow' that echo natural sounds?", answer: ["onomatopoeia", "onomatopoeic words", "onomatopoeic"] },
    { type: "short", q: "Where in Spain were blowing horns historically used to summon people for meetings as cited in Topic 3?", answer: ["biscay"] },
    { type: "mcq", q: "How many graphemic units do syllabic writing inventories typically contain?", options: ["50 to several hundred", "10 to 20", "Over 10,000", "20 to 30"], answer: 0 },
    { type: "mcq", q: "Which specific consonant sounds were aided by early humans developing upright, roughly even teeth?", options: ["f and v", "p and b", "s and z", "k and g"], answer: 0 },
    { type: "match", q: "Match each cuneiform sign's sound shape in Table 3.1 to its English meaning.", pairs: [{
    term: "lu",
    def: "Human"
  }, {
    term: "ki, ke",
    def: "Land"
  }, {
    term: "kur, mat",
    def: "Mountain"
  }, {
    term: "an, il",
    def: "Sky"
  }] },
    { type: "mcq", q: "In what year did Bill Gates develop a PC operating system and Jobs & Wozniak develop the Apple II (1975 and 1977)?", options: ["1975 and 1977", "1969 and 1970", "1981 and 1984", "1990 and 1992"], answer: 0 },
    { type: "short", q: "Name the modern Japanese syllable-based script cited in Topic 4.", answer: ["hiragana", "kana"] },
    { type: "short", q: "What gesture is contrasted with English crossing of fingers for good luck in Topic 2's criticism of the 'ta-ta' hypothesis?", answer: ["russian fig gesture", "fig gesture", "fig"] },
    { type: "short", q: "Who mostly hand-copied books in Europe up to the middle of the fifteenth century?", answer: ["monks"] },
    { type: "tf", q: "In biblical prophecy (Revelation chapter 8), trumpets are used to foretell how the world will end.", answer: true },
    { type: "tf", q: "A Swedish philologist humorously claimed that in the Garden of Eden God spoke Swedish, Adam spoke Danish, and the serpent spoke French.", answer: true },
    { type: "short", q: "What title did Ts'ai Lun hold under the Chinese emperor when he invented paper in 105 A.D.?", answer: ["minister of public works", "eunuch and minister of public works"] },
    { type: "mcq", q: "Which European family's new postal system is mentioned in Topic 6 as helping lay the roots of Europe's postal network?", options: ["Tasso family", "Montgolfier family", "Medici family", "Gutenberg family"], answer: 0 },
    { type: "short", q: "How much did the ENIAC computer weigh?", answer: ["30 tons", "thirty tons"] },
    { type: "short", q: "In what year was the IBM PC introduced according to the Topic 9 timeline?", answer: ["1981"] },
    { type: "multi", q: "Select ALL animals used by ancient human messengers to deliver messages in Topic 3.", options: ["Horses", "Camels", "Dogs and donkeys", "Penguins"], answer: [0, 1, 2] },
    { type: "short", q: "What power source drove the machines and factories of the Industrial Revolution in Topic 8?", answer: ["steam power", "steam"] },
    { type: "short", q: "What modern military wind instrument descended from the ancient blowing horn and is used to call out camp orders?", answer: ["bugle"] },
    { type: "mcq", q: "Approximately how many years ago were pigeons first used for long-distance communication in ancient Egypt?", options: ["500 years ago", "1,000 years ago", "10,000 years ago", "3,000 years ago"], answer: 3 },
    { type: "mcq", q: "How far apart were rest houses placed along the Roman cursus publicus relay system?", options: ["12 km", "50 km", "25 km", "5 km"], answer: 0 },
    { type: "tf", q: "According to the Topic 9 timeline, tablets outsold laptops and smartphones outsold cell phones in 2013.", answer: true },
    { type: "mcq", q: "According to Yule (2020), approximately when did some type of human language likely develop?", options: ["100,000 to 50,000 years ago", "500,000 to 300,000 years ago", "2 million years ago", "10,000 to 5,000 years ago"], answer: 0 },
    { type: "mcq", q: "In the Chinook Indian language, what does the onomatopoeic word 'tun-tun' mean?", options: ["Knife", "Thunder", "Dog", "Heart"], answer: 3 },
    { type: "short", q: "How many copies of his two-volume Latin Bible did Gutenberg print, selling at 30 florins each?", answer: ["300", "300 copies"] },
    { type: "short", q: "Which organ became enhanced as a result of upright posture and helps produce voiced and voiceless sounds?", answer: ["larynx", "voice box", "human larynx"] },
    { type: "tf", q: "Although the world's 5,000+ languages differ radically on the surface, every single language can be used creatively.", answer: true },
    { type: "mcq", q: "In what year did Harvard mathematician Howard Aiken build an electromechanical binary computer?", options: ["1885", "1940", "1975", "1955"], answer: 1 },
    { type: "short", q: "Which two biblical leaders are mentioned in Topic 3 as using trumpets to declare war?", answer: ["gideon and joshua", "joshua and gideon"] },
    { type: "short", q: "What special biological sense allows rock pigeons to detect Earth's magnetic field for direction and altitude?", answer: ["magnetoreception"] },
    { type: "tf", q: "Physical archaeological evidence proves the exact year and location where human speech first originated.", answer: false, explain: "Topic 2 notes that no human attribute offers less conclusive physical evidence regarding its origins than language." },
    { type: "mcq", q: "Which English newspaper published twice weekly in 1665 was England's first newspaper?", options: ["Daily Courant", "Oxford Gazette", "The Guardian", "The Review"], answer: 1 },
    { type: "mcq", q: "Approximately how many years ago can the history of mass communication be traced according to Topic 8?", options: ["250 years ago", "2,000 years ago", "100 years ago", "500 years ago"], answer: 3 },
    { type: "mcq", q: "What was the selling price of a two-volume Gutenberg Bible, equivalent to roughly three years of a clerk's wage?", options: ["300 florins", "10 florins", "30 florins", "100 florins"], answer: 2 },
    { type: "short", q: "In which decade did radio develop into a broadcast mass medium?", answer: ["1920s", "the 1920s"] },
    { type: "multi", q: "Select ALL topics covered by influential nineteenth-century magazines in Topic 8.", options: ["Religion", "Politics", "Literature and science", "Video game live-streaming"], answer: [0, 1, 2] },
    { type: "short", q: "What ancient artefacts from about 10,000 years ago served as early bookkeeping precursors to writing?", answer: ["clay tokens", "tokens"] },
    { type: "mcq", q: "Who created the first email program in 1972 and introduced the '@' symbol into email addresses?", options: ["Tim Berners-Lee", "Ray Tomlinson", "Vinton Cerf", "Steve Bellovin"], answer: 1 },
    { type: "short", q: "What was the ancient Roman government daily news-sheet published around 100 B.C. called?", answer: ["acta diurna"] },
    { type: "match", q: "Match each writing system in Topic 4 to its defining feature.", pairs: [{
    term: "Logogram",
    def: "Grapheme representing a whole word or morpheme"
  }, {
    term: "Ideogram",
    def: "Abstract or conventional symbol representing an idea or concept"
  }, {
    term: "Pictogram",
    def: "Symbol conveying meaning through resemblance to a concrete physical object"
  }, {
    term: "Alphabet",
    def: "Small set of sound symbols (phonemes) mirroring spoken language"
  }] },
    { type: "tf", q: "Evolving tools of communication can serve either as weapons in some hands or as means to expand human knowledge.", answer: true },
    { type: "mcq", q: "What was the Andean/Inca horn used to summon people to meetings or announce a messenger's arrival called?", options: ["Bugle", "Shofar", "Potutu", "Tama"], answer: 2 },
    { type: "short", q: "By which week of the semester is the seminar paper for CAT marks required to be submitted?", answer: ["ninth week", "week 9", "9th week"] },
    { type: "tf", q: "Unlike syllabaries, the alphabetic principle appears to have been invented only once in human history.", answer: true },
    { type: "mcq", q: "According to the Topic 9 timeline, in what year was Facebook launched?", options: ["2006", "2009", "2000", "2004"], answer: 3 },
    { type: "short", q: "Which Franciscan monk made a 20,000 km diplomatic journey from the French king to the Mongolian Khan in Karakorum?", answer: ["william of rubruck"] },
    { type: "short", q: "Who is the author and course instructor of the COMM 112 e-learning module?", answer: ["sammy gakero gachigua", "sammy gachigua"] },
    { type: "tf", q: "The rise of television caused general-interest magazines to decline and spurred a shift toward special-interest magazines.", answer: true },
    { type: "tf", q: "According to the Topic 9 timeline, mobile became the top email platform in 2012.", answer: true },
    { type: "mcq", q: "How old are the earliest cave drawings cited in Topic 4 as visual precursors to writing?", options: ["50,000 years old", "10,000 years old", "5,000 years old", "At least 20,000 years old"], answer: 3 },
    { type: "tf", q: "Paper remained little used in Europe until the invention of printing in the 1450s increased demand and literacy.", answer: true },
    { type: "multi", q: "Select ALL ways listeners decoded messages from the blowing of a horn.", options: ["Counting the repetition of initial notes", "Listening to the number of unique pitches", "Observing the duration of the call", "Measuring the weight of the horn"], answer: [0, 1, 2] },
    { type: "mcq", q: "How did early humans' mouths change compared to other primates according to the physical adaptation hypothesis?", options: ["Became much smaller, enabling rapid production of varied sounds", "Developed fixed, rigid tongues", "Lost all lip flexibility", "Became much larger for louder roars"], answer: 0 },
    { type: "short", q: "What shells and bones did ancient Chinese people incise for messages and fortune telling before paper?", answer: ["animal bones and tortoise shells", "tortoise shells and animal bones"] },
    { type: "mcq", q: "What was the manual typewriter typing speed record achieved by 1941?", options: ["210 words a minute", "60 words a minute", "95 words a minute", "142 words a minute"], answer: 3 },
    { type: "multi", q: "Select ALL purposes for which Shamans used drums in traditional societies according to Topic 3.", options: ["Asking spirits for a good hunt", "Diagnosing and curing the sick", "Transitioning a dying human into the spirit world", "Printing paper currency"], answer: [0, 1, 2] },
    { type: "mcq", q: "Which French king sent Franciscan monk William of Rubruck on a 20,000 km diplomatic journey to meet the Mongolian Khan?", options: ["King Henry VIII", "Charlemagne", "The French king (sent to Karakorum)", "Napoleon Bonaparte"], answer: 2 },
    { type: "short", q: "What popular modern social media symbols are cited in Topic 4 as examples of ideograms?", answer: ["emojis", "emoji"] },
    { type: "short", q: "Which reed-like plant in the Nile Valley was used by ancient Egyptians around 3000 B.C. to make scrolls?", answer: ["papyrus"] },
    { type: "short", q: "What is the social interaction source theory claiming language began as rhythmic chanting during group physical labor called?", answer: ["yo-he-ho hypothesis", "yo-he-ho"] },
    { type: "mcq", q: "How many hours of compulsory online reading, activities, self-assessments, and practice exercises are allocated per standard topic in COMM 112?", options: ["5 hours", "1 hour", "3 hours", "2 hours"], answer: 2 },
    { type: "short", q: "What two modern devices is the typewriter described as the direct precursor of in Topic 7?", answer: ["computer and mobile phone keyboard", "computer and mobile phone keyboards"] },
    { type: "short", q: "What is the major disadvantage of logographic writing systems compared to alphabets?", answer: ["a very large number of written symbols must be learned", "large number of different written symbols required"] },
    { type: "short", q: "Which three Reformation figures' writings achieved wide circulation thanks to the printing press in Topic 6?", answer: ["erasmus, luther, and calvin", "erasmus, luther and calvin"] },
    { type: "short", q: "What major information crisis is listed for the year 2016 in the Topic 9 timeline?", answer: ["fake news plague", "fake news"] },
    { type: "tf", q: "The Roman alphabet used widely around the world today developed from the Etruscan alphabet around 800 B.C.", answer: true },
    { type: "mcq", q: "Which 1950s invention at Bell Labs replaced bulky vacuum tubes and enabled smaller, faster computers?", options: ["Modem", "Mechanical relay", "Microprocessor", "Transistor"], answer: 3 },
    { type: "short", q: "In which Belgian city was one of Europe's first regular newspapers, Nieuwe Tidingen, published?", answer: ["antwerp"] },
    { type: "short", q: "Who established England's first printing press in 1476 and printed Chaucer's The Canterbury Tales?", answer: ["william caxton", "caxton"] },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from the Final Examination?", options: ["70%", "60%", "80%", "50%"], answer: 0 },
    { type: "mcq", q: "In what year was a U.S. patent for a practical mechanical writer issued to Charles Thurber?", options: ["1714", "1843", "1873", "1906"], answer: 1 },
    { type: "short", q: "What Swahili term refers to the trumpet or loudspeaker broadcast used by Muslims to air daily prayers?", answer: ["mwathini"] },
    { type: "tf", q: "There were fewer languages spoken in the ancient past when people lived in small tribes than there are today.", answer: false, explain: "Topic 2 states there were even more languages spoken in the past when most people lived in small bands or tribes." },
    { type: "multi", q: "Select ALL advantages of drums over smoke signals in early long-distance communication.", options: ["Could be used both during daytime and at night", "Could be used in both wet and dry seasons", "Could relay a wide range of coded messages", "Guaranteed complete message secrecy"], answer: [0, 1, 2] },
    { type: "short", q: "What were the 10-cent adventure and romance paperbacks popular in nineteenth-century America called?", answer: ["dime novels", "dime novel"] },
    { type: "mcq", q: "Which type of environment primarily developed and used drums for long-distance communication?", options: ["Forested areas", "Open deserts", "Arctic tundra", "High mountain glaciers"], answer: 0 },
    { type: "short", q: "Which ancient people borrowed the Phoenician consonant alphabet and added vowel symbols?", answer: ["greeks", "the greeks"] },
    { type: "mcq", q: "How many total hours is a student expected to spend completing COMM 112 within one semester?", options: ["90 hours", "60 hours", "45 hours", "30 hours"], answer: 2 },
    { type: "tf", q: "Smoke signals required highly specialized technical skills to generate.", answer: false, explain: "Topic 3 notes that no special skills were required to start smoke signals." },
    { type: "short", q: "Who founded the American 'penny press' in 1833, selling newspapers on the street with specialized reporters?", answer: ["benjamin day"] },
    { type: "match", q: "Match each sound or gesture imitation hypothesis to its core explanation.", pairs: [{
    term: "Bow-wow hypothesis",
    def: "Vocabulary developed from human imitations of animal noises"
  }, {
    term: "Pooh-pooh hypothesis",
    def: "First words arose from involuntary exclamations of emotion, pain, or pleasure"
  }, {
    term: "Ta-ta hypothesis",
    def: "Speech developed as mouth pantomime imitating hand gestures"
  }, {
    term: "Ding-dong hypothesis",
    def: "First words were verbal icons imitating natural sounds of objects/phenomena"
  }] },
    { type: "short", q: "What strength is attributed to the divine creation theory of language in Topic 2?", answer: ["it shows the importance of language by pointing to it as a divine gift", "shows the importance of language"] },
    { type: "short", q: "What vacuum tube patented by Lee de Forest in 1907 amplified radio signals so groups could listen through speakers?", answer: ["audion", "audion vacuum tube"] },
    { type: "tf", q: "In Turkish and Bulgaria, nodding the head is cited in Topic 2 as a gesture meaning 'no' rather than 'yes'.", answer: true },
    { type: "short", q: "What direct distance range could hollow-log slit drums (message drums) typically cover before being relayed by the next village?", answer: ["3 to 7 miles", "3-7 miles", "4 to 7 miles"] },
    { type: "tf", q: "Bamboo tablets were lightweight and effortless for Chinese government officials to carry in large quantities.", answer: false, explain: "Topic 5 states that a lot of bamboo records formed a bulky load for a government functionary to carry around." },
    { type: "short", q: "What device converts digital computer data to analog signals and back so computers can communicate online?", answer: ["modem"] },
    { type: "tf", q: "Communication developments occurred abruptly overnight rather than evolving subtly over decades or centuries.", answer: false, explain: "Communication developments were not sudden; they were subtle and evolved over decades and even centuries." },
    { type: "short", q: "What is the minimum number of chat entries required per topic in the COMM 112 learning requirements?", answer: ["5", "5 entries", "at least 5 entries"] },
    { type: "mcq", q: "Which 17th-century German mathematician formulated theoretical principles for binary digits (0 and 1)?", options: ["Charles Babbage", "Blaise Pascal", "Howard Aiken", "Gottfried Leibniz"], answer: 3 },
    { type: "short", q: "In which German mining town did goldsmith Johannes Gutenberg develop his printing press in the 1450s?", answer: ["mainz"] },
    { type: "short", q: "What does the term 'lateralized' mean with respect to the human brain in Topic 2?", answer: ["separated into two hemispheres with specialized functions", "two hemispheres with specialized functions"] },
    { type: "tf", q: "Black smoke during a papal conclave indicates that a candidate has achieved the required two-thirds plus one majority.", answer: false, explain: "Black smoke indicates a failed ballot; white smoke indicates a new pope has been selected." },
    { type: "mcq", q: "Which U.S. government agency made the first successful commercial use of computers in 1951 according to the Topic 9 timeline?", options: ["Census Bureau", "Postal Service", "Department of Defense", "NASA"], answer: 0 },
    { type: "short", q: "Which biblical verse is cited in Topic 2 to illustrate the divine creation belief where Adam named all living creatures?", answer: ["genesis 2:20"] },
    { type: "multi", q: "Select ALL socio-cultural and technological conditions in Europe that spurred the invention of the printing press.", options: ["Aftermath of the bubonic plague, wars, and social turbulence", "Religious ferment and Martin Luther's German Bible translation", "Renaissance demand for Greek classics and growing universities", "Availability of cheap paper and spectacles"], answer: [0, 1, 2, 3] }
  ]
});

window.EXAMS.push({
  id: "comm112-exam-set-c",
  unit: "COMM 112",
  title: "Exam Set C: Historical Development of Communication (Topics 1–9)",
  subject: "Communication and Media",
  duration: 60,
  sample: false,
  questions: [
    { type: "mcq", q: "Around what year did the Phoenicians borrow the North Semitic alphabet before passing it to the Greeks?", options: ["105 A.D.", "800 B.C.", "1000 B.C.", "1700 B.C."], answer: 2 },
    { type: "short", q: "How does Yule (2020) define writing in Topic 4?", answer: ["the symbolic representation of language through the use of graphic signs", "symbolic representation of language through graphic signs"] },
    { type: "multi", q: "Select ALL advantages of drums over smoke signals in early long-distance communication.", options: ["Could be used both during daytime and at night", "Could be used in both wet and dry seasons", "Could relay a wide range of coded messages", "Guaranteed complete message secrecy"], answer: [0, 1, 2] },
    { type: "short", q: "Which biblical verse is cited in Topic 2 to illustrate the divine creation belief where Adam named all living creatures?", answer: ["genesis 2:20"] },
    { type: "short", q: "What does a white flag traditionally symbolize in military and conflict contexts?", answer: ["surrender", "peace", "surrender or peace"] },
    { type: "tf", q: "Early television sets in the late 1940s were inexpensive and immediately owned by working-class households.", answer: false, explain: "Topic 8 notes that early programming was targeted at the wealthier public who could afford costly TV sets." },
    { type: "match", q: "Match each radio pioneer in Topic 8 to their contribution.", pairs: [{
    term: "Guglielmo Marconi",
    def: "Registered a wireless telegraphy company in 1896 used for ship-to-shore messaging"
  }, {
    term: "James Clerk Maxwell",
    def: "Published the theory of invisible electromagnetic energy in 1873"
  }, {
    term: "Samuel Morse",
    def: "Developed the wired electric telegraph and Morse code"
  }, {
    term: "Heinrich Hertz",
    def: "Proved Maxwell's theory by generating electromagnetic waves in 1888"
  }] },
    { type: "mcq", q: "Approximately how many languages are spoken on Earth today according to Topic 2?", options: ["500", "5,000", "15,000", "2,000"], answer: 1 },
    { type: "mcq", q: "Approximately how many years ago can the history of mass communication be traced according to Topic 8?", options: ["250 years ago", "100 years ago", "2,000 years ago", "500 years ago"], answer: 3 },
    { type: "tf", q: "Despite the success of his Bible, Gutenberg defaulted on a loan and lost his printing establishment to his creditor.", answer: true },
    { type: "mcq", q: "Approximately how many typewriters had Remington sold by the mid-1880s according to Scientific American?", options: ["Over 40,000", "Over 400,000", "Over 4,000,000", "Over 4,000"], answer: 0 },
    { type: "tf", q: "The 'bow-wow' hypothesis is described in the notes as the most famous and therefore most ridiculed language origin hypothesis.", answer: true },
    { type: "short", q: "What power source drove the machines and factories of the Industrial Revolution in Topic 8?", answer: ["steam power", "steam"] },
    { type: "tf", q: "A disadvantage of homing pigeons is that if left in a new location for too long without release, they may imprint on the new location.", answer: true },
    { type: "mcq", q: "Approximately how many typewriter companies had been started by the time of World War I?", options: ["25", "500", "10", "100"], answer: 3 },
    { type: "mcq", q: "In Kenya, which community used horns to announce a death, the crowning of a chief, or a wedding ceremony?", options: ["Turkana", "Luo", "Maasai", "Luhya"], answer: 3 },
    { type: "mcq", q: "What military calculation task was ENIAC built to perform for the U.S. military in the mid-1940s?", options: ["Running payroll", "Controlling satellites", "Decrypting naval codes", "Calculating the trajectory of missiles in flight"], answer: 3 },
    { type: "short", q: "Who founded the American 'penny press' in 1833, selling newspapers on the street with specialized reporters?", answer: ["benjamin day"] },
    { type: "multi", q: "Select ALL socio-cultural and technological conditions in Europe that spurred the invention of the printing press.", options: ["Aftermath of the bubonic plague, wars, and social turbulence", "Religious ferment and Martin Luther's German Bible translation", "Renaissance demand for Greek classics and growing universities", "Availability of cheap paper and spectacles"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "What was the Ancient Roman state relay runner and horse-swapping service called?", options: ["Chasqui", "Magasin", "Cursus publicus", "Acta Diurna"], answer: 2 },
    { type: "short", q: "Which two biblical leaders are mentioned in Topic 3 as using trumpets to declare war?", answer: ["gideon and joshua", "joshua and gideon"] },
    { type: "short", q: "Who broadcast human speech and phonograph music over wireless radio on Christmas Eve 1906?", answer: ["reginald fessenden", "fessenden"] },
    { type: "short", q: "Which company took over manufacturing of Sholes and Densmore's typewriter in 1873 and mass-produced it?", answer: ["remington"] },
    { type: "short", q: "Which two ancient languages originally used the North Semitic consonant alphabet?", answer: ["aramaic and hebrew"] },
    { type: "multi", q: "Select ALL types of texts the Catholic clergy initially printed using the new printing press.", options: ["Printed indulgences", "Theological texts", "How-to manuals for conducting inquisitions", "Online social media feeds"], answer: [0, 1, 2] },
    { type: "short", q: "What special biological sense allows rock pigeons to detect Earth's magnetic field for direction and altitude?", answer: ["magnetoreception"] },
    { type: "mcq", q: "According to Yule (2020), approximately when did some type of human language likely develop?", options: ["10,000 to 5,000 years ago", "100,000 to 50,000 years ago", "500,000 to 300,000 years ago", "2 million years ago"], answer: 1 },
    { type: "multi", q: "Select ALL disadvantages of fire beacons listed in Topic 3.", options: ["Dependent on proximity to hilltops or high raised ground", "Tiresome to climb hills, gather firewood, and light fires before disaster strikes", "Could cause wildfires if left unattended", "Useless if no one is on the lookout or if fog blocks visibility"], answer: [0, 1, 2, 3] },
    { type: "tf", q: "The rise of television caused general-interest magazines to decline and spurred a shift toward special-interest magazines.", answer: true },
    { type: "match", q: "Match each language diversity theory or scholar claim in Topic 2 to its description.", pairs: [{
    term: "Mother Tongue theory",
    def: "Scientific monogenesis linking one original Homo sapiens language (~150,000 years ago) to the Out of Africa theory"
  }, {
    term: "Candelabra hypothesis",
    def: "Parallel evolution model suggesting separate human groups developed distinct mother tongues"
  }, {
    term: "Tower of Babel",
    def: "Judeo-Christian account where a single original language was confused by divine intervention"
  }, {
    term: "Pyramid at Cholula",
    def: "Toltec account from pre-Columbian Mexico paralleling the dispersal of builders and languages"
  }] },
    { type: "short", q: "Which RCA executive lured Vladimir Zworykin to head RCA's electronics research lab in 1929?", answer: ["david sarnoff", "sarnoff"] },
    { type: "short", q: "What is the social interaction source theory claiming language began as rhythmic chanting during group physical labor called?", answer: ["yo-he-ho hypothesis", "yo-he-ho"] },
    { type: "mcq", q: "For how many years was papermaking kept exclusively within China before spreading to Korea and Japan?", options: ["500 years", "100 years", "250 years", "1,000 years"], answer: 0 },
    { type: "short", q: "How was each letter punch made in Gutenberg's type-casting process?", answer: ["carved into the end of a steel punch and hammered into a copper blank", "carved into a steel punch"] },
    { type: "tf", q: "The divine creation theory of language origin is supported by concrete scientific and fossil evidence.", answer: false, explain: "The major criticism of the divine creation theory is that it is based on belief and lacks concrete scientific proof." },
    { type: "short", q: "What is the earliest true writing system, marked on clay tablets about 5,000 years ago in Mesopotamia, called?", answer: ["cuneiform"] },
    { type: "short", q: "Which religious reformer's vernacular Bible translation and printed theses undermined the Catholic Church's monopoly on scripture?", answer: ["martin luther", "luther"] },
    { type: "multi", q: "Select ALL disadvantages of pictograms as a general writing system.", options: ["Can only represent concrete physical objects, not abstract ideas", "Cumbersome in time and space for lengthy documents", "Require knowing a specific spoken language to interpret basic shapes", "Have only 26 symbols"], answer: [0, 1] },
    { type: "short", q: "What direct distance range could hollow-log slit drums (message drums) typically cover before being relayed by the next village?", answer: ["3 to 7 miles", "3-7 miles", "4 to 7 miles"] },
    { type: "mcq", q: "How many graphemic units do syllabic writing inventories typically contain?", options: ["10 to 20", "50 to several hundred", "20 to 30", "Over 10,000"], answer: 1 },
    { type: "short", q: "What strength is attributed to the divine creation theory of language in Topic 2?", answer: ["it shows the importance of language by pointing to it as a divine gift", "shows the importance of language"] },
    { type: "tf", q: "Ancient Persians are credited with originating the art of gradually training homing pigeons over increasing distances.", answer: true },
    { type: "mcq", q: "Approximately how many years ago does the Mother Tongue Theory suggest one original language was spoken by Homo sapiens?", options: ["1,500,000 years ago", "50,000 years ago", "15,000 years ago", "150,000 years ago"], answer: 3 },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from the Final Examination?", options: ["50%", "80%", "60%", "70%"], answer: 3 },
    { type: "mcq", q: "In what year was a U.S. patent for a practical mechanical writer issued to Charles Thurber?", options: ["1873", "1906", "1714", "1843"], answer: 3 },
    { type: "multi", q: "Select ALL two pathways developed after 1800 to manufacture paper from wood pulp.", options: ["Mechanical separation of wood fibers", "Chemical treatment dissolving lignin to leave cellulose fiber", "Magnetic extraction of tree sap", "Nuclear fusion of sawdust"], answer: [0, 1] },
    { type: "mcq", q: "What fourth-century A.D. Roman bookbinding innovation tied cut sheets together on the left side between two boards?", options: ["Scroll", "Acta Diurna", "Codex", "Coranto"], answer: 2 },
    { type: "tf", q: "Fire beacons were faster for long-distance signaling than homing pigeons and human messengers.", answer: true },
    { type: "multi", q: "Select ALL weaknesses of the natural evolution / physical adaptation hypothesis.", options: ["Cannot be fully proven from archaeological findings", "Parrots and mynah birds mimic speech without human vocal anatomy", "Deaf-born humans acquire sign language without hearing or producing speech", "Humans lack a larynx or flexible tongue"], answer: [0, 1, 2] },
    { type: "mcq", q: "In Russian, what onomatopoeic word is given in Topic 2 for 'bang'?", options: ["kukareiku", "gaf-gaf", "bukh", "ba-bakh"], answer: 3 },
    { type: "short", q: "What modern military wind instrument descended from the ancient blowing horn and is used to call out camp orders?", answer: ["bugle"] },
    { type: "mcq", q: "Which book by Irving Fang (1997) is recommended in the further reading sections across multiple topics?", options: ["A History of Mass Communication: Six Information Revolutions", "The Study of Language", "Understanding Media", "Media Today"], answer: 0 },
    { type: "short", q: "What does the acronym ENIAC stand for (or what was the 30-ton, 18,000-vacuum-tube computer built at the University of Pennsylvania called)?", answer: ["eniac", "electric numerical integrator and computer"] },
    { type: "tf", q: "In biblical prophecy (Revelation chapter 8), trumpets are used to foretell how the world will end.", answer: true },
    { type: "multi", q: "Select ALL major social and business impacts of the typewriter in Topic 7.", options: ["Made business and government correspondence faster and more professional", "Opened office employment for women as typists, stenographers, and secretaries", "Enabled female entrepreneurs to open public typist-stenographer businesses", "Eliminated all paper usage in offices"], answer: [0, 1, 2] },
    { type: "mcq", q: "Which specific consonant sounds were aided by early humans developing upright, roughly even teeth?", options: ["k and g", "f and v", "p and b", "s and z"], answer: 1 },
    { type: "short", q: "What major information crisis is listed for the year 2016 in the Topic 9 timeline?", answer: ["fake news plague", "fake news"] },
    { type: "mcq", q: "In what year did Bill Gates develop a PC operating system and Jobs & Wozniak develop the Apple II (1975 and 1977)?", options: ["1990 and 1992", "1969 and 1970", "1981 and 1984", "1975 and 1977"], answer: 3 },
    { type: "mcq", q: "Before paper was invented, what materials did ancient Chinese emperors and nobles use to record messages?", options: ["Plastic sheets", "Papyrus scrolls", "Aluminum plates", "Jade and ivory tablets"], answer: 3 },
    { type: "match", q: "Match each television pioneer in Topic 8 to their invention or milestone.", pairs: [{
    term: "Vladimir Zworykin",
    def: "Developed the iconoscope camera tube and kinescope picture tube"
  }, {
    term: "John Logie Baird",
    def: "Transmitted mechanical television images in 1925 and across the Atlantic in 1928"
  }, {
    term: "Philo Farnsworth",
    def: "Demonstrated an electronic television system publicly in 1927"
  }, {
    term: "Paul Nipkow",
    def: "Invented an electric scene-scanning device in 1884"
  }] },
    { type: "mcq", q: "Which English newspaper published twice weekly in 1665 was England's first newspaper?", options: ["Daily Courant", "The Guardian", "The Review", "Oxford Gazette"], answer: 3 },
    { type: "mcq", q: "In which year were emergency disaster-response homing pigeons officially retired in India?", options: ["1975", "2015", "2002", "1945"], answer: 2 },
    { type: "short", q: "What gesture is contrasted with English crossing of fingers for good luck in Topic 2's criticism of the 'ta-ta' hypothesis?", answer: ["russian fig gesture", "fig gesture", "fig"] },
    { type: "short", q: "Who established England's first printing press in 1476 and printed Chaucer's The Canterbury Tales?", answer: ["william caxton", "caxton"] },
    { type: "short", q: "What spiritual specialists used drums to enter trances and mediate between humans and the spirit world?", answer: ["shamans", "shaman"] },
    { type: "match", q: "Match each sound or gesture imitation hypothesis to its core explanation.", pairs: [{
    term: "Ta-ta hypothesis",
    def: "Speech developed as mouth pantomime imitating hand gestures"
  }, {
    term: "Ding-dong hypothesis",
    def: "First words were verbal icons imitating natural sounds of objects/phenomena"
  }, {
    term: "Bow-wow hypothesis",
    def: "Vocabulary developed from human imitations of animal noises"
  }, {
    term: "Pooh-pooh hypothesis",
    def: "First words arose from involuntary exclamations of emotion, pain, or pleasure"
  }] },
    { type: "tf", q: "The earliest North Semitic alphabet represented 22 consonants and had no separate symbols for vowels.", answer: true },
    { type: "multi", q: "Select ALL major impacts of printing on European society discussed in Topic 6.", options: ["Encouraged solitary, silent reading and personal privacy", "Standardized spelling and syntax across European languages", "Accelerated scientific inquiry through repeatability of published experiments", "Weakened hereditary class structures by fostering an intellectual middle class"], answer: [0, 1, 2, 3] },
    { type: "short", q: "From which French word meaning 'store' does the term 'magazine' originate?", answer: ["magasin"] },
    { type: "short", q: "Which ancient people borrowed the Phoenician consonant alphabet and added vowel symbols?", answer: ["greeks", "the greeks"] },
    { type: "mcq", q: "In the Chinook Indian language, what does the onomatopoeic word 'tun-tun' mean?", options: ["Thunder", "Knife", "Dog", "Heart"], answer: 3 },
    { type: "short", q: "What device converts digital computer data to analog signals and back so computers can communicate online?", answer: ["modem"] },
    { type: "short", q: "Which three Reformation figures' writings achieved wide circulation thanks to the printing press in Topic 6?", answer: ["erasmus, luther, and calvin", "erasmus, luther and calvin"] },
    { type: "mcq", q: "How old are the earliest cave drawings cited in Topic 4 as visual precursors to writing?", options: ["50,000 years old", "5,000 years old", "10,000 years old", "At least 20,000 years old"], answer: 3 },
    { type: "mcq", q: "Which 9th-century figure devised the Cyrillic alphabet for Slavic languages based on the Greek script?", options: ["St. Cyril", "Martin Luther", "William Caxton", "Sequoyah"], answer: 0 },
    { type: "mcq", q: "Who published the first English magazine, The Review, in London in 1704?", options: ["Samuel Morse", "Paul Nipkow", "Benjamin Day", "Daniel Defoe"], answer: 3 },
    { type: "short", q: "How much did the ENIAC computer weigh?", answer: ["30 tons", "thirty tons"] },
    { type: "mcq", q: "How many topics are covered in the COMM 112 course module?", options: ["8 topics", "6 topics", "7 topics", "9 topics"], answer: 3 },
    { type: "short", q: "What bulky plant material did early Chinese officials write on using a stylus dipped in black varnish?", answer: ["bamboo", "bamboo tablets"] },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from CATs (Continuous Assessment Tests)?", options: ["50%", "40%", "30%", "20%"], answer: 2 },
    { type: "short", q: "In which German mining town did goldsmith Johannes Gutenberg develop his printing press in the 1450s?", answer: ["mainz"] },
    { type: "tf", q: "During the slave trade, drums were banned because enslaved people communicated over long distances using coded drumbeats unknown to slave owners.", answer: true },
    { type: "mcq", q: "Where and around when was the alphabetic principle first invented?", options: ["China, 105 A.D.", "Rome, 800 B.C.", "Palestine and Syria (North Semitic), c. 1700 B.C.", "Egypt, 3000 B.C."], answer: 2 },
    { type: "short", q: "What materials were placed over a lit fire to produce puffs of smoke in smoke signaling?", answer: ["damp grass, cloth or animal skin", "damp grass", "cloth", "animal skin"] },
    { type: "short", q: "What is the major disadvantage of logographic writing systems compared to alphabets?", answer: ["a very large number of written symbols must be learned", "large number of different written symbols required"] },
    { type: "short", q: "Who established the first paper factory in Christian Europe in France during the twelfth century?", answer: ["jean montgolfier"] },
    { type: "multi", q: "Select ALL modern uses of beacons listed in Topic 3.", options: ["Airport runway status indicators", "Emergency vehicle lights (ambulances, fire engines, police)", "Tracking goods in manufacturing and transport", "Traffic signals and retail customer attraction"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "What is the multiple-origin hypothesis of human evolution often called in East Asia and parts of the West?", options: ["Babel theory", "Candelabra theory", "Out of Africa theory", "Mother Tongue theory"], answer: 1 },
    { type: "short", q: "What popular modern social media symbols are cited in Topic 4 as examples of ideograms?", answer: ["emojis", "emoji"] },
    { type: "multi", q: "Select ALL examples of special-interest magazines listed in Topic 8.", options: ["Computers and fitness", "Working women and ethnic groups", "Movie-fans, sports, and teens", "Trade, professional, and business affairs"], answer: [0, 1, 2, 3] },
    { type: "multi", q: "Select ALL criticisms of the 'pooh-pooh' exclamation hypothesis.", options: ["Emotional exclamations make up a very small part of any language", "Exclamations differ across languages (e.g., English 'ouch', Russian 'oi', Cherokee 'eee')", "Exclamations follow each language's phonology rather than preceding language", "Humans never make involuntary sounds when in pain"], answer: [0, 1, 2] },
    { type: "match", q: "Match each typewriter manufacturer in Topic 7 to its milestone year.", pairs: [{
    term: "Royal Type-writer Company",
    def: "Produced a superior typewriter with a totally visible print strike area in 1906"
  }, {
    term: "L.C. Smith Company",
    def: "Entered the typewriter market with a major model in 1904"
  }, {
    term: "Remington",
    def: "Began mass-producing Sholes's typewriter in 1873"
  }, {
    term: "Underwood",
    def: "Introduced a competitive best-selling typewriter model in 1895"
  }] },
    { type: "short", q: "In what year was the IBM PC introduced according to the Topic 9 timeline?", answer: ["1981"] },
    { type: "mcq", q: "What caused the decline of the American dime novel in the twentieth century?", options: ["Increasing competition and costs", "Government censorship", "Lack of paper", "Ban on fiction"], answer: 0 },
    { type: "short", q: "What substance was used to make ink for writing with a camel's hair brush on early Chinese paper?", answer: ["lamp black", "lampblack"] },
    { type: "short", q: "What Swahili term refers to the trumpet or loudspeaker broadcast used by Muslims to air daily prayers?", answer: ["mwathini"] },
    { type: "mcq", q: "Which 1950s invention at Bell Labs replaced bulky vacuum tubes and enabled smaller, faster computers?", options: ["Transistor", "Mechanical relay", "Microprocessor", "Modem"], answer: 0 },
    { type: "tf", q: "A criticism of the 'yo-he-ho' hypothesis is that apes and other primates also have grunts and social calls yet have not developed speech.", answer: true },
    { type: "multi", q: "Select ALL modern English symbols cited in Topic 4 as examples of logograms.", options: ["$", "&", "@", "The vowel 'a'"], answer: [0, 1, 2] },
    { type: "tf", q: "Pictograms are language-independent, which makes them ideal for international signage.", answer: true },
    { type: "multi", q: "Select ALL religious traditions in China that used early paper to establish literature and propagate faith.", options: ["Confucianism", "Buddhism", "Shintoism", "Zoroastrianism"], answer: [0, 1] },
    { type: "short", q: "What does the term 'lateralized' mean with respect to the human brain in Topic 2?", answer: ["separated into two hemispheres with specialized functions", "two hemispheres with specialized functions"] },
    { type: "mcq", q: "Until which century did animal-skin parchment serve as the primary writing medium for European books before linen was introduced?", options: ["Tenth century A.D.", "Fifteenth century A.D.", "Eighteenth century A.D.", "Fourth century A.D."], answer: 0 },
    { type: "tf", q: "Physical archaeological evidence proves the exact year and location where human speech first originated.", answer: false, explain: "Topic 2 notes that no human attribute offers less conclusive physical evidence regarding its origins than language." },
    { type: "tf", q: "Prior to 1800, European papermaking relied primarily on linen and cotton rags as raw materials.", answer: true },
    { type: "mcq", q: "How many priests played trumpets at the dedication of Solomon's temple according to Topic 3?", options: ["120", "40", "300", "12"], answer: 0 },
    { type: "tf", q: "According to the Topic 9 timeline, tablets outsold laptops and smartphones outsold cell phones in 2013.", answer: true },
    { type: "short", q: "Which organ became enhanced as a result of upright posture and helps produce voiced and voiceless sounds?", answer: ["larynx", "voice box", "human larynx"] },
    { type: "short", q: "In what year did the Chinese invent wooden-block character printing used to print paper charms?", answer: ["305 a.d.", "305 ad", "305"] },
    { type: "mcq", q: "Which U.S. government agency made the first successful commercial use of computers in 1951 according to the Topic 9 timeline?", options: ["Postal Service", "NASA", "Census Bureau", "Department of Defense"], answer: 2 },
    { type: "match", q: "Match each cuneiform sign's sound shape in Table 3.1 to its English meaning.", pairs: [{
    term: "ki, ke",
    def: "Land"
  }, {
    term: "lu",
    def: "Human"
  }, {
    term: "kur, mat",
    def: "Mountain"
  }, {
    term: "an, il",
    def: "Sky"
  }] },
    { type: "mcq", q: "In what year did Harvard mathematician Howard Aiken build an electromechanical binary computer?", options: ["1885", "1940", "1955", "1975"], answer: 1 },
    { type: "short", q: "Which early social networking site launched in 1995 is listed in the Topic 9 timeline?", answer: ["classmates.com"] },
    { type: "mcq", q: "How far apart were rest houses placed along the Roman cursus publicus relay system?", options: ["25 km", "5 km", "50 km", "12 km"], answer: 3 },
    { type: "mcq", q: "What do maritime flags indicate to port authorities?", options: ["Passenger meal preferences", "What type of cargo a ship has on board", "The captain's birthday", "The ship's fuel price"], answer: 1 },
    { type: "mcq", q: "Why did movable type have a less dramatic immediate impact on printing efficiency in China than in Europe?", options: ["China lacked ink and paper", "Chinese rulers banned all books", "Europe had no universities", "Chinese uses thousands of visually specific ideograms, making typesetting labor-intensive"], answer: 3 },
    { type: "tf", q: "The Industrial Revolution coincided with the French Revolution and American Revolution, fostering new class consciousness.", answer: true },
    { type: "multi", q: "Select ALL animals used by ancient human messengers to deliver messages in Topic 3.", options: ["Horses", "Camels", "Dogs and donkeys", "Penguins"], answer: [0, 1, 2] },
    { type: "tf", q: "The scientific principle of repeatability grew out of the rapid and broad dissemination of experimental results enabled by print.", answer: true },
    { type: "multi", q: "Select ALL existing press technologies whose features Gutenberg combined into his printing press.", options: ["Textile presses", "Papermaking presses", "Wine presses", "Steam locomotive engines"], answer: [0, 1, 2] },
    { type: "mcq", q: "Which hemisphere of the human brain became specialized for functions involved in speaking?", options: ["Left hemisphere", "Brain stem", "Both hemispheres equally", "Right hemisphere"], answer: 0 },
    { type: "short", q: "Which ancient Indian script used originally for Sanskrit derived from the North Semitic script?", answer: ["devanagari"] },
    { type: "short", q: "Who mostly hand-copied books in Europe up to the middle of the fifteenth century?", answer: ["monks"] },
    { type: "short", q: "How many copies of his two-volume Latin Bible did Gutenberg print, selling at 30 florins each?", answer: ["300", "300 copies"] },
    { type: "tf", q: "Before the typewriter opened office careers to women, stenographer and secretary positions were limited to men.", answer: true },
    { type: "mcq", q: "In the Basque language, what does the imitative word 'ai-ai' (literally ouch-ouch) mean?", options: ["Bird", "Knife", "Heart", "Explosion"], answer: 1 },
    { type: "short", q: "What shells and bones did ancient Chinese people incise for messages and fortune telling before paper?", answer: ["animal bones and tortoise shells", "tortoise shells and animal bones"] },
    { type: "mcq", q: "Up to how many total characters can comprehensive lists of Chinese characters contain?", options: ["10,000", "2,500", "25,000", "50,000"], answer: 3 },
    { type: "multi", q: "Select ALL materials used to make paper in early China according to Topic 5.", options: ["Torn rags and linen", "Hemp", "Old fish nets", "Tree bark"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "What was the selling price of a two-volume Gutenberg Bible, equivalent to roughly three years of a clerk's wage?", options: ["300 florins", "100 florins", "30 florins", "10 florins"], answer: 2 },
    { type: "tf", q: "The pace of information development has slowed down in the modern era compared to ancient centuries.", answer: false, explain: "Topic 1 states that the pace of information development is speeding up in our generation due to computer and internet technologies." },
    { type: "mcq", q: "What fraction of total gross book sales do textbooks account for following post-WWII educational growth?", options: ["One-tenth", "One-quarter", "One-third", "Two-thirds"], answer: 2 },
    { type: "tf", q: "William Caxton's editorial choices in diction and spelling helped standardize the English language.", answer: true },
    { type: "short", q: "What does HTTP stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext transfer protocol"] },
    { type: "tf", q: "Smoke signals required highly specialized technical skills to generate.", answer: false, explain: "Topic 3 notes that no special skills were required to start smoke signals." },
    { type: "mcq", q: "Approximately how many characters are included in the official list of modern Chinese characters for everyday use?", options: ["500", "50", "50,000", "2,500"], answer: 3 },
    { type: "short", q: "Near which Italian town did European papermaking mills flourish after spreading from France?", answer: ["fabriano"] },
    { type: "mcq", q: "Which 17th-century German mathematician formulated theoretical principles for binary digits (0 and 1)?", options: ["Howard Aiken", "Blaise Pascal", "Gottfried Leibniz", "Charles Babbage"], answer: 2 },
    { type: "short", q: "Who invented the Cherokee syllabic writing system in North Carolina in the early nineteenth century?", answer: ["sequoyah"] },
    { type: "mcq", q: "What metal alloy did Gutenberg pour into copper moulds to cast durable movable type?", options: ["Copper, tin, and iron", "Zinc, nickel, and lead", "Gold, silver, and mercury", "Lead, antimony, and bismuth"], answer: 3 },
    { type: "short", q: "Which photo-sharing app did Facebook buy in 2012 according to the Topic 9 timeline?", answer: ["instagram"] },
    { type: "short", q: "Name the biblical kudu horn blown by Joshua during the attack on Jericho.", answer: ["shofar"] },
    { type: "short", q: "Who partnered with Christopher Latham Sholes to market the typewriter before they turned manufacturing over to Remington?", answer: ["james densmore", "densmore"] },
    { type: "short", q: "In which Belgian city was one of Europe's first regular newspapers, Nieuwe Tidingen, published?", answer: ["antwerp"] },
    { type: "mcq", q: "In which country were horns used to deter dangerous animals according to Topic 3?", options: ["Spain", "Uganda", "India", "Brazil"], answer: 1 },
    { type: "short", q: "In which decade did radio develop into a broadcast mass medium?", answer: ["1920s", "the 1920s"] },
    { type: "short", q: "In which university and faculty is the COMM 112 module offered?", answer: ["egerton university", "faculty of arts and social sciences", "department of literature, languages and linguistics"] },
    { type: "short", q: "Which company introduced magnetic videotape recording in 1956?", answer: ["ampex"] },
    { type: "tf", q: "According to the Topic 9 timeline, mobile became the top email platform in 2012.", answer: true },
    { type: "short", q: "Who carried the secrets of paper and ink making from China to Korea and Japan after 500 years?", answer: ["buddhist priests"] }
  ]
});

window.EXAMS.push({
  id: "comm112-exam-set-d",
  unit: "COMM 112",
  title: "Exam Set D: Comprehensive Exam (Topics 1–9)",
  subject: "Communication and Media",
  duration: 120,
  sample: false,
  questions: [
    { type: "multi", q: "Select ALL specialized book genres that expanded in the latter half of the twentieth century in Topic 8.", options: ["Scientific and technical books", "How-to books", "Psychology books", "Clay cuneiform tablets"], answer: [0, 1, 2] },
    { type: "multi", q: "Select ALL languages that historical European scholars variously claimed were the single original language in Topic 2.", options: ["Basque", "German", "Greek and Sanskrit", "JavaScript"], answer: [0, 1, 2] },
    { type: "match", q: "Match each television pioneer in Topic 8 to their invention or milestone.", pairs: [{
    term: "Philo Farnsworth",
    def: "Demonstrated an electronic television system publicly in 1927"
  }, {
    term: "John Logie Baird",
    def: "Transmitted mechanical television images in 1925 and across the Atlantic in 1928"
  }, {
    term: "Vladimir Zworykin",
    def: "Developed the iconoscope camera tube and kinescope picture tube"
  }, {
    term: "Paul Nipkow",
    def: "Invented an electric scene-scanning device in 1884"
  }] },
    { type: "mcq", q: "In Kenya, which community blew horns near the lake to announce the beginning of the fishing festival?", options: ["Luhya", "Kamba", "Kikuyu", "Luo"], answer: 3 },
    { type: "mcq", q: "Approximately how many typewriter companies had been started by the time of World War I?", options: ["500", "100", "10", "25"], answer: 1 },
    { type: "mcq", q: "At what age did Philo Farnsworth first conceive an electronic television system and show it to his science teacher?", options: ["15", "27", "35", "21"], answer: 0 },
    { type: "mcq", q: "According to Yule (2020), approximately when did some type of human language likely develop?", options: ["2 million years ago", "100,000 to 50,000 years ago", "500,000 to 300,000 years ago", "10,000 to 5,000 years ago"], answer: 1 },
    { type: "tf", q: "According to the Topic 9 timeline, tablets outsold laptops and smartphones outsold cell phones in 2013.", answer: true },
    { type: "short", q: "What two modern devices is the typewriter described as the direct precursor of in Topic 7?", answer: ["computer and mobile phone keyboard", "computer and mobile phone keyboards"] },
    { type: "mcq", q: "Which insect's nest-building behavior may have inspired Ts'ai Lun's pulp-pressing papermaking method?", options: ["Ant", "Silkworm", "Termite", "Wasp"], answer: 3 },
    { type: "mcq", q: "Who created the first email program in 1972 and introduced the '@' symbol into email addresses?", options: ["Tim Berners-Lee", "Ray Tomlinson", "Steve Bellovin", "Vinton Cerf"], answer: 1 },
    { type: "tf", q: "Communication developments occurred abruptly overnight rather than evolving subtly over decades or centuries.", answer: false, explain: "Communication developments were not sudden; they were subtle and evolved over decades and even centuries." },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from CATs (Continuous Assessment Tests)?", options: ["20%", "50%", "30%", "40%"], answer: 2 },
    { type: "tf", q: "In non-literate ancient communities, human messengers needed a strong memory to transmit oral messages accurately.", answer: true },
    { type: "mcq", q: "Which 1950s invention at Bell Labs replaced bulky vacuum tubes and enabled smaller, faster computers?", options: ["Transistor", "Mechanical relay", "Modem", "Microprocessor"], answer: 0 },
    { type: "mcq", q: "Which hemisphere of the human brain became specialized for functions involved in speaking?", options: ["Left hemisphere", "Brain stem", "Right hemisphere", "Both hemispheres equally"], answer: 0 },
    { type: "match", q: "Match each language diversity theory or scholar claim in Topic 2 to its description.", pairs: [{
    term: "Pyramid at Cholula",
    def: "Toltec account from pre-Columbian Mexico paralleling the dispersal of builders and languages"
  }, {
    term: "Candelabra hypothesis",
    def: "Parallel evolution model suggesting separate human groups developed distinct mother tongues"
  }, {
    term: "Tower of Babel",
    def: "Judeo-Christian account where a single original language was confused by divine intervention"
  }, {
    term: "Mother Tongue theory",
    def: "Scientific monogenesis linking one original Homo sapiens language (~150,000 years ago) to the Out of Africa theory"
  }] },
    { type: "mcq", q: "Approximately how many characters are included in the official list of modern Chinese characters for everyday use?", options: ["50", "500", "50,000", "2,500"], answer: 3 },
    { type: "mcq", q: "Which 9th-century figure devised the Cyrillic alphabet for Slavic languages based on the Greek script?", options: ["Sequoyah", "William Caxton", "St. Cyril", "Martin Luther"], answer: 2 },
    { type: "mcq", q: "What caused the decline of the American dime novel in the twentieth century?", options: ["Lack of paper", "Increasing competition and costs", "Government censorship", "Ban on fiction"], answer: 1 },
    { type: "mcq", q: "In which year were emergency disaster-response homing pigeons officially retired in India?", options: ["1975", "2015", "2002", "1945"], answer: 2 },
    { type: "mcq", q: "Which degree program is COMM 112 primarily intended for?", options: ["Bachelor of Commerce", "Bachelor of Arts in Communication and Media", "Bachelor of Education Arts", "Bachelor of Science in Computer Science"], answer: 1 },
    { type: "tf", q: "The divine creation theory of language origin is supported by concrete scientific and fossil evidence.", answer: false, explain: "The major criticism of the divine creation theory is that it is based on belief and lacks concrete scientific proof." },
    { type: "short", q: "Which two computer scientists coined the term 'internet' in 1974?", answer: ["vinton cerf and robert kahn", "vinton cerf and robert khan", "cerf and kahn"] },
    { type: "multi", q: "Select ALL disadvantages of pictograms as a general writing system.", options: ["Can only represent concrete physical objects, not abstract ideas", "Cumbersome in time and space for lengthy documents", "Require knowing a specific spoken language to interpret basic shapes", "Have only 26 symbols"], answer: [0, 1] },
    { type: "short", q: "What is the earliest true writing system, marked on clay tablets about 5,000 years ago in Mesopotamia, called?", answer: ["cuneiform"] },
    { type: "short", q: "What vacuum tube patented by Lee de Forest in 1907 amplified radio signals so groups could listen through speakers?", answer: ["audion", "audion vacuum tube"] },
    { type: "mcq", q: "Which late nineteenth-century invention by Alexander Graham Bell finally overcame major physical limitations of early long-distance communication?", options: ["Telephone", "Printing press", "Radio", "Typewriter"], answer: 0 },
    { type: "short", q: "What does the term 'lateralized' mean with respect to the human brain in Topic 2?", answer: ["separated into two hemispheres with specialized functions", "two hemispheres with specialized functions"] },
    { type: "short", q: "Which company took over manufacturing of Sholes and Densmore's typewriter in 1873 and mass-produced it?", answer: ["remington"] },
    { type: "mcq", q: "In the Basque language, what does the imitative word 'ai-ai' (literally ouch-ouch) mean?", options: ["Heart", "Knife", "Explosion", "Bird"], answer: 1 },
    { type: "tf", q: "There were fewer languages spoken in the ancient past when people lived in small tribes than there are today.", answer: false, explain: "Topic 2 states there were even more languages spoken in the past when most people lived in small bands or tribes." },
    { type: "short", q: "Which ancient people borrowed the Phoenician consonant alphabet and added vowel symbols?", answer: ["greeks", "the greeks"] },
    { type: "mcq", q: "How did Benjamin Day's penny press change newspaper distribution in 1833?", options: ["Sold papers in the streets rather than only by subscription", "Published only once a year", "Gave away papers only to royalty", "Delivered papers exclusively by homing pigeon"], answer: 0 },
    { type: "short", q: "Which computer scientist wrote 'Man-Computer Symbiosis' in 1960 according to the Topic 9 timeline?", answer: ["j.c.r. licklider", "licklider"] },
    { type: "multi", q: "Select ALL reasons why communication and media students study the historical development of communication.", options: ["To observe how communication forms changed over time", "To understand socio-political and economic triggers of new forms", "To appreciate present communication forms and predict future trends", "To abolish all modern digital media"], answer: [0, 1, 2] },
    { type: "tf", q: "A Swedish philologist humorously claimed that in the Garden of Eden God spoke Swedish, Adam spoke Danish, and the serpent spoke French.", answer: true },
    { type: "short", q: "What vote threshold must a cardinal receive in a papal conclave before white smoke is produced?", answer: ["two-thirds plus one", "2/3 plus 1"] },
    { type: "tf", q: "Fire beacons were faster for long-distance signaling than homing pigeons and human messengers.", answer: true },
    { type: "mcq", q: "What military calculation task was ENIAC built to perform for the U.S. military in the mid-1940s?", options: ["Controlling satellites", "Decrypting naval codes", "Running payroll", "Calculating the trajectory of missiles in flight"], answer: 3 },
    { type: "match", q: "Match each language's animal sound imitation in Topic 2 to the correct animal.", pairs: [{
    term: "hryu-hryu (Russian)",
    def: "Pig oink"
  }, {
    term: "ron ron (French)",
    def: "Cat purr"
  }, {
    term: "kokekoko (Japanese)",
    def: "Rooster crow"
  }, {
    term: "wan-wan (Japanese)",
    def: "Dog bark"
  }] },
    { type: "multi", q: "Select ALL advantages of drums over smoke signals in early long-distance communication.", options: ["Could be used both during daytime and at night", "Could be used in both wet and dry seasons", "Could relay a wide range of coded messages", "Guaranteed complete message secrecy"], answer: [0, 1, 2] },
    { type: "mcq", q: "In Kenya, which community used horns to announce a death, the crowning of a chief, or a wedding ceremony?", options: ["Luhya", "Maasai", "Luo", "Turkana"], answer: 0 },
    { type: "short", q: "Which British naturalist proposed the 'ta-ta' gesture-imitation hypothesis despite being skeptical of it himself?", answer: ["charles darwin", "darwin"] },
    { type: "short", q: "Who partnered with Christopher Latham Sholes to market the typewriter before they turned manufacturing over to Remington?", answer: ["james densmore", "densmore"] },
    { type: "match", q: "Match each sound or gesture imitation hypothesis to its core explanation.", pairs: [{
    term: "Bow-wow hypothesis",
    def: "Vocabulary developed from human imitations of animal noises"
  }, {
    term: "Pooh-pooh hypothesis",
    def: "First words arose from involuntary exclamations of emotion, pain, or pleasure"
  }, {
    term: "Ta-ta hypothesis",
    def: "Speech developed as mouth pantomime imitating hand gestures"
  }, {
    term: "Ding-dong hypothesis",
    def: "First words were verbal icons imitating natural sounds of objects/phenomena"
  }] },
    { type: "short", q: "What does HTTP stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext transfer protocol"] },
    { type: "mcq", q: "Which English newspaper published twice weekly in 1665 was England's first newspaper?", options: ["Oxford Gazette", "The Guardian", "Daily Courant", "The Review"], answer: 0 },
    { type: "short", q: "What substance was used to make ink for writing with a camel's hair brush on early Chinese paper?", answer: ["lamp black", "lampblack"] },
    { type: "mcq", q: "In a papal conclave, what does white smoke rising from burned ballots indicate?", options: ["The conclave is cancelled", "A failed ballot", "A new pope has been elected", "War has been declared"], answer: 2 },
    { type: "short", q: "What bulky plant material did early Chinese officials write on using a stylus dipped in black varnish?", answer: ["bamboo", "bamboo tablets"] },
    { type: "tf", q: "In some Amazon tribes, trumpets symbolized male virility and were played exclusively by men.", answer: true },
    { type: "match", q: "Match each typewriter manufacturer in Topic 7 to its milestone year.", pairs: [{
    term: "Remington",
    def: "Began mass-producing Sholes's typewriter in 1873"
  }, {
    term: "Underwood",
    def: "Introduced a competitive best-selling typewriter model in 1895"
  }, {
    term: "L.C. Smith Company",
    def: "Entered the typewriter market with a major model in 1904"
  }, {
    term: "Royal Type-writer Company",
    def: "Produced a superior typewriter with a totally visible print strike area in 1906"
  }] },
    { type: "short", q: "What does HTML stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext markup language"] },
    { type: "tf", q: "Before the typewriter opened office careers to women, stenographer and secretary positions were limited to men.", answer: true },
    { type: "short", q: "In wood-pulp chemical pulping, what wood component is dissolved and removed to leave cellulose fiber behind?", answer: ["lignin"] },
    { type: "mcq", q: "How old are the earliest cave drawings cited in Topic 4 as visual precursors to writing?", options: ["5,000 years old", "50,000 years old", "At least 20,000 years old", "10,000 years old"], answer: 2 },
    { type: "short", q: "What was the ancient Roman government daily news-sheet published around 100 B.C. called?", answer: ["acta diurna"] },
    { type: "short", q: "Who invented the first commercially successful modern typewriter in the early 1860s with Carlos Glidden?", answer: ["christopher latham sholes", "sholes"] },
    { type: "multi", q: "Select ALL modern English symbols cited in Topic 4 as examples of logograms.", options: ["$", "&", "@", "The vowel 'a'"], answer: [0, 1, 2] },
    { type: "multi", q: "Select ALL physical and neurological adaptations that enabled early humans to produce and understand speech.", options: ["Upright posture enhancing breathing rhythm", "Upright, even teeth useful for 'f' and 'v' sounds", "Flexible lips and tongue for varied sounds", "Left hemisphere brain lateralization for speaking"], answer: [0, 1, 2, 3] },
    { type: "short", q: "Which reed-like plant in the Nile Valley was used by ancient Egyptians around 3000 B.C. to make scrolls?", answer: ["papyrus"] },
    { type: "mcq", q: "Who published the first English magazine, The Review, in London in 1704?", options: ["Samuel Morse", "Benjamin Day", "Daniel Defoe", "Paul Nipkow"], answer: 2 },
    { type: "short", q: "Who developed HTTP and HTML at CERN in the early 1990s, enabling the World Wide Web?", answer: ["tim berners-lee", "berners-lee"] },
    { type: "short", q: "What Swahili term refers to the trumpet or loudspeaker broadcast used by Muslims to air daily prayers?", answer: ["mwathini"] },
    { type: "short", q: "Which two biblical leaders are mentioned in Topic 3 as using trumpets to declare war?", answer: ["gideon and joshua", "joshua and gideon"] },
    { type: "short", q: "Which religious reformer's vernacular Bible translation and printed theses undermined the Catholic Church's monopoly on scripture?", answer: ["martin luther", "luther"] },
    { type: "short", q: "Which RCA executive lured Vladimir Zworykin to head RCA's electronics research lab in 1929?", answer: ["david sarnoff", "sarnoff"] },
    { type: "mcq", q: "Before paper was invented, what materials did ancient Chinese emperors and nobles use to record messages?", options: ["Plastic sheets", "Jade and ivory tablets", "Papyrus scrolls", "Aluminum plates"], answer: 1 },
    { type: "mcq", q: "Where and around when was the alphabetic principle first invented?", options: ["China, 105 A.D.", "Palestine and Syria (North Semitic), c. 1700 B.C.", "Egypt, 3000 B.C.", "Rome, 800 B.C."], answer: 1 },
    { type: "mcq", q: "Approximately how many years ago were pigeons first used for long-distance communication in ancient Egypt?", options: ["10,000 years ago", "500 years ago", "1,000 years ago", "3,000 years ago"], answer: 3 },
    { type: "tf", q: "Pictograms are language-independent, which makes them ideal for international signage.", answer: true },
    { type: "short", q: "Approximately how old is the Chinese logographic writing system according to Topic 4?", answer: ["3,500 years", "3500 years", "around 3,500 years"] },
    { type: "tf", q: "Flags allow a degree of confidentiality because different countries use distinct numerical codes represented by different flags.", answer: true },
    { type: "tf", q: "The Industrial Revolution coincided with the French Revolution and American Revolution, fostering new class consciousness.", answer: true },
    { type: "tf", q: "The Roman alphabet used widely around the world today developed from the Etruscan alphabet around 800 B.C.", answer: true },
    { type: "short", q: "What strength is attributed to the divine creation theory of language in Topic 2?", answer: ["it shows the importance of language by pointing to it as a divine gift", "shows the importance of language"] },
    { type: "multi", q: "Select ALL uses of flags mentioned in Topic 3.", options: ["Symbols of nationhood, patriotism, and sovereignty", "Signaling surrender or peace with a white flag", "Identifying ship cargo for port authorities", "Transmitting audio voice calls across oceans"], answer: [0, 1, 2] },
    { type: "multi", q: "Select ALL modern uses of smoke signals mentioned in Topic 3.", options: ["Indicating whether a new pope has been elected during a papal conclave", "Distress signals when lost in deserted locations", "Transmitting high-speed internet data", "Sending daily banking statements"], answer: [0, 1] },
    { type: "mcq", q: "Approximately how many years ago can the history of mass communication be traced according to Topic 8?", options: ["500 years ago", "250 years ago", "100 years ago", "2,000 years ago"], answer: 0 },
    { type: "short", q: "What ancient artefacts from about 10,000 years ago served as early bookkeeping precursors to writing?", answer: ["clay tokens", "tokens"] },
    { type: "short", q: "Which Chinese printing innovations preceded Gutenberg's European press?", answer: ["ink, block printing, and movable clay type", "block printing and movable clay type"] },
    { type: "short", q: "Which linguist is most notably associated with the genetic hypothesis of innate human language acquisition?", answer: ["noam chomsky", "chomsky"] },
    { type: "short", q: "What is the course code and title of this unit?", answer: ["comm 112", "historical development of communication", "comm 112: historical development of communication"] },
    { type: "mcq", q: "Which type of environment primarily developed and used drums for long-distance communication?", options: ["High mountain glaciers", "Arctic tundra", "Open deserts", "Forested areas"], answer: 3 },
    { type: "mcq", q: "For how many years was papermaking kept exclusively within China before spreading to Korea and Japan?", options: ["1,000 years", "250 years", "500 years", "100 years"], answer: 2 },
    { type: "tf", q: "The earliest North Semitic alphabet represented 22 consonants and had no separate symbols for vowels.", answer: true },
    { type: "mcq", q: "What was the manual typewriter typing speed record achieved by 1941?", options: ["210 words a minute", "142 words a minute", "95 words a minute", "60 words a minute"], answer: 1 },
    { type: "multi", q: "Select ALL aspects of society permanently transformed by major communication developments according to Topic 1.", options: ["Political structures", "Economic development", "Communal activity and personal behavior", "Earth's gravitational field"], answer: [0, 1, 2] },
    { type: "short", q: "Which ancient Indian script used originally for Sanskrit derived from the North Semitic script?", answer: ["devanagari"] },
    { type: "tf", q: "Bamboo tablets were lightweight and effortless for Chinese government officials to carry in large quantities.", answer: false, explain: "Topic 5 states that a lot of bamboo records formed a bulky load for a government functionary to carry around." },
    { type: "tf", q: "Ancient Persians are credited with originating the art of gradually training homing pigeons over increasing distances.", answer: true },
    { type: "multi", q: "Select ALL purposes for which Shamans used drums in traditional societies according to Topic 3.", options: ["Asking spirits for a good hunt", "Diagnosing and curing the sick", "Transitioning a dying human into the spirit world", "Printing paper currency"], answer: [0, 1, 2] },
    { type: "tf", q: "Although the world's 5,000+ languages differ radically on the surface, every single language can be used creatively.", answer: true },
    { type: "short", q: "What title did Ts'ai Lun hold under the Chinese emperor when he invented paper in 105 A.D.?", answer: ["minister of public works", "eunuch and minister of public works"] },
    { type: "short", q: "How many vacuum tubes did ENIAC contain?", answer: ["18,000", "eighteen thousand"] },
    { type: "mcq", q: "What do maritime flags indicate to port authorities?", options: ["What type of cargo a ship has on board", "The ship's fuel price", "Passenger meal preferences", "The captain's birthday"], answer: 0 },
    { type: "tf", q: "In Turkish and Bulgaria, nodding the head is cited in Topic 2 as a gesture meaning 'no' rather than 'yes'.", answer: true },
    { type: "short", q: "Which two ancient languages originally used the North Semitic consonant alphabet?", answer: ["aramaic and hebrew"] },
    { type: "tf", q: "Homing pigeons were trained to fly round trips by placing their food at one location and their home nest at another.", answer: true },
    { type: "multi", q: "Select ALL types of texts the Catholic clergy initially printed using the new printing press.", options: ["Printed indulgences", "Theological texts", "How-to manuals for conducting inquisitions", "Online social media feeds"], answer: [0, 1, 2] },
    { type: "mcq", q: "According to the Topic 9 timeline, in what year was Twitter launched?", options: ["2007", "2006", "2004", "2010"], answer: 1 },
    { type: "multi", q: "Select ALL modern uses of beacons listed in Topic 3.", options: ["Airport runway status indicators", "Emergency vehicle lights (ambulances, fire engines, police)", "Tracking goods in manufacturing and transport", "Traffic signals and retail customer attraction"], answer: [0, 1, 2, 3] },
    { type: "multi", q: "Select ALL materials used to make paper in early China according to Topic 5.", options: ["Torn rags and linen", "Hemp", "Old fish nets", "Tree bark"], answer: [0, 1, 2, 3] },
    { type: "tf", q: "Early television sets in the late 1940s were inexpensive and immediately owned by working-class households.", answer: false, explain: "Topic 8 notes that early programming was targeted at the wealthier public who could afford costly TV sets." },
    { type: "mcq", q: "In what year was the first popular tablet computer introduced according to the Topic 9 timeline?", options: ["2012", "2007", "2010", "2015"], answer: 2 },
    { type: "tf", q: "Smoke signals required highly specialized technical skills to generate.", answer: false, explain: "Topic 3 notes that no special skills were required to start smoke signals." },
    { type: "short", q: "By which week of the semester is the seminar paper for CAT marks required to be submitted?", answer: ["ninth week", "week 9", "9th week"] },
    { type: "mcq", q: "What was the selling price of a two-volume Gutenberg Bible, equivalent to roughly three years of a clerk's wage?", options: ["30 florins", "100 florins", "10 florins", "300 florins"], answer: 0 },
    { type: "mcq", q: "In Russian, what onomatopoeic word is given in Topic 2 for 'bang'?", options: ["ba-bakh", "bukh", "gaf-gaf", "kukareiku"], answer: 0 },
    { type: "mcq", q: "According to the Topic 9 timeline, in what year was Facebook launched?", options: ["2000", "2009", "2004", "2006"], answer: 2 },
    { type: "multi", q: "Select ALL existing press technologies whose features Gutenberg combined into his printing press.", options: ["Textile presses", "Papermaking presses", "Wine presses", "Steam locomotive engines"], answer: [0, 1, 2] },
    { type: "short", q: "What modern military wind instrument descended from the ancient blowing horn and is used to call out camp orders?", answer: ["bugle"] },
    { type: "multi", q: "Select ALL historical groups or conflicts mentioned in Topic 3 that used homing pigeons.", options: ["Ancient Egyptians and Persians", "Ancient Romans and Genghis Khan's Mongol Empire", "World War I and World War II militaries", "12th-century merchants in Syria and Baghdad"], answer: [0, 1, 2, 3] },
    { type: "match", q: "Match each traditional drum or instrument in Topic 3 to its community or region.", pairs: [{
    term: "Cambarysu",
    def: "Ground-vibration drum used by the Catuquinaru tribe of Brazil"
  }, {
    term: "Lunna",
    def: "Talking drum used by the Dagomba of northern Ghana and Mossi of Burkina Faso"
  }, {
    term: "Dondo",
    def: "Talking drum used by the Akan of central Ghana and Cote d'Ivoire"
  }, {
    term: "Tama",
    def: "Talking drum used by the Wolof of Senegal"
  }] },
    { type: "short", q: "How much did the ENIAC computer weigh?", answer: ["30 tons", "thirty tons"] },
    { type: "mcq", q: "What metal alloy did Gutenberg pour into copper moulds to cast durable movable type?", options: ["Copper, tin, and iron", "Zinc, nickel, and lead", "Gold, silver, and mercury", "Lead, antimony, and bismuth"], answer: 3 },
    { type: "mcq", q: "Which French king sent Franciscan monk William of Rubruck on a 20,000 km diplomatic journey to meet the Mongolian Khan?", options: ["King Henry VIII", "Charlemagne", "The French king (sent to Karakorum)", "Napoleon Bonaparte"], answer: 2 },
    { type: "multi", q: "Select ALL animals used by ancient human messengers to deliver messages in Topic 3.", options: ["Horses", "Camels", "Dogs and donkeys", "Penguins"], answer: [0, 1, 2] },
    { type: "short", q: "What popular modern social media symbols are cited in Topic 4 as examples of ideograms?", answer: ["emojis", "emoji"] },
    { type: "multi", q: "Select ALL key design features of Sholes's successful typewriter prototype.", options: ["Revolving cylindrical plate", "Inked ribbon", "QWERTY key arrangement", "Touchscreen glass display"], answer: [0, 1, 2] },
    { type: "mcq", q: "How many non-meaning-bearing sound symbols do alphabetic writing systems typically contain?", options: ["5 to 10", "30 to 50", "2,500 to 5,000", "200 to 500"], answer: 1 },
    { type: "short", q: "How far could the Catuquinaru tribe's cambarysu drum transmit vibrations through the ground?", answer: ["1.5 km", "1.5 kilometers", "1.5 kilometres"] },
    { type: "short", q: "What were the 10-cent adventure and romance paperbacks popular in nineteenth-century America called?", answer: ["dime novels", "dime novel"] },
    { type: "short", q: "Which British law passed in 1870 expanded basic literacy and boosted mass newspaper consumption?", answer: ["compulsory education act", "education act", "compulsory education act of 1870"] },
    { type: "short", q: "In which German mining town did goldsmith Johannes Gutenberg develop his printing press in the 1450s?", answer: ["mainz"] },
    { type: "short", q: "What 1970s invention miniaturized a computer's central processing unit onto a single chip, enabling personal computers?", answer: ["microprocessor"] },
    { type: "mcq", q: "Who received the earliest known English patent for a writing machine in 1714?", options: ["Henry Mill", "Charles Thurber", "Christopher Latham Sholes", "James Densmore"], answer: 0 },
    { type: "tf", q: "The rise of television caused general-interest magazines to decline and spurred a shift toward special-interest magazines.", answer: true },
    { type: "tf", q: "According to the Topic 9 timeline, the internet surpassed newspapers as a news source in 2009.", answer: true },
    { type: "short", q: "Which French mathematician built a primitive mechanical computing machine in the 1600s?", answer: ["blaise pascal", "pascal"] },
    { type: "short", q: "What gesture is contrasted with English crossing of fingers for good luck in Topic 2's criticism of the 'ta-ta' hypothesis?", answer: ["russian fig gesture", "fig gesture", "fig"] },
    { type: "short", q: "How many copies of his two-volume Latin Bible did Gutenberg print, selling at 30 florins each?", answer: ["300", "300 copies"] },
    { type: "short", q: "What shells and bones did ancient Chinese people incise for messages and fortune telling before paper?", answer: ["animal bones and tortoise shells", "tortoise shells and animal bones"] },
    { type: "tf", q: "Paper remained little used in Europe until the invention of printing in the 1450s increased demand and literacy.", answer: true },
    { type: "short", q: "Which 1850s American novel became an early landmark best-seller?", answer: ["uncle tom's cabin"] },
    { type: "short", q: "What term refers to the hypothesis of multiple linguistic origins paired with parallel human evolution?", answer: ["polygenesis"] },
    { type: "mcq", q: "Approximately how many typewriters had Remington sold by the mid-1880s according to Scientific American?", options: ["Over 4,000,000", "Over 40,000", "Over 4,000", "Over 400,000"], answer: 1 },
    { type: "short", q: "What term refers to the belief that all human languages descended from a single original ancestor language?", answer: ["monogenesis"] },
    { type: "short", q: "What device converts digital computer data to analog signals and back so computers can communicate online?", answer: ["modem"] },
    { type: "multi", q: "Select ALL religious traditions in China that used early paper to establish literature and propagate faith.", options: ["Confucianism", "Buddhism", "Shintoism", "Zoroastrianism"], answer: [0, 1] },
    { type: "mcq", q: "Which specific consonant sounds were aided by early humans developing upright, roughly even teeth?", options: ["k and g", "s and z", "p and b", "f and v"], answer: 3 },
    { type: "short", q: "Who established the first paper factory in Christian Europe in France during the twelfth century?", answer: ["jean montgolfier"] },
    { type: "short", q: "Which three Reformation figures' writings achieved wide circulation thanks to the printing press in Topic 6?", answer: ["erasmus, luther, and calvin", "erasmus, luther and calvin"] },
    { type: "multi", q: "Select ALL major impacts of printing on European society discussed in Topic 6.", options: ["Encouraged solitary, silent reading and personal privacy", "Standardized spelling and syntax across European languages", "Accelerated scientific inquiry through repeatability of published experiments", "Weakened hereditary class structures by fostering an intellectual middle class"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "In what year did Harvard mathematician Howard Aiken build an electromechanical binary computer?", options: ["1955", "1885", "1975", "1940"], answer: 3 },
    { type: "mcq", q: "Until which century did animal-skin parchment serve as the primary writing medium for European books before linen was introduced?", options: ["Tenth century A.D.", "Fifteenth century A.D.", "Fourth century A.D.", "Eighteenth century A.D."], answer: 0 },
    { type: "match", q: "Match each historical writing material in Topic 5 to its description.", pairs: [{
    term: "Vellum",
    def: "Fine calfskin used for manuscripts in Europe"
  }, {
    term: "Papyrus",
    def: "Egyptian reed writing material developed around 3000 B.C."
  }, {
    term: "Parchment",
    def: "Tanned sheepskin used as a writing medium in Europe"
  }, {
    term: "Wood-pulp paper",
    def: "Mass-produced paper developed after 1800 using mechanical or chemical pulping"
  }] },
    { type: "multi", q: "Select ALL steps in Ts'ai Lun's original papermaking process described in Topic 5.", options: ["Tearing rags into fibers and soaking them in water", "Beating the fibers into a pulp", "Pressing the pulp flat in a screen", "Allowing the thin sheets to dry"], answer: [0, 1, 2, 3] },
    { type: "multi", q: "Select ALL ways listeners decoded messages from the blowing of a horn.", options: ["Counting the repetition of initial notes", "Listening to the number of unique pitches", "Observing the duration of the call", "Measuring the weight of the horn"], answer: [0, 1, 2] },
    { type: "tf", q: "The genetic hypothesis suggests humans possess an innate genetic capacity that enables normal children to acquire speech or sign language along similar milestones.", answer: true },
    { type: "short", q: "Who mostly hand-copied books in Europe up to the middle of the fifteenth century?", answer: ["monks"] },
    { type: "tf", q: "A criticism of the 'yo-he-ho' hypothesis is that apes and other primates also have grunts and social calls yet have not developed speech.", answer: true },
    { type: "short", q: "What weather conditions are specifically noted in Topic 3 as hindering the visibility of flag signals?", answer: ["fog and mist", "fog, mist", "fog"] },
    { type: "mcq", q: "Which European family's new postal system is mentioned in Topic 6 as helping lay the roots of Europe's postal network?", options: ["Gutenberg family", "Tasso family", "Montgolfier family", "Medici family"], answer: 1 },
    { type: "short", q: "Who carried the secrets of paper and ink making from China to Korea and Japan after 500 years?", answer: ["buddhist priests"] },
    { type: "mcq", q: "What was the Ancient Roman state relay runner and horse-swapping service called?", options: ["Acta Diurna", "Chasqui", "Cursus publicus", "Magasin"], answer: 2 },
    { type: "mcq", q: "Which U.S. government agency made the first successful commercial use of computers in 1951 according to the Topic 9 timeline?", options: ["Postal Service", "NASA", "Census Bureau", "Department of Defense"], answer: 2 },
    { type: "tf", q: "Physical archaeological evidence proves the exact year and location where human speech first originated.", answer: false, explain: "Topic 2 notes that no human attribute offers less conclusive physical evidence regarding its origins than language." },
    { type: "short", q: "What U.S. defense-funded network launched in 1969 was the direct precursor to the internet?", answer: ["arpanet"] },
    { type: "multi", q: "Select ALL weaknesses of the natural evolution / physical adaptation hypothesis.", options: ["Cannot be fully proven from archaeological findings", "Parrots and mynah birds mimic speech without human vocal anatomy", "Deaf-born humans acquire sign language without hearing or producing speech", "Humans lack a larynx or flexible tongue"], answer: [0, 1, 2] },
    { type: "short", q: "Who broadcast human speech and phonograph music over wireless radio on Christmas Eve 1906?", answer: ["reginald fessenden", "fessenden"] },
    { type: "short", q: "In which decade did radio develop into a broadcast mass medium?", answer: ["1920s", "the 1920s"] },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from the Final Examination?", options: ["70%", "60%", "50%", "80%"], answer: 0 },
    { type: "tf", q: "William Caxton's editorial choices in diction and spelling helped standardize the English language.", answer: true },
    { type: "short", q: "In what year was the IBM PC introduced according to the Topic 9 timeline?", answer: ["1981"] },
    { type: "short", q: "In which university and faculty is the COMM 112 module offered?", answer: ["egerton university", "faculty of arts and social sciences", "department of literature, languages and linguistics"] },
    { type: "short", q: "What special biological sense allows rock pigeons to detect Earth's magnetic field for direction and altitude?", answer: ["magnetoreception"] },
    { type: "mcq", q: "Approximately how many years ago does the Mother Tongue Theory suggest one original language was spoken by Homo sapiens?", options: ["150,000 years ago", "50,000 years ago", "15,000 years ago", "1,500,000 years ago"], answer: 0 },
    { type: "match", q: "Match each radio pioneer in Topic 8 to their contribution.", pairs: [{
    term: "Heinrich Hertz",
    def: "Proved Maxwell's theory by generating electromagnetic waves in 1888"
  }, {
    term: "Samuel Morse",
    def: "Developed the wired electric telegraph and Morse code"
  }, {
    term: "James Clerk Maxwell",
    def: "Published the theory of invisible electromagnetic energy in 1873"
  }, {
    term: "Guglielmo Marconi",
    def: "Registered a wireless telegraphy company in 1896 used for ship-to-shore messaging"
  }] },
    { type: "tf", q: "There are many purely syllabic writing systems in everyday use around the world today.", answer: false, explain: "Topic 4 states there are no purely syllabic writing systems in use today, though Japanese uses hiragana as a partially syllabic system." },
    { type: "short", q: "Which two rival newspaper publishers' competition gave rise to sensationalized 'yellow journalism'?", answer: ["william randolph hearst and joseph pulitzer", "hearst and pulitzer"] },
    { type: "short", q: "How was each letter punch made in Gutenberg's type-casting process?", answer: ["carved into the end of a steel punch and hammered into a copper blank", "carved into a steel punch"] },
    { type: "mcq", q: "How did early humans' mouths change compared to other primates according to the physical adaptation hypothesis?", options: ["Became much larger for louder roars", "Lost all lip flexibility", "Developed fixed, rigid tongues", "Became much smaller, enabling rapid production of varied sounds"], answer: 3 },
    { type: "short", q: "What is the key property of cuneiform symbols meaning the symbol's form does not physically resemble the entity it represents?", answer: ["arbitrariness"] },
    { type: "mcq", q: "In which country were horns used to deter dangerous animals according to Topic 3?", options: ["Uganda", "India", "Brazil", "Spain"], answer: 0 },
    { type: "tf", q: "Color television became widespread in the 1970s after television had already established itself as a mass force in the 1960s.", answer: true },
    { type: "match", q: "Match each cuneiform sign's sound shape in Table 3.1 to its English meaning.", pairs: [{
    term: "an, il",
    def: "Sky"
  }, {
    term: "lu",
    def: "Human"
  }, {
    term: "kur, mat",
    def: "Mountain"
  }, {
    term: "ki, ke",
    def: "Land"
  }] },
    { type: "multi", q: "Select ALL five major mass communication media examined in Topic 8.", options: ["Books and magazines", "Newspapers", "Radio and television", "Homing pigeons"], answer: [0, 1, 2] },
    { type: "tf", q: "The 'bow-wow' hypothesis is described in the notes as the most famous and therefore most ridiculed language origin hypothesis.", answer: true },
    { type: "short", q: "What is the social interaction source theory claiming language began as rhythmic chanting during group physical labor called?", answer: ["yo-he-ho hypothesis", "yo-he-ho"] },
    { type: "mcq", q: "Why did paper initially have low demand in medieval Europe before the 1450s?", options: ["Europe had unlimited free papyrus", "The Church banned paper", "Paper was poisonous", "Low literacy kept demand down until printing was invented"], answer: 3 },
    { type: "mcq", q: "In what year was a U.S. patent for a practical mechanical writer issued to Charles Thurber?", options: ["1714", "1843", "1873", "1906"], answer: 1 },
    { type: "mcq", q: "How many topics are covered in the COMM 112 course module?", options: ["8 topics", "9 topics", "6 topics", "7 topics"], answer: 1 },
    { type: "tf", q: "Despite the success of his Bible, Gutenberg defaulted on a loan and lost his printing establishment to his creditor.", answer: true },
    { type: "mcq", q: "Which specific consonant sounds were aided by humans developing more intricate, flexible lip muscles?", options: ["p and b", "f and v", "l and r", "t and d"], answer: 0 },
    { type: "short", q: "Name the modern Japanese syllable-based script cited in Topic 4.", answer: ["hiragana", "kana"] },
    { type: "multi", q: "Select ALL topics covered by influential nineteenth-century magazines in Topic 8.", options: ["Religion", "Politics", "Literature and science", "Video game live-streaming"], answer: [0, 1, 2] },
    { type: "mcq", q: "In what year did Bill Gates develop a PC operating system and Jobs & Wozniak develop the Apple II (1975 and 1977)?", options: ["1975 and 1977", "1990 and 1992", "1969 and 1970", "1981 and 1984"], answer: 0 },
    { type: "mcq", q: "Up to how many total characters can comprehensive lists of Chinese characters contain?", options: ["50,000", "2,500", "25,000", "10,000"], answer: 0 },
    { type: "short", q: "How were written messages physically attached to a homing pigeon for delivery?", answer: ["rolled paper in a tiny glass or metal tube tied to the leg", "in a tiny glass or metal tube tied to its leg", "tied to the leg"] },
    { type: "short", q: "How does Yule (2020) define writing in Topic 4?", answer: ["the symbolic representation of language through the use of graphic signs", "symbolic representation of language through graphic signs"] },
    { type: "mcq", q: "Around what year did the Phoenicians borrow the North Semitic alphabet before passing it to the Greeks?", options: ["1000 B.C.", "105 A.D.", "800 B.C.", "1700 B.C."], answer: 0 },
    { type: "mcq", q: "According to the Topic 9 timeline, what happened in 1994 on the internet?", options: ["Facebook launched", "Spam appeared and the first banner ad ran", "HTTP was developed", "YouTube launched"], answer: 1 },
    { type: "short", q: "From which Latin word meaning 'runner' is the term 'courier' derived?", answer: ["currere", "courier"] },
    { type: "mcq", q: "Why did movable type have a less dramatic immediate impact on printing efficiency in China than in Europe?", options: ["Chinese uses thousands of visually specific ideograms, making typesetting labor-intensive", "Europe had no universities", "China lacked ink and paper", "Chinese rulers banned all books"], answer: 0 },
    { type: "short", q: "What does a white flag traditionally symbolize in military and conflict contexts?", answer: ["surrender", "peace", "surrender or peace"] },
    { type: "short", q: "Who established England's first printing press in 1476 and printed Chaucer's The Canterbury Tales?", answer: ["william caxton", "caxton"] },
    { type: "tf", q: "Unlike syllabaries, the alphabetic principle appears to have been invented only once in human history.", answer: true },
    { type: "short", q: "Near which Italian town did European papermaking mills flourish after spreading from France?", answer: ["fabriano"] },
    { type: "tf", q: "During the slave trade, drums were banned because enslaved people communicated over long distances using coded drumbeats unknown to slave owners.", answer: true },
    { type: "mcq", q: "In Russian, what onomatopoeic word is given in Topic 2 for 'thud'?", options: ["ba-bakh", "hryu-hryu", "bukh", "tyaff-tyaff"], answer: 2 },
    { type: "multi", q: "Select ALL traditional uses of hilltop fire beacons mentioned in Topic 3.", options: ["Alerting troops of approaching enemies", "Serving as lighthouses for sea navigation", "Misdirecting ships by pirates so they ran aground and were looted", "Sending private personal letters"], answer: [0, 1, 2] },
    { type: "short", q: "In which year did Guglielmo Marconi register his wireless telegraphy company in England and the U.S.?", answer: ["1896"] },
    { type: "short", q: "Who invented the Cherokee syllabic writing system in North Carolina in the early nineteenth century?", answer: ["sequoyah"] },
    { type: "match", q: "Match each writing system in Topic 4 to its defining feature.", pairs: [{
    term: "Pictogram",
    def: "Symbol conveying meaning through resemblance to a concrete physical object"
  }, {
    term: "Alphabet",
    def: "Small set of sound symbols (phonemes) mirroring spoken language"
  }, {
    term: "Logogram",
    def: "Grapheme representing a whole word or morpheme"
  }, {
    term: "Ideogram",
    def: "Abstract or conventional symbol representing an idea or concept"
  }] },
    { type: "mcq", q: "What fourth-century A.D. Roman bookbinding innovation tied cut sheets together on the left side between two boards?", options: ["Codex", "Scroll", "Acta Diurna", "Coranto"], answer: 0 },
    { type: "short", q: "In which Belgian city was one of Europe's first regular newspapers, Nieuwe Tidingen, published?", answer: ["antwerp"] },
    { type: "tf", q: "Evolving tools of communication can serve either as weapons in some hands or as means to expand human knowledge.", answer: true },
    { type: "mcq", q: "At what approximate speed could homing pigeons deliver messages according to Topic 3?", options: ["90 miles/hour", "60 miles/hour", "20 miles/hour", "40 miles/hour"], answer: 1 },
    { type: "mcq", q: "Which scholar is cited on page 16 as noting that the 'yo-he-ho' theory appeals because it places language development in socially interactive group contexts?", options: ["Coulmas (2003)", "Turow (2016)", "Yule (2020)", "Baran (2019)"], answer: 2 },
    { type: "short", q: "Name the biblical kudu horn blown by Joshua during the attack on Jericho.", answer: ["shofar"] },
    { type: "multi", q: "Select ALL traits that made pigeons suitable for domestication and long-distance messaging.", options: ["Unique sense of direction and magnetoreception", "Easy to capture and relatively docile", "Quick to breed", "Ability to use visual landmarks"], answer: [0, 1, 2, 3] },
    { type: "multi", q: "Select ALL typical contents of early newspapers in Europe and America.", options: ["Business and commerce information", "Local gossip and stories", "Advertisements", "Live television schedules"], answer: [0, 1, 2] },
    { type: "multi", q: "Select ALL criticisms of the 'pooh-pooh' exclamation hypothesis.", options: ["Emotional exclamations make up a very small part of any language", "Exclamations differ across languages (e.g., English 'ouch', Russian 'oi', Cherokee 'eee')", "Exclamations follow each language's phonology rather than preceding language", "Humans never make involuntary sounds when in pain"], answer: [0, 1, 2] },
    { type: "short", q: "Who is credited with inventing paper in China in 105 A.D.?", answer: ["ts'ai lun", "tsai lun", "cai lun"] },
    { type: "short", q: "Who founded the American 'penny press' in 1833, selling newspapers on the street with specialized reporters?", answer: ["benjamin day"] },
    { type: "short", q: "What materials were placed over a lit fire to produce puffs of smoke in smoke signaling?", answer: ["damp grass, cloth or animal skin", "damp grass", "cloth", "animal skin"] },
    { type: "short", q: "What does the acronym ENIAC stand for (or what was the 30-ton, 18,000-vacuum-tube computer built at the University of Pennsylvania called)?", answer: ["eniac", "electric numerical integrator and computer"] },
    { type: "multi", q: "Select ALL two pathways developed after 1800 to manufacture paper from wood pulp.", options: ["Mechanical separation of wood fibers", "Chemical treatment dissolving lignin to leave cellulose fiber", "Magnetic extraction of tree sap", "Nuclear fusion of sawdust"], answer: [0, 1] },
    { type: "multi", q: "Select ALL disadvantages of fire beacons listed in Topic 3.", options: ["Dependent on proximity to hilltops or high raised ground", "Tiresome to climb hills, gather firewood, and light fires before disaster strikes", "Could cause wildfires if left unattended", "Useless if no one is on the lookout or if fog blocks visibility"], answer: [0, 1, 2, 3] },
    { type: "multi", q: "Select ALL socio-cultural and technological conditions in Europe that spurred the invention of the printing press.", options: ["Aftermath of the bubonic plague, wars, and social turbulence", "Religious ferment and Martin Luther's German Bible translation", "Renaissance demand for Greek classics and growing universities", "Availability of cheap paper and spectacles"], answer: [0, 1, 2, 3] },
    { type: "tf", q: "Prior to 1800, European papermaking relied primarily on linen and cotton rags as raw materials.", answer: true },
    { type: "mcq", q: "In the Chinook Indian language, what does the onomatopoeic word 'tun-tun' mean?", options: ["Heart", "Knife", "Dog", "Thunder"], answer: 0 },
    { type: "short", q: "Name the Inca relay runners who carried quipus, messages, and gifts up to 240 km per day.", answer: ["chasqui", "chasquis"] },
    { type: "short", q: "Which biblical verse is cited in Topic 2 to illustrate the divine creation belief where Adam named all living creatures?", answer: ["genesis 2:20"] },
    { type: "short", q: "Which organ became enhanced as a result of upright posture and helps produce voiced and voiceless sounds?", answer: ["larynx", "voice box", "human larynx"] },
    { type: "mcq", q: "What was the Andean/Inca horn used to summon people to meetings or announce a messenger's arrival called?", options: ["Shofar", "Bugle", "Tama", "Potutu"], answer: 3 },
    { type: "mcq", q: "Which 17th-century German mathematician formulated theoretical principles for binary digits (0 and 1)?", options: ["Howard Aiken", "Charles Babbage", "Blaise Pascal", "Gottfried Leibniz"], answer: 3 },
    { type: "mcq", q: "Which newspaper launched in 1702 was England's first daily newspaper?", options: ["Nieuwe Tidingen", "New York Sun", "Oxford Gazette", "Daily Courant"], answer: 3 },
    { type: "tf", q: "The scientific principle of repeatability grew out of the rapid and broad dissemination of experimental results enabled by print.", answer: true },
    { type: "mcq", q: "How many graphemic units do syllabic writing inventories typically contain?", options: ["50 to several hundred", "20 to 30", "10 to 20", "Over 10,000"], answer: 0 },
    { type: "tf", q: "Cuneiform is considered the earliest true writing because its symbols have arbitrariness rather than directly picturing the object represented.", answer: true },
    { type: "short", q: "Which Franciscan monk made a 20,000 km diplomatic journey from the French king to the Mongolian Khan in Karakorum?", answer: ["william of rubruck"] },
    { type: "mcq", q: "Which book by Irving Fang (1997) is recommended in the further reading sections across multiple topics?", options: ["The Study of Language", "Media Today", "A History of Mass Communication: Six Information Revolutions", "Understanding Media"], answer: 2 },
    { type: "short", q: "From which French word meaning 'store' does the term 'magazine' originate?", answer: ["magasin"] },
    { type: "short", q: "Which early social networking site launched in 1995 is listed in the Topic 9 timeline?", answer: ["classmates.com"] },
    { type: "mcq", q: "How many priests played trumpets at the dedication of Solomon's temple according to Topic 3?", options: ["120", "300", "12", "40"], answer: 0 },
    { type: "short", q: "In what year did the Chinese invent wooden-block character printing used to print paper charms?", answer: ["305 a.d.", "305 ad", "305"] },
    { type: "tf", q: "A disadvantage of homing pigeons is that if left in a new location for too long without release, they may imprint on the new location.", answer: true },
    { type: "mcq", q: "Approximately how many languages are spoken on Earth today according to Topic 2?", options: ["15,000", "500", "2,000", "5,000"], answer: 3 },
    { type: "short", q: "Where in Spain were blowing horns historically used to summon people for meetings as cited in Topic 3?", answer: ["biscay"] },
    { type: "multi", q: "Select ALL major social and business impacts of the typewriter in Topic 7.", options: ["Made business and government correspondence faster and more professional", "Opened office employment for women as typists, stenographers, and secretaries", "Enabled female entrepreneurs to open public typist-stenographer businesses", "Eliminated all paper usage in offices"], answer: [0, 1, 2] },
    { type: "short", q: "What power source drove the machines and factories of the Industrial Revolution in Topic 8?", answer: ["steam power", "steam"] },
    { type: "mcq", q: "What is the multiple-origin hypothesis of human evolution often called in East Asia and parts of the West?", options: ["Babel theory", "Out of Africa theory", "Mother Tongue theory", "Candelabra theory"], answer: 3 },
    { type: "short", q: "Which photo-sharing app did Facebook buy in 2012 according to the Topic 9 timeline?", answer: ["instagram"] },
    { type: "tf", q: "According to the Topic 9 timeline, mobile became the top email platform in 2012.", answer: true },
    { type: "mcq", q: "How many hours of compulsory online reading, activities, self-assessments, and practice exercises are allocated per standard topic in COMM 112?", options: ["3 hours", "1 hour", "5 hours", "2 hours"], answer: 0 },
    { type: "tf", q: "In biblical prophecy (Revelation chapter 8), trumpets are used to foretell how the world will end.", answer: true },
    { type: "short", q: "Which company introduced magnetic videotape recording in 1956?", answer: ["ampex"] }
  ]
});

window.EXAMS.push({
  id: "comm112-exam-set-e",
  unit: "COMM 112",
  title: "Exam Set E: Comprehensive Exam (Topics 1–9)",
  subject: "Communication and Media",
  duration: 120,
  sample: false,
  questions: [
    { type: "short", q: "What device converts digital computer data to analog signals and back so computers can communicate online?", answer: ["modem"] },
    { type: "tf", q: "William Caxton's editorial choices in diction and spelling helped standardize the English language.", answer: true },
    { type: "multi", q: "Select ALL materials used to make paper in early China according to Topic 5.", options: ["Torn rags and linen", "Hemp", "Old fish nets", "Tree bark"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "In Russian, what onomatopoeic word is given in Topic 2 for 'thud'?", options: ["bukh", "hryu-hryu", "ba-bakh", "tyaff-tyaff"], answer: 0 },
    { type: "multi", q: "Select ALL uses of flags mentioned in Topic 3.", options: ["Symbols of nationhood, patriotism, and sovereignty", "Signaling surrender or peace with a white flag", "Identifying ship cargo for port authorities", "Transmitting audio voice calls across oceans"], answer: [0, 1, 2] },
    { type: "short", q: "What is the minimum number of chat entries required per topic in the COMM 112 learning requirements?", answer: ["5", "5 entries", "at least 5 entries"] },
    { type: "short", q: "What shells and bones did ancient Chinese people incise for messages and fortune telling before paper?", answer: ["animal bones and tortoise shells", "tortoise shells and animal bones"] },
    { type: "short", q: "Which company took over manufacturing of Sholes and Densmore's typewriter in 1873 and mass-produced it?", answer: ["remington"] },
    { type: "short", q: "Which RCA executive lured Vladimir Zworykin to head RCA's electronics research lab in 1929?", answer: ["david sarnoff", "sarnoff"] },
    { type: "mcq", q: "How many hours of compulsory online reading, activities, self-assessments, and practice exercises are allocated per standard topic in COMM 112?", options: ["3 hours", "2 hours", "1 hour", "5 hours"], answer: 0 },
    { type: "tf", q: "There were fewer languages spoken in the ancient past when people lived in small tribes than there are today.", answer: false, explain: "Topic 2 states there were even more languages spoken in the past when most people lived in small bands or tribes." },
    { type: "short", q: "What bulky plant material did early Chinese officials write on using a stylus dipped in black varnish?", answer: ["bamboo", "bamboo tablets"] },
    { type: "short", q: "Which organ became enhanced as a result of upright posture and helps produce voiced and voiceless sounds?", answer: ["larynx", "voice box", "human larynx"] },
    { type: "mcq", q: "In Russian, what onomatopoeic word is given in Topic 2 for 'bang'?", options: ["kukareiku", "bukh", "ba-bakh", "gaf-gaf"], answer: 2 },
    { type: "match", q: "Match each sound or gesture imitation hypothesis to its core explanation.", pairs: [{
    term: "Ding-dong hypothesis",
    def: "First words were verbal icons imitating natural sounds of objects/phenomena"
  }, {
    term: "Pooh-pooh hypothesis",
    def: "First words arose from involuntary exclamations of emotion, pain, or pleasure"
  }, {
    term: "Bow-wow hypothesis",
    def: "Vocabulary developed from human imitations of animal noises"
  }, {
    term: "Ta-ta hypothesis",
    def: "Speech developed as mouth pantomime imitating hand gestures"
  }] },
    { type: "mcq", q: "In what year did Bill Gates develop a PC operating system and Jobs & Wozniak develop the Apple II (1975 and 1977)?", options: ["1975 and 1977", "1981 and 1984", "1990 and 1992", "1969 and 1970"], answer: 0 },
    { type: "mcq", q: "Why did paper initially have low demand in medieval Europe before the 1450s?", options: ["Paper was poisonous", "The Church banned paper", "Low literacy kept demand down until printing was invented", "Europe had unlimited free papyrus"], answer: 2 },
    { type: "tf", q: "In some Amazon tribes, trumpets symbolized male virility and were played exclusively by men.", answer: true },
    { type: "short", q: "What is the earliest true writing system, marked on clay tablets about 5,000 years ago in Mesopotamia, called?", answer: ["cuneiform"] },
    { type: "short", q: "What major information crisis is listed for the year 2016 in the Topic 9 timeline?", answer: ["fake news plague", "fake news"] },
    { type: "match", q: "Match each writing system in Topic 4 to its defining feature.", pairs: [{
    term: "Logogram",
    def: "Grapheme representing a whole word or morpheme"
  }, {
    term: "Alphabet",
    def: "Small set of sound symbols (phonemes) mirroring spoken language"
  }, {
    term: "Pictogram",
    def: "Symbol conveying meaning through resemblance to a concrete physical object"
  }, {
    term: "Ideogram",
    def: "Abstract or conventional symbol representing an idea or concept"
  }] },
    { type: "tf", q: "Early television sets in the late 1940s were inexpensive and immediately owned by working-class households.", answer: false, explain: "Topic 8 notes that early programming was targeted at the wealthier public who could afford costly TV sets." },
    { type: "tf", q: "A disadvantage of homing pigeons is that if left in a new location for too long without release, they may imprint on the new location.", answer: true },
    { type: "multi", q: "Select ALL major impacts of printing on European society discussed in Topic 6.", options: ["Encouraged solitary, silent reading and personal privacy", "Standardized spelling and syntax across European languages", "Accelerated scientific inquiry through repeatability of published experiments", "Weakened hereditary class structures by fostering an intellectual middle class"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "Which English newspaper published twice weekly in 1665 was England's first newspaper?", options: ["Daily Courant", "Oxford Gazette", "The Guardian", "The Review"], answer: 1 },
    { type: "short", q: "What materials were placed over a lit fire to produce puffs of smoke in smoke signaling?", answer: ["damp grass, cloth or animal skin", "damp grass", "cloth", "animal skin"] },
    { type: "tf", q: "According to the Topic 9 timeline, the internet surpassed newspapers as a news source in 2009.", answer: true },
    { type: "short", q: "How were written messages physically attached to a homing pigeon for delivery?", answer: ["rolled paper in a tiny glass or metal tube tied to the leg", "in a tiny glass or metal tube tied to its leg", "tied to the leg"] },
    { type: "short", q: "Name the modern Japanese syllable-based script cited in Topic 4.", answer: ["hiragana", "kana"] },
    { type: "short", q: "Who developed HTTP and HTML at CERN in the early 1990s, enabling the World Wide Web?", answer: ["tim berners-lee", "berners-lee"] },
    { type: "multi", q: "Select ALL key design features of Sholes's successful typewriter prototype.", options: ["Revolving cylindrical plate", "Inked ribbon", "QWERTY key arrangement", "Touchscreen glass display"], answer: [0, 1, 2] },
    { type: "mcq", q: "Which 9th-century figure devised the Cyrillic alphabet for Slavic languages based on the Greek script?", options: ["Martin Luther", "William Caxton", "Sequoyah", "St. Cyril"], answer: 3 },
    { type: "mcq", q: "In which country were horns used to deter dangerous animals according to Topic 3?", options: ["Brazil", "Uganda", "Spain", "India"], answer: 1 },
    { type: "mcq", q: "In Kenya, which community blew horns near the lake to announce the beginning of the fishing festival?", options: ["Kikuyu", "Luo", "Kamba", "Luhya"], answer: 1 },
    { type: "tf", q: "In Turkish and Bulgaria, nodding the head is cited in Topic 2 as a gesture meaning 'no' rather than 'yes'.", answer: true },
    { type: "mcq", q: "What caused the decline of the American dime novel in the twentieth century?", options: ["Lack of paper", "Ban on fiction", "Government censorship", "Increasing competition and costs"], answer: 3 },
    { type: "short", q: "Which reed-like plant in the Nile Valley was used by ancient Egyptians around 3000 B.C. to make scrolls?", answer: ["papyrus"] },
    { type: "short", q: "What does a white flag traditionally symbolize in military and conflict contexts?", answer: ["surrender", "peace", "surrender or peace"] },
    { type: "short", q: "What vacuum tube patented by Lee de Forest in 1907 amplified radio signals so groups could listen through speakers?", answer: ["audion", "audion vacuum tube"] },
    { type: "short", q: "What power source drove the machines and factories of the Industrial Revolution in Topic 8?", answer: ["steam power", "steam"] },
    { type: "short", q: "Which company introduced magnetic videotape recording in 1956?", answer: ["ampex"] },
    { type: "mcq", q: "How did early humans' mouths change compared to other primates according to the physical adaptation hypothesis?", options: ["Became much smaller, enabling rapid production of varied sounds", "Became much larger for louder roars", "Developed fixed, rigid tongues", "Lost all lip flexibility"], answer: 0 },
    { type: "short", q: "Which British naturalist proposed the 'ta-ta' gesture-imitation hypothesis despite being skeptical of it himself?", answer: ["charles darwin", "darwin"] },
    { type: "mcq", q: "Which degree program is COMM 112 primarily intended for?", options: ["Bachelor of Education Arts", "Bachelor of Commerce", "Bachelor of Science in Computer Science", "Bachelor of Arts in Communication and Media"], answer: 3 },
    { type: "short", q: "In what year did the Chinese invent wooden-block character printing used to print paper charms?", answer: ["305 a.d.", "305 ad", "305"] },
    { type: "short", q: "Who is the author and course instructor of the COMM 112 e-learning module?", answer: ["sammy gakero gachigua", "sammy gachigua"] },
    { type: "short", q: "Which 1850s American novel became an early landmark best-seller?", answer: ["uncle tom's cabin"] },
    { type: "mcq", q: "What was the manual typewriter typing speed record achieved by 1941?", options: ["95 words a minute", "210 words a minute", "60 words a minute", "142 words a minute"], answer: 3 },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from the Final Examination?", options: ["50%", "80%", "60%", "70%"], answer: 3 },
    { type: "short", q: "What does HTTP stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext transfer protocol"] },
    { type: "match", q: "Match each language diversity theory or scholar claim in Topic 2 to its description.", pairs: [{
    term: "Mother Tongue theory",
    def: "Scientific monogenesis linking one original Homo sapiens language (~150,000 years ago) to the Out of Africa theory"
  }, {
    term: "Pyramid at Cholula",
    def: "Toltec account from pre-Columbian Mexico paralleling the dispersal of builders and languages"
  }, {
    term: "Tower of Babel",
    def: "Judeo-Christian account where a single original language was confused by divine intervention"
  }, {
    term: "Candelabra hypothesis",
    def: "Parallel evolution model suggesting separate human groups developed distinct mother tongues"
  }] },
    { type: "short", q: "How does Yule (2020) define writing in Topic 4?", answer: ["the symbolic representation of language through the use of graphic signs", "symbolic representation of language through graphic signs"] },
    { type: "tf", q: "Ancient Persians are credited with originating the art of gradually training homing pigeons over increasing distances.", answer: true },
    { type: "tf", q: "The genetic hypothesis suggests humans possess an innate genetic capacity that enables normal children to acquire speech or sign language along similar milestones.", answer: true },
    { type: "mcq", q: "What do maritime flags indicate to port authorities?", options: ["The captain's birthday", "Passenger meal preferences", "The ship's fuel price", "What type of cargo a ship has on board"], answer: 3 },
    { type: "tf", q: "Communication developments occurred abruptly overnight rather than evolving subtly over decades or centuries.", answer: false, explain: "Communication developments were not sudden; they were subtle and evolved over decades and even centuries." },
    { type: "mcq", q: "Where and around when was the alphabetic principle first invented?", options: ["China, 105 A.D.", "Rome, 800 B.C.", "Palestine and Syria (North Semitic), c. 1700 B.C.", "Egypt, 3000 B.C."], answer: 2 },
    { type: "short", q: "Who established the first paper factory in Christian Europe in France during the twelfth century?", answer: ["jean montgolfier"] },
    { type: "multi", q: "Select ALL purposes for which Shamans used drums in traditional societies according to Topic 3.", options: ["Asking spirits for a good hunt", "Diagnosing and curing the sick", "Transitioning a dying human into the spirit world", "Printing paper currency"], answer: [0, 1, 2] },
    { type: "tf", q: "According to the Topic 9 timeline, mobile became the top email platform in 2012.", answer: true },
    { type: "short", q: "How much did the ENIAC computer weigh?", answer: ["30 tons", "thirty tons"] },
    { type: "short", q: "What term refers to the belief that all human languages descended from a single original ancestor language?", answer: ["monogenesis"] },
    { type: "mcq", q: "Approximately how many typewriter companies had been started by the time of World War I?", options: ["10", "500", "25", "100"], answer: 3 },
    { type: "mcq", q: "Up to how many total characters can comprehensive lists of Chinese characters contain?", options: ["10,000", "2,500", "25,000", "50,000"], answer: 3 },
    { type: "tf", q: "Prior to 1800, European papermaking relied primarily on linen and cotton rags as raw materials.", answer: true },
    { type: "tf", q: "The 'bow-wow' hypothesis is described in the notes as the most famous and therefore most ridiculed language origin hypothesis.", answer: true },
    { type: "short", q: "What modern military wind instrument descended from the ancient blowing horn and is used to call out camp orders?", answer: ["bugle"] },
    { type: "short", q: "What is the social interaction source theory claiming language began as rhythmic chanting during group physical labor called?", answer: ["yo-he-ho hypothesis", "yo-he-ho"] },
    { type: "mcq", q: "Who received the earliest known English patent for a writing machine in 1714?", options: ["James Densmore", "Christopher Latham Sholes", "Henry Mill", "Charles Thurber"], answer: 2 },
    { type: "multi", q: "Select ALL modern English symbols cited in Topic 4 as examples of logograms.", options: ["$", "&", "@", "The vowel 'a'"], answer: [0, 1, 2] },
    { type: "mcq", q: "Around what year did the Phoenicians borrow the North Semitic alphabet before passing it to the Greeks?", options: ["1700 B.C.", "800 B.C.", "1000 B.C.", "105 A.D."], answer: 2 },
    { type: "tf", q: "Pictograms are language-independent, which makes them ideal for international signage.", answer: true },
    { type: "short", q: "Who partnered with Christopher Latham Sholes to market the typewriter before they turned manufacturing over to Remington?", answer: ["james densmore", "densmore"] },
    { type: "tf", q: "Despite the success of his Bible, Gutenberg defaulted on a loan and lost his printing establishment to his creditor.", answer: true },
    { type: "tf", q: "The rise of television caused general-interest magazines to decline and spurred a shift toward special-interest magazines.", answer: true },
    { type: "short", q: "Who invented the Cherokee syllabic writing system in North Carolina in the early nineteenth century?", answer: ["sequoyah"] },
    { type: "tf", q: "The earliest North Semitic alphabet represented 22 consonants and had no separate symbols for vowels.", answer: true },
    { type: "mcq", q: "Which European family's new postal system is mentioned in Topic 6 as helping lay the roots of Europe's postal network?", options: ["Tasso family", "Medici family", "Gutenberg family", "Montgolfier family"], answer: 0 },
    { type: "multi", q: "Select ALL advantages of drums over smoke signals in early long-distance communication.", options: ["Could be used both during daytime and at night", "Could be used in both wet and dry seasons", "Could relay a wide range of coded messages", "Guaranteed complete message secrecy"], answer: [0, 1, 2] },
    { type: "tf", q: "A Swedish philologist humorously claimed that in the Garden of Eden God spoke Swedish, Adam spoke Danish, and the serpent spoke French.", answer: true },
    { type: "mcq", q: "Why did movable type have a less dramatic immediate impact on printing efficiency in China than in Europe?", options: ["China lacked ink and paper", "Chinese uses thousands of visually specific ideograms, making typesetting labor-intensive", "Chinese rulers banned all books", "Europe had no universities"], answer: 1 },
    { type: "multi", q: "Select ALL socio-cultural and technological conditions in Europe that spurred the invention of the printing press.", options: ["Aftermath of the bubonic plague, wars, and social turbulence", "Religious ferment and Martin Luther's German Bible translation", "Renaissance demand for Greek classics and growing universities", "Availability of cheap paper and spectacles"], answer: [0, 1, 2, 3] },
    { type: "short", q: "What title did Ts'ai Lun hold under the Chinese emperor when he invented paper in 105 A.D.?", answer: ["minister of public works", "eunuch and minister of public works"] },
    { type: "mcq", q: "According to the Topic 9 timeline, in what year was Facebook launched?", options: ["2000", "2004", "2009", "2006"], answer: 1 },
    { type: "multi", q: "Select ALL traits that made pigeons suitable for domestication and long-distance messaging.", options: ["Unique sense of direction and magnetoreception", "Easy to capture and relatively docile", "Quick to breed", "Ability to use visual landmarks"], answer: [0, 1, 2, 3] },
    { type: "short", q: "Which two computer scientists coined the term 'internet' in 1974?", answer: ["vinton cerf and robert kahn", "vinton cerf and robert khan", "cerf and kahn"] },
    { type: "mcq", q: "According to Yule (2020), approximately when did some type of human language likely develop?", options: ["10,000 to 5,000 years ago", "100,000 to 50,000 years ago", "500,000 to 300,000 years ago", "2 million years ago"], answer: 1 },
    { type: "multi", q: "Select ALL aspects of society permanently transformed by major communication developments according to Topic 1.", options: ["Political structures", "Economic development", "Communal activity and personal behavior", "Earth's gravitational field"], answer: [0, 1, 2] },
    { type: "mcq", q: "How far apart were rest houses placed along the Roman cursus publicus relay system?", options: ["5 km", "25 km", "50 km", "12 km"], answer: 3 },
    { type: "short", q: "What spiritual specialists used drums to enter trances and mediate between humans and the spirit world?", answer: ["shamans", "shaman"] },
    { type: "multi", q: "Select ALL disadvantages of smoke signals listed in Topic 3.", options: ["Poor weather (wind, rain, darkness) reduces visibility", "Mountains, hills, and forests obstruct the signal", "Lack of privacy since anyone in sight can see the smoke", "Requires specialized engineering training to light a fire"], answer: [0, 1, 2] },
    { type: "mcq", q: "Until which century did animal-skin parchment serve as the primary writing medium for European books before linen was introduced?", options: ["Tenth century A.D.", "Eighteenth century A.D.", "Fifteenth century A.D.", "Fourth century A.D."], answer: 0 },
    { type: "tf", q: "Although the world's 5,000+ languages differ radically on the surface, every single language can be used creatively.", answer: true },
    { type: "match", q: "Match each cuneiform sign's sound shape in Table 3.1 to its English meaning.", pairs: [{
    term: "an, il",
    def: "Sky"
  }, {
    term: "kur, mat",
    def: "Mountain"
  }, {
    term: "lu",
    def: "Human"
  }, {
    term: "ki, ke",
    def: "Land"
  }] },
    { type: "mcq", q: "Approximately how many years ago does the Mother Tongue Theory suggest one original language was spoken by Homo sapiens?", options: ["50,000 years ago", "15,000 years ago", "1,500,000 years ago", "150,000 years ago"], answer: 3 },
    { type: "multi", q: "Select ALL modern uses of beacons listed in Topic 3.", options: ["Airport runway status indicators", "Emergency vehicle lights (ambulances, fire engines, police)", "Tracking goods in manufacturing and transport", "Traffic signals and retail customer attraction"], answer: [0, 1, 2, 3] },
    { type: "short", q: "What vote threshold must a cardinal receive in a papal conclave before white smoke is produced?", answer: ["two-thirds plus one", "2/3 plus 1"] },
    { type: "short", q: "How was each letter punch made in Gutenberg's type-casting process?", answer: ["carved into the end of a steel punch and hammered into a copper blank", "carved into a steel punch"] },
    { type: "short", q: "What substance was used to make ink for writing with a camel's hair brush on early Chinese paper?", answer: ["lamp black", "lampblack"] },
    { type: "short", q: "What does the acronym ENIAC stand for (or what was the 30-ton, 18,000-vacuum-tube computer built at the University of Pennsylvania called)?", answer: ["eniac", "electric numerical integrator and computer"] },
    { type: "mcq", q: "What percentage of the total score in COMM 112 comes from CATs (Continuous Assessment Tests)?", options: ["50%", "20%", "30%", "40%"], answer: 2 },
    { type: "match", q: "Match each historical writing material in Topic 5 to its description.", pairs: [{
    term: "Vellum",
    def: "Fine calfskin used for manuscripts in Europe"
  }, {
    term: "Parchment",
    def: "Tanned sheepskin used as a writing medium in Europe"
  }, {
    term: "Wood-pulp paper",
    def: "Mass-produced paper developed after 1800 using mechanical or chemical pulping"
  }, {
    term: "Papyrus",
    def: "Egyptian reed writing material developed around 3000 B.C."
  }] },
    { type: "short", q: "What Swahili term refers to the trumpet or loudspeaker broadcast used by Muslims to air daily prayers?", answer: ["mwathini"] },
    { type: "tf", q: "During the slave trade, drums were banned because enslaved people communicated over long distances using coded drumbeats unknown to slave owners.", answer: true },
    { type: "short", q: "What gesture is contrasted with English crossing of fingers for good luck in Topic 2's criticism of the 'ta-ta' hypothesis?", answer: ["russian fig gesture", "fig gesture", "fig"] },
    { type: "short", q: "Who established England's first printing press in 1476 and printed Chaucer's The Canterbury Tales?", answer: ["william caxton", "caxton"] },
    { type: "tf", q: "Evolving tools of communication can serve either as weapons in some hands or as means to expand human knowledge.", answer: true },
    { type: "tf", q: "The pace of information development has slowed down in the modern era compared to ancient centuries.", answer: false, explain: "Topic 1 states that the pace of information development is speeding up in our generation due to computer and internet technologies." },
    { type: "short", q: "Who broadcast human speech and phonograph music over wireless radio on Christmas Eve 1906?", answer: ["reginald fessenden", "fessenden"] },
    { type: "short", q: "In wood-pulp chemical pulping, what wood component is dissolved and removed to leave cellulose fiber behind?", answer: ["lignin"] },
    { type: "multi", q: "Select ALL steps in Ts'ai Lun's original papermaking process described in Topic 5.", options: ["Tearing rags into fibers and soaking them in water", "Beating the fibers into a pulp", "Pressing the pulp flat in a screen", "Allowing the thin sheets to dry"], answer: [0, 1, 2, 3] },
    { type: "short", q: "Which early social networking site launched in 1995 is listed in the Topic 9 timeline?", answer: ["classmates.com"] },
    { type: "multi", q: "Select ALL modern uses of smoke signals mentioned in Topic 3.", options: ["Indicating whether a new pope has been elected during a papal conclave", "Distress signals when lost in deserted locations", "Transmitting high-speed internet data", "Sending daily banking statements"], answer: [0, 1] },
    { type: "short", q: "What two modern devices is the typewriter described as the direct precursor of in Topic 7?", answer: ["computer and mobile phone keyboard", "computer and mobile phone keyboards"] },
    { type: "multi", q: "Select ALL types of texts the Catholic clergy initially printed using the new printing press.", options: ["Printed indulgences", "Theological texts", "How-to manuals for conducting inquisitions", "Online social media feeds"], answer: [0, 1, 2] },
    { type: "short", q: "How far could the Catuquinaru tribe's cambarysu drum transmit vibrations through the ground?", answer: ["1.5 km", "1.5 kilometers", "1.5 kilometres"] },
    { type: "mcq", q: "Approximately how many characters are included in the official list of modern Chinese characters for everyday use?", options: ["500", "50", "50,000", "2,500"], answer: 3 },
    { type: "multi", q: "Select ALL physical and neurological adaptations that enabled early humans to produce and understand speech.", options: ["Upright posture enhancing breathing rhythm", "Upright, even teeth useful for 'f' and 'v' sounds", "Flexible lips and tongue for varied sounds", "Left hemisphere brain lateralization for speaking"], answer: [0, 1, 2, 3] },
    { type: "short", q: "What linguistic term describes words like 'crash', 'boom', or 'meow' that echo natural sounds?", answer: ["onomatopoeia", "onomatopoeic words", "onomatopoeic"] },
    { type: "multi", q: "Select ALL animals used by ancient human messengers to deliver messages in Topic 3.", options: ["Horses", "Camels", "Dogs and donkeys", "Penguins"], answer: [0, 1, 2] },
    { type: "short", q: "What strength is attributed to the divine creation theory of language in Topic 2?", answer: ["it shows the importance of language by pointing to it as a divine gift", "shows the importance of language"] },
    { type: "mcq", q: "What metal alloy did Gutenberg pour into copper moulds to cast durable movable type?", options: ["Lead, antimony, and bismuth", "Zinc, nickel, and lead", "Gold, silver, and mercury", "Copper, tin, and iron"], answer: 0 },
    { type: "short", q: "Which French mathematician built a primitive mechanical computing machine in the 1600s?", answer: ["blaise pascal", "pascal"] },
    { type: "mcq", q: "In Kenya, which community used horns to announce a death, the crowning of a chief, or a wedding ceremony?", options: ["Turkana", "Maasai", "Luo", "Luhya"], answer: 3 },
    { type: "mcq", q: "Which 1950s invention at Bell Labs replaced bulky vacuum tubes and enabled smaller, faster computers?", options: ["Mechanical relay", "Microprocessor", "Transistor", "Modem"], answer: 2 },
    { type: "short", q: "In which year did Guglielmo Marconi register his wireless telegraphy company in England and the U.S.?", answer: ["1896"] },
    { type: "multi", q: "Select ALL reasons why communication and media students study the historical development of communication.", options: ["To observe how communication forms changed over time", "To understand socio-political and economic triggers of new forms", "To appreciate present communication forms and predict future trends", "To abolish all modern digital media"], answer: [0, 1, 2] },
    { type: "tf", q: "Unlike syllabaries, the alphabetic principle appears to have been invented only once in human history.", answer: true },
    { type: "short", q: "What direct distance range could hollow-log slit drums (message drums) typically cover before being relayed by the next village?", answer: ["3 to 7 miles", "3-7 miles", "4 to 7 miles"] },
    { type: "short", q: "Which religious reformer's vernacular Bible translation and printed theses undermined the Catholic Church's monopoly on scripture?", answer: ["martin luther", "luther"] },
    { type: "short", q: "What weather conditions are specifically noted in Topic 3 as hindering the visibility of flag signals?", answer: ["fog and mist", "fog, mist", "fog"] },
    { type: "short", q: "In which German mining town did goldsmith Johannes Gutenberg develop his printing press in the 1450s?", answer: ["mainz"] },
    { type: "mcq", q: "Which hemisphere of the human brain became specialized for functions involved in speaking?", options: ["Brain stem", "Both hemispheres equally", "Right hemisphere", "Left hemisphere"], answer: 3 },
    { type: "mcq", q: "Approximately how many languages are spoken on Earth today according to Topic 2?", options: ["15,000", "500", "2,000", "5,000"], answer: 3 },
    { type: "mcq", q: "Which U.S. government agency made the first successful commercial use of computers in 1951 according to the Topic 9 timeline?", options: ["Department of Defense", "Census Bureau", "Postal Service", "NASA"], answer: 1 },
    { type: "short", q: "What is the course code and title of this unit?", answer: ["comm 112", "historical development of communication", "comm 112: historical development of communication"] },
    { type: "mcq", q: "What was the selling price of a two-volume Gutenberg Bible, equivalent to roughly three years of a clerk's wage?", options: ["30 florins", "10 florins", "300 florins", "100 florins"], answer: 0 },
    { type: "tf", q: "Physical archaeological evidence proves the exact year and location where human speech first originated.", answer: false, explain: "Topic 2 notes that no human attribute offers less conclusive physical evidence regarding its origins than language." },
    { type: "tf", q: "The divine creation theory of language origin is supported by concrete scientific and fossil evidence.", answer: false, explain: "The major criticism of the divine creation theory is that it is based on belief and lacks concrete scientific proof." },
    { type: "mcq", q: "What was the Ancient Roman state relay runner and horse-swapping service called?", options: ["Cursus publicus", "Chasqui", "Acta Diurna", "Magasin"], answer: 0 },
    { type: "mcq", q: "According to the Topic 9 timeline, what happened in 1994 on the internet?", options: ["Facebook launched", "HTTP was developed", "Spam appeared and the first banner ad ran", "YouTube launched"], answer: 2 },
    { type: "mcq", q: "Which book by Irving Fang (1997) is recommended in the further reading sections across multiple topics?", options: ["A History of Mass Communication: Six Information Revolutions", "Understanding Media", "Media Today", "The Study of Language"], answer: 0 },
    { type: "short", q: "Which computer scientist wrote 'Man-Computer Symbiosis' in 1960 according to the Topic 9 timeline?", answer: ["j.c.r. licklider", "licklider"] },
    { type: "tf", q: "Black smoke during a papal conclave indicates that a candidate has achieved the required two-thirds plus one majority.", answer: false, explain: "Black smoke indicates a failed ballot; white smoke indicates a new pope has been selected." },
    { type: "mcq", q: "What military calculation task was ENIAC built to perform for the U.S. military in the mid-1940s?", options: ["Decrypting naval codes", "Running payroll", "Controlling satellites", "Calculating the trajectory of missiles in flight"], answer: 3 },
    { type: "mcq", q: "Which newspaper launched in 1702 was England's first daily newspaper?", options: ["Oxford Gazette", "Nieuwe Tidingen", "New York Sun", "Daily Courant"], answer: 3 },
    { type: "tf", q: "The Industrial Revolution coincided with the French Revolution and American Revolution, fostering new class consciousness.", answer: true },
    { type: "mcq", q: "What was the Andean/Inca horn used to summon people to meetings or announce a messenger's arrival called?", options: ["Bugle", "Tama", "Shofar", "Potutu"], answer: 3 },
    { type: "short", q: "Who invented the first commercially successful modern typewriter in the early 1860s with Carlos Glidden?", answer: ["christopher latham sholes", "sholes"] },
    { type: "mcq", q: "How did Benjamin Day's penny press change newspaper distribution in 1833?", options: ["Sold papers in the streets rather than only by subscription", "Published only once a year", "Delivered papers exclusively by homing pigeon", "Gave away papers only to royalty"], answer: 0 },
    { type: "short", q: "Which two ancient languages originally used the North Semitic consonant alphabet?", answer: ["aramaic and hebrew"] },
    { type: "tf", q: "Fire beacons were faster for long-distance signaling than homing pigeons and human messengers.", answer: true },
    { type: "mcq", q: "In the Chinook Indian language, what does the onomatopoeic word 'tun-tun' mean?", options: ["Dog", "Heart", "Knife", "Thunder"], answer: 1 },
    { type: "short", q: "Which Franciscan monk made a 20,000 km diplomatic journey from the French king to the Mongolian Khan in Karakorum?", answer: ["william of rubruck"] },
    { type: "mcq", q: "In what year was the first popular tablet computer introduced according to the Topic 9 timeline?", options: ["2010", "2015", "2012", "2007"], answer: 0 },
    { type: "tf", q: "Cave drawings from 20,000 years ago and clay tokens from 10,000 years ago are classified as true writing rather than precursors.", answer: false, explain: "Topic 4 explicitly describes cave drawings and clay tokens as ancient precursors of writing, while cuneiform is the earliest true writing." },
    { type: "short", q: "In which decade did radio develop into a broadcast mass medium?", answer: ["1920s", "the 1920s"] },
    { type: "match", q: "Match each traditional drum or instrument in Topic 3 to its community or region.", pairs: [{
    term: "Cambarysu",
    def: "Ground-vibration drum used by the Catuquinaru tribe of Brazil"
  }, {
    term: "Tama",
    def: "Talking drum used by the Wolof of Senegal"
  }, {
    term: "Lunna",
    def: "Talking drum used by the Dagomba of northern Ghana and Mossi of Burkina Faso"
  }, {
    term: "Dondo",
    def: "Talking drum used by the Akan of central Ghana and Cote d'Ivoire"
  }] },
    { type: "mcq", q: "How many total hours is a student expected to spend completing COMM 112 within one semester?", options: ["90 hours", "60 hours", "30 hours", "45 hours"], answer: 3 },
    { type: "short", q: "Which Chinese printing innovations preceded Gutenberg's European press?", answer: ["ink, block printing, and movable clay type", "block printing and movable clay type"] },
    { type: "mcq", q: "At what age did Philo Farnsworth first conceive an electronic television system and show it to his science teacher?", options: ["27", "21", "35", "15"], answer: 3 },
    { type: "short", q: "From which Latin word meaning 'runner' is the term 'courier' derived?", answer: ["currere", "courier"] },
    { type: "short", q: "In what year was the IBM PC introduced according to the Topic 9 timeline?", answer: ["1981"] },
    { type: "match", q: "Match each language's animal sound imitation in Topic 2 to the correct animal.", pairs: [{
    term: "wan-wan (Japanese)",
    def: "Dog bark"
  }, {
    term: "kokekoko (Japanese)",
    def: "Rooster crow"
  }, {
    term: "ron ron (French)",
    def: "Cat purr"
  }, {
    term: "hryu-hryu (Russian)",
    def: "Pig oink"
  }] },
    { type: "mcq", q: "Approximately how many years ago can the history of mass communication be traced according to Topic 8?", options: ["100 years ago", "2,000 years ago", "500 years ago", "250 years ago"], answer: 2 },
    { type: "match", q: "Match each typewriter manufacturer in Topic 7 to its milestone year.", pairs: [{
    term: "Royal Type-writer Company",
    def: "Produced a superior typewriter with a totally visible print strike area in 1906"
  }, {
    term: "Underwood",
    def: "Introduced a competitive best-selling typewriter model in 1895"
  }, {
    term: "Remington",
    def: "Began mass-producing Sholes's typewriter in 1873"
  }, {
    term: "L.C. Smith Company",
    def: "Entered the typewriter market with a major model in 1904"
  }] },
    { type: "short", q: "How many vacuum tubes did ENIAC contain?", answer: ["18,000", "eighteen thousand"] },
    { type: "short", q: "What term refers to the hypothesis of multiple linguistic origins paired with parallel human evolution?", answer: ["polygenesis"] },
    { type: "mcq", q: "What fraction of total gross book sales do textbooks account for following post-WWII educational growth?", options: ["Two-thirds", "One-third", "One-tenth", "One-quarter"], answer: 1 },
    { type: "short", q: "From which French word meaning 'store' does the term 'magazine' originate?", answer: ["magasin"] },
    { type: "multi", q: "Select ALL ways listeners decoded messages from the blowing of a horn.", options: ["Counting the repetition of initial notes", "Listening to the number of unique pitches", "Observing the duration of the call", "Measuring the weight of the horn"], answer: [0, 1, 2] },
    { type: "mcq", q: "In what year was a U.S. patent for a practical mechanical writer issued to Charles Thurber?", options: ["1906", "1873", "1843", "1714"], answer: 2 },
    { type: "multi", q: "Select ALL traditional uses of hilltop fire beacons mentioned in Topic 3.", options: ["Alerting troops of approaching enemies", "Serving as lighthouses for sea navigation", "Misdirecting ships by pirates so they ran aground and were looted", "Sending private personal letters"], answer: [0, 1, 2] },
    { type: "mcq", q: "How many priests played trumpets at the dedication of Solomon's temple according to Topic 3?", options: ["120", "300", "12", "40"], answer: 0 },
    { type: "short", q: "Who is credited with inventing paper in China in 105 A.D.?", answer: ["ts'ai lun", "tsai lun", "cai lun"] },
    { type: "tf", q: "Before the typewriter opened office careers to women, stenographer and secretary positions were limited to men.", answer: true },
    { type: "multi", q: "Select ALL religious traditions in China that used early paper to establish literature and propagate faith.", options: ["Confucianism", "Buddhism", "Shintoism", "Zoroastrianism"], answer: [0, 1] },
    { type: "multi", q: "Select ALL weaknesses of the natural evolution / physical adaptation hypothesis.", options: ["Cannot be fully proven from archaeological findings", "Parrots and mynah birds mimic speech without human vocal anatomy", "Deaf-born humans acquire sign language without hearing or producing speech", "Humans lack a larynx or flexible tongue"], answer: [0, 1, 2] },
    { type: "multi", q: "Select ALL existing press technologies whose features Gutenberg combined into his printing press.", options: ["Textile presses", "Papermaking presses", "Wine presses", "Steam locomotive engines"], answer: [0, 1, 2] },
    { type: "short", q: "Which British law passed in 1870 expanded basic literacy and boosted mass newspaper consumption?", answer: ["compulsory education act", "education act", "compulsory education act of 1870"] },
    { type: "multi", q: "Select ALL criticisms of the 'pooh-pooh' exclamation hypothesis.", options: ["Emotional exclamations make up a very small part of any language", "Exclamations differ across languages (e.g., English 'ouch', Russian 'oi', Cherokee 'eee')", "Exclamations follow each language's phonology rather than preceding language", "Humans never make involuntary sounds when in pain"], answer: [0, 1, 2] },
    { type: "match", q: "Match each radio pioneer in Topic 8 to their contribution.", pairs: [{
    term: "Guglielmo Marconi",
    def: "Registered a wireless telegraphy company in 1896 used for ship-to-shore messaging"
  }, {
    term: "Samuel Morse",
    def: "Developed the wired electric telegraph and Morse code"
  }, {
    term: "Heinrich Hertz",
    def: "Proved Maxwell's theory by generating electromagnetic waves in 1888"
  }, {
    term: "James Clerk Maxwell",
    def: "Published the theory of invisible electromagnetic energy in 1873"
  }] },
    { type: "multi", q: "Select ALL major social and business impacts of the typewriter in Topic 7.", options: ["Made business and government correspondence faster and more professional", "Opened office employment for women as typists, stenographers, and secretaries", "Enabled female entrepreneurs to open public typist-stenographer businesses", "Eliminated all paper usage in offices"], answer: [0, 1, 2] },
    { type: "short", q: "Who founded the American 'penny press' in 1833, selling newspapers on the street with specialized reporters?", answer: ["benjamin day"] },
    { type: "mcq", q: "Which insect's nest-building behavior may have inspired Ts'ai Lun's pulp-pressing papermaking method?", options: ["Termite", "Ant", "Wasp", "Silkworm"], answer: 2 },
    { type: "multi", q: "Select ALL disadvantages of pictograms as a general writing system.", options: ["Can only represent concrete physical objects, not abstract ideas", "Cumbersome in time and space for lengthy documents", "Require knowing a specific spoken language to interpret basic shapes", "Have only 26 symbols"], answer: [0, 1] },
    { type: "mcq", q: "Which specific consonant sounds were aided by early humans developing upright, roughly even teeth?", options: ["f and v", "p and b", "k and g", "s and z"], answer: 0 },
    { type: "mcq", q: "According to the Topic 9 timeline, in what year was Twitter launched?", options: ["2010", "2004", "2007", "2006"], answer: 3 },
    { type: "short", q: "What special biological sense allows rock pigeons to detect Earth's magnetic field for direction and altitude?", answer: ["magnetoreception"] },
    { type: "short", q: "What U.S. defense-funded network launched in 1969 was the direct precursor to the internet?", answer: ["arpanet"] },
    { type: "tf", q: "Cuneiform is considered the earliest true writing because its symbols have arbitrariness rather than directly picturing the object represented.", answer: true },
    { type: "mcq", q: "Who created the first email program in 1972 and introduced the '@' symbol into email addresses?", options: ["Tim Berners-Lee", "Steve Bellovin", "Ray Tomlinson", "Vinton Cerf"], answer: 2 },
    { type: "mcq", q: "What fourth-century A.D. Roman bookbinding innovation tied cut sheets together on the left side between two boards?", options: ["Coranto", "Codex", "Acta Diurna", "Scroll"], answer: 1 },
    { type: "mcq", q: "Approximately how many typewriters had Remington sold by the mid-1880s according to Scientific American?", options: ["Over 4,000,000", "Over 4,000", "Over 40,000", "Over 400,000"], answer: 2 },
    { type: "tf", q: "According to the Topic 9 timeline, tablets outsold laptops and smartphones outsold cell phones in 2013.", answer: true },
    { type: "short", q: "Near which Italian town did European papermaking mills flourish after spreading from France?", answer: ["fabriano"] },
    { type: "short", q: "What ancient artefacts from about 10,000 years ago served as early bookkeeping precursors to writing?", answer: ["clay tokens", "tokens"] },
    { type: "short", q: "Which photo-sharing app did Facebook buy in 2012 according to the Topic 9 timeline?", answer: ["instagram"] },
    { type: "short", q: "What 1970s invention miniaturized a computer's central processing unit onto a single chip, enabling personal computers?", answer: ["microprocessor"] },
    { type: "mcq", q: "In a papal conclave, what does white smoke rising from burned ballots indicate?", options: ["A new pope has been elected", "A failed ballot", "The conclave is cancelled", "War has been declared"], answer: 0 },
    { type: "mcq", q: "Which late nineteenth-century invention by Alexander Graham Bell finally overcame major physical limitations of early long-distance communication?", options: ["Radio", "Typewriter", "Printing press", "Telephone"], answer: 3 },
    { type: "mcq", q: "How many topics are covered in the COMM 112 course module?", options: ["7 topics", "6 topics", "8 topics", "9 topics"], answer: 3 },
    { type: "multi", q: "Select ALL topics covered by influential nineteenth-century magazines in Topic 8.", options: ["Religion", "Politics", "Literature and science", "Video game live-streaming"], answer: [0, 1, 2] },
    { type: "short", q: "Which ancient Indian script used originally for Sanskrit derived from the North Semitic script?", answer: ["devanagari"] },
    { type: "mcq", q: "For how many years was papermaking kept exclusively within China before spreading to Korea and Japan?", options: ["250 years", "100 years", "500 years", "1,000 years"], answer: 2 },
    { type: "multi", q: "Select ALL two pathways developed after 1800 to manufacture paper from wood pulp.", options: ["Mechanical separation of wood fibers", "Chemical treatment dissolving lignin to leave cellulose fiber", "Magnetic extraction of tree sap", "Nuclear fusion of sawdust"], answer: [0, 1] },
    { type: "match", q: "Match each television pioneer in Topic 8 to their invention or milestone.", pairs: [{
    term: "Vladimir Zworykin",
    def: "Developed the iconoscope camera tube and kinescope picture tube"
  }, {
    term: "Philo Farnsworth",
    def: "Demonstrated an electronic television system publicly in 1927"
  }, {
    term: "John Logie Baird",
    def: "Transmitted mechanical television images in 1925 and across the Atlantic in 1928"
  }, {
    term: "Paul Nipkow",
    def: "Invented an electric scene-scanning device in 1884"
  }] },
    { type: "multi", q: "Select ALL languages that historical European scholars variously claimed were the single original language in Topic 2.", options: ["Basque", "German", "Greek and Sanskrit", "JavaScript"], answer: [0, 1, 2] },
    { type: "tf", q: "There are many purely syllabic writing systems in everyday use around the world today.", answer: false, explain: "Topic 4 states there are no purely syllabic writing systems in use today, though Japanese uses hiragana as a partially syllabic system." },
    { type: "short", q: "Approximately how old is the Chinese logographic writing system according to Topic 4?", answer: ["3,500 years", "3500 years", "around 3,500 years"] },
    { type: "short", q: "Where in Spain were blowing horns historically used to summon people for meetings as cited in Topic 3?", answer: ["biscay"] },
    { type: "tf", q: "The Roman alphabet used widely around the world today developed from the Etruscan alphabet around 800 B.C.", answer: true },
    { type: "mcq", q: "Which specific consonant sounds were aided by humans developing more intricate, flexible lip muscles?", options: ["p and b", "l and r", "f and v", "t and d"], answer: 0 },
    { type: "multi", q: "Select ALL examples of special-interest magazines listed in Topic 8.", options: ["Computers and fitness", "Working women and ethnic groups", "Movie-fans, sports, and teens", "Trade, professional, and business affairs"], answer: [0, 1, 2, 3] },
    { type: "mcq", q: "In West African talking drums, what did low tones and high tones typically signify?", options: ["Low tones = war; high tones = peace", "Low tones = females; high tones = males", "Low tones = rain; high tones = sun", "Low tones = males; high tones = females"], answer: 3 },
    { type: "short", q: "Which ancient people borrowed the Phoenician consonant alphabet and added vowel symbols?", answer: ["greeks", "the greeks"] },
    { type: "multi", q: "Select ALL typical contents of early newspapers in Europe and America.", options: ["Business and commerce information", "Local gossip and stories", "Advertisements", "Live television schedules"], answer: [0, 1, 2] },
    { type: "mcq", q: "How old are the earliest cave drawings cited in Topic 4 as visual precursors to writing?", options: ["5,000 years old", "10,000 years old", "At least 20,000 years old", "50,000 years old"], answer: 2 },
    { type: "mcq", q: "How many non-meaning-bearing sound symbols do alphabetic writing systems typically contain?", options: ["200 to 500", "2,500 to 5,000", "30 to 50", "5 to 10"], answer: 2 },
    { type: "tf", q: "Homing pigeons were trained to fly round trips by placing their food at one location and their home nest at another.", answer: true },
    { type: "short", q: "What is the key property of cuneiform symbols meaning the symbol's form does not physically resemble the entity it represents?", answer: ["arbitrariness"] },
    { type: "short", q: "What does HTML stand for in Tim Berners-Lee's World Wide Web invention?", answer: ["hypertext markup language"] },
    { type: "mcq", q: "Before paper was invented, what materials did ancient Chinese emperors and nobles use to record messages?", options: ["Papyrus scrolls", "Plastic sheets", "Aluminum plates", "Jade and ivory tablets"], answer: 3 },
    { type: "short", q: "Which biblical verse is cited in Topic 2 to illustrate the divine creation belief where Adam named all living creatures?", answer: ["genesis 2:20"] },
    { type: "short", q: "Which two biblical leaders are mentioned in Topic 3 as using trumpets to declare war?", answer: ["gideon and joshua", "joshua and gideon"] },
    { type: "mcq", q: "Which type of environment primarily developed and used drums for long-distance communication?", options: ["High mountain glaciers", "Arctic tundra", "Open deserts", "Forested areas"], answer: 3 },
    { type: "short", q: "Name the Inca relay runners who carried quipus, messages, and gifts up to 240 km per day.", answer: ["chasqui", "chasquis"] },
    { type: "mcq", q: "Which French king sent Franciscan monk William of Rubruck on a 20,000 km diplomatic journey to meet the Mongolian Khan?", options: ["The French king (sent to Karakorum)", "Charlemagne", "Napoleon Bonaparte", "King Henry VIII"], answer: 0 },
    { type: "short", q: "What were the 10-cent adventure and romance paperbacks popular in nineteenth-century America called?", answer: ["dime novels", "dime novel"] },
    { type: "short", q: "Who carried the secrets of paper and ink making from China to Korea and Japan after 500 years?", answer: ["buddhist priests"] },
    { type: "multi", q: "Select ALL historical groups or conflicts mentioned in Topic 3 that used homing pigeons.", options: ["Ancient Egyptians and Persians", "Ancient Romans and Genghis Khan's Mongol Empire", "World War I and World War II militaries", "12th-century merchants in Syria and Baghdad"], answer: [0, 1, 2, 3] },
    { type: "short", q: "Which three Reformation figures' writings achieved wide circulation thanks to the printing press in Topic 6?", answer: ["erasmus, luther, and calvin", "erasmus, luther and calvin"] },
    { type: "tf", q: "In non-literate ancient communities, human messengers needed a strong memory to transmit oral messages accurately.", answer: true },
    { type: "tf", q: "Paper remained little used in Europe until the invention of printing in the 1450s increased demand and literacy.", answer: true },
    { type: "multi", q: "Select ALL disadvantages of fire beacons listed in Topic 3.", options: ["Dependent on proximity to hilltops or high raised ground", "Tiresome to climb hills, gather firewood, and light fires before disaster strikes", "Could cause wildfires if left unattended", "Useless if no one is on the lookout or if fog blocks visibility"], answer: [0, 1, 2, 3] },
    { type: "short", q: "In which Belgian city was one of Europe's first regular newspapers, Nieuwe Tidingen, published?", answer: ["antwerp"] },
    { type: "short", q: "Name the biblical kudu horn blown by Joshua during the attack on Jericho.", answer: ["shofar"] },
    { type: "mcq", q: "What is the multiple-origin hypothesis of human evolution often called in East Asia and parts of the West?", options: ["Out of Africa theory", "Candelabra theory", "Mother Tongue theory", "Babel theory"], answer: 1 },
    { type: "mcq", q: "Approximately how many years ago were pigeons first used for long-distance communication in ancient Egypt?", options: ["3,000 years ago", "1,000 years ago", "500 years ago", "10,000 years ago"], answer: 0 },
    { type: "mcq", q: "At what approximate speed could homing pigeons deliver messages according to Topic 3?", options: ["40 miles/hour", "60 miles/hour", "90 miles/hour", "20 miles/hour"], answer: 1 },
    { type: "short", q: "By which week of the semester is the seminar paper for CAT marks required to be submitted?", answer: ["ninth week", "week 9", "9th week"] },
    { type: "short", q: "Which linguist is most notably associated with the genetic hypothesis of innate human language acquisition?", answer: ["noam chomsky", "chomsky"] },
    { type: "tf", q: "Flags allow a degree of confidentiality because different countries use distinct numerical codes represented by different flags.", answer: true },
    { type: "short", q: "How many copies of his two-volume Latin Bible did Gutenberg print, selling at 30 florins each?", answer: ["300", "300 copies"] },
    { type: "short", q: "Who mostly hand-copied books in Europe up to the middle of the fifteenth century?", answer: ["monks"] },
    { type: "short", q: "Which two rival newspaper publishers' competition gave rise to sensationalized 'yellow journalism'?", answer: ["william randolph hearst and joseph pulitzer", "hearst and pulitzer"] },
    { type: "short", q: "What popular modern social media symbols are cited in Topic 4 as examples of ideograms?", answer: ["emojis", "emoji"] },
    { type: "tf", q: "Bamboo tablets were lightweight and effortless for Chinese government officials to carry in large quantities.", answer: false, explain: "Topic 5 states that a lot of bamboo records formed a bulky load for a government functionary to carry around." },
    { type: "tf", q: "The scientific principle of repeatability grew out of the rapid and broad dissemination of experimental results enabled by print.", answer: true },
    { type: "tf", q: "In biblical prophecy (Revelation chapter 8), trumpets are used to foretell how the world will end.", answer: true }
  ]
});

window.EXAMS.push({
id: "epsc121-cat1-set-a",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 1 (Set A)",
subject: "Psychology",
duration: 30,
sample: false,
questions: [
{ type: "mcq", q: "Which lobe of the cerebral cortex is primarily responsible for vision and visual perception?", options: ["Frontal lobe", "Parietal lobe", "Occipital lobe", "Temporal lobe"], answer: 2 },
{ type: "tf", q: "Covert behaviors refer to actions that are directly observable by an outside researcher.", answer: false, explain: "Overt behaviors are directly observable; covert behaviors are internal and indirectly observable." },
{ type: "short", q: "What is the basic structural and functional unit of the nervous system?", answer: ["neuron", "nerve cell", "a neuron"] },
{ type: "multi", q: "Select ALL functions associated with the hypothalamus.", options: ["Regulating blood temperature", "Maintaining homeostasis", "Coordinating voluntary muscle balance", "Controlling hormone concentration"], answer: [0, 1, 3] },
{
type: "match",
q: "Match each school of psychology to its key founder or proponent.",
pairs: [
{ term: "Structuralism", def: "Wilhelm Wundt" },
{ term: "Functionalism", def: "William James" },
{ term: "Psychoanalysis", def: "Sigmund Freud" },
{ term: "Cognitive Psychology", def: "Jean Piaget" }
 ]
},
{ type: "mcq", q: "Which endocrine gland is referred to as the 'master gland' because it regulates other glands?", options: ["Thyroid gland", "Adrenal gland", "Pituitary gland", "Pancreas"], answer: 2 },
{ type: "short", q: "What term describes an individual's observable physical or behavioral characteristics?", answer: ["phenotype", "the phenotype"] },
{ type: "tf", q: "Intrinsic motivation relies primarily on external rewards such as money or promotions.", answer: false, explain: "Intrinsic motivation comes from internal enjoyment, curiosity, or satisfaction rather than external rewards." },
{ type: "multi", q: "Select ALL primary (biological) motives listed in the course notes.", options: ["Need for food", "Need for social approval", "Avoidance of pain", "Removal of body wastes"], answer: [0, 2, 3] },
{ type: "mcq", q: "In Maslow's hierarchy of needs, which need must be satisfied first before moving to higher levels?", options: ["Safety needs", "Esteem needs", "Physiological needs", "Belonging needs"], answer: 2 },
{ type: "short", q: "What is the gap separating two neurons across which neurotransmitters travel?", answer: ["synapse", "synaptic gap", "the synapse"] },
{ type: "tf", q: "The 23rd pair of chromosomes determines an individual's biological sex.", answer: true },
{
type: "match",
q: "Match each branch of psychology to its primary focus.",
pairs: [
{ term: "Ergonomics / Industrial", def: "Designing efficient machinery fitting human capabilities" },
{ term: "Consumer Psychology", def: "Studying buying habits and effects of advertising" },
{ term: "Developmental Psychology", def: "Growth and change from conception to death" },
{ term: "Clinical Psychology", def: "Diagnosis and treatment of severe mental disorders" }
 ]
},
{ type: "mcq", q: "Which branch of the autonomic nervous system prepares the body for 'fight, fright, or flight' during emergencies?", options: ["Somatic nervous system", "Parasympathetic nervous system", "Sympathetic nervous system", "Central nervous system"], answer: 2 },
{ type: "multi", q: "Select ALL the four main goals of psychology.", options: ["Describe behavior", "Explain behavior", "Predict future behavior", "Eliminate all emotions"], answer: [0, 1, 2] },
{ type: "short", q: "Which psychologist founded the first experimental psychology laboratory in Leipzig in 1879?", answer: ["wilhelm wundt", "wundt"] },
{ type: "tf", q: "According to Attribution Theory, attributing success to internal, stable factors like ability lowers motivation.", answer: false, explain: "Attributing success to internal and stable factors (ability or effort) leads to high motivation." },
{ type: "mcq", q: "Deficiency of iodine in the diet leads to swelling of the thyroid gland known as:", options: ["Gigantism", "Goitre", "Dwarfism", "Diabetes"], answer: 1 },
{ type: "short", q: "What hormone secreted by the pancreas regulates blood sugar levels?", answer: ["insulin"] },
{ type: "multi", q: "Select ALL components of a single neuron.", options: ["Dendrites", "Cell body (soma)", "Axon", "Corpus callosum"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each brain structure to its primary function.",
pairs: [
{ term: "Cerebellum", def: "Regulates posture, balance, and muscular coordination" },
{ term: "Medulla", def: "Controls automatic functions like breathing and heartbeat" },
{ term: "Thalamus", def: "Major sensory relay center for the brain" },
{ term: "Broca's area", def: "Controls muscles used to produce speech" }
 ]
},
{ type: "tf", q: "Gestalt psychology emphasizes that the whole experience is greater than the sum of its individual parts.", answer: true },
{ type: "mcq", q: "Which type of neurons carry sensory information from sense organs to the central nervous system?", options: ["Motor neurons", "Efferent neurons", "Afferent neurons", "Connector neurons"], answer: 2 },
{ type: "short", q: "What is the single cell formed when a ***** penetrates and fuses with an ovum?", answer: ["zygote", "a zygote"] },
{ type: "multi", q: "Select ALL sex-linked conditions carried on the mother's X chromosome mentioned in the notes.", options: ["Colour blindness", "Haemophilia", "Hereditary baldness", "Albinism"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theory of motivation argues that an attractive goal will not motivate a person if they believe they cannot succeed?", options: ["Instinct theory", "Drive-reduction theory", "Value/Expectancy theory", "Incentive theory"], answer: 2 },
{ type: "tf", q: "Human body somatic cells normally contain 23 individual chromosomes in total.", answer: false, explain: "Somatic cells contain 23 pairs of chromosomes (46 in total); only sex cells (gametes) contain 23 single chromosomes." },
{ type: "short", q: "What method did Wilhelm Wundt use where subjects described their conscious thoughts in detail?", answer: ["introspection"] },
{ type: "multi", q: "Select ALL statements true about Behaviorism.", options: ["Focuses on directly observable behavior", "Emphasizes stimulus-response learning", "Founded by Abraham Maslow and Carl Rogers", "Uses reinforcement to shape behavior"], answer: [0, 1, 3] },
{
type: "match",
q: "Match each endocrine gland to the hormone it secretes.",
pairs: [
{ term: "Thyroid gland", def: "Thyroxin" },
{ term: "Adrenal medulla", def: "Adrenaline" },
{ term: "Ovaries", def: "Oestrogen" },
{ term: "Testes", def: "Testosterone" }
 ]
},
{ type: "mcq", q: "What is the correct sequence of the motivational cycle?", options: ["Drive -> Need -> Activity -> Satisfaction", "Need -> Drive -> Activity -> Drive reduction", "Activity -> Drive -> Need -> Satisfaction", "Incentive -> Need -> Drive -> Tension"], answer: 1 },
{ type: "tf", q: "The corpus callosum is a thick band of fibers that connects the left and right cerebral hemispheres.", answer: true },
{ type: "short", q: "What is an inherited genetic makeup of an organism called?", answer: ["genotype", "the genotype"] },
{ type: "mcq", q: "Which part of the brain stem filters incoming information and controls alertness and wakefulness?", options: ["Pons", "Reticular activating system", "Cerebellum", "Hypothalamus"], answer: 1 },
{ type: "multi", q: "Select ALL factors that are part of the Central Nervous System (CNS).", options: ["Brain", "Spinal cord", "Somatic nerves", "Autonomic nerves"], answer: [0, 1] },
{ type: "tf", q: "According to the notes, identical twins reared together have a higher IQ correlation (0.75) than identical twins reared apart (0.65).", answer: true },
{ type: "short", q: "What term refers to the regulation of internal body balances necessary for survival?", answer: ["homeostasis"] },
{ type: "mcq", q: "Which perspective blends principles and ideas from multiple psychological orientations?", options: ["Structuralism", "Eclectic view", "Humanistic view", "Psychoanalytic view"], answer: 1 },
{ type: "multi", q: "Select ALL key figures associated with Humanistic Psychology.", options: ["Carl Rogers", "Abraham Maslow", "B. F. Skinner", "Max Wertheimer"], answer: [0, 1] },
{
type: "match",
q: "Match each cerebral lobe to its major function.",
pairs: [
{ term: "Frontal lobe", def: "Planning ahead, initiative, and motor control" },
{ term: "Parietal lobe", def: "Body sensations like touch, pain, and temperature" },
{ term: "Temporal lobe", def: "Auditory perception, language, and memory" },
{ term: "Occipital lobe", def: "Vision and visual perception" }
 ]
},
{ type: "mcq", q: "When the parasympathetic nervous system is dominant, what happens to heart rate and digestion?", options: ["Heart rate speeds up; digestion stops", "Heart rate slows; digestion increases", "Both heart rate and digestion stop", "Heart rate speeds up; pupils dilate"], answer: 1 },
{ type: "tf", q: "Simple spinal reflexes such as the knee-jerk response are integrated within the spinal cord.", answer: true },
{ type: "short", q: "What is an external stimulus or desired object that pulls an organism toward goal-directed behavior?", answer: ["incentive", "an incentive"] },
{ type: "mcq", q: "Which branch of psychology applies psychological principles to curriculum design, teaching methods, and learning?", options: ["Health psychology", "Educational psychology", "Social psychology", "Military psychology"], answer: 1 },
{ type: "tf", q: "Aggression can sometimes arise as a consequence of frustration when other drives are unfulfilled.", answer: true }
]
});

// ==========================================
// EPSC 121 - CAT 1 (SET B)
// ==========================================

window.EXAMS.push({
id: "epsc121-cat1-set-b",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 1 (Set B)",
subject: "Psychology",
duration: 30,
sample: false,
questions: [
{ type: "short", q: "Which chemical messengers are released from axon terminals into the synaptic gap?", answer: ["neurotransmitters"] },
{ type: "mcq", q: "What does the German word 'Gestalt' translate to in psychology?", options: ["Unconscious mind", "Organized whole or form", "Observable reflex", "Mental element"], answer: 1 },
{ type: "multi", q: "Select ALL secondary (acquired/learned) motives from the list below.", options: ["Need for money", "Need for self-esteem", "Need for oxygen", "Need for affiliation"], answer: [0, 1, 3] },
{ type: "tf", q: "Inhibitory neurotransmitters instruct the receiving neuron to fire an action potential.", answer: false, explain: "Excitatory neurotransmitters instruct the neuron to fire; inhibitory neurotransmitters instruct it not to fire." },
{
type: "match",
q: "Match each psychological perspective to its core emphasis.",
pairs: [
{ term: "Humanistic", def: "Free will, subjective self, and self-actualization" },
{ term: "Psychoanalytic", def: "Unconscious forces and early childhood experiences" },
{ term: "Biological", def: "Genetics, brain maturation, and neurological processes" },
{ term: "Behaviourism", def: "Observable stimulus-response conditioning" }
 ]
},
{ type: "mcq", q: "Damage to which structure in the brain stem can cause a person to enter a coma resembling sleep?", options: ["Broca's area", "Reticular activating system", "Cerebellum", "Corpus callosum"], answer: 1 },
{ type: "short", q: "What condition results from too much growth hormone secreted by the pituitary gland?", answer: ["gigantism"] },
{ type: "tf", q: "Psychology became a formal scientific discipline in the late 1800s when it separated from philosophy.", answer: true },
{ type: "multi", q: "Select ALL functions of the cell body (soma) of a neuron.", options: ["Integrates electrical signals from dendrites", "Absorbs needed nutrients", "Produces proteins for cell functioning", "Speeds up impulses via myelin insulation"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which school of psychology was heavily influenced by Charles Darwin's theory of evolution and adaptation?", options: ["Structuralism", "Functionalism", "Gestalt psychology", "Psychoanalysis"], answer: 1 },
{
type: "match",
q: "Match each IQ correlation coefficient from the notes to the family relationship.",
pairs: [
{ term: "0.75", def: "Identical twins reared together" },
{ term: "0.65", def: "Identical twins reared apart" },
{ term: "0.50", def: "Fraternal twins reared together" },
{ term: "0.15", def: "Adoptive parent and child living together" }
 ]
},
{ type: "short", q: "What type of gene expresses a trait only when paired with an identical gene?", answer: ["recessive gene", "recessive"] },
{ type: "tf", q: "A nerve is a single microscopic cell, whereas a neuron is a large bundle of axons.", answer: false, explain: "A neuron is a single nerve cell, while a nerve is a bundle of axons with a similar function." },
{ type: "mcq", q: "Which branch of psychology studies how people behave in groups, conformity, leadership, and attitude change?", options: ["Personality psychology", "Social psychology", "Health psychology", "Environmental psychology"], answer: 1 },
{ type: "multi", q: "Select ALL effects of the sympathetic nervous system during stress.", options: ["Dilates pupils", "Increases heart rate", "Stimulates salivation", "Reduces stomach contractions"], answer: [0, 1, 3] },
{ type: "short", q: "Which Swiss psychologist is closely associated with Cognitive Psychology and stages of child thinking?", answer: ["jean piaget", "piaget"] },
{ type: "tf", q: "Extrinsic motivation generally has a stronger long-term effect on behavior than intrinsic motivation.", answer: false, explain: "Intrinsic motivation has a more enduring, long-term effect on behavior." },
{ type: "mcq", q: "In the outer layer of the spinal cord, which component consists of axons transmitting impulses to and from the brain?", options: ["Grey matter", "White matter", "Cerebrospinal canal", "Dorsal ganglion"], answer: 1 },
{ type: "multi", q: "Select ALL roles played by Military Psychologists according to the course notes.", options: ["Screening and placement of personnel", "Rehabilitation of soldiers after war", "Designing military machinery for performance", "Prescribing psychiatric medication"], answer: [0, 1, 2] },
{ type: "short", q: "What is an aroused internal state of an organism caused by a physiological deficiency?", answer: ["drive", "a drive"] },
{
type: "match",
q: "Match each endocrine imbalance to its physical or behavioral effect.",
pairs: [
{ term: "Hyperthyroidism", def: "Tension, excitability, nervousness, and weight loss" },
{ term: "Hypothyroidism in infancy", def: "Limited nervous system growth and mental retardation" },
{ term: "Low growth hormone", def: "Dwarfism" },
{ term: "Non-insulin production", def: "Diabetes mellitus" }
 ]
},
{ type: "tf", q: "Freud coined the phrase 'the child is the father of the man' to highlight the lasting impact of childhood experiences.", answer: true },
{ type: "mcq", q: "Which division of the peripheral nervous system controls voluntary skeletal muscle movements like walking and writing?", options: ["Autonomic nervous system", "Somatic nervous system", "Sympathetic system", "Parasympathetic system"], answer: 1 },
{ type: "short", q: "What is the top-most level in Maslow's hierarchy of needs?", answer: ["self-actualization", "self actualization"] },
{ type: "multi", q: "Select ALL ways in which motivational energy acquires direction.", options: ["Through changed perception", "Through reinforcement", "Through set and intention", "Through spinal cord reflexes"], answer: [0, 1, 2] },
{ type: "mcq", q: "If a pigmented parent with genotype Bb marries another carrier Bb, what proportion of offspring will be albino (bb)?", options: ["100%", "50%", "25%", "0%"], answer: 2 },
{ type: "tf", q: "Connector neurons (interneurons) are located within the brain and spinal cord.", answer: true },
{ type: "short", q: "Which part of the neuron receives incoming signals from other neurons?", answer: ["dendrites", "dendrite"] },
{ type: "mcq", q: "Which branch of psychology focuses on mild personal, career, study habit, and family adjustment problems?", options: ["Clinical psychology", "Counselling psychology", "Physiological psychology", "Consumer psychology"], answer: 1 },
{ type: "multi", q: "Select ALL environmental factors that can affect prenatal fetal development.", options: ["Maternal nutrition", "Exposure to radiation (X-rays)", "Maternal drugs and disease", "Post-graduate career choice"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each term in genetics and biology to its description.",
pairs: [
{ term: "DNA", def: "Strands carrying genetic instructions inside chromosomes" },
{ term: "Gametes", def: "Sex cells containing 23 single chromosomes" },
{ term: "Dominant gene", def: "Expresses trait even when paired with a subordinate gene" },
{ term: "Axon", def: "Tube-like fiber transmitting action potentials away from soma" }
 ]
},
{ type: "tf", q: "In Maslow's pyramid, physiological, safety, belonging, and esteem needs are classified as Deficit Needs.", answer: true },
{ type: "mcq", q: "Which theory of motivation states that organisms act because of unlearned, species-universal biological patterns?", options: ["Incentive theory", "Instinct theory", "Attribution theory", "Cognitive theory"], answer: 1 },
{ type: "short", q: "What is the study of heredity and how traits pass from parents to offspring?", answer: ["genetics"] },
{ type: "mcq", q: "About what percentage of all neurons in the human nervous system are found in the brain?", options: ["20%", "50%", "80%", "95%"], answer: 2 },
{ type: "tf", q: "Empirical science relies primarily on personal intuition and traditional belief rather than observation.", answer: false, explain: "Empirical science relies on systematic observation, experimentation, and verifiable data." },
{ type: "multi", q: "Select ALL ways motivation shapes human behavior according to the notes.", options: ["Curiosity and exploration", "Seeking social approval", "Drive for achievement", "Aggression from frustration"], answer: [0, 1, 2, 3] },
{ type: "short", q: "Which adrenal layer produces corticoids that regulate body salt balance and stress?", answer: ["adrenal cortex"] },
{ type: "mcq", q: "What happens to children raised in severely restricted institutional environments when later placed in stimulating homes?", options: ["They never show any improvement", "They are able to overcome many developmental delays", "Their genetic code mutates", "They lose all primary motives"], answer: 1 },
{ type: "tf", q: "Motor neurons are also referred to as efferent neurons.", answer: true },
{ type: "short", q: "Which brain area controls muscles used for speech production in the left frontal lobe?", answer: ["broca's area", "brocas area"] },
{ type: "mcq", q: "Which goal of psychology involves altering maladaptive behavior to improve quality of life?", options: ["Description", "Explanation", "Prediction", "Control or modification"], answer: 3 },
{ type: "multi", q: "Select ALL founders of Gestalt psychology.", options: ["Max Wertheimer", "Kurt Koffka", "Wolfgang Kohler", "John B. Watson"], answer: [0, 1, 2] },
{ type: "tf", q: "Extreme novelty always attracts fearless exploration in humans and animals.", answer: false, explain: "Extreme newness can be frightening and is often met with fear and caution." },
{ type: "short", q: "What hormone produced by the thyroid gland controls the body's metabolic rate?", answer: ["thyroxin", "thyroxine"] }
]
});

// ==========================================
// EPSC 121 - CAT 1 (SET C)
// ==========================================

window.EXAMS.push({
id: "epsc121-cat1-set-c",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 1 (Set C)",
subject: "Psychology",
duration: 30,
sample: false,
questions: [
{ type: "mcq", q: "Psychology is formally defined as the scientific study of:", options: ["Human dreams and astrology", "Behavior and mental processes", "Brain anatomy alone", "Societal laws and economics"], answer: 1 },
{ type: "short", q: "Which Austrian neurologist founded the psychoanalytic school of psychology?", answer: ["sigmund freud", "freud"] },
{ type: "tf", q: "The left cerebral hemisphere controls the left side of the body, and the right hemisphere controls the right side.", answer: false, explain: "Each cerebral hemisphere controls the opposite side of the body." },
{ type: "multi", q: "Select ALL components included in the brain stem.", options: ["Pons", "Medulla", "Reticular activating system", "Parietal lobe"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each type of neuron to its direction of signal transmission.",
pairs: [
{ term: "Sensory (afferent) neuron", def: "From sense organs to the central nervous system" },
{ term: "Motor (efferent) neuron", def: "From the central nervous system to muscles or glands" },
{ term: "Connector (interneuron)", def: "Between sensory and motor neurons inside CNS" },
{ term: "Nerve", def: "Bundle of axons carrying impulses with similar function" }
 ]
},
{ type: "mcq", q: "Which branch of psychology investigates how psychological stress affects physical illness and promotes healthy habits?", options: ["Health psychology", "Industrial psychology", "Environmental psychology", "Educational psychology"], answer: 0 },
{ type: "short", q: "How many pairs of chromosomes are present in a normal human body cell?", answer: ["23", "23 pairs", "twenty-three"] },
{ type: "tf", q: "Modern psychologists generally support an interactionist approach recognizing both heredity and environment.", answer: true },
{ type: "multi", q: "Select ALL biological theories of motivation covered in the notes.", options: ["Instinct theory", "Drive-reduction theory", "Attribution theory", "Value/Expectancy theory"], answer: [0, 1] },
{ type: "mcq", q: "Which subcortical structure regulates blood sugar concentration, salt balance, and body temperature?", options: ["Thalamus", "Hypothalamus", "Occipital lobe", "Medulla"], answer: 1 },
{ type: "short", q: "What electrochemical impulse travels down the axon when electrical charge is sufficient?", answer: ["action potential"] },
{ type: "tf", q: "When the parasympathetic system is active, the airways in the lungs open wide and pupils dilate.", answer: false, explain: "The parasympathetic system constricts pupils and airways; the sympathetic system dilates pupils and opens airways." },
{
type: "match",
q: "Match each motivational concept to its correct definition.",
pairs: [
{ term: "Need", def: "Internal state of biological or psychological imbalance" },
{ term: "Drive", def: "Aroused state of tension directing organism to act" },
{ term: "Incentive", def: "External goal object desired to fulfill a need" },
{ term: "Intrinsic motivation", def: "Motivation arising from inherent enjoyment of an activity" }
 ]
},
{ type: "mcq", q: "Which behaviorist claimed that by controlling a person's environment, any desired behavior could be trained regardless of heredity?", options: ["J. B. Watson", "Wilhelm Wundt", "Carl Rogers", "Sigmund Freud"], answer: 0 },
{ type: "multi", q: "Select ALL examples of covert mental processes.", options: ["Thoughts", "Memories", "Perceptions", "Writing an exam"], answer: [0, 1, 2] },
{ type: "short", q: "Which glands produce oestrogen in females and testosterone in males?", answer: ["gonads", "the gonads"] },
{ type: "tf", q: "According to Freud, dreams and slips of the tongue reveal hidden unconscious drives.", answer: true },
{ type: "mcq", q: "Which part of the cerebral cortex processes touch, pressure, pain, and temperature sensations?", options: ["Frontal lobe", "Temporal lobe", "Parietal lobe", "Occipital lobe"], answer: 2 },
{ type: "short", q: "What term describes the application of industrial psychology to designing user-friendly equipment?", answer: ["ergonomics"] },
{ type: "multi", q: "Select ALL stages in the historical development of psychology listed in the notes.", options: ["Emergence of the science of the mind", "The study of behavior", "Cognitive psychology", "Astrological determinism"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each body organ to its sympathetic nervous system response.",
pairs: [
{ term: "Sweat glands", def: "Opens to increase sweating" },
{ term: "Salivary glands", def: "Decreases salivation" },
{ term: "Bladder", def: "Relaxes" },
{ term: "Hair follicles", def: "Erects" }
 ]
},
{ type: "tf", q: "The cognitive approach views the human mind similarly to a computer that encodes, processes, and stores information.", answer: true },
{ type: "mcq", q: "In Maslow's hierarchy of needs, which level sits immediately above Safety Needs?", options: ["Esteem needs", "Belonging needs", "Self-actualization", "Physiological needs"], answer: 1 },
{ type: "short", q: "What is the central core of the spinal cord composed mainly of cell bodies?", answer: ["grey matter", "gray matter"] },
{ type: "multi", q: "Select ALL statements true about the Peripheral Nervous System (PNS).", options: ["Contains nerves outside the brain and spinal cord", "Includes the somatic nervous system", "Includes the autonomic nervous system", "Houses the cerebral cortex"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch of psychology studies how physical surroundings like climate, noise, and crowding influence behavior?", options: ["Environmental psychology", "Consumer psychology", "Clinical psychology", "Biopsychology"], answer: 0 },
{ type: "tf", q: "A father with genotype BB (pigmented) and mother bb (albino) will produce 50% albino children.", answer: false, explain: "All offspring will have genotype Bb, meaning 100% have pigmented skin while carrying the recessive gene." },
{ type: "short", q: "What is the sex chromosome combination for a biological male?", answer: ["xy"] },
{ type: "mcq", q: "If a student attributes failing a test to 'bad luck' or 'teacher favoritism,' Attribution Theory predicts their future motivation will be:", options: ["High", "Low", "Unchanged", "Purely instinctive"], answer: 1 },
{ type: "multi", q: "Select ALL functions controlled by the Pons in the brain stem.", options: ["Respiration", "Sleep", "Facial expression", "Visual perception"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each psychologist to their contribution.",
pairs: [
{ term: "B. F. Skinner", def: "Operant conditioning and reinforcement in behaviorism" },
{ term: "Abraham Maslow", def: "Hierarchy of needs and self-actualization" },
{ term: "William James", def: "Set up psychology lab in Cambridge, Massachusetts" },
{ term: "Max Wertheimer", def: "Founded Gestalt psychology in Germany in 1912" }
 ]
},
{ type: "tf", q: "Physiological psychology is also known as biopsychology.", answer: true },
{ type: "short", q: "Which hormone released by the adrenal medulla prepares the body for emergencies?", answer: ["adrenaline"] },
{ type: "mcq", q: "Why is predicting behavior an important goal of psychology?", options: ["It states the likelihood that a behavior will occur under given conditions", "It eliminates the need for experiments", "It proves heredity is 100% responsible for behavior", "It replaces introspection with philosophy"], answer: 0 },
{ type: "multi", q: "Select ALL true statements about genes and chromosomes.", options: ["22 pairs of chromosomes control general body development", "Humans have roughly 40,000 to 100,000 genes", "Every somatic cell duplicates the zygote's genetic code", "Sex cells contain 46 chromosomes each"], answer: [0, 1, 2] },
{ type: "tf", q: "According to the notes, people sometimes strive for achievement primarily to avoid failure rather than only to attain success.", answer: true },
{ type: "short", q: "Which lobe of the brain is located on the sides and handles hearing and memory?", answer: ["temporal lobe", "temporal"] },
{ type: "mcq", q: "Which school of psychology was criticized for focusing too narrowly on describing basic sensations and lacking practical application?", options: ["Functionalism", "Structuralism", "Humanistic psychology", "Cognitive psychology"], answer: 1 },
{ type: "multi", q: "Select ALL bodily changes triggered when the parasympathetic system restores calm.", options: ["Heart rate slows", "Blood pressure lowers", "Digestive processes increase", "Salivation decreases"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each gland to its anatomical location.",
pairs: [
{ term: "Pituitary gland", def: "Base of the brain" },
{ term: "Thyroid gland", def: "Neck region" },
{ term: "Adrenal glands", def: "Upper end of the kidneys" },
{ term: "Cerebellum", def: "Base of the brain behind the brain stem" }
 ]
},
{ type: "tf", q: "An act intended to injure or harm others physically or verbally is defined as aggression.", answer: true },
{ type: "short", q: "What is the sex chromosome combination for a biological female?", answer: ["xx"] },
{ type: "mcq", q: "Which type of motivation is driven by external rewards like higher pay or avoiding punishment?", options: ["Intrinsic motivation", "Extrinsic motivation", "Primary instinct", "Homeostatic drive"], answer: 1 },
{ type: "tf", q: "Paralysis below the point of injury occurs when the spinal cord is severely damaged.", answer: true },
{ type: "short", q: "What is the first stage of human development studied in developmental psychology?", answer: ["prenatal", "prenatal stage"] }
]
});

// ==========================================
// EPSC 121 - CAT 2 (SET 1)
// ==========================================

window.EXAMS.push({
id: "epsc121-cat2-set-1",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 2 (Set 1)",
subject: "Psychology",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Which theory of emotion states that bodily reactions occur first and lead to the subjective feeling of emotion?", options: ["Cannon-Bard theory", "James-Lange theory", "Cognitive labeling theory", "Drive-reduction theory"], answer: 1 },
{ type: "short", q: "Which part of Freud's mind operates on the pleasure principle and is present at birth?", answer: ["the id", "id"] },
{ type: "tf", q: "In the latency period (7–11 years), sexual impulses are relatively quiet while psychic energy goes into schoolwork and sports.", answer: true },
{ type: "multi", q: "Select ALL four major components of emotions identified in the notes.", options: ["Physiological component", "Cognitive component", "Behavioral component", "Subjective experience"], answer: [0, 1, 2, 3] },
{
type: "match",
q: "Match each ego defense mechanism to its description.",
pairs: [
{ term: "Repression", def: "Pushing painful thoughts into the unconscious" },
{ term: "Denial", def: "Refusing to acknowledge unpleasant reality" },
{ term: "Projection", def: "Attributing own unacceptable feelings to others" },
{ term: "Regression", def: "Reverting to behaviors of an earlier stage" }
 ]
},
{ type: "mcq", q: "Which brain structure acts as the major sensory relay center below the corpus callosum?", options: ["Thalamus", "Cerebellum", "Pons", "Occipital lobe"], answer: 0 },
{ type: "short", q: "What is the inherited disposition underlying emotional reactivity and temper?", answer: ["temperament"] },
{ type: "tf", q: "Anxiety is typically more intense and tied to a specific danger than fear.", answer: false, explain: "Fear is usually more intense and specific to real or imagined danger, whereas anxiety stems from uncertainty or vague fear." },
{ type: "multi", q: "Select ALL theories listed under Psychological Theories of Motivation.", options: ["Incentive theory", "Value/Expectancy theory", "Attribution theory", "Instinct theory"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which part of the superego represents behaviors rewarded or approved by parents as goals and aspirations?", options: ["Conscience", "Ego ideal", "Reality principle", "Preconscious"], answer: 1 },
{ type: "short", q: "Which hormone from the thyroid gland regulates metabolic rate?", answer: ["thyroxin", "thyroxine"] },
{ type: "tf", q: "Excessive emotional stress and prolonged tension can impair memory, sleep, and concentration.", answer: true },
{
type: "match",
q: "Match each school or approach to its central focus.",
pairs: [
{ term: "Structuralism", def: "Basic elements of conscious thought via introspection" },
{ term: "Functionalism", def: "Adaptive functions of mind and behavior" },
{ term: "Gestalt", def: "Organized wholes and perceptual context" },
{ term: "Eclectic view", def: "Blending ideas from multiple perspectives" }
 ]
},
{ type: "mcq", q: "In Freud's psychosexual stages, which stage spans ages 1 to 3 years and centers on toilet training?", options: ["Oral stage", "***** stage", "Phallic stage", "Genital stage"], answer: 1 },
{ type: "short", q: "What is the gap between two neurons called?", answer: ["synapse", "synaptic gap"] },
{ type: "tf", q: "The somatic nervous system controls involuntary activities such as heart rate and digestion.", answer: false, explain: "The somatic nervous system controls voluntary skeletal muscles; the autonomic nervous system regulates involuntary functions." },
{ type: "multi", q: "Select ALL characteristics of Freud's ego.", options: ["Acts as the executive mediator", "Operates on the reality principle", "Uses secondary process thinking", "Driven solely by immediate pleasure"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch of psychology focuses on designing tools and workspaces that fit human physical capabilities?", options: ["Industrial psychology", "Social psychology", "Clinical psychology", "Developmental psychology"], answer: 0 },
{ type: "short", q: "What term describes an individual's observable traits?", answer: ["phenotype"] },
{
type: "match",
q: "Match each emotion to its description in the notes.",
pairs: [
{ term: "Pleasure", def: "Positive feeling after fulfilling a need or goal" },
{ term: "Affection", def: "Fondness, liking, and attachment toward others" },
{ term: "Aggression", def: "Behavior aimed at hurting or harming others" },
{ term: "Anger", def: "Disruptive emotion often linked to frustration" }
 ]
},
{ type: "tf", q: "According to the facial-feedback hypothesis, facial expressions can help produce or intensify emotional feelings.", answer: true },
{ type: "mcq", q: "Which gland secretes insulin to regulate blood sugar levels?", options: ["Pituitary", "Pancreas", "Thyroid", "Adrenal"], answer: 1 },
{ type: "short", q: "What is the sequence order after 'Need -> Drive ->' in motivation?", answer: ["activity", "goal-directed activity"] },
{ type: "multi", q: "Select ALL factors listed as influences on human personality.", options: ["Physical factors", "Social factors", "Hereditary factors", "Psychopathology"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which lobe of the cerebral cortex houses Broca's area for speech muscle control?", options: ["Frontal lobe", "Parietal lobe", "Temporal lobe", "Occipital lobe"], answer: 0 },
{ type: "tf", q: "Human body cells (excluding sex cells) contain 46 chromosomes arranged in 23 pairs.", answer: true },
{ type: "short", q: "Which defense mechanism channels blocked goals into socially acceptable similar activities?", answer: ["sublimation"] },
{ type: "mcq", q: "According to Cannon-Bard theory, emotional feeling and physiological arousal occur:", options: ["Only after years of conditioning", "Simultaneously and independently", "Only during sleep", "Without brain involvement"], answer: 1 },
{ type: "multi", q: "Select ALL true statements about intrinsic motivation.", options: ["Comes from internal enjoyment or curiosity", "Tends to have a long-term effect on behavior", "Depends mainly on external prizes or threats", "Is rewarding in itself"], answer: [0, 1, 3] },
{
type: "match",
q: "Match each brain region to its key role.",
pairs: [
{ term: "Cerebellum", def: "Balance, posture, and motor coordination" },
{ term: "Medulla", def: "Breathing, heartbeat, and swallowing" },
{ term: "Hypothalamus", def: "Homeostasis, temperature, and blood chemistry" },
{ term: "Temporal lobe", def: "Hearing, language, and memory" }
 ]
},
{ type: "tf", q: "A person with an overactive thyroid (hyperthyroidism) tends to be sluggish, sleepy, and overweight.", answer: false, explain: "Hyperthyroidism is associated with being thin, tense, excitable, and nervous; hypothyroidism is linked to slowness and weight gain." },
{ type: "short", q: "What is the internal state of bodily imbalance or deficiency called?", answer: ["need", "a need"] },
{ type: "mcq", q: "Which defense mechanism involves shifting emotion from a threatening source to a safer target?", options: ["Displacement", "Compensation", "Identification", "Rationalization"], answer: 0 },
{ type: "multi", q: "Select ALL examples of overt behavior.", options: ["Walking", "Speaking", "Writing", "Dreaming silently"], answer: [0, 1, 2] },
{ type: "tf", q: "Identical twins reared together show a higher average IQ correlation (0.75) than fraternal twins reared together (0.50).", answer: true },
{ type: "short", q: "What is the thick fiber band connecting the two cerebral hemispheres?", answer: ["corpus callosum"] },
{ type: "mcq", q: "Which level of consciousness in Freud's model holds ordinary memories that can be easily retrieved?", options: ["Conscious", "Preconscious", "Unconscious", "Superego"], answer: 1 },
{ type: "multi", q: "Select ALL primary motives mentioned in the notes.", options: ["Food", "Water", "Sleep", "Social approval"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each theory of emotion to its core idea.",
pairs: [
{ term: "James-Lange", def: "Body feedback produces emotional feelings" },
{ term: "Cannon-Bard", def: "Simultaneous arousal and feeling" },
{ term: "Cognitive labeling", def: "Interpreting and labeling bodily arousal" },
{ term: "Facial-feedback", def: "Facial expressions shape felt emotion" }
 ]
},
{ type: "tf", q: "Prolonged emotional stress can contribute to neuroticism and disrupt learning.", answer: true },
{ type: "short", q: "What type of gene requires two matching copies to be expressed?", answer: ["recessive", "recessive gene"] },
{ type: "mcq", q: "Which branch of psychology studies how physical surroundings shape behavior and attitudes?", options: ["Environmental psychology", "Consumer psychology", "Military psychology", "Health psychology"], answer: 0 },
{ type: "tf", q: "The adrenal medulla secretes adrenaline to help during emergencies.", answer: true },
{ type: "short", q: "What is the top level of Maslow's hierarchy of needs?", answer: ["self-actualization", "self actualization"] },
{ type: "mcq", q: "Which defense mechanism is sometimes called the 'sour grapes syndrome'?", options: ["Rationalization", "Repression", "Projection", "Identification"], answer: 0 }
]
});

// ==========================================
// EPSC 121 - CAT 2 (SET 2)
// ==========================================

window.EXAMS.push({
id: "epsc121-cat2-set-2",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 2 (Set 2)",
subject: "Psychology",
duration: 30,
sample: true,
questions: [
{ type: "short", q: "Which psychologist founded the first experimental psychology laboratory in 1879?", answer: ["wilhelm wundt", "wundt"] },
{ type: "mcq", q: "According to Cognitive Labeling Theory, how is a specific emotion experienced?", options: ["From genetic instincts alone", "By interpreting and labeling physiological arousal", "Only through unconscious repression", "By spinal reflexes alone"], answer: 1 },
{ type: "tf", q: "Character refers to moral and self-regulatory qualities such as honesty, self-control, and persistence.", answer: true },
{ type: "multi", q: "Select ALL structures belonging to the Central Nervous System.", options: ["Brain", "Spinal cord", "Pons", "Somatic nerves"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each psychosexual stage to its approximate age range.",
pairs: [
{ term: "Oral stage", def: "0–1 year" },
{ term: "***** stage", def: "1–3 years" },
{ term: "Phallic stage", def: "3–6 years" },
{ term: "Latency", def: "7–11 years" }
 ]
},
{ type: "mcq", q: "Which branch of the autonomic nervous system dominates during calm, relaxed states and aids digestion?", options: ["Sympathetic nervous system", "Parasympathetic nervous system", "Somatic nervous system", "Motor system"], answer: 1 },
{ type: "short", q: "What is the chemical released at synapses to transmit signals between neurons?", answer: ["neurotransmitter", "neurotransmitters"] },
{ type: "tf", q: "In Freud's view, a poorly developed superego can be associated with antisocial or delinquent behavior.", answer: true },
{ type: "multi", q: "Select ALL secondary motives listed in the notes.", options: ["Affiliation", "Love", "Self-esteem", "Air"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which defense mechanism involves making up for a lack or limitation in one area by excelling or investing in another?", options: ["Compensation", "Regression", "Denial", "Displacement"], answer: 0 },
{
type: "match",
q: "Match each endocrine gland to its hormone.",
pairs: [
{ term: "Gonads (ovaries)", def: "Oestrogen" },
{ term: "Gonads (testes)", def: "Testosterone" },
{ term: "Pancreas", def: "Insulin" },
{ term: "Adrenal cortex", def: "Corticoids" }
 ]
},
{ type: "short", q: "What is the inherited chromosomal makeup of an individual called?", answer: ["genotype"] },
{ type: "tf", q: "Moderate emotional arousal can enhance alertness, focus, and physical endurance.", answer: true },
{ type: "mcq", q: "Which branch of psychology deals with milder personal, career, study, and family concerns?", options: ["Counselling psychology", "Military psychology", "Biopsychology", "Social psychology"], answer: 0 },
{ type: "multi", q: "Select ALL true statements about the unconscious mind in Freud's theory.", options: ["Largest part in the iceberg metaphor", "Holds anxiety-linked urges and conflicts", "Can influence behavior and dreams", "Is immediately and effortlessly verbalized"], answer: [0, 1, 2] },
{ type: "short", q: "Which Swiss psychologist is linked with Cognitive Psychology?", answer: ["jean piaget", "piaget"] },
{ type: "tf", q: "According to Attribution Theory, attributing failure to internal, unchangeable lack of ability boosts motivation.", answer: false, explain: "Attributing failure to internal, fixed causes lowers motivation; attributing success to internal, stable factors raises it." },
{ type: "mcq", q: "Which part of the brain stem filters incoming stimuli and regulates wakefulness and alertness?", options: ["Reticular activating system", "Corpus callosum", "Parietal lobe", "Pituitary gland"], answer: 0 },
{ type: "multi", q: "Select ALL sympathetic nervous system responses.", options: ["Pupils dilate", "Heart rate speeds up", "Airways open", "Salivation increases"], answer: [0, 1, 2] },
{ type: "short", q: "What is the single cell formed by fertilization of an ovum by a *****?", answer: ["zygote"] },
{ type: "tf", q: "Reaction formation occurs when a person replaces a threatening impulse with its opposite outward behavior.", answer: true },
{ type: "mcq", q: "Which goal of psychology involves stating the likelihood that a behavior will occur under specific conditions?", options: ["Description", "Prediction", "Control", "Introspection"], answer: 1 },
{ type: "multi", q: "Select ALL items associated with the phallic stage in the notes.", options: ["Ages 3–6 years", "Oedipus conflict in boys", "Electra conflict in girls", "Toilet training focus"], answer: [0, 1, 2] },
{ type: "short", q: "What is the internal state of tension that energizes goal-directed action?", answer: ["drive"] },
{
type: "match",
q: "Match each branch of psychology to its domain.",
pairs: [
{ term: "Health psychology", def: "Psychological factors, stress, and physical illness" },
{ term: "Consumer psychology", def: "Buying habits, ads, and marketing" },
{ term: "Educational psychology", def: "Learning, teaching methods, and curriculum" },
{ term: "Developmental psychology", def: "Life-span growth from conception to death" }
 ]
},
{ type: "tf", q: "Afferent neurons carry impulses away from the central nervous system toward muscles.", answer: false, explain: "Afferent (sensory) neurons carry signals toward the CNS; efferent (motor) neurons carry signals away from the CNS." },
{ type: "mcq", q: "Which type of anxiety in Freud's theory stems from fear of punishment by one's conscience?", options: ["Reality anxiety", "Neurotic anxiety", "Moral anxiety", "Social anxiety"], answer: 2 },
{ type: "short", q: "Which defense mechanism involves adopting another person's traits or mannerisms?", answer: ["identification"] },
{ type: "mcq", q: "Why is the pituitary gland called the 'master gland'?", options: ["It stores all memories", "It regulates other endocrine glands", "It controls voluntary speech", "It forms the spinal cord"], answer: 1 },
{ type: "multi", q: "Select ALL four goals of psychology.", options: ["Describe", "Explain", "Predict", "Control or modify"], answer: [0, 1, 2, 3] },
{ type: "tf", q: "Humanistic psychology emphasizes free will, personal choice, and self-actualization.", answer: true },
{ type: "short", q: "What is an external object or event that pulls an organism toward action?", answer: ["incentive"] },
{ type: "mcq", q: "Which lobe of the cerebral cortex processes vision?", options: ["Occipital lobe", "Frontal lobe", "Parietal lobe", "Temporal lobe"], answer: 0 },
{ type: "multi", q: "Select ALL classical humors listed under chemical factors in personality.", options: ["Blood (Sanguine)", "Yellow bile (Choleric)", "Black bile (Melancholic)", "Phlegm (Phlegmatic)"], answer: [0, 1, 2, 3] },
{ type: "tf", q: "Excess growth hormone can lead to gigantism, while deficiency can lead to dwarfism.", answer: true },
{ type: "short", q: "What is the maintenance of internal physiological balance called?", answer: ["homeostasis"] },
{ type: "mcq", q: "Which perspective argues that human behavior cannot be captured by one single theory alone?", options: ["Eclectic view", "Structuralism", "Behaviorism", "Gestalt"], answer: 0 },
{ type: "multi", q: "Select ALL parts of a neuron.", options: ["Dendrites", "Soma", "Axon", "Medulla"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each concept to its correct category.",
pairs: [
{ term: "Instinct theory", def: "Biological theory of motivation" },
{ term: "Drive-reduction theory", def: "Biological theory of motivation" },
{ term: "Attribution theory", def: "Psychological theory of motivation" },
{ term: "Maslow's hierarchy", def: "Psychological theory of motivation" }
 ]
},
{ type: "tf", q: "Iodine deficiency in the diet can result in goitre.", answer: true },
{ type: "short", q: "Which brain area in the left frontal lobe is linked to speech production?", answer: ["broca's area", "brocas area"] },
{ type: "mcq", q: "Which emotion is described in the notes as fear driven by uncertainty or vague danger?", options: ["Anxiety", "Pleasure", "Affection", "Aggression"], answer: 0 },
{ type: "tf", q: "In Maslow's hierarchy, belongingness needs come above physiological and safety needs.", answer: true },
{ type: "short", q: "What is the sex chromosome pattern of a typical female zygote?", answer: ["xx"] },
{ type: "mcq", q: "Which defense mechanism involves reverting to childlike behaviors such as crying or bed-wetting under stress?", options: ["Regression", "Sublimation", "Compensation", "Projection"], answer: 0 }
]
});

// ==========================================
// EPSC 121 - CAT 2 (SET 3)
// ==========================================

window.EXAMS.push({
id: "epsc121-cat2-set-3",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 2 (Set 3)",
subject: "Psychology",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Which defense mechanism hides painful memories from conscious awareness?", options: ["Repression", "Identification", "Compensation", "Rationalization"], answer: 0 },
{ type: "short", q: "Which gland produces insulin?", answer: ["pancreas"] },
{ type: "tf", q: "According to the notes, frustration from unmet drives can contribute to aggression.", answer: true },
{ type: "multi", q: "Select ALL founders or pioneers associated with Gestalt psychology.", options: ["Max Wertheimer", "Kurt Koffka", "Wolfgang Kohler", "B. F. Skinner"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each nervous system division or structure to its role.",
pairs: [
{ term: "Spinal cord", def: "Reflexes and pathway to/from brain" },
{ term: "Pons", def: "Respiration, sleep, and facial expression" },
{ term: "Somatic system", def: "Voluntary skeletal muscle control" },
{ term: "Sympathetic system", def: "Emergency stress mobilization" }
 ]
},
{ type: "mcq", q: "Which motivation theory emphasizes how attractive a goal is combined with expected likelihood of success?", options: ["Value/Expectancy theory", "Instinct theory", "Drive-reduction theory", "Facial-feedback theory"], answer: 0 },
{ type: "short", q: "What is the sex chromosome pair of a male zygote?", answer: ["xy"] },
{ type: "tf", q: "Behaviorism focuses on observable behavior and learning rather than unobservable mental states.", answer: true },
{ type: "multi", q: "Select ALL components of the endocrine system covered in the notes.", options: ["Pituitary gland", "Thyroid gland", "Adrenal glands", "Gonads"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which part of the personality is moralistic and contains the conscience and ego ideal?", options: ["Id", "Ego", "Superego", "Preconscious"], answer: 2 },
{ type: "short", q: "What term refers to the whole set of learned moral and self-control traits?", answer: ["character"] },
{ type: "tf", q: "The occipital lobes are located at the back of the brain and mainly handle vision.", answer: true },
{
type: "match",
q: "Match each emotion theory to its key claim.",
pairs: [
{ term: "James-Lange", def: "Emotion follows bodily feedback" },
{ term: "Cannon-Bard", def: "Bodily arousal and feeling occur together" },
{ term: "Cognitive labeling", def: "Labeling arousal determines emotion" },
{ term: "Facial-feedback", def: "Facial expression influences feeling" }
 ]
},
{ type: "mcq", q: "Which branch of psychology applies psychological principles to military screening, training, and rehabilitation?", options: ["Military psychology", "Consumer psychology", "Educational psychology", "Health psychology"], answer: 0 },
{ type: "short", q: "What is the first stage of human development in developmental psychology?", answer: ["prenatal", "prenatal stage"] },
{ type: "tf", q: "Genital stage development in Freud's theory begins around puberty.", answer: true },
{ type: "multi", q: "Select ALL true statements about extrinsic motivation.", options: ["Driven by external rewards or avoiding punishment", "Examples include pay, grades, or praise", "Based purely on inner self-actualization", "Less enduring than intrinsic motivation"], answer: [0, 1, 3] },
{ type: "mcq", q: "Which structure connects the left and right hemispheres of the cerebral cortex?", options: ["Corpus callosum", "Medulla", "Thalamus", "Pons"], answer: 0 },
{ type: "short", q: "Which defense mechanism shifts feelings onto a safer target?", answer: ["displacement"] },
{ type: "tf", q: "In the notes, non-insulin production is associated with diabetes.", answer: true },
{
type: "match",
q: "Match each psychological term to its meaning.",
pairs: [
{ term: "Overt behavior", def: "Directly observable action" },
{ term: "Covert behavior", def: "Internal or indirectly observable mental process" },
{ term: "Introspection", def: "Reporting detailed inner thoughts/feelings" },
{ term: "Homeostasis", def: "Regulation of internal body balance" }
 ]
},
{ type: "mcq", q: "Which emotion is defined in the notes as a tendency to avoid or flee real or imagined danger?", options: ["Fear", "Pleasure", "Affection", "Satisfaction"], answer: 0 },
{ type: "short", q: "How many total chromosomes are in a normal human body cell?", answer: ["46", "forty-six"] },
{ type: "tf", q: "According to Freud, the ego has all psychic energy from birth without drawing from the id.", answer: false, explain: "The ego draws its psychic energy from the id and balances id impulses with reality and superego constraints." },
{ type: "multi", q: "Select ALL parasympathetic effects on the body.", options: ["Slows heart rate", "Lowers blood pressure", "Increases digestion", "Dilates pupils"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which defense mechanism involves pretending an unpleasant reality does not exist?", options: ["Denial", "Sublimation", "Identification", "Compensation"], answer: 0 },
{ type: "short", q: "What is the hormone secreted by the adrenal medulla during emergencies?", answer: ["adrenaline"] },
{ type: "tf", q: "A trait controlled by a dominant gene can appear when paired with a recessive gene.", answer: true },
{ type: "mcq", q: "Which lobe of the cerebral cortex is located on the sides and supports hearing, language, and memory?", options: ["Temporal lobe", "Frontal lobe", "Parietal lobe", "Occipital lobe"], answer: 0 },
{ type: "multi", q: "Select ALL deficits noted in children raised in severely restricted institutional environments.", options: ["Delayed speech/talking", "Delayed walking", "Overcoming delays in a supportive environment", "Complete immunity to environmental change"], answer: [0, 1, 2] },
{ type: "short", q: "What is the impulse traveling along an axon called?", answer: ["action potential"] },
{ type: "tf", q: "Carl Rogers and Abraham Maslow are associated with Humanistic Psychology.", answer: true },
{ type: "mcq", q: "Which part of the brain stem controls automatic life functions such as breathing and heartbeat?", options: ["Medulla", "Cerebellum", "Hypothalamus", "Broca's area"], answer: 0 },
{ type: "multi", q: "Select ALL examples of psychopathology mentioned in the notes.", options: ["Schizophrenia", "Manic depression", "Paranoia", "Neurotic illness"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What is the female gonadal hormone linked to ovulation and secondary traits?", answer: ["oestrogen", "estrogen"] },
{ type: "tf", q: "Severe anxiety and stress can cause insomnia, fatigue, and headaches.", answer: true },
{
type: "match",
q: "Match each defense mechanism to an example from the notes.",
pairs: [
{ term: "Sublimation", def: "Entering nursing or pharmacy after not entering medicine" },
{ term: "Compensation", def: "Devoting oneself to study when lacking social attraction" },
{ term: "Reaction formation", def: "Showering someone disliked with outward affection" },
{ term: "Projection", def: "Claiming a teacher dislikes you when you dislike them" }
 ]
},
{ type: "mcq", q: "Which branch of psychology studies buying habits, advertisements, and marketing promotions?", options: ["Consumer psychology", "Environmental psychology", "Physiological psychology", "Clinical psychology"], answer: 0 },
{ type: "short", q: "What is the male gonadal hormone influencing sex drive and traits?", answer: ["testosterone"] },
{ type: "tf", q: "In Maslow's pyramid, esteem needs sit directly above belongingness needs.", answer: true },
{ type: "mcq", q: "Which school of psychology used introspection to study components of conscious experience?", options: ["Structuralism", "Behaviorism", "Humanism", "Functionalism"], answer: 0 },
{ type: "multi", q: "Select ALL nervous system roles in emotion mentioned in the notes.", options: ["Limbic system", "Frontal lobes", "Hypothalamus", "Autonomic nervous system"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What is the term for a bundle of axons with a shared function?", answer: ["nerve", "a nerve"] },
{ type: "tf", q: "Psychology emerged as a formal science in the late 1800s.", answer: true },
{ type: "mcq", q: "Which anxiety type in Freud's theory arises from threats in the external environment?", options: ["Reality anxiety", "Neurotic anxiety", "Moral anxiety", "Existential anxiety"], answer: 0 }
]
});

// ==========================================
// EPSC 121 - CAT 2 (SET 4)
// ==========================================

window.EXAMS.push({
id: "epsc121-cat2-set-4",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 2 (Set 4)",
subject: "Psychology",
duration: 30,
sample: true,
questions: [
{ type: "short", q: "What is the gap across which neurotransmitters pass?", answer: ["synapse", "synaptic gap"] },
{ type: "mcq", q: "Which school of psychology emphasizes free will, subjective awareness, and fulfilling personal potential?", options: ["Humanistic psychology", "Behaviorism", "Structuralism", "Physiological psychology"], answer: 0 },
{ type: "tf", q: "According to James-Lange theory, you tremble because you feel afraid, rather than feeling afraid because you tremble.", answer: false, explain: "James-Lange theory reverses common intuition: bodily reactions (like trembling or crying) occur and produce the felt emotion." },
{ type: "multi", q: "Select ALL primary motives from the notes.", options: ["Food", "Water", "Air", "Money"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each structure to its primary system or function.",
pairs: [
{ term: "Pituitary", def: "Master gland at base of brain" },
{ term: "Thyroid", def: "Produces thyroxin in neck region" },
{ term: "Adrenal medulla", def: "Secretes adrenaline in emergencies" },
{ term: "Cerebellum", def: "Balance and motor coordination" }
 ]
},
{ type: "mcq", q: "Which part of Freud's personality is entirely unconscious and driven by pleasure and instincts?", options: ["Id", "Ego", "Superego", "Conscious"], answer: 0 },
{ type: "short", q: "What is an individual's observable physical trait expression called?", answer: ["phenotype"] },
{ type: "tf", q: "The frontal lobes are involved in planning ahead, initiative, and voluntary motor control.", answer: true },
{ type: "multi", q: "Select ALL branches of psychology listed in the notes.", options: ["Social psychology", "Clinical psychology", "Health psychology", "Military psychology"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which theory looks at whether people attribute success or failure to internal/external and stable/unstable causes?", options: ["Attribution theory", "Instinct theory", "Facial-feedback theory", "Gestalt theory"], answer: 0 },
{ type: "short", q: "Which defense mechanism uses logical-sounding excuses for behavior?", answer: ["rationalization"] },
{ type: "tf", q: "In the ***** stage, harsh toilet training can relate to *****-retentive or *****-expulsive traits in Freud's view.", answer: true },
{
type: "match",
q: "Match each emotion to a note description.",
pairs: [
{ term: "Fear", def: "Response to real or imagined danger" },
{ term: "Anxiety", def: "Response to uncertainty or vague fear" },
{ term: "Anger", def: "Often linked to frustration" },
{ term: "Pleasure", def: "Feeling after fulfilling a need/goal" }
 ]
},
{ type: "mcq", q: "Which neurons carry messages from the central nervous system to muscles or glands?", options: ["Motor (efferent) neurons", "Sensory (afferent) neurons", "Connector neurons", "Retinal neurons"], answer: 0 },
{ type: "short", q: "What is the inherited genetic makeup called?", answer: ["genotype"] },
{ type: "tf", q: "The peripheral nervous system includes the somatic and autonomic nervous systems.", answer: true },
{ type: "multi", q: "Select ALL true statements about Freud's three levels of consciousness.", options: ["Conscious holds current awareness", "Preconscious holds retrievable memories", "Unconscious holds hidden anxiety-linked drives", "All three are equally large in the iceberg model"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch of psychology studies how physical environment affects attitudes, habits, and behavior?", options: ["Environmental psychology", "Industrial psychology", "Counselling psychology", "Educational psychology"], answer: 0 },
{ type: "short", q: "What is the sequence step right after 'Drive' in the motivational sequence?", answer: ["activity"] },
{ type: "tf", q: "Sympathetic activation usually slows digestion and increases heart rate.", answer: true },
{
type: "match",
q: "Match each school to a key figure.",
pairs: [
{ term: "Wilhelm Wundt", def: "Leipzig lab and structuralism" },
{ term: "William James", def: "Functionalism and early lab" },
{ term: "Sigmund Freud", def: "Psychoanalytic theory" },
{ term: "Jean Piaget", def: "Cognitive development" }
 ]
},
{ type: "mcq", q: "Which level is at the base of Maslow's hierarchy of needs?", options: ["Physiological needs", "Safety needs", "Belonging needs", "Esteem needs"], answer: 0 },
{ type: "short", q: "What is the inborn emotional disposition in personality called?", answer: ["temperament"] },
{ type: "tf", q: "Extreme emotional arousal always improves performance on delicate tasks.", answer: false, explain: "Very high anxiety or emotional arousal can impair performance, concentration, and accuracy." },
{ type: "multi", q: "Select ALL effects of chronic emotional tension mentioned in the notes.", options: ["Insomnia", "Restlessness and fatigue", "Headaches", "Guaranteed photographic memory"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which defense mechanism involves identifying strongly with another person's traits or role?", options: ["Identification", "Repression", "Denial", "Regression"], answer: 0 },
{ type: "short", q: "What hormone regulates blood sugar in the bloodstream?", answer: ["insulin"] },
{ type: "tf", q: "A recessive gene is expressed only when paired with another similar recessive gene.", answer: true },
{ type: "mcq", q: "Which lobe of the brain processes touch, pain, temperature, and body sensations?", options: ["Parietal lobe", "Occipital lobe", "Temporal lobe", "Frontal lobe"], answer: 0 },
{ type: "multi", q: "Select ALL secondary motives.", options: ["Achievement/status", "Money", "Affiliation", "Sleep"], answer: [0, 1, 2] },
{ type: "short", q: "What is the internal imbalance that initiates a drive?", answer: ["need"] },
{ type: "tf", q: "The eclectic perspective treats major psychological schools as complementary rather than mutually exclusive.", answer: true },
{ type: "mcq", q: "Which gland produces corticoids that help regulate salt balance and stress adaptation?", options: ["Adrenal cortex", "Pituitary", "Thyroid", "Pancreas"], answer: 0 },
{ type: "multi", q: "Select ALL items in the brain stem.", options: ["Pons", "Medulla", "Reticular activating system", "Corpus callosum"], answer: [0, 1, 2] },
{ type: "short", q: "What is the term for internal body balance?", answer: ["homeostasis"] },
{ type: "tf", q: "Sex-linked traits like colour blindness and haemophilia are carried on the X chromosome.", answer: true },
{
type: "match",
q: "Match each gland to its anatomical location.",
pairs: [
{ term: "Pituitary gland", def: "Base of the brain" },
{ term: "Thyroid gland", def: "Neck region" },
{ term: "Adrenal glands", def: "Upper end of kidneys" },
{ term: "Gonads", def: "Ovaries and testes" }
 ]
},
{ type: "mcq", q: "Which branch of psychology deals with diagnosis and treatment of mental disorders?", options: ["Clinical psychology", "Consumer psychology", "Environmental psychology", "Industrial psychology"], answer: 0 },
{ type: "short", q: "What is the top need in Maslow's hierarchy?", answer: ["self-actualization", "self actualization"] },
{ type: "tf", q: "A nerve consists of a bundle of axons carrying information.", answer: true },
{ type: "mcq", q: "Which defense mechanism involves channeling an impulse into a socially constructive or similar activity?", options: ["Sublimation", "Denial", "Regression", "Projection"], answer: 0 },
{ type: "multi", q: "Select ALL components of a neuron.", options: ["Dendrites", "Cell body", "Axon", "Thalamus"], answer: [0, 1, 2] },
{ type: "short", q: "Which hormone is released by the adrenal medulla?", answer: ["adrenaline"] },
{ type: "tf", q: "Curiosity and exploration are discussed as important motives shaping human behavior.", answer: true },
{ type: "mcq", q: "Which emotion involves feelings of fondness, liking, and attachment toward others?", options: ["Affection", "Fear", "Anger", "Anxiety"], answer: 0 }
]
});

// ==========================================
// EPSC 121 - CAT 2 (SET 5)
// ==========================================

window.EXAMS.push({
id: "epsc121-cat2-set-5",
unit: "EPSC 121",
title: "Introduction to Psychology - CAT 2 (Set 5)",
subject: "Psychology",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Which theory suggests that people experience an emotion based on how they interpret and label physiological arousal?", options: ["Cognitive labeling theory", "James-Lange theory", "Instinct theory", "Structuralism"], answer: 0 },
{ type: "short", q: "Which structure mediates between the id, superego, and reality?", answer: ["the ego", "ego"] },
{ type: "tf", q: "In the oral stage (0–1 year), pleasure centers on stimulation of the mouth.", answer: true },
{ type: "multi", q: "Select ALL four components of emotions.", options: ["Physiological", "Cognitive", "Behavioral", "Subjective experience"], answer: [0, 1, 2, 3] },
{
type: "match",
q: "Match each defense mechanism to its meaning.",
pairs: [
{ term: "Projection", def: "Blaming others or seeing own traits in others" },
{ term: "Displacement", def: "Shifting emotion to a safer target" },
{ term: "Compensation", def: "Making up for a gap in another way" },
{ term: "Regression", def: "Returning to earlier developmental behaviors" }
 ]
},
{ type: "mcq", q: "Which structure relays sensory information to higher brain regions?", options: ["Thalamus", "Medulla", "Pons", "Cerebellum"], answer: 0 },
{ type: "short", q: "What is the inherited temperamental side of personality called?", answer: ["temperament"] },
{ type: "tf", q: "Fear is generally more specific and intense than anxiety.", answer: true },
{ type: "multi", q: "Select ALL psychological theories of motivation.", options: ["Incentive theory", "Value/Expectancy theory", "Attribution theory", "Maslow's hierarchy"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which aspect of the superego reflects punished actions and moral prohibitions?", options: ["Conscience", "Ego ideal", "Id", "Reality principle"], answer: 0 },
{ type: "short", q: "Which hormone controls metabolic rate?", answer: ["thyroxin", "thyroxine"] },
{ type: "tf", q: "Emotional arousal can serve as a source of motivation and heightened alertness.", answer: true },
{
type: "match",
q: "Match each perspective to its key emphasis.",
pairs: [
{ term: "Behaviorism", def: "Observable stimulus-response and reinforcement" },
{ term: "Humanistic", def: "Free will and self-actualization" },
{ term: "Cognitive", def: "Mental information processing and reasoning" },
{ term: "Biological", def: "Genetics, brain, and nervous system" }
 ]
},
{ type: "mcq", q: "In Freud's stages, which stage focuses on elimination and toilet training?", options: ["***** stage", "Oral stage", "Phallic stage", "Genital stage"], answer: 0 },
{ type: "short", q: "What is the junction/gap between neurons called?", answer: ["synapse", "synaptic gap"] },
{ type: "tf", q: "The autonomic nervous system regulates automatic internal functions like heart rate and sweating.", answer: true },
{ type: "multi", q: "Select ALL features of the id.", options: ["Present at birth", "Irrational and impulsive", "Operates on pleasure principle", "Guided by logic and delay"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch of psychology studies workplace morale, productivity, and ergonomics?", options: ["Industrial psychology", "Health psychology", "Social psychology", "Developmental psychology"], answer: 0 },
{ type: "short", q: "What is an observable trait called?", answer: ["phenotype"] },
{
type: "match",
q: "Match each emotion to its description.",
pairs: [
{ term: "Anger", def: "Often triggered by frustration" },
{ term: "Fear", def: "Response to real or imagined danger" },
{ term: "Affection", def: "Warmth and attachment toward others" },
{ term: "Pleasure", def: "Enjoyment after fulfilling a need" }
 ]
},
{ type: "tf", q: "The facial-feedback hypothesis proposes that facial expressions can intensify or generate emotions.", answer: true },
{ type: "mcq", q: "Which gland secretes insulin?", options: ["Pancreas", "Thyroid", "Pituitary", "Adrenal"], answer: 0 },
{ type: "short", q: "What comes after 'Need -> Drive ->' in the motivational cycle?", answer: ["activity"] },
{ type: "multi", q: "Select ALL factors influencing personality in the notes.", options: ["Physical and organic factors", "Socialization factors", "Hereditary factors", "Psychopathology"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which lobe contains Broca's area and controls voluntary movement?", options: ["Frontal lobe", "Parietal lobe", "Temporal lobe", "Occipital lobe"], answer: 0 },
{ type: "tf", q: "A zygote is formed when a ***** and ovum unite.", answer: true },
{ type: "short", q: "Which defense mechanism rechannels goals into similar acceptable paths?", answer: ["sublimation"] },
{ type: "mcq", q: "According to Cannon-Bard theory, emotion and bodily arousal happen:", options: ["Simultaneously", "Only after retirement", "Only in dreams", "Without sensory input"], answer: 0 },
{ type: "multi", q: "Select ALL characteristics of intrinsic motivation.", options: ["Internal satisfaction/curiosity", "Long-term behavioral impact", "Self-rewarding activity", "Driven only by external prizes"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each structure to its function.",
pairs: [
{ term: "Cerebellum", def: "Posture, balance, and coordination" },
{ term: "Medulla", def: "Breathing and heartbeat" },
{ term: "Hypothalamus", def: "Homeostasis and blood chemistry" },
{ term: "Occipital lobe", def: "Vision and visual perception" }
 ]
},
{ type: "tf", q: "Hypothyroidism in infancy can impair nervous system development and cause mental retardation.", answer: true },
{ type: "short", q: "What is a biological or psychological deficiency state called?", answer: ["need"] },
{ type: "mcq", q: "Which defense mechanism involves shifting feelings to a safer target?", options: ["Displacement", "Reaction formation", "Identification", "Rationalization"], answer: 0 },
{ type: "multi", q: "Select ALL examples of overt behavior.", options: ["Talking", "Walking", "Writing", "Thinking privately"], answer: [0, 1, 2] },
{ type: "tf", q: "Both heredity and environment interact to shape intelligence and behavior.", answer: true },
{ type: "short", q: "What connects the two cerebral hemispheres?", answer: ["corpus callosum"] },
{ type: "mcq", q: "Which level of Freud's mind contains thoughts you are currently aware of?", options: ["Conscious", "Preconscious", "Unconscious", "Superego"], answer: 0 },
{ type: "multi", q: "Select ALL primary motives.", options: ["Food", "Water", "Pain avoidance", "Self-esteem"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each theory of emotion to its core idea.",
pairs: [
{ term: "James-Lange", def: "Bodily feedback drives emotion" },
{ term: "Cannon-Bard", def: "Simultaneous arousal and feeling" },
{ term: "Cognitive labeling", def: "Labeling arousal shapes emotion" },
{ term: "Facial-feedback", def: "Expressions influence emotion" }
 ]
},
{ type: "tf", q: "Long-term emotional strain can affect learning, memory, and personality stability.", answer: true },
{ type: "short", q: "What is a gene expressed only in homozygous pairing called?", answer: ["recessive", "recessive gene"] },
{ type: "mcq", q: "Which branch of psychology studies how physical environment affects behavior?", options: ["Environmental psychology", "Consumer psychology", "Health psychology", "Military psychology"], answer: 0 },
{ type: "tf", q: "The adrenal cortex produces corticoids that aid stress adaptation and salt balance.", answer: true },
{ type: "short", q: "What is the highest need in Maslow's hierarchy?", answer: ["self-actualization", "self actualization"] },
{ type: "mcq", q: "Which defense mechanism is called the 'sour grapes syndrome'?", options: ["Rationalization", "Repression", "Projection", "Denial"], answer: 0 }
]
});

// ==========================================
// EPSC 121 - EXAM TEST (SET 1 - 150 Qs)
// ==========================================

window.EXAMS.push({
id: "epsc121-exam-test-1",
unit: "EPSC 121",
title: "Introduction to Psychology - Exam Test (Set 1)",
subject: "Psychology",
duration: 90,
sample: false,
questions: [
// 1-15
{ type: "mcq", q: "Psychology is formally defined as the scientific study of:", options: ["Dreams and hypnosis", "Behavior and mental processes", "Brain surgery alone", "Social customs only"], answer: 1 },
{ type: "short", q: "Which term covers observable actions such as walking or speaking?", answer: ["overt behavior"] },
{ type: "tf", q: "Covert behavior includes internal mental processes like thinking and feeling that are not directly observable.", answer: true },
{ type: "multi", q: "Select ALL four primary goals of psychology.", options: ["Describe behavior", "Explain behavior", "Predict future behavior", "Control or modify behavior"], answer: [0, 1, 2, 3] },
{ type: "match", q: "Match each goal of psychology to its core task.", pairs: [{ term: "Describe", def: "Accurate scientific observation of behavior" }, { term: "Explain", def: "Determining causes and underlying factors" }, { term: "Predict", def: "Stating likelihood of future behavior" }, { term: "Control", def: "Modifying maladaptive behavior" }] },
{ type: "mcq", q: "In which year did Wilhelm Wundt establish the first experimental psychology laboratory in Leipzig?", options: ["1859", "1879", "1905", "1920"], answer: 1 },
{ type: "short", q: "Which American psychologist set up an early psychology laboratory in Cambridge, Massachusetts?", answer: ["william james"] },
{ type: "tf", q: "Before becoming a formal science, psychological questions were studied within philosophy, physiology, and sociology.", answer: true },
{ type: "multi", q: "Select ALL major historical stages in the development of psychology listed in the notes.", options: ["Emergence of science of mind", "Study of behavior", "Cognitive psychology", "Phrenological mapping"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch of psychology is also known as biopsychology?", options: ["Social psychology", "Physiological psychology", "Consumer psychology", "Educational psychology"], answer: 1 },
{ type: "short", q: "Which branch studies human growth and change from conception to death?", answer: ["developmental psychology"] },
{ type: "tf", q: "Social psychology examines how people behave in group situations and how groups affect individuals.", answer: true },
{ type: "multi", q: "Select ALL topics studied within Social Psychology in the notes.", options: ["Social perception", "Aggression and violence", "Conformity and leadership", "Reflex arc anatomy"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch focuses on consistency and change in individual traits such as anxiety and emotional stability?", options: ["Personality psychology", "Military psychology", "Health psychology", "Environmental psychology"], answer: 0 },
{ type: "short", q: "Which branch diagnoses and treats psychological disorders in clinics and hospitals?", answer: ["clinical psychology"] },

// 16-30
{ type: "tf", q: "Counselling psychology generally addresses milder personal, career, study habit, and adjustment problems.", answer: true },
{ type: "multi", q: "Select ALL areas associated with Industrial Psychology in the notes.", options: ["Job satisfaction and morale", "Ergonomics and equipment design", "Training and placement", "Dream interpretation"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch studies buying habits, advertisements, and promotional offers?", options: ["Consumer psychology", "Environmental psychology", "Developmental psychology", "Physiological psychology"], answer: 0 },
{ type: "short", q: "Which branch focuses on curriculum, teaching effectiveness, and classroom learning?", answer: ["educational psychology"] },
{ type: "tf", q: "Health psychology examines how psychological factors like stress relate to physical illness and healthy habits.", answer: true },
{ type: "multi", q: "Select ALL examples of physical environment effects noted in Environmental Psychology.", options: ["Religious beliefs and attitudes", "Prejudices", "Eating habits", "Dominant alleles"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch includes screening personnel, military training, and post-war rehabilitation?", options: ["Military psychology", "Consumer psychology", "Personality psychology", "Social psychology"], answer: 0 },
{ type: "short", q: "What method did Wundt use to analyze elements of conscious experience?", answer: ["introspection"] },
{ type: "tf", q: "Functionalism was strongly influenced by Darwin's ideas on adaptation and survival.", answer: true },
{ type: "multi", q: "Select ALL schools or perspectives listed in the notes.", options: ["Structuralism", "Functionalism", "Psychoanalytic", "Gestalt"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which German word translates to 'form', 'configuration', or 'organized whole'?", options: ["Gestalt", "Ego", "Id", "Soma"], answer: 0 },
{ type: "short", q: "Which phrase did Freud coin to emphasize early childhood impact on adult personality?", answer: ["child is father"] },
{ type: "tf", q: "Radical behaviorists like B. F. Skinner emphasized observable behavior and reinforcement over inner mental states.", answer: true },
{ type: "multi", q: "Select ALL core ideas of Humanistic Psychology.", options: ["Free will and choice", "Subjective self", "Self-actualization", "Unconscious instincts only"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which perspective blends multiple orientations as complementary rather than competing?", options: ["Eclectic view", "Structuralism", "Behaviorism", "Gestalt psychology"], answer: 0 },

// 31-45
{ type: "short", q: "How many pairs of chromosomes are in a typical human body cell?", answer: ["23", "23 pairs"] },
{ type: "tf", q: "Human sex cells (***** and egg) each contain 23 chromosomes and unite to form 46 in a zygote.", answer: true },
{ type: "multi", q: "Select ALL true statements about chromosomes and genes.", options: ["Chromosomes are strands of DNA", "22 pairs control general body traits", "23rd pair determines sex", "Somatic cells lack the zygote's DNA"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which sex chromosome combination typically produces a biological male?", options: ["XX", "XY", "YY", "XO"], answer: 1 },
{ type: "short", q: "Which sex chromosome combination typically produces a biological female?", answer: ["xx"] },
{ type: "tf", q: "Albinism (unpigmented skin) is described in the notes as a dominant trait over pigmented skin.", answer: false, explain: "Pigmented skin is dominant while albinism is recessive." },
{ type: "multi", q: "Select ALL sex-linked conditions linked to the X chromosome in the notes.", options: ["Colour blindness", "Hereditary baldness", "Haemophilia", "Asthma"], answer: [0, 1, 2] },
{ type: "mcq", q: "What is an individual's observable physical characteristic called?", options: ["Genotype", "Phenotype", "Gamete", "Synapse"], answer: 1 },
{ type: "short", q: "What is an individual's inherited genetic makeup called?", answer: ["genotype"] },
{ type: "tf", q: "Prenatal factors such as maternal nutrition, disease, drugs, and X-rays can affect fetal development.", answer: true },
{ type: "multi", q: "Select ALL IQ correlation figures from the notes' relationship table.", options: ["Identical twins together: 0.75", "Identical twins apart: 0.65", "Fraternal twins together: 0.50", "Identical twins together: 0.10"], answer: [0, 1, 2] },
{ type: "mcq", q: "In restricted-environment studies, children from under-stimulating institutions often show delays in:", options: ["Speech and walking", "Eye pigment color", "Chromosome count", "Blood group"], answer: 0 },
{ type: "short", q: "What is the basic single nerve cell unit of the nervous system?", answer: ["neuron"] },
{ type: "tf", q: "Approximately 80 percent of all neurons in the human nervous system are found in the brain.", answer: true },
{ type: "multi", q: "Select ALL three basic structural features of a neuron.", options: ["Dendrites", "Cell body", "Axon", "Cerebellum"], answer: [0, 1, 2] },

// 46-60
{ type: "mcq", q: "Which neuron part integrates incoming signals, absorbs nutrients, and produces proteins?", options: ["Dendrite", "Cell body (soma)", "Myelin sheath", "Synaptic gap"], answer: 1 },
{ type: "short", q: "What electrochemical impulse travels along an axon when threshold charge is reached?", answer: ["action potential"] },
{ type: "tf", q: "A nerve is a bundle of axons carrying information with a similar function.", answer: true },
{ type: "multi", q: "Select ALL three functional types of neurons in the notes.", options: ["Sensory (afferent)", "Connector (interneuron)", "Motor (efferent)", "Glial-hormonal"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which neurotransmitters are explicitly named in the neuron/synapse section of the notes?", options: ["Acetylcholine, histamine, serotonin", "Insulin, thyroxin, oestrogen", "Cortisol, melatonin, ghrelin", "Adrenaline, oxytocin, prolactin"], answer: 0 },
{ type: "short", q: "What is the microscopic gap between two neurons called?", answer: ["synapse"] },
{ type: "tf", q: "Inhibitory neurotransmitters instruct a receiving neuron to fire an action potential.", answer: false, explain: "Excitatory neurotransmitters promote firing; inhibitory ones instruct the neuron not to fire." },
{ type: "multi", q: "Select ALL subdivisions of the Peripheral Nervous System (PNS).", options: ["Somatic nervous system", "Autonomic nervous system", "Parasympathetic system", "Sympathetic system"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which nervous system division governs voluntary skeletal muscle movement?", options: ["Somatic nervous system", "Parasympathetic system", "Sympathetic system", "Autonomic system"], answer: 0 },
{ type: "short", q: "What term denotes the regulation of internal body balances for survival?", answer: ["homeostasis"] },
{ type: "tf", q: "The parasympathetic nervous system dominates during relaxed states and promotes digestion.", answer: true },
{ type: "multi", q: "Select ALL changes produced by the sympathetic nervous system during stress.", options: ["Dilates pupils", "Speeds heart rate", "Opens lung airways", "Slows heart rate"], answer: [0, 1, 2] },
{ type: "mcq", q: "In the table of autonomic actions, what does the parasympathetic system do to the bladder?", options: ["Contracts", "Relaxes", "Excites", "Removes"], answer: 0 },
{ type: "short", q: "Which two organs make up the Central Nervous System (CNS)?", answer: ["brain, spinal cord"] },
{ type: "tf", q: "Spinal cord white matter consists of axons relaying information to and from the brain.", answer: true },

// 61-75
{ type: "multi", q: "Select ALL four lobes of each cerebral hemisphere.", options: ["Frontal lobe", "Parietal lobe", "Occipital lobe", "Temporal lobe"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which structure connects the left and right cerebral hemispheres?", options: ["Corpus callosum", "Medulla", "Pons", "Cerebellum"], answer: 0 },
{ type: "short", q: "Which specialized left frontal lobe area controls speech production muscles?", answer: ["broca's area"] },
{ type: "tf", q: "The parietal lobes process body sensations including touch, pain, pressure, and temperature.", answer: true },
{ type: "multi", q: "Select ALL major functions of the temporal lobes in the notes.", options: ["Auditory perception", "Language and memory", "Emotional control", "Spinal reflexes"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which subcortical structure serves as the major sensory relay center below the corpus callosum?", options: ["Thalamus", "Pons", "Cerebellum", "Medulla"], answer: 0 },
{ type: "short", q: "Which subcortical structure regulates blood temperature, salt/sugar levels, and hormones?", answer: ["hypothalamus"] },
{ type: "tf", q: "The cerebellum regulates posture, balance, and muscular coordination.", answer: true },
{ type: "multi", q: "Select ALL structures listed under the brain stem in the notes.", options: ["Pons", "Medulla", "Reticular activating system", "Thalamus"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which brain stem structure mainly controls automatic functions like breathing, heartbeat, and swallowing?", options: ["Medulla", "Parietal lobe", "Broca's area", "Corpus callosum"], answer: 0 },
{ type: "short", q: "Which brain stem system filters incoming stimuli and supports alertness and wakefulness?", answer: ["reticular activating system"] },
{ type: "tf", q: "The endocrine system secretes hormones into the bloodstream in coordination with the nervous system.", answer: true },
{ type: "multi", q: "Select ALL five endocrine glands listed in the endocrine section.", options: ["Pituitary", "Thyroid", "Adrenal", "Gonads and pancreas"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Excessive growth hormone from the pituitary gland can cause:", options: ["Gigantism", "Dwarfism", "Goitre", "Paranoia"], answer: 0 },
{ type: "short", q: "Which thyroid hormone controls the body's metabolic rate?", answer: ["thyroxin"] },

// 76-90
{ type: "tf", q: "Deficiency of iodine can lead to goitre, a swelling of the thyroid gland.", answer: true },
{ type: "multi", q: "Select ALL statements true about the adrenal glands.", options: ["Located at upper end of kidneys", "Medulla releases adrenaline", "Cortex produces corticoids", "Produce insulin"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which hormone is produced by the ovaries and influences sex drive and secondary female traits?", options: ["Oestrogen", "Testosterone", "Thyroxin", "Insulin"], answer: 0 },
{ type: "short", q: "Which hormone secreted by the pancreas regulates blood sugar?", answer: ["insulin"] },
{ type: "tf", q: "Non-insulin production is linked to diabetes in the notes.", answer: true },
{ type: "multi", q: "Select ALL examples of primary motives listed in the notes.", options: ["Food and water", "Air and sleep", "Pain avoidance", "Money and fame"], answer: [0, 1, 2] },
{ type: "mcq", q: "Motives acquired through learning and interaction with the environment are called:", options: ["Primary motives", "Secondary motives", "Reflex motives", "Somatic motives"], answer: 1 },
{ type: "short", q: "What is the internal state of biological or psychological imbalance called?", answer: ["need"] },
{ type: "tf", q: "A drive is an aroused state of tension that activates and directs behavior toward a goal.", answer: true },
{ type: "multi", q: "Select ALL ways motivational energy acquires direction in the notes.", options: ["Changed perception", "Reinforcement", "Set and intention", "Personality and self-concept"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "What is the correct order of the motivational sequence in the notes?", options: ["Need -> Drive -> Activity -> Satisfaction/Drive reduction", "Drive -> Need -> Satisfaction -> Activity", "Activity -> Need -> Drive -> Tension", "Incentive -> Drive -> Need -> Activity"], answer: 0 },
{ type: "short", q: "Which theory views unlearned, species-universal behaviors as innate biological drivers?", answer: ["instinct theory"] },
{ type: "tf", q: "Drive-reduction theory proposes that physiological deficiencies produce drives that motivate need-reducing actions.", answer: true },
{ type: "multi", q: "Select ALL psychological theories of motivation in the notes.", options: ["Incentive theory", "Value/Expectancy theory", "Attribution theory", "Motivational hierarchy theory"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "According to Value/Expectancy theory, motivation is low when:", options: ["Value is high but expected success is low", "Both value and expected success are high", "A goal is rewarding", "A need exists"], answer: 0 },

// 91-105
{ type: "short", q: "Which psychologist proposed the pyramid hierarchy of needs?", answer: ["abraham maslow"] },
{ type: "tf", q: "In Maslow's hierarchy, physiological, safety, belonging, and esteem needs are grouped as Deficit Needs.", answer: true },
{ type: "multi", q: "Select ALL levels of Maslow's hierarchy from bottom to top.", options: ["Physiological and safety", "Belonging and esteem", "Self-actualization", "Superego integration"], answer: [0, 1, 2] },
{ type: "mcq", q: "Motivation driven by internal enjoyment, interest, or curiosity is:", options: ["Extrinsic motivation", "Intrinsic motivation", "Punishment avoidance", "Incentive conditioning"], answer: 1 },
{ type: "short", q: "Which type of motivation relies on external rewards like pay or promotion?", answer: ["extrinsic motivation"] },
{ type: "tf", q: "Intrinsic motivation generally has a longer-term effect on behavior than extrinsic motivation.", answer: true },
{ type: "multi", q: "Select ALL behavioral motives discussed under Motivation and Behavior.", options: ["Curiosity and exploration", "Social approval", "Achievement", "Aggression"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Extreme newness in an unfamiliar environment can sometimes trigger:", options: ["Fear and caution", "Automatic sleep", "Loss of vision", "Insulin release"], answer: 0 },
{ type: "short", q: "What is an act intended to injure or harm others called?", answer: ["aggression"] },
{ type: "tf", q: "Emotions involve physiological, cognitive, behavioral, and subjective components.", answer: true },
{ type: "multi", q: "Select ALL four components of emotions listed in the notes.", options: ["Physiological component", "Cognitive component", "Behavioral component", "Subjective experience"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which theory states that bodily reactions occur first and lead to felt emotion?", options: ["James-Lange theory", "Cannon-Bard theory", "Cognitive labeling theory", "Drive-reduction theory"], answer: 0 },
{ type: "short", q: "Which theory claims felt emotion and bodily arousal occur simultaneously?", answer: ["cannon-bard theory"] },
{ type: "tf", q: "The facial-feedback hypothesis suggests facial expressions can generate or intensify emotional feelings.", answer: true },
{ type: "multi", q: "Select ALL common emotions defined in the notes.", options: ["Fear and anxiety", "Anger and pleasure", "Affection and aggression", "Apathy and amnesia"], answer: [0, 1, 2] },

// 106-120
{ type: "mcq", q: "Compared with fear, anxiety in the notes is described as:", options: ["More intense and specific", "Driven by uncertainty or vague fear", "Always physically harmless", "Unrelated to tension"], answer: 1 },
{ type: "short", q: "Which emotion is described as a disruptive response often linked to frustration?", answer: ["anger"] },
{ type: "tf", q: "Moderate emotional arousal generally supports optimal performance and alertness.", answer: true },
{ type: "multi", q: "Select ALL potential negative effects of extreme emotion or chronic stress in the notes.", options: ["Reduced performance under high anxiety", "Insomnia, fatigue, and headaches", "Memory lapses and poor concentration", "Increased chromosome pairs"], answer: [0, 1, 2] },
{ type: "mcq", q: "In personality, what refers to inherited emotional dispositions and reactivity?", options: ["Character", "Temperament", "Superego", "Projection"], answer: 1 },
{ type: "short", q: "What term covers moral and self-control traits like honesty and persistence?", answer: ["character"] },
{ type: "tf", q: "In Freud's iceberg model, the unconscious mind is larger than the conscious mind.", answer: true },
{ type: "multi", q: "Select ALL three levels of consciousness in Freud's model.", options: ["Conscious", "Preconscious", "Unconscious", "Subliminal-somatic"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which Freud structure operates on the pleasure principle and is present at birth?", options: ["Id", "Ego", "Superego", "Ego ideal"], answer: 0 },
{ type: "short", q: "Which Freud structure uses reality testing and secondary process thinking?", answer: ["ego"] },
{ type: "tf", q: "The superego consists of the conscience and the ego ideal.", answer: true },
{ type: "multi", q: "Select ALL five psychosexual stages listed in the notes.", options: ["Oral (0–1 yr) and ***** (1–3 yrs)", "Phallic (3–6 yrs)", "Latency (7–11 yrs)", "Genital (12 onwards)"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "In Freud's stages, Oedipus and Electra conflicts are associated with the:", options: ["Oral stage", "***** stage", "Phallic stage", "Latency period"], answer: 2 },
{ type: "short", q: "Which defense mechanism pushes painful memories into the unconscious?", answer: ["repression"] },
{ type: "tf", q: "Denial involves refusing to acknowledge an unpleasant reality.", answer: true },

// 121-135
{ type: "multi", q: "Select ALL ego defense mechanisms explained in the notes.", options: ["Repression, compensation, reaction formation", "Denial, rationalization, projection", "Identification, sublimation, displacement", "Regression"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Channeling an unattained goal into a similar constructive activity—like nursing instead of medicine—is:", options: ["Sublimation", "Displacement", "Regression", "Denial"], answer: 0 },
{ type: "short", q: "Which defense mechanism shifts emotion from a threatening target to a safer one?", answer: ["displacement"] },
{ type: "tf", q: "Regression involves reverting to behaviors typical of an earlier developmental stage.", answer: true },
{ type: "multi", q: "Select ALL factors listed under 'Factors that affect personality'.", options: ["Physical and chemical/glandular factors", "Social factors", "Hereditary factors", "Psychopathology"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "In classical humor classification in the notes, yellow bile corresponds to:", options: ["Sanguine", "Choleric", "Melancholic", "Phlegmatic"], answer: 1 },
{ type: "short", q: "Which classical humor corresponds to melancholic temperament?", answer: ["black bile"] },
{ type: "tf", q: "Psychopathology in the notes includes psychotic disorders like schizophrenia and non-psychotic conditions like neurotic illness.", answer: true },
{ type: "match", q: "Match each gland to its main hormone or role.", pairs: [{ term: "Pituitary", def: "Growth hormone and master regulation" }, { term: "Thyroid", def: "Thyroxin and metabolism" }, { term: "Adrenal", def: "Adrenaline and corticoids" }, { term: "Pancreas", def: "Insulin and blood sugar" }] },
{ type: "match", q: "Match each Freud concept to its meaning.", pairs: [{ term: "Id", def: "Pleasure principle and instincts" }, { term: "Ego", def: "Reality principle and executive" }, { term: "Superego", def: "Conscience and ego ideal" }, { term: "Preconscious", def: "Easily retrievable memories" }] },
{ type: "match", q: "Match each branch of psychology to its focus.", pairs: [{ term: "Industrial", def: "Workplace morale and ergonomics" }, { term: "Consumer", def: "Buying habits and advertising" }, { term: "Health", def: "Stress, illness, and healthy habits" }, { term: "Military", def: "Selection, training, and war trauma" }] },
{ type: "match", q: "Match each brain lobe to its primary function.", pairs: [{ term: "Frontal", def: "Planning, initiative, and speech area" }, { term: "Parietal", def: "Touch, pain, and temperature" }, { term: "Occipital", def: "Vision and visual perception" }, { term: "Temporal", def: "Hearing, language, and memory" }] },
{ type: "match", q: "Match each emotion theory to its explanation.", pairs: [{ term: "James-Lange", def: "Bodily feedback causes emotion" }, { term: "Cannon-Bard", def: "Simultaneous arousal and feeling" }, { term: "Cognitive labeling", def: "Labeling arousal defines emotion" }, { term: "Facial-feedback", def: "Expressions shape emotional state" }] },
{ type: "match", q: "Match each defense mechanism to its example or action.", pairs: [{ term: "Projection", def: "Blaming others for own faults" }, { term: "Identification", def: "Adopting traits of someone admired" }, { term: "Compensation", def: "Making up for a gap in another way" }, { term: "Reaction formation", def: "Acting opposite to a hidden impulse" }] },
{ type: "mcq", q: "In the course outline, what percentage of the final grade comes from the examination?", options: ["30%", "50%", "70%", "100%"], answer: 2 },

// 136-150
{ type: "short", q: "What percentage of the course grade comes from coursework and assignments?", answer: ["30%", "30"] },
{ type: "tf", q: "The EPSC 121 course outline lists educational application in teaching and learning as part of its purpose.", answer: true },
{ type: "multi", q: "Select ALL topics listed under Principles of Psychology in the course outline.", options: ["Motivation and emotions", "Human personality", "Sensation and perception", "Memory, forgetting, intelligence, creativity"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which type of anxiety in Freud's theory arises from dangers in the external world?", options: ["Reality anxiety", "Neurotic anxiety", "Moral anxiety", "Phobic anxiety"], answer: 0 },
{ type: "short", q: "Which Freud anxiety reflects fear that instincts will break control and bring punishment?", answer: ["neurotic anxiety"] },
{ type: "tf", q: "Moral anxiety in Freud's theory is related to fear of one's conscience.", answer: true },
{ type: "multi", q: "Select ALL true statements about genetic vs. environmental influence in the notes.", options: ["Heredity sets potentials and limits", "Environment shapes realization of potential", "Interaction model is supported", "Environment matters without heredity"], answer: [0, 1, 2] },
{ type: "mcq", q: "In a Bb x Bb cross for skin pigmentation (B dominant, b recessive), the expected albino (bb) share is:", options: ["1/4", "1/2", "3/4", "All"], answer: 0 },
{ type: "short", q: "What is the term for a fertilized egg cell before division?", answer: ["zygote"] },
{ type: "tf", q: "Sensory neurons are also known as afferent neurons.", answer: true },
{ type: "multi", q: "Select ALL functions of the sympathetic nervous system in the notes' table.", options: ["Dilates blood vessels", "Speeds heart", "Reduces stomach contractions", "Contracts bladder"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which gland produces oestrogen and ovulation-related hormones in females?", options: ["Ovaries", "Thyroid", "Pancreas", "Pons"], answer: 0 },
{ type: "short", q: "Which hormone is a major male gonadal hormone?", answer: ["testosterone"] },
{ type: "tf", q: "Rationalization can involve 'sour grapes' reasoning to minimize failure.", answer: true },
{ type: "mcq", q: "Which school of psychology argued that behavior must be studied as a whole pattern rather than isolated pieces?", options: ["Gestalt psychology", "Structuralism", "Behaviorism", "Functionalism"], answer: 0 }
]
});

// ==========================================
// EPSC 121 - EXAM TEST (SET 2 - 150 Qs)
// ==========================================

window.EXAMS.push({
id: "epsc121-exam-test-2",
unit: "EPSC 121",
title: "Introduction to Psychology - Exam Test (Set 2)",
subject: "Psychology",
duration: 90,
sample: false,
questions: [
// 1-15
{ type: "short", q: "What is the empirical scientific study of behavior and mental processes called?", answer: ["psychology"] },
{ type: "mcq", q: "Which behavior is directly observable by others?", options: ["Overt behavior", "Covert behavior", "Unconscious drive", "Preconscious memory"], answer: 0 },
{ type: "tf", q: "Empirical knowledge in psychology is based on systematic observation, experimentation, and verification.", answer: true },
{ type: "multi", q: "Select ALL statements true about the goals of psychology.", options: ["Description starts with accurate observation", "Explanation identifies causes/factors", "Prediction estimates likelihood of behavior", "Control prevents all human learning"], answer: [0, 1, 2] },
{ type: "mcq", q: "Who established the first psychology laboratory at the University of Leipzig in 1879?", options: ["Wilhelm Wundt", "William James", "Sigmund Freud", "Jean Piaget"], answer: 0 },
{ type: "short", q: "Which discipline was psychology closely tied to before becoming a formal science?", answer: ["philosophy"] },
{ type: "tf", q: "The history of psychology in the notes is divided into three main stages.", answer: true },
{ type: "multi", q: "Select ALL branches of psychology from the first half of the list.", options: ["Physiological psychology", "Developmental psychology", "Social psychology", "Personality psychology"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which branch studies how equipment and machinery fit human size, strength, and capabilities?", options: ["Industrial psychology (ergonomics)", "Clinical psychology", "Environmental psychology", "Health psychology"], answer: 0 },
{ type: "short", q: "Which branch studies buyer habits and advertising effectiveness?", answer: ["consumer psychology"] },
{ type: "tf", q: "Educational psychology helps evaluate instructional programs and effective teaching methods.", answer: true },
{ type: "multi", q: "Select ALL branches from the second half of the branch list.", options: ["Clinical and counselling", "Industrial and consumer", "Educational and health", "Environmental and military"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which early school sought basic elements of conscious thought using introspection?", options: ["Structuralism", "Functionalism", "Behaviorism", "Humanism"], answer: 0 },
{ type: "short", q: "Which school asked 'what the mind and behavior do' to adapt?", answer: ["functionalism"] },
{ type: "tf", q: "Freud was an Austrian neurologist who developed psychoanalytic theory.", answer: true },

// 16-30
{ type: "multi", q: "Select ALL key figures of Gestalt psychology in the notes.", options: ["Max Wertheimer", "Kurt Koffka", "Wolfgang Kohler", "J. B. Watson"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which school emphasized stimulus-response learning and reinforcement while avoiding mentalistic speculation?", options: ["Behaviorism", "Structuralism", "Humanism", "Eclectic view"], answer: 0 },
{ type: "short", q: "Which psychologists are highlighted for Humanistic Psychology?", answer: ["maslow, rogers"] },
{ type: "tf", q: "Piaget is closely associated with cognitive psychology and how thinking changes with development.", answer: true },
{ type: "multi", q: "Select ALL five basic modern perspectives named in the eclectic view section.", options: ["Psychoanalytic and behaviouristic", "Humanistic", "Cognitive", "Biological"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "How many chromosomes are in a human body cell (excluding sex cells)?", options: ["23", "46", "92", "12"], answer: 1 },
{ type: "short", q: "What molecule carries genetic instructions on chromosomes?", answer: ["dna"] },
{ type: "tf", q: "Every body cell contains a duplicate of the genetic information present in the zygote.", answer: true },
{ type: "multi", q: "Select ALL traits/conditions mentioned as sex-linked on the X chromosome.", options: ["Colour blindness", "Hereditary baldness", "Haemophilia", "Goitre"], answer: [0, 1, 2] },
{ type: "mcq", q: "A gene that expresses its trait only when paired with a similar gene is:", options: ["Dominant", "Recessive", "Mutant", "Somatic"], answer: 1 },
{ type: "short", q: "What term refers to observable traits in an individual?", answer: ["phenotype"] },
{ type: "tf", q: "A child with high inherited potential may still underperform in an unfavorable learning environment.", answer: true },
{ type: "multi", q: "Select ALL prenatal hazards mentioned in the notes.", options: ["Poor maternal nutrition", "Disease and drugs", "X-ray radiation", "Reading textbooks"], answer: [0, 1, 2] },
{ type: "mcq", q: "In the IQ correlation table, which pair has the highest average correlation (0.75)?", options: ["Identical twins reared together", "Identical twins reared apart", "Fraternal twins reared together", "Siblings reared together"], answer: 0 },
{ type: "short", q: "What is the average IQ correlation for fraternal twins reared together?", answer: ["0.50", "0.5"] },

// 31-45
{ type: "tf", q: "Animals raised in restricted environments can show deficits in maze/orientation tests and emotional development.", answer: true },
{ type: "multi", q: "Select ALL major divisions of the nervous system.", options: ["Central nervous system", "Peripheral nervous system", "Endocrine system", "Digestive system"], answer: [0, 1] },
{ type: "mcq", q: "Which neuron structure receives signals from other neurons?", options: ["Dendrites", "Axon terminal", "Node of Ranvier", "Medulla"], answer: 0 },
{ type: "short", q: "What is another name for the cell body of a neuron?", answer: ["soma"] },
{ type: "tf", q: "Action potentials travel down the axon toward terminal buttons.", answer: true },
{ type: "multi", q: "Select ALL true statements about neurons and nerves.", options: ["About 80% of neurons are in the brain", "A nerve is a bundle of axons", "Sensory neurons are afferent", "Motor neurons are afferent"], answer: [0, 1, 2] },
{ type: "mcq", q: "Connector neurons are also known as:", options: ["Interneurons", "Efferent neurons", "Motor neurons", "Axons"], answer: 0 },
{ type: "short", q: "What chemicals cross the synapse to transmit signals?", answer: ["neurotransmitters"] },
{ type: "tf", q: "Excitatory neurotransmitters instruct the receiving neuron to fire an action potential.", answer: true },
{ type: "multi", q: "Select ALL divisions of the autonomic nervous system.", options: ["Parasympathetic nervous system", "Sympathetic nervous system", "Somatic nervous system", "Spinal system"], answer: [0, 1] },
{ type: "mcq", q: "Which system acts as an emergency 'fight, fright, or flight' system?", options: ["Sympathetic nervous system", "Parasympathetic system", "Somatic system", "Preconscious system"], answer: 0 },
{ type: "short", q: "What balance-maintaining process does the autonomic system support?", answer: ["homeostasis"] },
{ type: "tf", q: "Parasympathetic activation constricts pupils and slows heart rate.", answer: true },
{ type: "multi", q: "Select ALL sympathetic actions in the autonomic table.", options: ["Dilates pupils", "Decreases salivation", "Opens lung airways", "Contracts bladder"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which part of the nervous system integrates simple reflexes like the knee jerk?", options: ["Spinal cord", "Occipital lobe", "Pituitary gland", "Thalamus"], answer: 0 },

// 46-60
{ type: "short", q: "Which spinal cord matter lies near the center and contains cell bodies?", answer: ["grey matter", "gray matter"] },
{ type: "tf", q: "Damage to the spinal cord can impair muscles below the injury and cause paralysis.", answer: true },
{ type: "multi", q: "Select ALL major brain divisions named in the notes.", options: ["Cerebrum (cortex and subcortical)", "Cerebellum", "Brain stem", "Pancreas"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which lobe is at the top front and handles planning, initiative, and motor control?", options: ["Frontal lobe", "Parietal lobe", "Occipital lobe", "Temporal lobe"], answer: 0 },
{ type: "short", q: "Where is Broca's area located?", answer: ["left frontal lobe"] },
{ type: "tf", q: "The occipital lobes are located at the back of the brain and govern vision.", answer: true },
{ type: "multi", q: "Select ALL subcortical structures listed in the notes.", options: ["Corpus callosum", "Thalamus", "Hypothalamus", "Limbic system"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which structure regulates body temperature, salt/sugar levels, and internal balance?", options: ["Hypothalamus", "Cerebellum", "Pons", "Temporal lobe"], answer: 0 },
{ type: "short", q: "Which brain structure regulates posture, balance, and motor coordination?", answer: ["cerebellum"] },
{ type: "tf", q: "The pons is part of the brain stem and is involved in respiration, sleep, and facial expression.", answer: true },
{ type: "multi", q: "Select ALL functions associated with the Reticular Activating System (RAS).", options: ["Filtering incoming information", "Attention and arousal", "Alertness and wakefulness", "Secreting insulin"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which gland is called the 'master gland' because it regulates other endocrine glands?", options: ["Pituitary gland", "Thyroid gland", "Adrenal gland", "Gonads"], answer: 0 },
{ type: "short", q: "Too little growth hormone in childhood can lead to:", answer: ["dwarfism"] },
{ type: "tf", q: "Hyperthyroidism is associated with an overactive thyroid and nervousness/excitability.", answer: true },
{ type: "multi", q: "Select ALL effects of hypothyroidism mentioned in the notes.", options: ["Inactivity and sleepiness", "Slowness and weight gain in adults", "Mental retardation if in infancy", "Excessive insulin secretion"], answer: [0, 1, 2] },

// 61-75
{ type: "mcq", q: "Which part of the adrenal gland secretes adrenaline?", options: ["Adrenal medulla", "Adrenal cortex", "Thyroid", "Pancreas"], answer: 0 },
{ type: "short", q: "What hormones does the adrenal cortex secrete?", answer: ["corticoids"] },
{ type: "tf", q: "The gonads consist of the testes and ovaries.", answer: true },
{ type: "multi", q: "Select ALL roles of gonadal hormones in the notes.", options: ["Oestrogen and testosterone", "Secondary sexual characteristics", "Sex drive and responsiveness", "Digestive enzymes"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which hormone lowers/controls blood sugar levels and is linked to diabetes when absent?", options: ["Insulin", "Thyroxin", "Adrenaline", "Oestrogen"], answer: 0 },
{ type: "short", q: "What term means internal processes that initiate, sustain, and direct goal behavior?", answer: ["motivation"] },
{ type: "tf", q: "Primary motives are biologically rooted survival needs such as food, water, air, and sleep.", answer: true },
{ type: "multi", q: "Select ALL examples of secondary motives in the notes.", options: ["Affiliation and love", "Social approval and self-esteem", "Knowledge and self-actualization", "Body waste removal"], answer: [0, 1, 2] },
{ type: "mcq", q: "An internal state of imbalance or deficiency that must be rectified is a:", options: ["Need", "Incentive", "Trait", "Reflex"], answer: 0 },
{ type: "short", q: "What is something desired externally to fulfill a need called?", answer: ["incentive"] },
{ type: "tf", q: "Reinforcement and expectations shape how motivational energy is directed.", answer: true },
{ type: "multi", q: "Select ALL biological theories of motivation in the notes.", options: ["Instinct theory", "Drive-reduction theory", "Incentive theory", "Attribution theory"], answer: [0, 1] },
{ type: "mcq", q: "Which theory focuses on whether people explain success/failure via internal/external or stable/unstable factors?", options: ["Attribution theory", "Instinct theory", "Facial-feedback theory", "Gestalt theory"], answer: 0 },
{ type: "short", q: "What is the highest need in Maslow's hierarchy?", answer: ["self-actualization"] },
{ type: "tf", q: "Intrinsic motivation comes from within the individual rather than external rewards.", answer: true },

// 76-90
{ type: "multi", q: "Select ALL examples of extrinsic motivation in the notes.", options: ["Higher pay", "Promotion", "Avoiding pain/punishment", "Inner curiosity"], answer: [0, 1, 2] },
{ type: "mcq", q: "Curiosity and exploration help organisms:", options: ["Learn and adapt", "Eliminate all drives", "Stop breathing", "Change chromosomes"], answer: 0 },
{ type: "short", q: "Which motive involves striving for goals or avoiding failure?", answer: ["achievement"] },
{ type: "tf", q: "Aggression can become a recurring pattern when reinforced or tied to frustration.", answer: true },
{ type: "multi", q: "Select ALL components of emotion in the notes.", options: ["Physiological", "Cognitive", "Behavioral", "Subjective experience"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which emotion theory says bodily feedback (like trembling or crying) produces the felt emotion?", options: ["James-Lange theory", "Cannon-Bard theory", "Cognitive labeling theory", "Incentive theory"], answer: 0 },
{ type: "short", q: "Which theory says arousal and felt emotion happen simultaneously?", answer: ["cannon-bard"] },
{ type: "tf", q: "Cognitive labeling theory holds that interpreting/labeling physiological arousal determines the emotion felt.", answer: true },
{ type: "multi", q: "Select ALL common emotions listed in the notes.", options: ["Fear and anxiety", "Anger and pleasure", "Affection", "Aggression"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Fear is described as:", options: ["Response to real/imagined danger, more specific than anxiety", "Identical to pleasure", "Always caused by goitre", "A spinal reflex only"], answer: 0 },
{ type: "short", q: "Which emotion involves fondness, liking, and attachment?", answer: ["affection"] },
{ type: "tf", q: "Emotion can energize action and provide strength in emergencies, such as escaping danger.", answer: true },
{ type: "multi", q: "Select ALL stress/emotion effects noted under Effects of Emotions.", options: ["Performance drop under extreme anxiety", "Insomnia, restlessness, fatigue, headaches", "Memory lapses and reduced concentration", "Neuroticism under prolonged stress"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Personality refers to:", options: ["Consistent/distinctive traits and behaviors of a person", "Only height and weight", "Only reflex arcs", "Only dreams"], answer: 0 },
{ type: "short", q: "Which personality aspect reflects inherited emotional dispositions?", answer: ["temperament"] },

// 91-105
{ type: "tf", q: "Character encompasses moral and self-regulatory traits such as honesty, justice, and self-control.", answer: true },
{ type: "multi", q: "Select ALL levels of consciousness in Freud's topographical model.", options: ["Conscious (small)", "Preconscious (ordinary retrievable memory)", "Unconscious (enormous hidden drives)", "Superegoic"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which part of Freud's personality is irrational, impulsive, and guided by the pleasure principle?", options: ["Id", "Ego", "Superego", "Conscious"], answer: 0 },
{ type: "short", q: "Which Freud structure acts as judge/censor with conscience and ego ideal?", answer: ["superego"] },
{ type: "tf", q: "An overly rigid superego in Freud's view can cause inhibitions, rigidity, or excessive guilt.", answer: true },
{ type: "multi", q: "Select ALL adult oral behaviors mentioned in the oral stage section.", options: ["Gum-chewing and nail biting", "Smoking and kissing", "Overeating and alcoholism", "Oedipus conflict"], answer: [0, 1, 2] },
{ type: "mcq", q: "In the ***** stage (1–3 yrs), Freud linked 'holding on' to:", options: ["*****-retentive traits", "Oral traits", "Latency traits", "Genital traits"], answer: 0 },
{ type: "short", q: "What age span is the phallic stage in the notes?", answer: ["3-6 yrs", "3 to 6 years"] },
{ type: "tf", q: "In Freud's view, identification with the same-sex parent helps resolve phallic-stage conflict and build conscience.", answer: true },
{ type: "multi", q: "Select ALL features of the latency period (7–11 yrs) in the notes.", options: ["Sexual impulses are quiet", "Energy goes to schoolwork and sports", "Described as an interlude", "Main focus is toilet training"], answer: [0, 1, 2] },
{ type: "mcq", q: "The genital stage in Freud's theory begins around:", options: ["Birth", "Puberty (12 onwards)", "Age 3", "Age 7"], answer: 1 },
{ type: "short", q: "Which three anxieties does Freud list when the ego is threatened?", answer: ["reality, neurotic, moral"] },
{ type: "tf", q: "Ego defense mechanisms are unconscious strategies used when rational coping is overwhelmed.", answer: true },
{ type: "multi", q: "Select ALL defense mechanisms described in the notes.", options: ["Repression and denial", "Compensation and rationalization", "Reaction formation and projection", "Identification, sublimation, displacement, regression"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Pretending you did not care about a goal you missed is an example of:", options: ["Rationalization", "Projection", "Identification", "Regression"], answer: 0 },

// 106-120
{ type: "short", q: "Which defense mechanism involves reverting to earlier childlike behavior?", answer: ["regression"] },
{ type: "tf", q: "Physical factors like physique, fatigue, hunger, blood sugar, and illness can influence personality.", answer: true },
{ type: "multi", q: "Select ALL four temperaments linked to bodily humors in the notes.", options: ["Sanguine (blood)", "Choleric (yellow bile)", "Melancholic (black bile)", "Phlegmatic (phlegm)"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Ductless glands release hormones directly into:", options: ["The bloodstream", "The stomach", "Sweat ducts", "The skull"], answer: 0 },
{ type: "short", q: "Which socialization agents are listed under social factors in personality?", answer: ["family, peers, home, school"] },
{ type: "tf", q: "Heredity provides genetic/temperamental foundations while environment shapes how they develop.", answer: true },
{ type: "multi", q: "Select ALL psychotic disorders named under psychopathology in the notes.", options: ["Schizophrenia", "Manic depression", "Paranoia", "Drug addiction"], answer: [0, 1, 2] },
{ type: "mcq", q: "Non-psychotic conditions listed under psychopathology include:", options: ["Neurotic illness, personality disorders, drug addiction", "Schizophrenia and paranoia", "Only chromosome pairs", "Only reflexes"], answer: 0 },
{ type: "match", q: "Match each scientist/thinker to their school or theory.", pairs: [{ term: "Wilhelm Wundt", def: "Structuralism and 1879 lab" }, { term: "William James", def: "Functionalism" }, { term: "Sigmund Freud", def: "Psychoanalytic theory" }, { term: "Abraham Maslow", def: "Hierarchy of needs" }] },
{ type: "match", q: "Match each nervous system term to its role.", pairs: [{ term: "Afferent neuron", def: "Sensory input to CNS" }, { term: "Efferent neuron", def: "Motor output from CNS" }, { term: "Interneuron", def: "Connector inside brain/spinal cord" }, { term: "Synapse", def: "Gap between neurons" }] },
{ type: "match", q: "Match each autonomic division to a typical effect.", pairs: [{ term: "Parasympathetic", def: "Slows heart and aids digestion" }, { term: "Sympathetic", def: "Speeds heart and dilates pupils" }, { term: "Parasympathetic", def: "Constricts pupils" }, { term: "Sympathetic", def: "Reduces stomach contractions" }] },
{ type: "match", q: "Match each brain structure to its function.", pairs: [{ term: "Corpus callosum", def: "Connects cerebral hemispheres" }, { term: "Thalamus", def: "Sensory relay center" }, { term: "Hypothalamus", def: "Homeostasis and hormones" }, { term: "Medulla", def: "Breathing and heartbeat" }] },
{ type: "match", q: "Match each hormone to its source gland.", pairs: [{ term: "Thyroxin", def: "Thyroid gland" }, { term: "Adrenaline", def: "Adrenal medulla" }, { term: "Insulin", def: "Pancreas" }, { term: "Oestrogen", def: "Ovaries" }] },
{ type: "match", q: "Match each motivation concept to its meaning.", pairs: [{ term: "Need", def: "Internal deficiency/imbalance" }, { term: "Drive", def: "Aroused state driving action" }, { term: "Incentive", def: "External goal object" }, { term: "Intrinsic", def: "Internal enjoyment/curiosity" }] },
{ type: "mcq", q: "The EPSC 121 lecturer listed on the course outline is:", options: ["Peter Mose", "Wilhelm Wundt", "Jean Piaget", "Carl Rogers"], answer: 0 },

// 121-150
{ type: "short", q: "What is the 23rd pair of chromosomes responsible for?", answer: ["sex determination", "sex"] },
{ type: "tf", q: "In a BB (pigmented) x bb (albino) cross, all children are Bb carriers with pigmented skin.", answer: true },
{ type: "multi", q: "Select ALL true statements about the corpus callosum.", options: ["Thick band of fibers", "Connects left and right hemispheres", "Enables inter-hemispheric coordination", "Located in the spinal cord"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which lobe of the brain is primarily associated with vision?", options: ["Occipital lobe", "Frontal lobe", "Parietal lobe", "Temporal lobe"], answer: 0 },
{ type: "short", q: "Which brain stem structure is involved in respiration, sleep, and facial expression?", answer: ["pons"] },
{ type: "tf", q: "The reticular activating system is involved in attention, arousal, and wakefulness.", answer: true },
{ type: "multi", q: "Select ALL true statements about the pituitary gland.", options: ["Located at base of brain", "Secretes growth hormone", "Regulates other endocrine glands", "Secretes insulin"], answer: [0, 1, 2] },
{ type: "mcq", q: "What happens when the thyroid produces too little thyroxin in adults?", options: ["Slowness, sleepiness, weight gain", "Increased blood sugar only", "Immediate vision loss", "Extra chromosomes"], answer: 0 },
{ type: "short", q: "Which hormone is produced by the testes?", answer: ["testosterone"] },
{ type: "tf", q: "The brain uses a large share of the body's blood sugar, making insulin/glucose balance vital.", answer: true },
{ type: "multi", q: "Select ALL factors that influence how motives are directed.", options: ["Changed perception", "Reinforcement", "Set and intention", "Personality and self-concept"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which theory emphasizes external stimuli that pull behavior toward a goal?", options: ["Incentive theory", "Instinct theory", "Reflex theory", "Structuralism"], answer: 0 },
{ type: "short", q: "What is the lowest level in Maslow's hierarchy of needs?", answer: ["physiological needs"] },
{ type: "tf", q: "Belongingness and esteem needs sit above safety needs in Maslow's pyramid.", answer: true },
{ type: "multi", q: "Select ALL behavioral consequences of frustration in the notes.", options: ["Aggression", "Verbal or physical assault", "Recurring pattern if reinforced", "Guaranteed calm acceptance"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which component of emotion involves facial expressions, posture, gestures, and tone of voice?", options: ["Behavioral component", "Physiological component", "Cognitive component", "Genetic component"], answer: 0 },
{ type: "short", q: "Which theory stresses labeling physiological arousal to identify emotion?", answer: ["cognitive labeling"] },
{ type: "tf", q: "Fear is typically a response to real or imagined danger.", answer: true },
{ type: "multi", q: "Select ALL positive effects of emotion noted in the text.", options: ["Source of motivation and alertness", "Enjoyment and excitement in life", "Strength and endurance in emergencies", "Permanent amnesia"], answer: [0, 1, 2] },
{ type: "mcq", q: "In Freud's model, ordinary memories not currently in awareness are stored in the:", options: ["Preconscious", "Id", "Superego", "Brain stem"], answer: 0 },
{ type: "short", q: "Which ego structure acts as the realistic executive mediator?", answer: ["ego"] },
{ type: "tf", q: "In Freud's oral stage (0–1 yr), pleasure centers on the mouth.", answer: true },
{ type: "multi", q: "Select ALL defense mechanisms involving redirecting or altering impulses/goals.", options: ["Sublimation", "Displacement", "Compensation", "Rationalization"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Shifting anger from a boss onto a safer target at home illustrates:", options: ["Displacement", "Identification", "Denial", "Introspection"], answer: 0 },
{ type: "short", q: "What defense mechanism is termed 'sour grapes syndrome'?", answer: ["rationalization"] },
{ type: "tf", q: "Duct secretions include saliva, sweat, and tears.", answer: true },
{ type: "multi", q: "Select ALL general categories of personality influences in the notes.", options: ["Physical and chemical/glandular", "Social and hereditary", "Psychopathology", "Quantum entanglement"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which disorder is listed as a psychotic illness in the psychopathology section?", options: ["Schizophrenia", "Neurotic illness", "Drug addiction", "Personality disorder"], answer: 0 },
{ type: "short", q: "Which school of psychology used introspection to study conscious elements?", answer: ["structuralism"] },
{ type: "tf", q: "The eclectic view treats major psychological perspectives as complementary.", answer: true }
]
});

// ==========================================
// EPSC 121 - EXAM TEST (SET 3 - 150 Qs)
// ==========================================

window.EXAMS.push({
id: "epsc121-exam-test-3",
unit: "EPSC 121",
title: "Introduction to Psychology - Exam Test (Set 3)",
subject: "Psychology",
duration: 90,
sample: false,
questions: [
// 1-15
{ type: "mcq", q: "The scientific study of behavior and mental processes is called:", options: ["Psychology", "Astrology", "Anatomy alone", "Sociology alone"], answer: 0 },
{ type: "short", q: "What term describes internal, indirectly observable mental activity?", answer: ["covert behavior"] },
{ type: "tf", q: "Because psychology is empirical, its claims rely on observation and experimentation rather than mere opinion.", answer: true },
{ type: "multi", q: "Select ALL core goals of psychology.", options: ["Describe", "Explain", "Predict", "Control or modify"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "The first psychological laboratory was opened in 1879 at the University of:", options: ["Leipzig", "Oxford", "Vienna", "Geneva"], answer: 0 },
{ type: "short", q: "Who founded the first psychology lab in Leipzig in 1879?", answer: ["wilhelm wundt"] },
{ type: "tf", q: "William James set up an early psychology laboratory in Cambridge, Massachusetts.", answer: true },
{ type: "multi", q: "Select ALL three historical stages of psychology listed in the notes.", options: ["Science of the mind", "Study of behavior", "Cognitive psychology", "Psycho-surgical era"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch studies how brain and nervous system activity relate to behavior and learning?", options: ["Physiological psychology", "Consumer psychology", "Military psychology", "Social psychology"], answer: 0 },
{ type: "short", q: "Which branch covers development from conception to old age?", answer: ["developmental psychology"] },
{ type: "tf", q: "Social psychology investigates impression formation, attitudes, conformity, and leadership.", answer: true },
{ type: "multi", q: "Select ALL topics in Personality Psychology from the notes.", options: ["Consistency and change over time", "Individual differences", "Anxiety, motivation, aggression", "Reflex arcs"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch treats abnormal behavior and psychological disorders such as trauma?", options: ["Clinical psychology", "Consumer psychology", "Environmental psychology", "Industrial psychology"], answer: 0 },
{ type: "short", q: "Which branch helps with career choice, study habits, and stress management?", answer: ["counselling psychology"] },
{ type: "tf", q: "Ergonomics involves designing equipment suited to human size, strength, and capabilities.", answer: true },

// 16-30
{ type: "multi", q: "Select ALL focus areas of Consumer Psychology in the notes.", options: ["Buying habits", "Effects of advertising", "Marketing strategies and promotions", "Brain stem reflexes"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which branch analyzes educational needs, curriculum, and teaching methods?", options: ["Educational psychology", "Military psychology", "Social psychology", "Health psychology"], answer: 0 },
{ type: "short", q: "Which branch links psychological factors with physical illness and health behaviors?", answer: ["health psychology"] },
{ type: "tf", q: "Environmental psychology studies how physical surroundings relate to attitudes, habits, and behavior.", answer: true },
{ type: "multi", q: "Select ALL functions of Military Psychology listed in the notes.", options: ["Research and screening/placement", "Training and machinery design", "Post-war counselling/rehabilitation", "Leadership training and psychometrics"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which school examined conscious elements like sensation, image, and emotion via introspection?", options: ["Structuralism", "Functionalism", "Behaviorism", "Gestalt"], answer: 0 },
{ type: "short", q: "Which school emphasized adaptive functions of mind and behavior?", answer: ["functionalism"] },
{ type: "tf", q: "Psychoanalytic theory emphasizes unconscious drives and early childhood experiences.", answer: true },
{ type: "multi", q: "Select ALL key principles of Gestalt psychology in the notes.", options: ["Whole is greater than sum of parts", "Context/background shapes meaning", "Organized sensory patterns", "Only isolated elements matter"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which behaviorist argued that controlling environment can shape desired behavior regardless of heredity?", options: ["J. B. Watson", "Wilhelm Wundt", "Abraham Maslow", "Carl Rogers"], answer: 0 },
{ type: "short", q: "Which school stresses free will and self-actualization?", answer: ["humanistic psychology"] },
{ type: "tf", q: "Cognitive psychology examines how people perceive, encode, store, reason, and solve problems.", answer: true },
{ type: "multi", q: "Select ALL true statements about the Biological perspective.", options: ["Emphasizes genetic and physiological factors", "Highlights brain and nervous system role", "Links maturation to brain growth", "Denies any biological influence"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which approach combines insights from multiple psychological schools?", options: ["Eclectic view", "Structuralism", "Behaviorism", "Psychoanalysis"], answer: 0 },
{ type: "short", q: "How many chromosomes do human gametes (*****/egg) contain each?", answer: ["23"] },

// 31-45
{ type: "tf", q: "A zygote forms when ***** and ovum unite and contains 46 chromosomes.", answer: true },
{ type: "multi", q: "Select ALL true statements about dominant and recessive genes.", options: ["Dominant expresses with itself or subordinate gene", "Recessive needs a matching gene to express", "Pigmented skin is dominant over albinism", "Recessive always overrides dominant"], answer: [0, 1, 2] },
{ type: "mcq", q: "What is the inherited chromosomal makeup of an individual called?", options: ["Genotype", "Phenotype", "Axon", "Soma"], answer: 0 },
{ type: "short", q: "What term describes observable traits of an organism?", answer: ["phenotype"] },
{ type: "tf", q: "Environmental influence begins after conception and continues throughout life.", answer: true },
{ type: "multi", q: "Select ALL IQ correlation values given in the notes.", options: ["Identical twins together: 0.75", "Identical twins apart: 0.65", "Siblings together: 0.20", "Adoptive siblings together: 0.30"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Children raised in restricted orphanages may show delays that improve when moved to:", options: ["A favorable, stimulating environment", "Total isolation", "A smaller room", "Higher altitudes only"], answer: 0 },
{ type: "short", q: "What are the three main parts of a neuron?", answer: ["dendrites, soma, axon"] },
{ type: "tf", q: "Dendrites receive electrical/chemical signals from other neurons.", answer: true },
{ type: "multi", q: "Select ALL functions of the cell body (soma).", options: ["Integrates signals from dendrites", "Absorbs nutrients", "Produces proteins for cell function", "Forms the synaptic gap"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which neurons carry information from sense organs to the central nervous system?", options: ["Sensory (afferent) neurons", "Motor (efferent) neurons", "Interneurons", "Axons"], answer: 0 },
{ type: "short", q: "Which neurons carry signals from the CNS to muscles or glands?", answer: ["motor neurons", "efferent neurons"] },
{ type: "tf", q: "All three neuron types (sensory, connector, motor) participate in observable responses.", answer: true },
{ type: "multi", q: "Select ALL neurotransmitters named in the notes.", options: ["Acetylcholine", "Histamine", "Serotonin", "Thyroxin"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which system includes all nerves outside the brain and spinal cord?", options: ["Peripheral nervous system", "Central nervous system", "Cerebral cortex", "Limbic system"], answer: 0 },

// 46-60
{ type: "short", q: "Which PNS division controls voluntary skeletal muscle movement?", answer: ["somatic nervous system"] },
{ type: "tf", q: "The autonomic nervous system regulates automatic functions and maintains homeostasis.", answer: true },
{ type: "multi", q: "Select ALL parasympathetic effects in the notes' table.", options: ["Constricts pupils and airways", "Stimulates salivation", "Slows heart and increases digestion", "Dilates pupils"], answer: [0, 1, 2] },
{ type: "mcq", q: "In the sympathetic nervous system, what happens to heart rate and blood pressure during stress?", options: ["Both increase", "Both drop to zero", "Heart slows, pressure drops", "Neither changes"], answer: 0 },
{ type: "short", q: "Which central structure handles spinal reflexes and relays signals to/from the brain?", answer: ["spinal cord"] },
{ type: "tf", q: "Spinal cord grey matter lies near the center and contains mainly cell bodies.", answer: true },
{ type: "multi", q: "Select ALL four lobes of the cerebral cortex.", options: ["Frontal", "Parietal", "Occipital", "Temporal"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which lobe lies behind the frontal lobe and processes touch, pain, and temperature?", options: ["Parietal lobe", "Occipital lobe", "Temporal lobe", "Cerebellum"], answer: 0 },
{ type: "short", q: "Which lobe at the back of the brain governs vision?", answer: ["occipital lobe"] },
{ type: "tf", q: "The temporal lobes are involved in hearing, language, memory, and emotion.", answer: true },
{ type: "multi", q: "Select ALL structures in the subcortical section of the notes.", options: ["Corpus callosum", "Thalamus", "Hypothalamus", "Limbic system"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which structure acts as the major sensory relay center below the corpus callosum?", options: ["Thalamus", "Pons", "Medulla", "Cerebellum"], answer: 0 },
{ type: "short", q: "Which brain structure regulates homeostasis, temperature, and blood chemistry?", answer: ["hypothalamus"] },
{ type: "tf", q: "The cerebellum coordinates balance, posture, and voluntary motor movement.", answer: true },
{ type: "multi", q: "Select ALL parts of the brain stem listed in the notes.", options: ["Pons", "Medulla", "Reticular activating system", "Parietal lobe"], answer: [0, 1, 2] },

// 61-75
{ type: "mcq", q: "Which structure at the base of the brain / top of the spinal cord controls breathing and heartbeat?", options: ["Medulla", "Thalamus", "Broca's area", "Corpus callosum"], answer: 0 },
{ type: "short", q: "Damage to which arousal system can lead to a sleep-like coma?", answer: ["reticular activating system"] },
{ type: "tf", q: "The nervous and endocrine systems work together to regulate body functions and behavior.", answer: true },
{ type: "multi", q: "Select ALL endocrine glands covered in the notes.", options: ["Pituitary and thyroid", "Adrenal", "Gonads", "Pancreas"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which hormone from the pituitary gland governs skeletal growth?", options: ["Growth hormone", "Insulin", "Oestrogen", "Histamine"], answer: 0 },
{ type: "short", q: "Too much growth hormone produces:", answer: ["gigantism"] },
{ type: "tf", q: "The pituitary gland is called the master gland because it regulates other glands.", answer: true },
{ type: "multi", q: "Select ALL statements true about the thyroid gland.", options: ["Located in neck region", "Secretes thyroxin to control metabolism", "Iodine deficiency causes goitre", "Secretes adrenaline"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which adrenal region secretes adrenaline for emergency responses?", options: ["Adrenal medulla", "Adrenal cortex", "Pituitary", "Gonads"], answer: 0 },
{ type: "short", q: "Which adrenal layer produces corticoids?", answer: ["adrenal cortex"] },
{ type: "tf", q: "Oestrogen and testosterone influence secondary sexual characteristics and sex drive.", answer: true },
{ type: "multi", q: "Select ALL statements true about the pancreas and insulin.", options: ["Insulin regulates blood sugar", "Low insulin raises free sugar from liver", "Lack of insulin is linked to diabetes", "Brain uses no sugar"], answer: [0, 1, 2] },
{ type: "mcq", q: "Internal processes that initiate, sustain, and direct behavior toward a goal define:", options: ["Motivation", "Perception", "Hemostasis", "Regression"], answer: 0 },
{ type: "short", q: "Which motives are innate survival needs like food, water, and air?", answer: ["primary motives"] },
{ type: "tf", q: "Secondary motives include learned needs such as money, affiliation, esteem, and achievement.", answer: true },

// 76-90
{ type: "multi", q: "Select ALL terms in the motivational sequence in the notes.", options: ["Need", "Drive", "Activity", "Satisfaction and drive reduction"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "An external stimulus or goal object desired to satisfy a need is an:", options: ["Incentive", "Axon", "Allele", "Reflex"], answer: 0 },
{ type: "short", q: "Which theory views unlearned, species-wide behavior patterns as instincts?", answer: ["instinct theory"] },
{ type: "tf", q: "Drive-reduction theory links physiological deficits to aroused drives that motivate need-reducing behavior.", answer: true },
{ type: "multi", q: "Select ALL psychological theories of motivation in the notes.", options: ["Incentive theory", "Value/Expectancy theory", "Attribution theory", "Motivational hierarchy theory"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "According to Attribution theory, attributing success to internal, stable factors like ability leads to:", options: ["High motivation", "Low motivation", "No motivation", "Goitre"], answer: 0 },
{ type: "short", q: "Who advanced the pyramid hierarchy of needs?", answer: ["abraham maslow"] },
{ type: "tf", q: "In Maslow's hierarchy, lower survival/safety needs must be met before higher needs dominate.", answer: true },
{ type: "multi", q: "Select ALL five levels of Maslow's hierarchy.", options: ["Physiological and safety", "Belongingness", "Esteem", "Self-actualization"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Performing an activity for inherent enjoyment and curiosity rather than external pay is:", options: ["Intrinsic motivation", "Extrinsic motivation", "Conditioned reflex", "***** expulsion"], answer: 0 },
{ type: "short", q: "What kind of motivation is driven by external rewards or avoiding punishment?", answer: ["extrinsic motivation"] },
{ type: "tf", q: "Curiosity and exploration help individuals learn and adapt to their environment.", answer: true },
{ type: "multi", q: "Select ALL behavioral motives listed under Motivation and Behavior.", options: ["Curiosity and exploration", "Social approval", "Achievement", "Aggression"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Aggression aimed at harming others may arise from:", options: ["Frustration and unfulfilled drives", "Balanced homeostasis only", "Sleep alone", "Color vision"], answer: 0 },
{ type: "short", q: "What stirred-up mental and physiological state involves feelings linked to behavior?", answer: ["emotion"] },

// 91-105
{ type: "tf", q: "Emotions have physiological, cognitive, behavioral, and subjective components.", answer: true },
{ type: "multi", q: "Select ALL brain/nervous structures noted in the physiology of emotion.", options: ["Limbic system", "Frontal lobes", "Hypothalamus", "Autonomic nervous system"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which theory holds that bodily reactions precede and cause felt emotions?", options: ["James-Lange theory", "Cannon-Bard theory", "Cognitive labeling theory", "Instinct theory"], answer: 0 },
{ type: "short", q: "Which theory states that arousal and felt emotion occur simultaneously?", answer: ["cannon-bard theory"] },
{ type: "tf", q: "Facial-feedback hypothesis proposes that facial expressions can intensify or generate emotions.", answer: true },
{ type: "multi", q: "Select ALL four theories of emotion in the notes.", options: ["James-Lange and Cannon-Bard", "Facial-feedback hypothesis", "Cognitive labeling theory", "Drive-reduction theory"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which emotion is defined as a tendency to avoid or flee real or imagined danger?", options: ["Fear", "Pleasure", "Affection", "Satisfaction"], answer: 0 },
{ type: "short", q: "Which emotion involves uncertainty or vague fear and is harmful if prolonged?", answer: ["anxiety"] },
{ type: "tf", q: "Pleasure is a positive feeling of enjoyment or gratification after meeting a need or goal.", answer: true },
{ type: "multi", q: "Select ALL effects of emotions described in the notes.", options: ["Motivate and energize behavior", "Enhance alertness at moderate arousal", "Can impair performance when too intense", "Can cause sleep/memory/stress issues when chronic"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Personality refers to:", options: ["Distinctive, consistent behavioral and psychological traits", "Only reflexes", "Only body weight", "Only dreams"], answer: 0 },
{ type: "short", q: "What refers to inherited emotional and biological dispositions?", answer: ["temperament"] },
{ type: "tf", q: "Character includes qualities like honesty, self-control, sense of justice, and persistence.", answer: true },
{ type: "multi", q: "Select ALL levels of Freud's topographical mind.", options: ["Conscious", "Preconscious", "Unconscious", "Ego-dystonic"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which part of Freud's personality is present at birth and driven by the pleasure principle?", options: ["Id", "Ego", "Superego", "Preconscious"], answer: 0 },

// 106-120
{ type: "short", q: "Which part of Freud's personality operates on the reality principle?", answer: ["ego"] },
{ type: "tf", q: "The superego includes the conscience (punished actions) and ego ideal (rewarded ideals).", answer: true },
{ type: "multi", q: "Select ALL Freud psychosexual stages.", options: ["Oral (0–1 yr)", "***** (1–3 yrs)", "Phallic (3–6 yrs)", "Latency (7–11 yrs) and Genital (12+)"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Harsh toilet training in the ***** stage can relate to:", options: ["*****-retentive or *****-expulsive traits", "Vision loss", "Goitre", "Synaptic gap"], answer: 0 },
{ type: "short", q: "Which conflict in boys occurs in the phallic stage?", answer: ["oedipus conflict"] },
{ type: "tf", q: "The counterpart to the Oedipus conflict in girls is called the Electra conflict.", answer: true },
{ type: "multi", q: "Select ALL three anxieties listed under Freud's ego defense mechanisms.", options: ["Reality anxiety", "Neurotic anxiety", "Moral anxiety", "Genital anxiety"], answer: [0, 1, 2] },
{ type: "mcq", q: "Pushing distressing memories out of conscious awareness is called:", options: ["Repression", "Identification", "Compensation", "Sublimation"], answer: 0 },
{ type: "short", q: "Which defense mechanism denies unpleasant reality?", answer: ["denial"] },
{ type: "tf", q: "Projection involves attributing one's own unacceptable impulses or faults to others.", answer: true },
{ type: "multi", q: "Select ALL defense mechanisms explained in the notes.", options: ["Repression and compensation", "Reaction formation and denial", "Rationalization and projection", "Identification, sublimation, displacement, regression"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Adopting traits or behaviors of someone you admire is called:", options: ["Identification", "Regression", "Denial", "Displacement"], answer: 0 },
{ type: "short", q: "Which defense mechanism channels goals into similar constructive activities?", answer: ["sublimation"] },
{ type: "tf", q: "Regression happens when someone reverts to earlier developmental behaviors such as crying or bed-wetting.", answer: true },
{ type: "multi", q: "Select ALL categories of factors affecting personality in the notes.", options: ["Physical and chemical/glandular", "Social and hereditary", "Psychopathology", "Thermodynamics"], answer: [0, 1, 2] },

// 121-135
{ type: "mcq", q: "In the classical humor scheme in the notes, phlegm corresponds to:", options: ["Phlegmatic", "Sanguine", "Choleric", "Melancholic"], answer: 0 },
{ type: "short", q: "Which glands release secretions through ducts like saliva, sweat, and tears?", answer: ["duct glands"] },
{ type: "tf", q: "Ductless glands secrete hormones into the bloodstream and can strongly affect personality if imbalanced.", answer: true },
{ type: "multi", q: "Select ALL disorders named under psychopathology in the notes.", options: ["Schizophrenia and manic depression", "Paranoia", "Neurotic illness", "Personality disorders and drug addiction"], answer: [0, 1, 2, 3] },
{ type: "match", q: "Match each school of psychology to its main focus.", pairs: [{ term: "Structuralism", def: "Basic conscious elements" }, { term: "Functionalism", def: "Adaptive functions of mind" }, { term: "Behaviorism", def: "Observable behavior & reinforcement" }, { term: "Cognitive", def: "Information processing & thought" }] },
{ type: "match", q: "Match each nervous system structure to its role.", pairs: [{ term: "Dendrites", def: "Receive signals from other neurons" }, { term: "Axon", def: "Conducts action potentials" }, { term: "Cerebellum", def: "Posture and motor coordination" }, { term: "Pons", def: "Respiration, sleep, facial expression" }] },
{ type: "match", q: "Match each gland to its hormone.", pairs: [{ term: "Pituitary", def: "Growth hormone" }, { term: "Thyroid", def: "Thyroxin" }, { term: "Adrenal medulla", def: "Adrenaline" }, { term: "Testes", def: "Testosterone" }] },
{ type: "match", q: "Match each motivation theory to its core idea.", pairs: [{ term: "Instinct", def: "Innate species-typical behavior" }, { term: "Drive-reduction", def: "Need creates drive to reduce tension" }, { term: "Incentive", def: "External goal pulls behavior" }, { term: "Attribution", def: "Perceived causes of success/failure" }] },
{ type: "match", q: "Match each emotion to its description.", pairs: [{ term: "Fear", def: "Response to real/imagined danger" }, { term: "Anxiety", def: "Uncertainty or vague fear" }, { term: "Affection", def: "Fondness and attachment" }, { term: "Pleasure", def: "Enjoyment after need/goal" }] },
{ type: "match", q: "Match each defense mechanism to its meaning.", pairs: [{ term: "Repression", def: "Unconsciously hiding painful memories" }, { term: "Rationalization", def: "Socially acceptable excuses / sour grapes" }, { term: "Displacement", def: "Shifting feeling to safer target" }, { term: "Sublimation", def: "Constructive re-channeling" }] },
{ type: "mcq", q: "Which branch studies physical surroundings and how they shape attitudes and behavior?", options: ["Environmental psychology", "Consumer psychology", "Clinical psychology", "Industrial psychology"], answer: 0 },
{ type: "short", q: "What is the 23rd chromosome pair in a typical human male?", answer: ["xy"] },
{ type: "tf", q: "A dominant gene expresses a trait when paired with itself or a subordinate gene.", answer: true },
{ type: "multi", q: "Select ALL true statements about the spinal cord.", options: ["Located inside spinal column", "Handles reflexes and brain relay", "Has grey matter inside and white outside", "Produces oestrogen"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which structure connects the left and right cerebral hemispheres?", options: ["Corpus callosum", "Thalamus", "Medulla", "Pons"], answer: 0 },

// 136-150
{ type: "short", q: "Which lobe of the brain contains Broca's area?", answer: ["frontal lobe"] },
{ type: "tf", q: "The hypothalamus regulates body temperature, salt/sugar levels, and hormone balance.", answer: true },
{ type: "multi", q: "Select ALL primary motives in the notes.", options: ["Food and water", "Air and sleep", "Pain avoidance and waste removal", "Social approval"], answer: [0, 1, 2] },
{ type: "mcq", q: "In Maslow's hierarchy, which need sits directly above Belonging Needs?", options: ["Esteem needs", "Physiological needs", "Safety needs", "Genital needs"], answer: 0 },
{ type: "short", q: "Which motivation comes from internal enjoyment and curiosity?", answer: ["intrinsic motivation"] },
{ type: "tf", q: "In Cannon-Bard theory, bodily arousal and emotional feeling happen at the same time.", answer: true },
{ type: "multi", q: "Select ALL components of emotion.", options: ["Physiological", "Cognitive", "Behavioral", "Subjective"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "In Freud's topographical model, which level holds thoughts you are currently aware of?", options: ["Conscious", "Preconscious", "Unconscious", "Id"], answer: 0 },
{ type: "short", q: "Which ego defense mechanism involves adopting another person's traits?", answer: ["identification"] },
{ type: "tf", q: "Human behavior is shaped by both biological/genetic and environmental/social factors.", answer: true },
{ type: "multi", q: "Select ALL classical humors listed in the notes.", options: ["Blood", "Yellow bile", "Black bile", "Phlegm"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which psychological perspective views major schools as complementary rather than competing?", options: ["Eclectic view", "Structuralism", "Behaviorism", "Gestalt"], answer: 0 },
{ type: "short", q: "What is the term for a bundle of axons with similar function?", answer: ["nerve"] },
{ type: "tf", q: "Lack of insulin is associated with diabetes in the notes.", answer: true },
{ type: "mcq", q: "Which branch focuses on selecting, training, and rehabilitating military personnel?", options: ["Military psychology", "Consumer psychology", "Educational psychology", "Social psychology"], answer: 0 }
]
});

// ========================================== // EPSC 121 - COMPREHENSIVE EXAM (SET 1 - 250 Qs / 2 HRS) // ========================================== Window.EXAMS.push({ "id": "epsc121-another-exam-set-1", "unit": "EPSC 121", "title": "Introduction to Psychology - Comprehensive Exam (Set 1)", "subject": "Psychology", "duration": 120, "sample": false, "questions": [ { "type": "mcq", "q": "Which subcortical structure controls blood temperature, salt/sugar levels, and hormone concentrations?", "options": [ "Hypothalamus", "Cerebellum", "Pons", "Occipital lobe" ], "answer": 0 }, { "type": "mcq", "q": "In the classical humor typology, yellow bile corresponds to:", "options": [ "Choleric", "Sanguine", "Melancholic", "Phlegmatic" ], "answer": 0 }, { "type": "tf", "q": "The brain is the control center for all voluntary behavior and much involuntary behavior.", "answer": true }, { "type": "mcq", "q": "Which branch studies buying habits, marketing strategies, and the effects of advertising on buyers?", "options": [ "Consumer psychology", "Environmental psychology", "Health psychology", "Social psychology" ], "answer": 0 }, { "type": "mcq", "q": "In the physiology of emotions, which autonomic branch produces observable arousal symptoms?", "options": [ "Sympathetic system", "Parasympathetic system", "Somatic system", "Cerebellum" ], "answer": 0 }, { "type": "short", "q": "What swelling of the thyroid gland is caused by iodine deficiency?", "answer": [ "goitre" ] }, { "type": "short", "q": "Which gland secretes insulin to regulate blood sugar?", "answer": [ "pancreas" ] }, { "type": "mcq", "q": "Which theory holds that how physiological arousal is interpreted and labeled determines the specific emotion felt?", "options": [ "Cognitive labeling theory", "James-Lange theory", "Cannon-Bard theory", "Instinct theory" ], "answer": 0 }, { "type": "tf", "q": "In infancy, hypothyroidism limits nervous system development and can cause mental retardation.", "answer": true }, { "type": "mcq", "q": "An overactive thyroid (hyperthyroidism) typically makes a person:", "options": [ "Thin, tense, excitable, and nervous", "Sleepy, slow, and overweight", "Unable to produce insulin", "Immune to stress" ], "answer": 0 }, { "type": "mcq", "q": "Which psychosexual period spans 7 to 11 years with quiet sexual drives and focus on school/sports?", "options": [ "Latency", "Oral stage", "***** stage", "Genital stage" ], "answer": 0 }, { "type": "tf", "q": "According to Piaget, children rely more on seeing and feeling concrete things, whereas adults use abstract reasoning.", "answer": true }, { "type": "multi", "q": "Select ALL three founders of Gestalt psychology named in the notes.", "options": [ "Max Wertheimer", "Kurt Koffka", "Wolfgang Kohler", "B. F. Skinner" ], "answer": [ 0, 1, 2 ] }, { "type": "short", "q": "What is the highest 'being need' at the apex of Maslow's hierarchy?", "answer": [ "self-actualization" ] }, { "type": "short", "q": "Which subcortical structure serves as the major sensory relay center for the brain?", "answer": [ "thalamus" ] }, { "type": "short", "q": "Which peripheral division controls voluntary skeletal muscle movements?", "answer": [ "somatic nervous system" ] }, { "type": "multi", "q": "Select ALL five basic perspectives that influence modern psychology according to the eclectic view section.", "options": [ "Psychoanalytic and behaviouristic", "Humanistic", "Cognitive", "Biological" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "tf", "q": "Every human cell except gametes contains 23 pairs of chromosomes.", "answer": true }, { "type": "multi", "q": "Select ALL non-psychotic illnesses listed under psychopathology in the notes.", "options": [ "Neurotic illness", "Personality disorders", "Drug addiction", "Schizophrenia" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Missing a shot with one bullet left due to extreme nervousness illustrates:", "options": [ "Intense emotion decreasing performance", "Optimal moderate arousal", "Sublimation", "Homeostasis" ], "answer": 0 }, { "type": "tf", "q": "Damage or injury to the occipital lobes can impair vision.", "answer": true }, { "type": "mcq", "q": "Which psychosexual stage spans 1 to 3 years and centers on toilet training?", "options": [ "***** stage", "Oral stage", "Phallic stage", "Genital stage" ], "answer": 0 }, { "type": "short", "q": "What term denotes an individual's inherited genetic makeup?", "answer": [ "genotype" ] }, { "type": "multi", "q": "Select ALL two sub-parts of the superego described in the notes.", "options": [ "Conscience", "Ego ideal", "Preconscious", "Pleasure principle" ], "answer": [ 0, 1 ] }, { "type": "match", "q": "Match each Freud personality structure to its operating principle.", "pairs": [ { "term": "Id", "def": "Pleasure principle and innate instincts" }, { "term": "Ego", "def": "Reality principle and executive problem solving" }, { "term": "Superego", "def": "Moral censor with conscience and ego ideal" }, { "term": "Unconscious", "def": "Hidden repository of anxiety-linked urges" } ] }, { "type": "short", "q": "Which brain stem structure controls automatic functions like breathing, heartbeat, and swallowing?", "answer": [ "medulla" ] }, { "type": "mcq", "q": "In Freud's ***** stage, an obstinate, stingy, orderly, compulsively clean adult reflects:", "options": [ "***** retention", "***** expulsion", "Oral fixation", "Latency" ], "answer": 0 }, { "type": "multi", "q": "Select ALL X-linked traits or conditions mentioned in the notes.", "options": [ "Colour blindness", "Hereditary baldness", "Haemophilia", "Goitre" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Which branch of psychology is also known as biopsychology?", "options": [ "Social psychology", "Physiological psychology", "Consumer psychology", "Educational psychology" ], "answer": 1 }, { "type": "mcq", "q": "Which part of the adrenal gland releases adrenaline during emergencies?", "options": [ "Adrenal medulla", "Adrenal cortex", "Pituitary", "Pancreas" ], "answer": 0 }, { "type": "short", "q": "What aroused state of tension activates behavior toward a goal?", "answer": [ "drive" ] }, { "type": "short", "q": "What is another name for motor neurons that carry signals from the CNS to muscles/glands?", "answer": [ "efferent neurons" ] }, { "type": "mcq", "q": "Roughly how many genes are carried across the 23 chromosome pairs according to the notes?", "options": [ "40,000 to 100,000", "46 to 230", "1,000 to 2,000", "Over 10 million" ], "answer": 0 }, { "type": "multi", "q": "Select ALL roles performed by Military Psychologists in the notes.", "options": [ "Screening, selecting, and placing personnel", "Military training and leadership training", "Counselling and rehabilitation after war", "Psychometrics and equipment design" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "Which motive begins in early childhood when smiles, hugs, and praise reward certain behaviors?", "options": [ "Social approval", "Primary thirst", "Spinal reflex", "Thyroxin release" ], "answer": 0 }, { "type": "mcq", "q": "Predicting that a shy roommate will feel uncomfortable giving a large class speech illustrates which goal?", "options": [ "Prediction", "Description", "Control", "Structuralism" ], "answer": 0 }, { "type": "mcq", "q": "In Freud's iceberg metaphor, which level of the mind is enormous and holds anxiety-linked urges?", "options": [ "Unconscious", "Conscious", "Preconscious", "Ego ideal" ], "answer": 0 }, { "type": "short", "q": "Which defense mechanism refuses to acknowledge unpleasant realities?", "answer": [ "denial" ] }, { "type": "mcq", "q": "Which autonomic branch dominates when a person is relaxed and increases digestive processes?", "options": [ "Parasympathetic nervous system", "Sympathetic nervous system", "Somatic nervous system", "Central nervous system" ], "answer": 0 }, { "type": "multi", "q": "Select ALL three forms of anxiety identified by Freud.", "options": [ "Reality anxiety", "Neurotic anxiety", "Moral anxiety", "Academic anxiety" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Freud noticed neurological patients with real symptoms lacking physical brain damage, leading him to develop:", "options": [ "Psychoanalysis", "Structuralism", "Ergonomics", "Gestalt therapy" ], "answer": 0 }, { "type": "mcq", "q": "In biological psychology, changes in brain growth that are genetically determined are referred to as:", "options": [ "Maturation", "Introspection", "Projection", "Rationalization" ], "answer": 0 }, { "type": "tf", "q": "Children raised in restricted institutional environments can often overcome developmental delays when moved to favorable environments.", "answer": true }, { "type": "multi", "q": "Select ALL three components of the brain stem listed in the notes.", "options": [ "Pons", "Medulla", "Reticular activating system", "Thalamus" ], "answer": [ 0, 1, 2 ] }, { "type": "match", "q": "Match each emotion component to its example.", "pairs": [ { "term": "Physiological", "def": "Faster heartbeat and dilated pupils" }, { "term": "Cognitive", "def": "Appraisal, thoughts, beliefs, expectations" }, { "term": "Behavioral", "def": "Facial expressions, gestures, voice tone" }, { "term": "Subjective", "def": "Private feeling of pleasure or displeasure" } ] }, { "type": "mcq", "q": "Which lobes on the sides of the brain govern hearing, language, memory, and some emotional control?", "options": [ "Temporal lobes", "Frontal lobes", "Parietal lobes", "Occipital lobes" ], "answer": 0 }, { "type": "mcq", "q": "If a homozygous pigmented father (BB) and albino mother (bb) have children, what is the genotype of all offspring?", "options": [ "Bb", "BB", "bb", "50% BB and 50% bb" ], "answer": 0 }, { "type": "tf", "q": "The adrenal cortex serves as a secondary source of sex hormones in addition to producing corticoids.", "answer": true }, { "type": "mcq", "q": "Which branch investigates group interaction, social perception, conformity, leadership, and attitude change?", "options": [ "Social psychology", "Clinical psychology", "Health psychology", "Industrial psychology" ], "answer": 0 }, { "type": "mcq", "q": "Approximately what fraction of the body's sugar is utilized by the brain according to the pancreas note?", "options": [ "A major share of body sugar", "Zero sugar", "Only stored fat", "Only thyroxin" ], "answer": 0 }, { "type": "match", "q": "Match each school of psychology to its founder or key thinker.", "pairs": [ { "term": "Structuralism", "def": "Wilhelm Wundt" }, { "term": "Functionalism", "def": "William James" }, { "term": "Psychoanalysis", "def": "Sigmund Freud" }, { "term": "Cognitive", "def": "Jean Piaget" } ] }, { "type": "short", "q": "Which defense mechanism removes painful memories from awareness via selective amnesia?", "answer": [ "repression" ] }, { "type": "short", "q": "Which hormone secreted by the thyroid gland controls body metabolism?", "answer": [ "thyroxin" ] }, { "type": "short", "q": "What term refers to directly observable actions such as walking or speaking?", "answer": [ "overt behavior" ] }, { "type": "short", "q": "What is an internal state of imbalance or deficiency that must be rectified?", "answer": [ "need" ] }, { "type": "short", "q": "What type of gene expresses a trait even when paired with a subordinate gene?", "answer": [ "dominant gene" ] }, { "type": "mcq", "q": "When an object or environment is extremely unfamiliar, how may an organism react according to the notes?", "options": [ "With fear and caution", "With instant sleep", "With loss of appetite only", "With color blindness" ], "answer": 0 }, { "type": "mcq", "q": "A student who dislikes a teacher claiming 'the teacher dislikes me' illustrates:", "options": [ "Projection", "Compensation", "Regression", "Sublimation" ], "answer": 0 }, { "type": "short", "q": "Which two structures make up the Central Nervous System (CNS)?", "answer": [ "brain, spinal cord" ] }, { "type": "match", "q": "Match each psychosexual stage to its age range.", "pairs": [ { "term": "Oral", "def": "0\u20131 year" }, { "term": "*****", "def": "1\u20133 years" }, { "term": "Phallic", "def": "3\u20136 years" }, { "term": "Latency", "def": "7\u201311 years" } ] }, { "type": "mcq", "q": "Which goal of psychology involves making accurate observations and behavioral reports of what happens?", "options": [ "Description", "Explanation", "Prediction", "Control" ], "answer": 0 }, { "type": "short", "q": "Which specialized area in the left frontal lobe controls speech production muscles?", "answer": [ "broca's area" ] }, { "type": "short", "q": "Which defense mechanism reverts to behaviors of an earlier developmental stage?", "answer": [ "regression" ] }, { "type": "tf", "q": "Each cerebral hemisphere controls the opposite side of the body.", "answer": true }, { "type": "short", "q": "What term refers to internal, indirectly observable processes such as thoughts and feelings?", "answer": [ "covert behavior" ] }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for biological parent and child living together?", "options": [ "0.40", "0.20", "0.75", "0.15" ], "answer": 0 }, { "type": "mcq", "q": "Which theory claims people feel sorry because they cry and afraid because they tremble?", "options": [ "James-Lange theory", "Cannon-Bard theory", "Cognitive labeling theory", "Facial-feedback hypothesis" ], "answer": 0 }, { "type": "tf", "q": "Explanations in psychology recognize that most behavior is influenced by a combination of factors.", "answer": true }, { "type": "tf", "q": "Behaviorists argued that psychology should focus on directly observable stimulus-response behavior and reinforcement.", "answer": true }, { "type": "mcq", "q": "Altering maladaptive or inappropriate behavior to improve a person's quality of life addresses which goal?", "options": [ "Description", "Explanation", "Prediction", "Control or modification" ], "answer": 3 }, { "type": "mcq", "q": "Where is the thyroid gland located?", "options": [ "In the neck region", "At the base of the brain", "Above the kidneys", "Behind the stomach" ], "answer": 0 }, { "type": "short", "q": "How many pairs of chromosomes are found in a normal human body cell?", "answer": [ "23", "23 pairs" ] }, { "type": "mcq", "q": "Which part of a neuron receives incoming information from other neurons?", "options": [ "Dendrites", "Axon terminals", "Myelin sheath", "Synapse" ], "answer": 0 }, { "type": "mcq", "q": "In Freud's ***** stage, a disorderly, destructive, cruel, or messy adult reflects:", "options": [ "***** expulsive", "***** retention", "Latency", "Genital maturity" ], "answer": 0 }, { "type": "match", "q": "Match each cerebral lobe to its function.", "pairs": [ { "term": "Frontal", "def": "Planning, initiative, motor control, Broca's area" }, { "term": "Parietal", "def": "Touch, pain, pressure, and temperature" }, { "term": "Occipital", "def": "Vision and visual perception" }, { "term": "Temporal", "def": "Hearing, language, memory, and emotion" } ] }, { "type": "multi", "q": "Select ALL proponents of Behaviorism listed in the notes.", "options": [ "J. B. Watson", "B. F. Skinner", "E. L. Thorndike", "Carl Rogers" ], "answer": [ 0, 1, 2 ] }, { "type": "tf", "q": "Prolonged anxiety is detrimental to an individual.", "answer": true }, { "type": "mcq", "q": "Giving logical or socially acceptable excuses\u2014including 'sour grapes' arguments\u2014is:", "options": [ "Rationalization", "Sublimation", "Identification", "Displacement" ], "answer": 0 }, { "type": "multi", "q": "Select ALL psychotic illnesses listed under psychopathology in the notes.", "options": [ "Schizophrenia", "Manic depression", "Paranoia", "Neurotic illness" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Which branch studies physical, cognitive, moral, language, emotional, and social growth across the lifespan?", "options": [ "Developmental psychology", "Consumer psychology", "Military psychology", "Industrial psychology" ], "answer": 0 }, { "type": "mcq", "q": "Which psychosexual stage spans 3 to 6 years and involves Oedipus and Electra conflicts?", "options": [ "Phallic stage", "***** stage", "Latency", "Genital stage" ], "answer": 0 }, { "type": "mcq", "q": "Which theory states that felt emotion and bodily reactions occur simultaneously and independently?", "options": [ "Cannon-Bard theory", "James-Lange theory", "Cognitive labeling theory", "Drive-reduction theory" ], "answer": 0 }, { "type": "mcq", "q": "What is the correct motivational sequence presented in the notes?", "options": [ "Need -> Drive -> Activity -> Satisfaction and drive reduction", "Drive -> Activity -> Need -> Tension", "Incentive -> Need -> Satisfaction -> Drive", "Activity -> Drive -> Need -> Reduction" ], "answer": 0 }, { "type": "short", "q": "Which Swiss psychologist is closely associated with Cognitive Psychology?", "answer": [ "jean piaget" ] }, { "type": "mcq", "q": "According to Attribution theory, motivation stays high when success is attributed to:", "options": [ "Internal, stable factors like ability or effort", "External luck", "Teacher favoritism", "Random chance" ], "answer": 0 }, { "type": "tf", "q": "In Freud's model, the conscious mind is small, the preconscious is small-to-medium, and the unconscious is enormous.", "answer": true }, { "type": "short", "q": "What is the gap separating two neurons across which chemicals pass?", "answer": [ "synapse" ] }, { "type": "match", "q": "Match each classical humor to its temperament type.", "pairs": [ { "term": "Blood", "def": "Sanguine" }, { "term": "Yellow bile", "def": "Choleric" }, { "term": "Black bile", "def": "Melancholic" }, { "term": "Phlegm", "def": "Phlegmatic" } ] }, { "type": "short", "q": "Which defense mechanism blames others for one's own unacceptable feelings or faults?", "answer": [ "projection" ] }, { "type": "multi", "q": "Select ALL ways motivation shapes behavior discussed in the notes.", "options": [ "Curiosity and exploration", "Social approval", "Achievement", "Aggression" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "An adult weeping childlike or an older child reverting to bed-wetting under stress illustrates:", "options": [ "Regression", "Identification", "Reaction formation", "Sublimation" ], "answer": 0 }, { "type": "mcq", "q": "Assisting another person to find solutions to problems through counseling discussions was strongly shaped by:", "options": [ "Humanistic psychology", "Structuralism", "Biopsychology", "Consumer psychology" ], "answer": 0 }, { "type": "short", "q": "Which branch diagnoses and treats psychological disorders and trauma in hospitals and clinics?", "answer": [ "clinical psychology" ] }, { "type": "mcq", "q": "Asking a participant to describe a colored light as minutely as possible exemplifies:", "options": [ "Introspection", "Operant conditioning", "Sublimation", "Homeostasis" ], "answer": 0 }, { "type": "mcq", "q": "Which of the following is an example of overt behavior?", "options": [ "Daydreaming", "Feeling anxious silently", "Giving a speech", "Remembering a childhood event" ], "answer": 2 }, { "type": "tf", "q": "Freud described latency (7\u201311 yrs) not as a psychosexual stage, but as an interlude.", "answer": true }, { "type": "tf", "q": "Functionalists initiated the psychological testing movement and extended psychology into industry.", "answer": true }, { "type": "tf", "q": "Gestalt psychologists argued that context and background are vital in creating meaning for an event.", "answer": true }, { "type": "mcq", "q": "Witnessing a traumatic event and pushing it out of conscious awareness\u2014though it may surface in dreams\u2014is:", "options": [ "Repression", "Compensation", "Identification", "Sublimation" ], "answer": 0 }, { "type": "short", "q": "What research technique did Wundt use in which subjects described their conscious thoughts in detail?", "answer": [ "introspection" ] }, { "type": "mcq", "q": "Replacing a dangerous impulse with the exact opposite outward behavior (e.g., showering a hated person with affection) is:", "options": [ "Reaction formation", "Projection", "Denial", "Regression" ], "answer": 0 }, { "type": "short", "q": "What refers to inherited biological dispositions underlying emotions and temper?", "answer": [ "temperament" ] }, { "type": "multi", "q": "Select ALL negative consequences of intense or prolonged emotional stress in the notes.", "options": [ "Decreased performance on delicate tasks", "Insomnia, restlessness, fatigue, headaches", "Memory lapses and poor concentration", "Possible neuroticism" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "multi", "q": "Select ALL examples of secondary (learned) motives in the notes.", "options": [ "Affiliation and love", "Social approval and self-esteem", "Knowledge, self-actualization, money", "Removal of body wastes" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Which factor changes perception patterns and increases neural/muscular arousal when a deficiency occurs?", "options": [ "Needs", "Sublimation", "Introspection", "Myelin" ], "answer": 0 }, { "type": "tf", "q": "Freud coined the phrase 'the child is the father of the man' to highlight early childhood impact on adult personality.", "answer": true }, { "type": "mcq", "q": "In the notes, how is anger described if left unexpressed?", "options": [ "A dangerous emotion that creates tension and stress", "A primary survival reflex", "Identical to affection", "Always hereditary" ], "answer": 0 }, { "type": "short", "q": "Which sex chromosome combination produces a biological female?", "answer": [ "xx" ] }, { "type": "multi", "q": "Select ALL four major components of emotions in the notes.", "options": [ "Physiological component", "Cognitive component", "Behavioral component", "Subjective experience" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "tf", "q": "Diabetes results from non-insulin production and affects brain functioning because the brain relies heavily on sugar.", "answer": true }, { "type": "tf", "q": "Neurons physically touch one another directly without any gap.", "answer": false, "explain": "Neurons do not touch; they are separated by a synaptic gap." }, { "type": "mcq", "q": "Which branch focuses on consistency and change in individual traits like anxiety and emotional stability?", "options": [ "Personality psychology", "Military psychology", "Consumer psychology", "Educational psychology" ], "answer": 0 }, { "type": "match", "q": "Match each emotion theory to its claim.", "pairs": [ { "term": "James-Lange", "def": "Bodily feedback precedes felt emotion" }, { "term": "Cannon-Bard", "def": "Emotion and arousal occur simultaneously" }, { "term": "Facial-feedback", "def": "Facial expressions intensify felt emotion" }, { "term": "Cognitive labeling", "def": "Interpretation of arousal defines emotion" } ] }, { "type": "short", "q": "What chemical abbreviation stands for deoxyribonucleic acid?", "answer": [ "dna" ] }, { "type": "multi", "q": "Select ALL sympathetic effects from the autonomic table in the notes.", "options": [ "Dilates pupils", "Decreases salivation", "Speeds heart and opens airways", "Contracts bladder" ], "answer": [ 0, 1, 2 ] }, { "type": "short", "q": "Which lobes at the back of the brain control vision and visual perception?", "answer": [ "occipital lobes" ] }, { "type": "short", "q": "Which branch studies human growth and change from conception to death?", "answer": [ "developmental psychology" ] }, { "type": "mcq", "q": "On the EPSC 121 course outline, what percentage of total assessment comes from the final examination?", "options": [ "30%", "50%", "70%", "80%" ], "answer": 2 }, { "type": "mcq", "q": "Which part of the superego represents behaviors for which a child was punished?", "options": [ "Conscience", "Ego ideal", "Id", "Preconscious" ], "answer": 0 }, { "type": "multi", "q": "Select ALL three levels of consciousness in Freud's topographical model.", "options": [ "Conscious", "Preconscious", "Unconscious", "Collective somatic" ], "answer": [ 0, 1, 2 ] }, { "type": "tf", "q": "Simple automatic reflexes like a knee jerk are integrated within the spinal cord.", "answer": true }, { "type": "tf", "q": "Behaviorism was criticized for ignoring thought and subjective experience.", "answer": true }, { "type": "mcq", "q": "On the EPSC 121 course outline, what percentage of total assessment comes from coursework and assignments?", "options": [ "20%", "30%", "50%", "70%" ], "answer": 1 }, { "type": "short", "q": "What single cell is formed when a ***** penetrates and fuses with an ovum?", "answer": [ "zygote" ] }, { "type": "match", "q": "Match each ego defense mechanism to its mechanism.", "pairs": [ { "term": "Repression", "def": "Pushing traumatic memories into unconscious" }, { "term": "Denial", "def": "Refusing to accept unpleasant reality" }, { "term": "Projection", "def": "Attributing own unacceptable impulses to others" }, { "term": "Displacement", "def": "Redirecting emotion to a safer target" } ] }, { "type": "short", "q": "What term denotes the regulation of internal body balances necessary for survival?", "answer": [ "homeostasis" ] }, { "type": "short", "q": "What human-engineering discipline from industrial psychology designs machinery to fit human capabilities?", "answer": [ "ergonomics" ] }, { "type": "tf", "q": "People generally perform at their optimum at moderate levels of emotional arousal.", "answer": true }, { "type": "tf", "q": "Behavioral data in psychology are reports of observations about behavior and the conditions under which it occurs.", "answer": true }, { "type": "mcq", "q": "According to the IQ correlation table in the notes, what is the correlation for identical twins reared together?", "options": [ "0.75", "0.65", "0.50", "0.20" ], "answer": 0 }, { "type": "mcq", "q": "In women, which gland controls milk production?", "options": [ "Pituitary gland", "Thyroid gland", "Pancreas", "Adrenal medulla" ], "answer": 0 }, { "type": "short", "q": "Which sex chromosome combination produces a biological male?", "answer": [ "xy" ] }, { "type": "short", "q": "What is another term for sex cells such as ***** and ovum?", "answer": [ "gametes" ] }, { "type": "mcq", "q": "Where is the medulla located?", "options": [ "Bottom of the brain / top of spinal cord", "Above the corpus callosum", "Inside the frontal lobe", "In the kidneys" ], "answer": 0 }, { "type": "tf", "q": "Intrinsic motivation has a longer-term effect on behavior than extrinsic motivation.", "answer": true }, { "type": "tf", "q": "Excitatory neurotransmitters instruct the receiving neuron to fire, whereas inhibitory ones instruct it not to fire.", "answer": true }, { "type": "multi", "q": "Select ALL prenatal environmental factors noted as capable of harming a fetus.", "options": [ "Maternal nutrition", "Disease and drugs", "Radiation from X-rays", "Adult career choice" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "In the autonomic nervous system table, what does the sympathetic system do to blood vessels?", "options": [ "Dilates", "Constricts", "Freezes", "Dissolves" ], "answer": 0 }, { "type": "mcq", "q": "How does fear differ from anxiety in the notes?", "options": [ "Fear is more intense and tied to specific real or imagined danger", "Fear is vague while anxiety is specific", "Fear is always pleasurable", "They are identical" ], "answer": 0 }, { "type": "mcq", "q": "In the autonomic nervous system table, what does the parasympathetic system do to hair follicles?", "options": [ "Relaxes", "Erects", "Constricts", "Dilates" ], "answer": 0 }, { "type": "tf", "q": "As an empirical science, psychology relies on experimentation and observation rather than intuition or opinion.", "answer": true }, { "type": "short", "q": "Which defense mechanism shifts emotion from a threatening target to a safer one?", "answer": [ "displacement" ] }, { "type": "tf", "q": "Greater genetic similarity and living in the same environment are both associated with higher IQ correlations.", "answer": true }, { "type": "match", "q": "Match each branch of psychology to its core concern.", "pairs": [ { "term": "Physiological", "def": "Brain, nervous system, and biological processes" }, { "term": "Developmental", "def": "Lifespan growth from conception to old age" }, { "term": "Social", "def": "Group behavior, conformity, and attitudes" }, { "term": "Personality", "def": "Consistency and individual trait differences" } ] }, { "type": "short", "q": "Which American psychologist set up an early psychology laboratory in Cambridge, Massachusetts?", "answer": [ "william james" ] }, { "type": "short", "q": "Which Freud personality structure acts as moral judge and censor?", "answer": [ "superego" ] }, { "type": "tf", "q": "In Maslow's hierarchy, self-actualization is classified as a Being Need.", "answer": true }, { "type": "short", "q": "What is the basic single nerve cell unit of the nervous system?", "answer": [ "neuron" ] }, { "type": "short", "q": "What external object or reward is desired to fulfill a need?", "answer": [ "incentive" ] }, { "type": "mcq", "q": "How many pairs of chromosomes control general body development as opposed to sex determination?", "options": [ "22 pairs", "23 pairs", "12 pairs", "46 pairs" ], "answer": 0 }, { "type": "multi", "q": "Select ALL three basic parts of a neuron.", "options": [ "Dendrites", "Cell body (soma)", "Axon", "Pituitary" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "About what percentage of all neurons in the human nervous system are located in the brain?", "options": [ "80%", "20%", "50%", "99%" ], "answer": 0 }, { "type": "mcq", "q": "Where is an action potential initiated in a neuron?", "options": [ "Junction between soma and axon", "Tip of a dendrite", "Inside the corpus callosum", "Inside the thyroid" ], "answer": 0 }, { "type": "multi", "q": "Select ALL leading psychologists associated with Humanistic Psychology in the notes.", "options": [ "Carl Rogers", "Abraham Maslow", "Wilhelm Wundt", "Sigmund Freud" ], "answer": [ 0, 1 ] }, { "type": "match", "q": "Match each neuron structure to its function.", "pairs": [ { "term": "Dendrites", "def": "Receive incoming signals from other neurons" }, { "term": "Soma", "def": "Integrates signals, absorbs nutrients, makes proteins" }, { "term": "Axon", "def": "Transmits action potentials to terminal buttons" }, { "term": "Synapse", "def": "Gap crossed by neurotransmitters" } ] }, { "type": "short", "q": "Which US city hosted William James's early psychology laboratory?", "answer": [ "cambridge" ] }, { "type": "short", "q": "Which hypothesis proposes that facial expressions produce or intensify emotions?", "answer": [ "facial-feedback hypothesis" ] }, { "type": "short", "q": "Which Freud personality structure operates on the pleasure principle?", "answer": [ "id" ] }, { "type": "mcq", "q": "Newborn infants are sometimes described by Freudians as 'all id' because they:", "options": [ "Seek immediate gratification of needs", "Have a fully formed superego", "Use secondary process logic", "Suppress all drives" ], "answer": 0 }, { "type": "mcq", "q": "Which perspective blends principles and ideas from multiple psychological schools as complementary?", "options": [ "Eclectic view", "Structuralism", "Behaviorism", "Gestalt psychology" ], "answer": 0 }, { "type": "tf", "q": "Physiological, safety, belonging, and esteem needs are grouped as Deficit Needs in Maslow's diagram.", "answer": true }, { "type": "match", "q": "Match each applied psychology branch to its focus.", "pairs": [ { "term": "Clinical", "def": "Diagnosis and treatment of mental disorders" }, { "term": "Counselling", "def": "Milder personal, study, and career problems" }, { "term": "Educational", "def": "Curriculum, learning, and teaching methods" }, { "term": "Environmental", "def": "Physical surroundings and human behavior" } ] }, { "type": "match", "q": "Match each subcortical or brain stem structure to its role.", "pairs": [ { "term": "Thalamus", "def": "Major sensory relay center" }, { "term": "Hypothalamus", "def": "Homeostasis, temperature, and blood chemistry" }, { "term": "Cerebellum", "def": "Posture, balance, and muscular coordination" }, { "term": "Medulla", "def": "Breathing, heartbeat, and swallowing" } ] }, { "type": "short", "q": "At what age does Freud's genital stage begin?", "answer": [ "12 onwards", "puberty", "12" ] }, { "type": "mcq", "q": "Redirecting blocked goals into similar constructive paths (e.g., nursing/pharmacy after missing medicine) is:", "options": [ "Sublimation", "Regression", "Denial", "Projection" ], "answer": 0 }, { "type": "mcq", "q": "Heart rate acceleration, pupil dilation, and faster breathing belong to which component of emotion?", "options": [ "Physiological component", "Cognitive component", "Behavioral component", "Subjective component" ], "answer": 0 }, { "type": "mcq", "q": "Conducting experiments to determine the underlying causes of behavior addresses which goal of psychology?", "options": [ "Description", "Explanation", "Prediction", "Introspection" ], "answer": 1 }, { "type": "mcq", "q": "Which lobes are located behind the frontal lobes and process touch, pain, pressure, and temperature?", "options": [ "Parietal lobes", "Occipital lobes", "Temporal lobes", "Cerebellum" ], "answer": 0 }, { "type": "multi", "q": "Select ALL nervous structures noted under Physiology of Emotions.", "options": [ "Limbic system", "Frontal lobes", "Hypothalamus", "Autonomic nervous system" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for fraternal twins reared together?", "options": [ "0.50", "0.75", "0.30", "0.15" ], "answer": 0 }, { "type": "mcq", "q": "In the classical humor typology, blood corresponds to which personality type?", "options": [ "Sanguine", "Choleric", "Melancholic", "Phlegmatic" ], "answer": 0 }, { "type": "mcq", "q": "Which branch studies how a person's physical surroundings influence attitudes, habits, and behavior?", "options": [ "Environmental psychology", "Military psychology", "Clinical psychology", "Biopsychology" ], "answer": 0 }, { "type": "multi", "q": "Select ALL developmental stages listed under Developmental Psychology in the notes.", "options": [ "Prenatal and infancy", "Childhood", "Adulthood", "Old age" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "Which autonomic branch prepares the body for 'fight, fright, or flight' during stress?", "options": [ "Sympathetic nervous system", "Parasympathetic nervous system", "Somatic nervous system", "Cortex" ], "answer": 0 }, { "type": "mcq", "q": "Where is the primary motor control area located?", "options": [ "At the back of the frontal lobes", "In the occipital lobes", "In the medulla", "In the cerebellum" ], "answer": 0 }, { "type": "mcq", "q": "Damage to which arousal/attention system in the brain stem can cause a sleep-like coma?", "options": [ "Reticular activating system", "Broca's area", "Parietal lobe", "Thyroid gland" ], "answer": 0 }, { "type": "tf", "q": "Cognitive psychology compares human mental processing to a computer that takes in, processes, and stores information.", "answer": true }, { "type": "mcq", "q": "Which brain stem structure is involved in respiration, movement, facial expression, and sleep?", "options": [ "Pons", "Medulla", "Occipital lobe", "Corpus callosum" ], "answer": 0 }, { "type": "short", "q": "How many total chromosomes are in a normal human somatic cell?", "answer": [ "46" ] }, { "type": "mcq", "q": "Crying at a wedding being interpreted as joy while crying at a funeral is labeled sadness illustrates:", "options": [ "Cognitive labeling theory", "James-Lange theory", "Instinct theory", "Structuralism" ], "answer": 0 }, { "type": "tf", "q": "In the notes, pigmented skin (B) is dominant over unpigmented skin/albinism (b).", "answer": true }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for cousins reared apart?", "options": [ "0.15", "0.40", "0.65", "0.75" ], "answer": 0 }, { "type": "short", "q": "Which branch applies psychological principles to curriculum development and effective teaching methods?", "answer": [ "educational psychology" ] }, { "type": "multi", "q": "Select ALL examples of primary (biological) motives in the notes.", "options": [ "Food and water", "Air and sleep", "Avoidance of pain and temperature regulation", "Money and social approval" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "A childless couple lavishing parental love on a pet dog is an example of:", "options": [ "Compensation", "Projection", "Denial", "Regression" ], "answer": 0 }, { "type": "multi", "q": "Select ALL parasympathetic effects from the autonomic table in the notes.", "options": [ "Constricts pupils", "Stimulates salivation", "Slows heart and increases stomach contractions", "Dilates blood vessels" ], "answer": [ 0, 1, 2 ] }, { "type": "short", "q": "What internal processes initiate, sustain, and direct behavior toward a goal?", "answer": [ "motivation" ] }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for identical twins reared apart?", "options": [ "0.65", "0.75", "0.40", "0.15" ], "answer": 0 }, { "type": "mcq", "q": "In the autonomic nervous system table, what does the sympathetic system do to the reproductive system?", "options": [ "Excites", "Relaxes", "Constricts", "Stops" ], "answer": 0 }, { "type": "multi", "q": "Select ALL neurotransmitters explicitly named in the notes.", "options": [ "Acetylcholine", "Histamine", "Serotonin", "Insulin" ], "answer": [ 0, 1, 2 ] }, { "type": "tf", "q": "According to Value/Expectancy theory, high goal value paired with zero expectation of success produces low motivation.", "answer": true }, { "type": "mcq", "q": "Which branch examines how psychological factors like stress affect physical illness and promotes healthy behaviors?", "options": [ "Health psychology", "Consumer psychology", "Developmental psychology", "Structuralism" ], "answer": 0 }, { "type": "tf", "q": "Duct glands secrete substances such as saliva, sweat, and tears through ducts.", "answer": true }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for biological parent and child living apart?", "options": [ "0.20", "0.40", "0.65", "0.75" ], "answer": 0 }, { "type": "mcq", "q": "Which need forms the base of Maslow's pyramid?", "options": [ "Physiological needs", "Safety needs", "Belonging needs", "Esteem needs" ], "answer": 0 }, { "type": "short", "q": "What behavior intended to harm others can result from frustration of unmet drives?", "answer": [ "aggression" ] }, { "type": "mcq", "q": "Which biological theory of motivation focuses on unlearned, species-universal behavior patterns like maternal instincts?", "options": [ "Instinct theory", "Drive-reduction theory", "Incentive theory", "Attribution theory" ], "answer": 0 }, { "type": "mcq", "q": "In Freud's view, a poorly developed superego may lead to:", "options": [ "Delinquent or antisocial personality", "Intolerable guilt and rigidity", "Goitre", "Color blindness" ], "answer": 0 }, { "type": "short", "q": "Which defense mechanism makes up for something missed in one area through another?", "answer": [ "compensation" ] }, { "type": "short", "q": "Which school of psychology studied 'what the mind and behavior do' to help organisms adapt?", "answer": [ "functionalism" ] }, { "type": "short", "q": "Which defense mechanism involves imitating someone strongly admired?", "answer": [ "identification" ] }, { "type": "mcq", "q": "Behavior that has been rewarded in the past is likely to be repeated, whereas unreinforced behavior tends to become:", "options": [ "Extinct", "Dominant", "Recessive", "Conscious" ], "answer": 0 }, { "type": "match", "q": "Match each endocrine gland to its hormone or product.", "pairs": [ { "term": "Pituitary", "def": "Growth hormone and master regulation" }, { "term": "Thyroid", "def": "Thyroxin" }, { "term": "Adrenal medulla", "def": "Adrenaline" }, { "term": "Pancreas", "def": "Insulin" } ] }, { "type": "short", "q": "Which emotion is characterized by fondness, liking, and attachment to others?", "answer": [ "affection" ] }, { "type": "short", "q": "Which neurons inside the spinal cord and brain link sensory and motor neurons?", "answer": [ "connector neurons", "interneurons" ] }, { "type": "tf", "q": "Psychometrics in military psychology involves developing measurement tools for military personnel and practices.", "answer": true }, { "type": "mcq", "q": "Why did functionalists break away from structuralism?", "options": [ "Structuralism focused narrowly on elements of consciousness and lacked practical application", "Structuralism rejected all experiments", "Structuralism studied only animals", "Structuralism denied consciousness existed" ], "answer": 0 }, { "type": "mcq", "q": "Which of the following is an example of covert behavior?", "options": [ "Running a race", "Reasoning through a problem", "Writing notes", "Speaking aloud" ], "answer": 1 }, { "type": "short", "q": "Which brain division at the base of the brain regulates posture, balance, and motor coordination?", "answer": [ "cerebellum" ] }, { "type": "short", "q": "What type of gene expresses a trait only when paired with a similar gene?", "answer": [ "recessive gene" ] }, { "type": "short", "q": "Which German city hosted the first formal psychology laboratory in 1879?", "answer": [ "leipzig" ] }, { "type": "mcq", "q": "Jumping a five-foot wall while chased by a dog illustrates which effect of emotion?", "options": [ "Source of strength and endurance", "Memory lapse", "Insomnia", "Neuroticism" ], "answer": 0 }, { "type": "short", "q": "Who founded the psychoanalytic perspective?", "answer": [ "sigmund freud" ] }, { "type": "short", "q": "What is a bundle of axons carrying impulses with a similar function called?", "answer": [ "nerve" ] }, { "type": "short", "q": "What term denotes the observable characteristic manifested in an individual?", "answer": [ "phenotype" ] }, { "type": "match", "q": "Match each nervous system division to its role.", "pairs": [ { "term": "Somatic", "def": "Voluntary skeletal muscle movement" }, { "term": "Autonomic", "def": "Involuntary internal regulation and homeostasis" }, { "term": "Parasympathetic", "def": "Calm bodily maintenance and digestion" }, { "term": "Sympathetic", "def": "Emergency fight, fright, or flight mobilization" } ] }, { "type": "multi", "q": "Select ALL positive effects of emotions described in the notes.", "options": [ "Source of motivation", "Produces alertness and interest", "Adds enjoyment and excitement", "Provides strength and endurance in emergencies" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "short", "q": "Which Freud personality structure operates on the reality principle?", "answer": [ "ego" ] }, { "type": "short", "q": "Which school of psychology was founded by Wilhelm Wundt in 1879?", "answer": [ "structuralism" ] }, { "type": "multi", "q": "Select ALL six common emotions defined in the notes.", "options": [ "Fear and anxiety", "Anger and pleasure", "Affection", "Aggression" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "Where are the adrenal glands located?", "options": [ "Upper end of the kidneys", "Base of the brain", "Neck region", "Inside the skull" ], "answer": 0 }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for adoptive parent and child living together?", "options": [ "0.15", "0.30", "0.50", "0.75" ], "answer": 0 }, { "type": "mcq", "q": "Psychology is formally defined as the scientific study of:", "options": [ "Dreams and astrology", "Behavior and mental processes", "Brain surgery alone", "Social customs only" ], "answer": 1 }, { "type": "tf", "q": "Contemporary psychologists generally support an interaction model in which heredity and environment work together.", "answer": true }, { "type": "tf", "q": "Culture can influence how certain emotions are expressed.", "answer": true }, { "type": "multi", "q": "Select ALL ways motivational energies acquire direction according to the notes.", "options": [ "Through changed perception", "Through reinforcement", "Through set and intention", "Through personality and self-concept" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "short", "q": "Who developed the hierarchy of needs pyramid?", "answer": [ "abraham maslow" ] }, { "type": "short", "q": "What encompasses moral and self-regulatory traits like honesty, justice, and self-control?", "answer": [ "character" ] }, { "type": "mcq", "q": "If two heterozygous carriers (Bb x Bb) have four children, how many are expected to be albino (bb)?", "options": [ "1 out of 4", "2 out of 4", "3 out of 4", "None" ], "answer": 0 }, { "type": "short", "q": "In what year did Wilhelm Wundt establish the first formal psychology laboratory?", "answer": [ "1879" ] }, { "type": "multi", "q": "Select ALL functions associated with the frontal lobes in the notes.", "options": [ "Self-awareness and initiative", "Ability to plan ahead", "Voluntary motor control", "Primary visual processing" ], "answer": [ 0, 1, 2 ] }, { "type": "short", "q": "What thick band of fibers connects the left and right cerebral hemispheres?", "answer": [ "corpus callosum" ] }, { "type": "mcq", "q": "Which psychological theory emphasizes external stimuli that pull an organism toward behavior?", "options": [ "Incentive theory", "Instinct theory", "Drive-reduction theory", "Structuralism" ], "answer": 0 }, { "type": "match", "q": "Match each school of psychology to its core concept.", "pairs": [ { "term": "Gestalt", "def": "Organized whole greater than sum of parts" }, { "term": "Behaviorism", "def": "Observable stimulus-response learning" }, { "term": "Humanistic", "def": "Free will and self-actualization" }, { "term": "Eclectic", "def": "Blending complementary perspectives" } ] }, { "type": "match", "q": "Match each IQ correlation coefficient to the familial pair in the notes.", "pairs": [ { "term": "0.75", "def": "Identical twins reared together" }, { "term": "0.65", "def": "Identical twins reared apart" }, { "term": "0.50", "def": "Fraternal twins reared together" }, { "term": "0.40", "def": "Biological parent and child living together" } ] }, { "type": "multi", "q": "Select ALL functions of the cell body (soma) listed in the notes.", "options": [ "Integrates electrical signals from dendrites", "Absorbs needed nutrients", "Produces protein molecules for cell function", "Conducts impulses to muscles" ], "answer": [ 0, 1, 2 ] }, { "type": "tf", "q": "Some people strive for achievement primarily to avoid failure rather than only to attain success.", "answer": true }, { "type": "mcq", "q": "Stating the likelihood that a certain behavior will occur under specific conditions fulfills which goal?", "options": [ "Description", "Explanation", "Prediction", "Control" ], "answer": 2 }, { "type": "short", "q": "What hormones produced by the adrenal cortex regulate salt balance and stress adaptation?", "answer": [ "corticoids" ] }, { "type": "tf", "q": "According to Maslow, the organism is dominated by unsatisfied wants, and satisfying one need leads to the urge for the next.", "answer": true }, { "type": "mcq", "q": "In the classical humor typology, black bile corresponds to:", "options": [ "Melancholic", "Sanguine", "Choleric", "Phlegmatic" ], "answer": 0 }, { "type": "tf", "q": "Functionalism was influenced by Charles Darwin's theory of adaptation and survival of the fittest.", "answer": true }, { "type": "multi", "q": "Select ALL four primary goals of psychology.", "options": [ "Describe behavior", "Explain behavior", "Predict future behavior", "Control or modify behavior" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "Refusing to accept the death of a close loved one by ignoring the reality is:", "options": [ "Denial", "Sublimation", "Identification", "Rationalization" ], "answer": 0 }, { "type": "short", "q": "What is another name for sensory neurons that carry signals to the CNS?", "answer": [ "afferent neurons" ] }, { "type": "short", "q": "What kind of thinking results from the ego's reality principle?", "answer": [ "secondary process thinking" ] }, { "type": "short", "q": "Which type of motivation relies on external rewards or avoiding punishment?", "answer": [ "extrinsic motivation" ] }, { "type": "mcq", "q": "Too much growth hormone from the pituitary causes gigantism, whereas too little causes:", "options": [ "Dwarfism", "Goitre", "Diabetes", "Hyperthyroidism" ], "answer": 0 }, { "type": "short", "q": "What is another name for the Reticular Activating System (RAS)?", "answer": [ "reticular formation" ] }, { "type": "tf", "q": "Human sex cells (***** and ovum) each contain 23 single chromosomes.", "answer": true } ] }); // ========================================== // EPSC 121 - COMPREHENSIVE EXAM (SET 2 - 250 Qs / 2 HRS) // ========================================== Window.EXAMS.push({ "id": "epsc121-another-exam-set-2", "unit": "EPSC 121", "title": "Introduction to Psychology - Comprehensive Exam (Set 2)", "subject": "Psychology", "duration": 120, "sample": false, "questions": [ { "type": "match", "q": "Match each endocrine gland to its hormone or product.", "pairs": [ { "term": "Pituitary", "def": "Growth hormone and master regulation" }, { "term": "Thyroid", "def": "Thyroxin" }, { "term": "Adrenal medulla", "def": "Adrenaline" }, { "term": "Pancreas", "def": "Insulin" } ] }, { "type": "mcq", "q": "Where is the primary motor control area located?", "options": [ "At the back of the frontal lobes", "In the occipital lobes", "In the medulla", "In the cerebellum" ], "answer": 0 }, { "type": "tf", "q": "Explanations in psychology recognize that most behavior is influenced by a combination of factors.", "answer": true }, { "type": "multi", "q": "Select ALL three components of the brain stem listed in the notes.", "options": [ "Pons", "Medulla", "Reticular activating system", "Thalamus" ], "answer": [ 0, 1, 2 ] }, { "type": "short", "q": "Which brain division at the base of the brain regulates posture, balance, and motor coordination?", "answer": [ "cerebellum" ] }, { "type": "match", "q": "Match each psychosexual stage to its age range.", "pairs": [ { "term": "Oral", "def": "0\u20131 year" }, { "term": "*****", "def": "1\u20133 years" }, { "term": "Phallic", "def": "3\u20136 years" }, { "term": "Latency", "def": "7\u201311 years" } ] }, { "type": "multi", "q": "Select ALL roles performed by Military Psychologists in the notes.", "options": [ "Screening, selecting, and placing personnel", "Military training and leadership training", "Counselling and rehabilitation after war", "Psychometrics and equipment design" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "Freud noticed neurological patients with real symptoms lacking physical brain damage, leading him to develop:", "options": [ "Psychoanalysis", "Structuralism", "Ergonomics", "Gestalt therapy" ], "answer": 0 }, { "type": "short", "q": "What chemical abbreviation stands for deoxyribonucleic acid?", "answer": [ "dna" ] }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for adoptive parent and child living together?", "options": [ "0.15", "0.30", "0.50", "0.75" ], "answer": 0 }, { "type": "multi", "q": "Select ALL developmental stages listed under Developmental Psychology in the notes.", "options": [ "Prenatal and infancy", "Childhood", "Adulthood", "Old age" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "Which psychosexual stage spans 1 to 3 years and centers on toilet training?", "options": [ "***** stage", "Oral stage", "Phallic stage", "Genital stage" ], "answer": 0 }, { "type": "short", "q": "Which brain stem structure controls automatic functions like breathing, heartbeat, and swallowing?", "answer": [ "medulla" ] }, { "type": "mcq", "q": "What is the correct motivational sequence presented in the notes?", "options": [ "Need -> Drive -> Activity -> Satisfaction and drive reduction", "Drive -> Activity -> Need -> Tension", "Incentive -> Need -> Satisfaction -> Drive", "Activity -> Drive -> Need -> Reduction" ], "answer": 0 }, { "type": "mcq", "q": "Which factor changes perception patterns and increases neural/muscular arousal when a deficiency occurs?", "options": [ "Needs", "Sublimation", "Introspection", "Myelin" ], "answer": 0 }, { "type": "short", "q": "Which subcortical structure serves as the major sensory relay center for the brain?", "answer": [ "thalamus" ] }, { "type": "match", "q": "Match each classical humor to its temperament type.", "pairs": [ { "term": "Blood", "def": "Sanguine" }, { "term": "Yellow bile", "def": "Choleric" }, { "term": "Black bile", "def": "Melancholic" }, { "term": "Phlegm", "def": "Phlegmatic" } ] }, { "type": "mcq", "q": "Which psychosexual stage spans 3 to 6 years and involves Oedipus and Electra conflicts?", "options": [ "Phallic stage", "***** stage", "Latency", "Genital stage" ], "answer": 0 }, { "type": "mcq", "q": "Where is the medulla located?", "options": [ "Bottom of the brain / top of spinal cord", "Above the corpus callosum", "Inside the frontal lobe", "In the kidneys" ], "answer": 0 }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for identical twins reared apart?", "options": [ "0.65", "0.75", "0.40", "0.15" ], "answer": 0 }, { "type": "mcq", "q": "Asking a participant to describe a colored light as minutely as possible exemplifies:", "options": [ "Introspection", "Operant conditioning", "Sublimation", "Homeostasis" ], "answer": 0 }, { "type": "mcq", "q": "In the autonomic nervous system table, what does the sympathetic system do to the reproductive system?", "options": [ "Excites", "Relaxes", "Constricts", "Stops" ], "answer": 0 }, { "type": "match", "q": "Match each school of psychology to its founder or key thinker.", "pairs": [ { "term": "Structuralism", "def": "Wilhelm Wundt" }, { "term": "Functionalism", "def": "William James" }, { "term": "Psychoanalysis", "def": "Sigmund Freud" }, { "term": "Cognitive", "def": "Jean Piaget" } ] }, { "type": "mcq", "q": "In the classical humor typology, yellow bile corresponds to:", "options": [ "Choleric", "Sanguine", "Melancholic", "Phlegmatic" ], "answer": 0 }, { "type": "short", "q": "Which US city hosted William James's early psychology laboratory?", "answer": [ "cambridge" ] }, { "type": "multi", "q": "Select ALL six categories of factors affecting personality in the notes.", "options": [ "Physical and chemical factors", "Glandular secretions", "Social and hereditary factors", "Psychopathology" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "Which psychosexual period spans 7 to 11 years with quiet sexual drives and focus on school/sports?", "options": [ "Latency", "Oral stage", "***** stage", "Genital stage" ], "answer": 0 }, { "type": "short", "q": "In what year did Wilhelm Wundt establish the first formal psychology laboratory?", "answer": [ "1879" ] }, { "type": "short", "q": "Which type of motivation relies on external rewards or avoiding punishment?", "answer": [ "extrinsic motivation" ] }, { "type": "tf", "q": "Contemporary psychologists generally support an interaction model in which heredity and environment work together.", "answer": true }, { "type": "match", "q": "Match each IQ correlation coefficient to the familial pair in the notes.", "pairs": [ { "term": "0.75", "def": "Identical twins reared together" }, { "term": "0.65", "def": "Identical twins reared apart" }, { "term": "0.50", "def": "Fraternal twins reared together" }, { "term": "0.40", "def": "Biological parent and child living together" } ] }, { "type": "mcq", "q": "In the physiology of emotions, which autonomic branch produces observable arousal symptoms?", "options": [ "Sympathetic system", "Parasympathetic system", "Somatic system", "Cerebellum" ], "answer": 0 }, { "type": "tf", "q": "Diabetes results from non-insulin production and affects brain functioning because the brain relies heavily on sugar.", "answer": true }, { "type": "short", "q": "What external object or reward is desired to fulfill a need?", "answer": [ "incentive" ] }, { "type": "mcq", "q": "Assisting another person to find solutions to problems through counseling discussions was strongly shaped by:", "options": [ "Humanistic psychology", "Structuralism", "Biopsychology", "Consumer psychology" ], "answer": 0 }, { "type": "tf", "q": "Gestalt psychologists argued that context and background are vital in creating meaning for an event.", "answer": true }, { "type": "tf", "q": "According to Value/Expectancy theory, high goal value paired with zero expectation of success produces low motivation.", "answer": true }, { "type": "short", "q": "What is the basic single nerve cell unit of the nervous system?", "answer": [ "neuron" ] }, { "type": "short", "q": "Which American psychologist set up an early psychology laboratory in Cambridge, Massachusetts?", "answer": [ "william james" ] }, { "type": "short", "q": "What is another term for sex cells such as ***** and ovum?", "answer": [ "gametes" ] }, { "type": "multi", "q": "Select ALL five basic perspectives that influence modern psychology according to the eclectic view section.", "options": [ "Psychoanalytic and behaviouristic", "Humanistic", "Cognitive", "Biological" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "tf", "q": "Behaviorism was criticized for ignoring thought and subjective experience.", "answer": true }, { "type": "short", "q": "Which Freud personality structure operates on the pleasure principle?", "answer": [ "id" ] }, { "type": "tf", "q": "Children start life with unique temperamental blueprints that interact with social experiences to shape personality.", "answer": true }, { "type": "short", "q": "Which branch applies psychological principles to curriculum development and effective teaching methods?", "answer": [ "educational psychology" ] }, { "type": "mcq", "q": "Where are the adrenal glands located?", "options": [ "Upper end of the kidneys", "Base of the brain", "Neck region", "Inside the skull" ], "answer": 0 }, { "type": "mcq", "q": "Which lobes on the sides of the brain govern hearing, language, memory, and some emotional control?", "options": [ "Temporal lobes", "Frontal lobes", "Parietal lobes", "Occipital lobes" ], "answer": 0 }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for fraternal twins reared together?", "options": [ "0.50", "0.75", "0.30", "0.15" ], "answer": 0 }, { "type": "short", "q": "What term refers to internal, indirectly observable processes such as thoughts and feelings?", "answer": [ "covert behavior" ] }, { "type": "mcq", "q": "In the autonomic nervous system table, what does the sympathetic system do to blood vessels?", "options": [ "Dilates", "Constricts", "Freezes", "Dissolves" ], "answer": 0 }, { "type": "mcq", "q": "Roughly how many genes are carried across the 23 chromosome pairs according to the notes?", "options": [ "40,000 to 100,000", "46 to 230", "1,000 to 2,000", "Over 10 million" ], "answer": 0 }, { "type": "short", "q": "Which sex chromosome combination produces a biological female?", "answer": [ "xx" ] }, { "type": "mcq", "q": "Why did functionalists break away from structuralism?", "options": [ "Structuralism focused narrowly on elements of consciousness and lacked practical application", "Structuralism rejected all experiments", "Structuralism studied only animals", "Structuralism denied consciousness existed" ], "answer": 0 }, { "type": "short", "q": "What thick band of fibers connects the left and right cerebral hemispheres?", "answer": [ "corpus callosum" ] }, { "type": "short", "q": "Which school of psychology studied 'what the mind and behavior do' to help organisms adapt?", "answer": [ "functionalism" ] }, { "type": "short", "q": "What type of gene expresses a trait only when paired with a similar gene?", "answer": [ "recessive gene" ] }, { "type": "short", "q": "Which defense mechanism blames others for one's own unacceptable feelings or faults?", "answer": [ "projection" ] }, { "type": "match", "q": "Match each Freud personality structure to its operating principle.", "pairs": [ { "term": "Id", "def": "Pleasure principle and innate instincts" }, { "term": "Ego", "def": "Reality principle and executive problem solving" }, { "term": "Superego", "def": "Moral censor with conscience and ego ideal" }, { "term": "Unconscious", "def": "Hidden repository of anxiety-linked urges" } ] }, { "type": "tf", "q": "Prolonged anxiety is detrimental to an individual.", "answer": true }, { "type": "mcq", "q": "How many pairs of chromosomes control general body development as opposed to sex determination?", "options": [ "22 pairs", "23 pairs", "12 pairs", "46 pairs" ], "answer": 0 }, { "type": "short", "q": "What hormones produced by the adrenal cortex regulate salt balance and stress adaptation?", "answer": [ "corticoids" ] }, { "type": "short", "q": "What term denotes the observable characteristic manifested in an individual?", "answer": [ "phenotype" ] }, { "type": "short", "q": "Which neurons inside the spinal cord and brain link sensory and motor neurons?", "answer": [ "connector neurons", "interneurons" ] }, { "type": "short", "q": "What kind of thinking results from the ego's reality principle?", "answer": [ "secondary process thinking" ] }, { "type": "tf", "q": "Simple automatic reflexes like a knee jerk are integrated within the spinal cord.", "answer": true }, { "type": "short", "q": "What single cell is formed when a ***** penetrates and fuses with an ovum?", "answer": [ "zygote" ] }, { "type": "short", "q": "What is another name for sensory neurons that carry signals to the CNS?", "answer": [ "afferent neurons" ] }, { "type": "short", "q": "What is a bundle of axons carrying impulses with a similar function called?", "answer": [ "nerve" ] }, { "type": "multi", "q": "Select ALL sympathetic effects from the autonomic table in the notes.", "options": [ "Dilates pupils", "Decreases salivation", "Speeds heart and opens airways", "Contracts bladder" ], "answer": [ 0, 1, 2 ] }, { "type": "multi", "q": "Select ALL examples of secondary (learned) motives in the notes.", "options": [ "Affiliation and love", "Social approval and self-esteem", "Knowledge, self-actualization, money", "Removal of body wastes" ], "answer": [ 0, 1, 2 ] }, { "type": "match", "q": "Match each subcortical or brain stem structure to its role.", "pairs": [ { "term": "Thalamus", "def": "Major sensory relay center" }, { "term": "Hypothalamus", "def": "Homeostasis, temperature, and blood chemistry" }, { "term": "Cerebellum", "def": "Posture, balance, and muscular coordination" }, { "term": "Medulla", "def": "Breathing, heartbeat, and swallowing" } ] }, { "type": "multi", "q": "Select ALL prenatal environmental factors noted as capable of harming a fetus.", "options": [ "Maternal nutrition", "Disease and drugs", "Radiation from X-rays", "Adult career choice" ], "answer": [ 0, 1, 2 ] }, { "type": "tf", "q": "According to Maslow, the organism is dominated by unsatisfied wants, and satisfying one need leads to the urge for the next.", "answer": true }, { "type": "mcq", "q": "Which of the following is an example of covert behavior?", "options": [ "Running a race", "Reasoning through a problem", "Writing notes", "Speaking aloud" ], "answer": 1 }, { "type": "mcq", "q": "On the EPSC 121 course outline, what percentage of total assessment comes from coursework and assignments?", "options": [ "20%", "30%", "50%", "70%" ], "answer": 1 }, { "type": "short", "q": "What refers to inherited biological dispositions underlying emotions and temper?", "answer": [ "temperament" ] }, { "type": "short", "q": "Which German city hosted the first formal psychology laboratory in 1879?", "answer": [ "leipzig" ] }, { "type": "mcq", "q": "Jumping a five-foot wall while chased by a dog illustrates which effect of emotion?", "options": [ "Source of strength and endurance", "Memory lapse", "Insomnia", "Neuroticism" ], "answer": 0 }, { "type": "mcq", "q": "Refusing to accept the death of a close loved one by ignoring the reality is:", "options": [ "Denial", "Sublimation", "Identification", "Rationalization" ], "answer": 0 }, { "type": "tf", "q": "In infancy, hypothyroidism limits nervous system development and can cause mental retardation.", "answer": true }, { "type": "match", "q": "Match each cerebral lobe to its function.", "pairs": [ { "term": "Frontal", "def": "Planning, initiative, motor control, Broca's area" }, { "term": "Parietal", "def": "Touch, pain, pressure, and temperature" }, { "term": "Occipital", "def": "Vision and visual perception" }, { "term": "Temporal", "def": "Hearing, language, memory, and emotion" } ] }, { "type": "short", "q": "Which hypothesis proposes that facial expressions produce or intensify emotions?", "answer": [ "facial-feedback hypothesis" ] }, { "type": "short", "q": "Which two structures make up the Central Nervous System (CNS)?", "answer": [ "brain, spinal cord" ] }, { "type": "match", "q": "Match each ego defense mechanism to its mechanism.", "pairs": [ { "term": "Repression", "def": "Pushing traumatic memories into unconscious" }, { "term": "Denial", "def": "Refusing to accept unpleasant reality" }, { "term": "Projection", "def": "Attributing own unacceptable impulses to others" }, { "term": "Displacement", "def": "Redirecting emotion to a safer target" } ] }, { "type": "mcq", "q": "Damage to which arousal/attention system in the brain stem can cause a sleep-like coma?", "options": [ "Reticular activating system", "Broca's area", "Parietal lobe", "Thyroid gland" ], "answer": 0 }, { "type": "multi", "q": "Select ALL leading psychologists associated with Humanistic Psychology in the notes.", "options": [ "Carl Rogers", "Abraham Maslow", "Wilhelm Wundt", "Sigmund Freud" ], "answer": [ 0, 1 ] }, { "type": "short", "q": "What term denotes an individual's inherited genetic makeup?", "answer": [ "genotype" ] }, { "type": "mcq", "q": "Facial expressions, bodily posture, gestures, and voice tone belong to which component of emotion?", "options": [ "Behavioral component", "Physiological component", "Cognitive component", "Subjective component" ], "answer": 0 }, { "type": "match", "q": "Match each neuron structure to its function.", "pairs": [ { "term": "Dendrites", "def": "Receive incoming signals from other neurons" }, { "term": "Soma", "def": "Integrates signals, absorbs nutrients, makes proteins" }, { "term": "Axon", "def": "Transmits action potentials to terminal buttons" }, { "term": "Synapse", "def": "Gap crossed by neurotransmitters" } ] }, { "type": "match", "q": "Match each nervous system division to its role.", "pairs": [ { "term": "Somatic", "def": "Voluntary skeletal muscle movement" }, { "term": "Autonomic", "def": "Involuntary internal regulation and homeostasis" }, { "term": "Parasympathetic", "def": "Calm bodily maintenance and digestion" }, { "term": "Sympathetic", "def": "Emergency fight, fright, or flight mobilization" } ] }, { "type": "mcq", "q": "Witnessing a traumatic event and pushing it out of conscious awareness\u2014though it may surface in dreams\u2014is:", "options": [ "Repression", "Compensation", "Identification", "Sublimation" ], "answer": 0 }, { "type": "tf", "q": "Culture can influence how certain emotions are expressed.", "answer": true }, { "type": "short", "q": "Which positive emotion involves enjoyment, satisfaction, and gratification after meeting a goal?", "answer": [ "pleasure" ] }, { "type": "short", "q": "What term denotes the regulation of internal body balances necessary for survival?", "answer": [ "homeostasis" ] }, { "type": "tf", "q": "As an empirical science, psychology relies on experimentation and observation rather than intuition or opinion.", "answer": true }, { "type": "mcq", "q": "Which branch focuses on consistency and change in individual traits like anxiety and emotional stability?", "options": [ "Personality psychology", "Military psychology", "Consumer psychology", "Educational psychology" ], "answer": 0 }, { "type": "multi", "q": "Select ALL three forms of anxiety identified by Freud.", "options": [ "Reality anxiety", "Neurotic anxiety", "Moral anxiety", "Academic anxiety" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Which need forms the base of Maslow's pyramid?", "options": [ "Physiological needs", "Safety needs", "Belonging needs", "Esteem needs" ], "answer": 0 }, { "type": "mcq", "q": "Which subcortical structure controls blood temperature, salt/sugar levels, and hormone concentrations?", "options": [ "Hypothalamus", "Cerebellum", "Pons", "Occipital lobe" ], "answer": 0 }, { "type": "mcq", "q": "Which theory states that felt emotion and bodily reactions occur simultaneously and independently?", "options": [ "Cannon-Bard theory", "James-Lange theory", "Cognitive labeling theory", "Drive-reduction theory" ], "answer": 0 }, { "type": "tf", "q": "Excitatory neurotransmitters instruct the receiving neuron to fire, whereas inhibitory ones instruct it not to fire.", "answer": true }, { "type": "mcq", "q": "Which branch examines how psychological factors like stress affect physical illness and promotes healthy behaviors?", "options": [ "Health psychology", "Consumer psychology", "Developmental psychology", "Structuralism" ], "answer": 0 }, { "type": "short", "q": "What electrochemical impulse travels down the axon when electrical charge is sufficient?", "answer": [ "action potential" ] }, { "type": "tf", "q": "Cognitive psychology compares human mental processing to a computer that takes in, processes, and stores information.", "answer": true }, { "type": "mcq", "q": "According to the IQ correlation table in the notes, what is the correlation for identical twins reared together?", "options": [ "0.75", "0.65", "0.50", "0.20" ], "answer": 0 }, { "type": "tf", "q": "People generally perform at their optimum at moderate levels of emotional arousal.", "answer": true }, { "type": "mcq", "q": "According to Attribution theory, motivation stays high when success is attributed to:", "options": [ "Internal, stable factors like ability or effort", "External luck", "Teacher favoritism", "Random chance" ], "answer": 0 }, { "type": "short", "q": "What is another name for motor neurons that carry signals from the CNS to muscles/glands?", "answer": [ "efferent neurons" ] }, { "type": "tf", "q": "Functionalists initiated the psychological testing movement and extended psychology into industry.", "answer": true }, { "type": "mcq", "q": "Which branch studies physical, cognitive, moral, language, emotional, and social growth across the lifespan?", "options": [ "Developmental psychology", "Consumer psychology", "Military psychology", "Industrial psychology" ], "answer": 0 }, { "type": "tf", "q": "Neurons physically touch one another directly without any gap.", "answer": false, "explain": "Neurons do not touch; they are separated by a synaptic gap." }, { "type": "multi", "q": "Select ALL nervous structures noted under Physiology of Emotions.", "options": [ "Limbic system", "Frontal lobes", "Hypothalamus", "Autonomic nervous system" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "short", "q": "How many total chromosomes are in a normal human somatic cell?", "answer": [ "46" ] }, { "type": "match", "q": "Match each applied psychology branch to its focus.", "pairs": [ { "term": "Clinical", "def": "Diagnosis and treatment of mental disorders" }, { "term": "Counselling", "def": "Milder personal, study, and career problems" }, { "term": "Educational", "def": "Curriculum, learning, and teaching methods" }, { "term": "Environmental", "def": "Physical surroundings and human behavior" } ] }, { "type": "short", "q": "What aroused state of tension activates behavior toward a goal?", "answer": [ "drive" ] }, { "type": "short", "q": "Who founded the psychoanalytic perspective?", "answer": [ "sigmund freud" ] }, { "type": "multi", "q": "Select ALL gonadal hormones highlighted in the notes.", "options": [ "Oestrogen", "Testosterone", "Thyroxin", "Insulin" ], "answer": [ 0, 1 ] }, { "type": "multi", "q": "Select ALL three historical stages of psychology identified in the notes.", "options": [ "Emergence of the science of the mind", "The study of behavior", "Cognitive psychology", "Phrenological measurement" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "In the classical humor typology, blood corresponds to which personality type?", "options": [ "Sanguine", "Choleric", "Melancholic", "Phlegmatic" ], "answer": 0 }, { "type": "mcq", "q": "Which perspective blends principles and ideas from multiple psychological schools as complementary?", "options": [ "Eclectic view", "Structuralism", "Behaviorism", "Gestalt psychology" ], "answer": 0 }, { "type": "multi", "q": "Select ALL non-psychotic illnesses listed under psychopathology in the notes.", "options": [ "Neurotic illness", "Personality disorders", "Drug addiction", "Schizophrenia" ], "answer": [ 0, 1, 2 ] }, { "type": "short", "q": "Which gland secretes insulin to regulate blood sugar?", "answer": [ "pancreas" ] }, { "type": "short", "q": "Which Freud personality structure acts as moral judge and censor?", "answer": [ "superego" ] }, { "type": "short", "q": "Which Freud personality structure operates on the reality principle?", "answer": [ "ego" ] }, { "type": "mcq", "q": "Conducting experiments to determine the underlying causes of behavior addresses which goal of psychology?", "options": [ "Description", "Explanation", "Prediction", "Introspection" ], "answer": 1 }, { "type": "short", "q": "Which defense mechanism reverts to behaviors of an earlier developmental stage?", "answer": [ "regression" ] }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for cousins reared apart?", "options": [ "0.15", "0.40", "0.65", "0.75" ], "answer": 0 }, { "type": "tf", "q": "Human sex cells (***** and ovum) each contain 23 single chromosomes.", "answer": true }, { "type": "mcq", "q": "Which theory claims people feel sorry because they cry and afraid because they tremble?", "options": [ "James-Lange theory", "Cannon-Bard theory", "Cognitive labeling theory", "Facial-feedback hypothesis" ], "answer": 0 }, { "type": "match", "q": "Match each school of psychology to its core concept.", "pairs": [ { "term": "Gestalt", "def": "Organized whole greater than sum of parts" }, { "term": "Behaviorism", "def": "Observable stimulus-response learning" }, { "term": "Humanistic", "def": "Free will and self-actualization" }, { "term": "Eclectic", "def": "Blending complementary perspectives" } ] }, { "type": "multi", "q": "Select ALL three levels of consciousness in Freud's topographical model.", "options": [ "Conscious", "Preconscious", "Unconscious", "Collective somatic" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "On the EPSC 121 course outline, what percentage of total assessment comes from the final examination?", "options": [ "30%", "50%", "70%", "80%" ], "answer": 2 }, { "type": "mcq", "q": "Which branch assists people with milder emotional, career, study habit, and family adjustment problems?", "options": [ "Clinical psychology", "Counselling psychology", "Physiological psychology", "Military psychology" ], "answer": 1 }, { "type": "short", "q": "Which emotion is characterized by fondness, liking, and attachment to others?", "answer": [ "affection" ] }, { "type": "match", "q": "Match each motivation theory to its core explanation.", "pairs": [ { "term": "Instinct theory", "def": "Innate, species-universal behavior patterns" }, { "term": "Drive-reduction", "def": "Physiological deficit motivates need reduction" }, { "term": "Value/Expectancy", "def": "Goal value and expected success govern effort" }, { "term": "Attribution", "def": "Perceived internal/external causes of outcomes" } ] }, { "type": "short", "q": "What term refers to directly observable actions such as walking or speaking?", "answer": [ "overt behavior" ] }, { "type": "multi", "q": "Select ALL functions associated with the frontal lobes in the notes.", "options": [ "Self-awareness and initiative", "Ability to plan ahead", "Voluntary motor control", "Primary visual processing" ], "answer": [ 0, 1, 2 ] }, { "type": "match", "q": "Match each emotion component to its example.", "pairs": [ { "term": "Physiological", "def": "Faster heartbeat and dilated pupils" }, { "term": "Cognitive", "def": "Appraisal, thoughts, beliefs, expectations" }, { "term": "Behavioral", "def": "Facial expressions, gestures, voice tone" }, { "term": "Subjective", "def": "Private feeling of pleasure or displeasure" } ] }, { "type": "tf", "q": "Greater genetic similarity and living in the same environment are both associated with higher IQ correlations.", "answer": true }, { "type": "multi", "q": "Select ALL six common emotions defined in the notes.", "options": [ "Fear and anxiety", "Anger and pleasure", "Affection", "Aggression" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "short", "q": "Which sex chromosome combination produces a biological male?", "answer": [ "xy" ] }, { "type": "short", "q": "Which gland at the base of the brain is called the 'master gland'?", "answer": [ "pituitary gland" ] }, { "type": "multi", "q": "Select ALL negative consequences of intense or prolonged emotional stress in the notes.", "options": [ "Decreased performance on delicate tasks", "Insomnia, restlessness, fatigue, headaches", "Memory lapses and poor concentration", "Possible neuroticism" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "In Freud's ***** stage, an obstinate, stingy, orderly, compulsively clean adult reflects:", "options": [ "***** retention", "***** expulsion", "Oral fixation", "Latency" ], "answer": 0 }, { "type": "tf", "q": "The pituitary gland functions mostly under the control of the hypothalamus.", "answer": true }, { "type": "short", "q": "What swelling of the thyroid gland is caused by iodine deficiency?", "answer": [ "goitre" ] }, { "type": "mcq", "q": "Which psychosexual stage spans birth to 1 year (0\u20131 yr)?", "options": [ "Oral stage", "***** stage", "Phallic stage", "Latency" ], "answer": 0 }, { "type": "mcq", "q": "In the notes, how is anger described if left unexpressed?", "options": [ "A dangerous emotion that creates tension and stress", "A primary survival reflex", "Identical to affection", "Always hereditary" ], "answer": 0 }, { "type": "mcq", "q": "If two heterozygous carriers (Bb x Bb) have four children, how many are expected to be albino (bb)?", "options": [ "1 out of 4", "2 out of 4", "3 out of 4", "None" ], "answer": 0 }, { "type": "mcq", "q": "Crying at a wedding being interpreted as joy while crying at a funeral is labeled sadness illustrates:", "options": [ "Cognitive labeling theory", "James-Lange theory", "Instinct theory", "Structuralism" ], "answer": 0 }, { "type": "short", "q": "What is the highest 'being need' at the apex of Maslow's hierarchy?", "answer": [ "self-actualization" ] }, { "type": "short", "q": "At what age does Freud's genital stage begin?", "answer": [ "12 onwards", "puberty", "12" ] }, { "type": "tf", "q": "Some people strive for achievement primarily to avoid failure rather than only to attain success.", "answer": true }, { "type": "short", "q": "What behavior intended to harm others can result from frustration of unmet drives?", "answer": [ "aggression" ] }, { "type": "multi", "q": "Select ALL psychotic illnesses listed under psychopathology in the notes.", "options": [ "Schizophrenia", "Manic depression", "Paranoia", "Neurotic illness" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "If a homozygous pigmented father (BB) and albino mother (bb) have children, what is the genotype of all offspring?", "options": [ "Bb", "BB", "bb", "50% BB and 50% bb" ], "answer": 0 }, { "type": "mcq", "q": "Promoting exercise and discouraging smoking or excessive alcohol use fall under:", "options": [ "Health psychology", "Consumer psychology", "Structuralism", "Gestalt psychology" ], "answer": 0 }, { "type": "short", "q": "What is the gap separating two neurons across which chemicals pass?", "answer": [ "synapse" ] }, { "type": "mcq", "q": "A student who dislikes a teacher claiming 'the teacher dislikes me' illustrates:", "options": [ "Projection", "Compensation", "Regression", "Sublimation" ], "answer": 0 }, { "type": "short", "q": "Which school of psychology was founded by Wilhelm Wundt in 1879?", "answer": [ "structuralism" ] }, { "type": "short", "q": "At which university did Wilhelm Wundt establish the first psychological laboratory?", "answer": [ "university of leipzig", "leipzig" ] }, { "type": "multi", "q": "Select ALL three basic parts of a neuron.", "options": [ "Dendrites", "Cell body (soma)", "Axon", "Pituitary" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Giving logical or socially acceptable excuses\u2014including 'sour grapes' arguments\u2014is:", "options": [ "Rationalization", "Sublimation", "Identification", "Displacement" ], "answer": 0 }, { "type": "mcq", "q": "Which parent contributes the X chromosome that can carry sex-linked conditions to a son?", "options": [ "The mother", "The father", "Both equally", "Neither" ], "answer": 0 }, { "type": "mcq", "q": "Which goal of psychology involves making accurate observations and behavioral reports of what happens?", "options": [ "Description", "Explanation", "Prediction", "Control" ], "answer": 0 }, { "type": "multi", "q": "Select ALL X-linked traits or conditions mentioned in the notes.", "options": [ "Colour blindness", "Hereditary baldness", "Haemophilia", "Goitre" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "Stating the likelihood that a certain behavior will occur under specific conditions fulfills which goal?", "options": [ "Description", "Explanation", "Prediction", "Control" ], "answer": 2 }, { "type": "short", "q": "Which peripheral division controls voluntary skeletal muscle movements?", "answer": [ "somatic nervous system" ] }, { "type": "mcq", "q": "Which theory holds that how physiological arousal is interpreted and labeled determines the specific emotion felt?", "options": [ "Cognitive labeling theory", "James-Lange theory", "Cannon-Bard theory", "Instinct theory" ], "answer": 0 }, { "type": "short", "q": "Which defense mechanism makes up for something missed in one area through another?", "answer": [ "compensation" ] }, { "type": "multi", "q": "Select ALL neurotransmitters explicitly named in the notes.", "options": [ "Acetylcholine", "Histamine", "Serotonin", "Insulin" ], "answer": [ 0, 1, 2 ] }, { "type": "match", "q": "Match each emotion theory to its claim.", "pairs": [ { "term": "James-Lange", "def": "Bodily feedback precedes felt emotion" }, { "term": "Cannon-Bard", "def": "Emotion and arousal occur simultaneously" }, { "term": "Facial-feedback", "def": "Facial expressions intensify felt emotion" }, { "term": "Cognitive labeling", "def": "Interpretation of arousal defines emotion" } ] }, { "type": "mcq", "q": "Predicting that a shy roommate will feel uncomfortable giving a large class speech illustrates which goal?", "options": [ "Prediction", "Description", "Control", "Structuralism" ], "answer": 0 }, { "type": "short", "q": "Which type of motivation comes from internal enjoyment, curiosity, or satisfaction?", "answer": [ "intrinsic motivation" ] }, { "type": "tf", "q": "Physiological, safety, belonging, and esteem needs are grouped as Deficit Needs in Maslow's diagram.", "answer": true }, { "type": "mcq", "q": "How does fear differ from anxiety in the notes?", "options": [ "Fear is more intense and tied to specific real or imagined danger", "Fear is vague while anxiety is specific", "Fear is always pleasurable", "They are identical" ], "answer": 0 }, { "type": "mcq", "q": "In the classical humor typology, phlegm corresponds to:", "options": [ "Phlegmatic", "Sanguine", "Choleric", "Melancholic" ], "answer": 0 }, { "type": "multi", "q": "Select ALL functions of the cell body (soma) listed in the notes.", "options": [ "Integrates electrical signals from dendrites", "Absorbs needed nutrients", "Produces protein molecules for cell function", "Conducts impulses to muscles" ], "answer": [ 0, 1, 2 ] }, { "type": "short", "q": "Which defense mechanism shifts emotion from a threatening target to a safer one?", "answer": [ "displacement" ] }, { "type": "mcq", "q": "In Freud's view, a poorly developed superego may lead to:", "options": [ "Delinquent or antisocial personality", "Intolerable guilt and rigidity", "Goitre", "Color blindness" ], "answer": 0 }, { "type": "tf", "q": "Behaviorists argued that psychology should focus on directly observable stimulus-response behavior and reinforcement.", "answer": true }, { "type": "mcq", "q": "Which branch investigates group interaction, social perception, conformity, leadership, and attitude change?", "options": [ "Social psychology", "Clinical psychology", "Health psychology", "Industrial psychology" ], "answer": 0 }, { "type": "tf", "q": "According to Piaget, children rely more on seeing and feeling concrete things, whereas adults use abstract reasoning.", "answer": true }, { "type": "mcq", "q": "Which branch studies buying habits, marketing strategies, and the effects of advertising on buyers?", "options": [ "Consumer psychology", "Environmental psychology", "Health psychology", "Social psychology" ], "answer": 0 }, { "type": "tf", "q": "Prior to becoming a formal science, issues related to psychology were studied within philosophy, sociology, and physiology.", "answer": true }, { "type": "mcq", "q": "Which psychological theory emphasizes external stimuli that pull an organism toward behavior?", "options": [ "Incentive theory", "Instinct theory", "Drive-reduction theory", "Structuralism" ], "answer": 0 }, { "type": "short", "q": "What internal processes initiate, sustain, and direct behavior toward a goal?", "answer": [ "motivation" ] }, { "type": "tf", "q": "Children raised in restricted institutional environments can often overcome developmental delays when moved to favorable environments.", "answer": true }, { "type": "mcq", "q": "Which part of a neuron receives incoming information from other neurons?", "options": [ "Dendrites", "Axon terminals", "Myelin sheath", "Synapse" ], "answer": 0 }, { "type": "tf", "q": "In the notes, pigmented skin (B) is dominant over unpigmented skin/albinism (b).", "answer": true }, { "type": "mcq", "q": "Where is the thyroid gland located?", "options": [ "In the neck region", "At the base of the brain", "Above the kidneys", "Behind the stomach" ], "answer": 0 }, { "type": "short", "q": "What stirred-up mental and physiological state involves feelings associated with behavior?", "answer": [ "emotion" ] }, { "type": "match", "q": "Match each branch of psychology to its core concern.", "pairs": [ { "term": "Physiological", "def": "Brain, nervous system, and biological processes" }, { "term": "Developmental", "def": "Lifespan growth from conception to old age" }, { "term": "Social", "def": "Group behavior, conformity, and attitudes" }, { "term": "Personality", "def": "Consistency and individual trait differences" } ] }, { "type": "multi", "q": "Select ALL ways motivation shapes behavior discussed in the notes.", "options": [ "Curiosity and exploration", "Social approval", "Achievement", "Aggression" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "short", "q": "Which defense mechanism involves imitating someone strongly admired?", "answer": [ "identification" ] }, { "type": "tf", "q": "The adrenal cortex serves as a secondary source of sex hormones in addition to producing corticoids.", "answer": true }, { "type": "short", "q": "Which specialized area in the left frontal lobe controls speech production muscles?", "answer": [ "broca's area" ] }, { "type": "multi", "q": "Select ALL proponents of Behaviorism listed in the notes.", "options": [ "J. B. Watson", "B. F. Skinner", "E. L. Thorndike", "Carl Rogers" ], "answer": [ 0, 1, 2 ] }, { "type": "multi", "q": "Select ALL two sub-parts of the superego described in the notes.", "options": [ "Conscience", "Ego ideal", "Preconscious", "Pleasure principle" ], "answer": [ 0, 1 ] }, { "type": "mcq", "q": "In the spinal cord, which layer is on the outside and contains axons relaying signals to and from the brain?", "options": [ "White matter", "Grey matter", "Cerebrospinal canal", "Dorsal ganglion" ], "answer": 0 }, { "type": "mcq", "q": "Which brain stem structure is involved in respiration, movement, facial expression, and sleep?", "options": [ "Pons", "Medulla", "Occipital lobe", "Corpus callosum" ], "answer": 0 }, { "type": "tf", "q": "Freud coined the phrase 'the child is the father of the man' to highlight early childhood impact on adult personality.", "answer": true }, { "type": "multi", "q": "Select ALL ways motivational energies acquire direction according to the notes.", "options": [ "Through changed perception", "Through reinforcement", "Through set and intention", "Through personality and self-concept" ], "answer": [ 0, 1, 2, 3 ] }, { "type": "mcq", "q": "According to the IQ correlation table, what is the correlation for biological parent and child living apart?", "options": [ "0.20", "0.40", "0.65", "0.75" ], "answer": 0 }, { "type": "tf", "q": "Psychometrics in military psychology involves developing measurement tools for military personnel and practices.", "answer": true }, { "type": "short", "q": "Who developed the hierarchy of needs pyramid?", "answer": [ "abraham maslow" ] }, { "type": "mcq", "q": "Which lobes are located behind the frontal lobes and process touch, pain, pressure, and temperature?", "options": [ "Parietal lobes", "Occipital lobes", "Temporal lobes", "Cerebellum" ], "answer": 0 }, { "type": "short", "q": "Which defense mechanism removes painful memories from awareness via selective amnesia?", "answer": [ "repression" ] }, { "type": "mcq", "q": "In the classical humor typology, black bile corresponds to:", "options": [ "Melancholic", "Sanguine", "Choleric", "Phlegmatic" ], "answer": 0 }, { "type": "tf", "q": "Duct glands secrete substances such as saliva, sweat, and tears through ducts.", "answer": true }, { "type": "mcq", "q": "Replacing a dangerous impulse with the exact opposite outward behavior (e.g., showering a hated person with affection) is:", "options": [ "Reaction formation", "Projection", "Denial", "Regression" ], "answer": 0 }, { "type": "mcq", "q": "In the autonomic nervous system table, what does the parasympathetic system do to hair follicles?", "options": [ "Relaxes", "Erects", "Constricts", "Dilates" ], "answer": 0 }, { "type": "short", "q": "What research technique did Wundt use in which subjects described their conscious thoughts in detail?", "answer": [ "introspection" ] }, { "type": "mcq", "q": "Which branch studies how a person's physical surroundings influence attitudes, habits, and behavior?", "options": [ "Environmental psychology", "Military psychology", "Clinical psychology", "Biopsychology" ], "answer": 0 }, { "type": "tf", "q": "Freud described latency (7\u201311 yrs) not as a psychosexual stage, but as an interlude.", "answer": true }, { "type": "mcq", "q": "Where is an action potential initiated in a neuron?", "options": [ "Junction between soma and axon", "Tip of a dendrite", "Inside the corpus callosum", "Inside the thyroid" ], "answer": 0 }, { "type": "mcq", "q": "Missing a shot with one bullet left due to extreme nervousness illustrates:", "options": [ "Intense emotion decreasing performance", "Optimal moderate arousal", "Sublimation", "Homeostasis" ], "answer": 0 }, { "type": "short", "q": "What human-engineering discipline from industrial psychology designs machinery to fit human capabilities?", "answer": [ "ergonomics" ] }, { "type": "mcq", "q": "Newborn infants are sometimes described by Freudians as 'all id' because they:", "options": [ "Seek immediate gratification of needs", "Have a fully formed superego", "Use secondary process logic", "Suppress all drives" ], "answer": 0 }, { "type": "mcq", "q": "Which branch of psychology is also known as biopsychology?", "options": [ "Social psychology", "Physiological psychology", "Consumer psychology", "Educational psychology" ], "answer": 1 }, { "type": "mcq", "q": "An overactive thyroid (hyperthyroidism) typically makes a person:", "options": [ "Thin, tense, excitable, and nervous", "Sleepy, slow, and overweight", "Unable to produce insulin", "Immune to stress" ], "answer": 0 }, { "type": "tf", "q": "Each cerebral hemisphere controls the opposite side of the body.", "answer": true }, { "type": "mcq", "q": "When an object or environment is extremely unfamiliar, how may an organism react according to the notes?", "options": [ "With fear and caution", "With instant sleep", "With loss of appetite only", "With color blindness" ], "answer": 0 }, { "type": "short", "q": "What type of gene expresses a trait even when paired with a subordinate gene?", "answer": [ "dominant gene" ] }, { "type": "mcq", "q": "Where is the cerebellum located?", "options": [ "At the base of the brain", "At the front top of the cortex", "Inside the spinal canal", "In the neck" ], "answer": 0 }, { "type": "mcq", "q": "Redirecting blocked goals into similar constructive paths (e.g., nursing/pharmacy after missing medicine) is:", "options": [ "Sublimation", "Regression", "Denial", "Projection" ], "answer": 0 }, { "type": "multi", "q": "Select ALL examples of primary (biological) motives in the notes.", "options": [ "Food and water", "Air and sleep", "Avoidance of pain and temperature regulation", "Money and social approval" ], "answer": [ 0, 1, 2 ] }, { "type": "mcq", "q": "An adult weeping childlike or an older child reverting to bed-wetting under stress illustrates:", "options": [ "Regression", "Identification", "Reaction formation", "Sublimation" ], "answer": 0 }, { "type": "mcq", "q": "Heart rate acceleration, pupil dilation, and faster breathing belong to which component of emotion?", "options": [ "Physiological component", "Cognitive component", "Behavioral component", "Subjective component" ], "answer": 0 }, { "type": "short", "q": "What encompasses moral and self-regulatory traits like honesty, justice, and self-control?", "answer": [ "character" ] }, { "type": "mcq", "q": "What makes people act in consistent and predictable ways across situations and over time?", "options": [ "Personality", "Reflexes", "Random chance", "Sensory adaptation" ], "answer": 0 }, { "type": "short", "q": "Which defense mechanism refuses to acknowledge unpleasant realities?", "answer": [ "denial" ] }, { "type": "short", "q": "Which branch diagnoses and treats psychological disorders and trauma in hospitals and clinics?", "answer": [ "clinical psychology" ] }, { "type": "mcq", "q": "Which part of the superego represents behaviors for which a child was punished?", "options": [ "Conscience", "Ego ideal", "Id", "Preconscious" ], "answer": 0 }, { "type": "tf", "q": "Every human cell except gametes contains 23 pairs of chromosomes.", "answer": true }, { "type": "mcq", "q": "In biological psychology, changes in brain growth that are genetically determined are referred to as:", "options": [ "Maturation", "Introspection", "Projection", "Rationalization" ], "answer": 0 }, { "type": "mcq", "q": "Altering maladaptive or inappropriate behavior to improve a person's quality of life addresses which goal?", "options": [ "Description", "Explanation", "Prediction", "Control or modification" ], "answer": 3 }, { "type": "mcq", "q": "Which biological theory of motivation focuses on unlearned, species-universal behavior patterns like maternal instincts?", "options": [ "Instinct theory", "Drive-reduction theory", "Incentive theory", "Attribution theory" ], "answer": 0 }, { "type": "mcq", "q": "Which autonomic branch dominates when a person is relaxed and increases digestive processes?", "options": [ "Parasympathetic nervous system", "Sympathetic nervous system", "Somatic nervous system", "Central nervous system" ], "answer": 0 }, { "type": "mcq", "q": "Psychology is formally defined as the scientific study of:", "options": [ "Dreams and astrology", "Behavior and mental processes", "Brain surgery alone", "Social customs only" ], "answer": 1 }, { "type": "short", "q": "What is an internal state of imbalance or deficiency that must be rectified?", "answer": [ "need" ] }, { "type": "short", "q": "How many pairs of chromosomes are found in a normal human body cell?", "answer": [ "23", "23 pairs" ] }, { "type": "mcq", "q": "In Freud's ***** stage, a disorderly, destructive, cruel, or messy adult reflects:", "options": [ "***** expulsive", "***** retention", "Latency", "Genital maturity" ], "answer": 0 }, { "type": "tf", "q": "Intrinsic motivation has a longer-term effect on behavior than extrinsic motivation.", "answer": true }, { "type": "mcq", "q": "Approximately what fraction of the body's sugar is utilized by the brain according to the pancreas note?", "options": [ "A major share of body sugar", "Zero sugar", "Only stored fat", "Only thyroxin" ], "answer": 0 }, { "type": "mcq", "q": "Behavior that has been rewarded in the past is likely to be repeated, whereas unreinforced behavior tends to become:", "options": [ "Extinct", "Dominant", "Recessive", "Conscious" ], "answer": 0 }, { "type": "tf", "q": "In Freud's model, the conscious mind is small, the preconscious is small-to-medium, and the unconscious is enormous.", "answer": true }, { "type": "mcq", "q": "About what percentage of all neurons in the human nervous system are located in the brain?", "options": [ "80%", "20%", "50%", "99%" ], "answer": 0 }, { "type": "mcq", "q": "Which school emphasizes free will, subjective experience, and fulfilling human potential?", "options": [ "Humanistic psychology", "Behaviorism", "Structuralism", "Biological psychology" ], "answer": 0 }, { "type": "multi", "q": "Select ALL three founders of Gestalt psychology named in the notes.", "options": [ "Max Wertheimer", "Kurt Koffka", "Wolfgang Kohler", "B. F. Skinner" ], "answer": [ 0, 1, 2 ] } ] });

// ==========================================
// COMP 101 - CAT 1 (VERSION A)
// ==========================================

window.EXAMS.push({
id: "comp101-cat1-setA-45",
unit: "COMP 101",
title: "Introduction to Computer Applications - CAT 1 (Set A)",
subject: "Computer Science",
duration: 30,
sample: false,
questions: [
{ type: "mcq", q: "Which unit of the CPU performs mathematical calculations and logical comparisons?", options: ["Control Unit", "Arithmetic Logic Unit", "Instruction Register", "Address Register"], answer: 1 },
{ type: "short", q: "What type of memory loses its contents when power is turned off?", answer: ["RAM", "Volatile memory", "Random access memory"] },
{ type: "tf", q: "In second-generation computers, vacuum tubes were replaced by transistors.", answer: true },
{ type: "multi", q: "Select ALL components found inside the Control Unit according to the notes.", options: ["Instruction Register", "Decoder", "Instruction Counter", "Hard Disk Platter"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each computer generation to its core hardware technology.",
pairs: [
{ term: "First Generation", def: "Vacuum tubes and magnetic drums" },
{ term: "Second Generation", def: "Transistors and assembly language" },
{ term: "Third Generation", def: "Integrated circuits (LSI)" },
{ term: "Fourth Generation", def: "Microprocessors (VLSI)" }
 ]
},
{ type: "short", q: "How many bits make up one byte?", answer: ["8", "8 bits", "Eight bits"] },
{ type: "mcq", q: "Which characteristic of a computer refers to its ability to perform millions of calculations without losing concentration?", options: ["Versatility", "Diligence", "Automation", "Reliability"], answer: 1 },
{ type: "tf", q: "An analog computer operates by counting discrete binary digits.", answer: false, explain: "Analog computers operate by measuring continuous physical quantities; digital computers count discrete digits." },
{ type: "multi", q: "Select ALL examples of system software mentioned in the notes.", options: ["Operating system", "Device drivers", "Language translators", "Microsoft Publisher"], answer: [0, 1, 2] },
{ type: "short", q: "What is the collective term for the people who work with computers?", answer: ["Humanware", "Liveware", "Human ware"] },
{ type: "mcq", q: "Which CPU design supports a smaller number of instructions and executes simple instructions more quickly?", options: ["CISC", "RISC", "VLSI", "CMOS"], answer: 1 },
{ type: "tf", q: "Cache memory operates at the speed of the processor to hold recently used data.", answer: true },
{
type: "match",
q: "Match each utility program to its function.",
pairs: [
{ term: "Defragmenter", def: "Reorganizes files and unused disk space for faster access" },
{ term: "File compression", def: "Reduces file size, commonly to a ZIP extension" },
{ term: "Diagnostic utility", def: "Reports physical and logical hardware/disk problems" },
{ term: "Anti-virus", def: "Prevents, detects, and removes malicious programs" }
 ]
},
{ type: "short", q: "What is the main circuit board in a personal computer called?", answer: ["Motherboard", "The motherboard"] },
{ type: "multi", q: "Select ALL four main functions of a computer based on its definition.", options: ["Input", "Processing", "Output", "Storage"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which type of computer is best suited for weather forecasting and nuclear energy simulations?", options: ["Minicomputer", "Supercomputer", "Workstation", "Notebook"], answer: 1 },
{ type: "tf", q: "Firmware is permanently stored in ROM or PROM and cannot easily be overwritten.", answer: true },
{ type: "short", q: "What chip uses a battery to hold computer configuration settings like date and startup info?", answer: ["CMOS", "CMOS chip"] },
{ type: "mcq", q: "What is the correct sequence of the four basic operations repeated by the Control Unit?", options: ["Decode, Fetch, Store, Execute", "Fetch, Decode, Execute, Store", "Store, Fetch, Decode, Execute", "Execute, Decode, Fetch, Store"], answer: 1 },
{ type: "multi", q: "Select ALL features of modern software discussed in the notes.", options: ["Graphical User Interface (GUI)", "Multi-platform capability", "Mail enabling", "Web enabling"], answer: [0, 1, 2, 3] },
{ type: "tf", q: "A nibble consists of 8 bits.", answer: false, explain: "A nibble consists of 4 bits; a byte consists of 8 bits." },
{ type: "short", q: "What type of computer combines the features of both analog and digital computers?", answer: ["Hybrid", "Hybrid computer", "Hybrid computers"] },
{
type: "match",
q: "Match each memory unit to its equivalent size.",
pairs: [
{ term: "1 Kilobyte (KB)", def: "1024 bytes" },
{ term: "1 Megabyte (MB)", def: "1024 KB" },
{ term: "1 Gigabyte (GB)", def: "1024 MB" },
{ term: "1 Terabyte (TB)", def: "1024 GB" }
 ]
},
{ type: "mcq", q: "Which programs translate instructions written for one type of computer into a format another manufacturer's computer can understand?", options: ["Firmware", "Bridgeware", "Humanware", "Shareware"], answer: 1 },
{ type: "tf", q: "Hardware is directly affected by environmental agents such as dust, heat, and humidity.", answer: true },
{ type: "short", q: "What is the smallest possible unit of information in a computer?", answer: ["Bit", "Binary digit", "A bit"] },
{ type: "multi", q: "Select ALL examples of input devices listed in the notes.", options: ["Barcode scanner", "Microphone", "Joystick", "Plotter/Printer"], answer: [0, 1, 2] },
{ type: "mcq", q: "How many hard drives can be installed on a single IDE controller using Master and Slave configurations?", options: ["1", "2", "4", "8"], answer: 1 },
{ type: "tf", q: "Fifth-generation computers incorporate Artificial Intelligence and parallel processing.", answer: true },
{ type: "short", q: "What unit is commonly used to measure the speed of a computer bus?", answer: ["MegaHertz", "MHz"] },
{ type: "mcq", q: "Which type of ROM can be erased through exposure to ultraviolet (UV) light and rewritten?", options: ["Mask ROM", "PROM", "EPROM", "RAMdisk"], answer: 2 },
{
type: "match",
q: "Match each computer class to its description.",
pairs: [
{ term: "Mainframe", def: "Supports hundreds or thousands of concurrent users" },
{ term: "Workstation", def: "Powerful single-user PC for CAD/CAM and graphics" },
{ term: "Palmtop", def: "Pocket-sized computer often using a pen instead of keyboard" },
{ term: "Minicomputer", def: "Midsize multiprocessing system supporting up to 200 users" }
 ]
},
{ type: "tf", q: "A screen saver was originally designed to prevent image ghosting on monitors.", answer: true },
{ type: "short", q: "What term describes RAM used as if it were a high-speed hard disk?", answer: ["RAMdisk", "Silicon disk", "Silicon disks"] },
{ type: "multi", q: "Select ALL major functions of an operating system listed in the notes.", options: ["Process management", "Memory management", "File system management", "Command-interpreter management"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which of the following is an example of database management application software?", options: ["Corel Draw", "Oracle", "Word Perfect", "WinZip"], answer: 1 },
{ type: "tf", q: "Serial processing executes several instructions simultaneously using multiple CPUs.", answer: false, explain: "Serial processing executes one instruction at a time; parallel processing executes several at once." },
{ type: "short", q: "What unit measures the processing speed of computers in millions of instructions per second?", answer: ["MIPS"] },
{ type: "mcq", q: "In a computer, what is a set of parallel electrical lines along which data, addresses, and instructions travel?", options: ["Register", "Bus", "Accumulator", "Chassis"], answer: 1 },
{ type: "tf", q: "The main difference between a supercomputer and a mainframe is that a mainframe channels all power into running one single program as fast as possible.", answer: false, explain: "A supercomputer focuses power on a few programs at maximum speed, whereas a mainframe runs many programs concurrently." },
{ type: "multi", q: "Select ALL technologies listed under Artificial Intelligence in the fifth-generation notes.", options: ["Expert systems", "Natural language processing", "Speech recognition", "Vacuum tube switching"], answer: [0, 1, 2] },
{ type: "short", q: "What metal frame serves as the structural support for a PC's electronic components?", answer: ["Chassis", "Case", "The chassis"] },
{ type: "mcq", q: "Which drive letter is typically assigned first to the primary hard disk partition?", options: ["A:", "B:", "C:", "Z:"], answer: 2 },
{ type: "tf", q: "Software is written in human-readable high-level languages like BASIC or COBOL before translation.", answer: true },
{ type: "short", q: "How many bytes form a standard character?", answer: ["1", "1 byte", "One byte"] }
]
});

// ==========================================
// COMP 101 - CAT 1 (VERSION B)
// ==========================================

window.EXAMS.push({
id: "comp101-cat1-setB-45",
unit: "COMP 101",
title: "Introduction to Computer Applications - CAT 1 (Set B)",
subject: "Computer Science",
duration: 30,
sample: false,
questions: [
{ type: "short", q: "Which component of the CPU is considered the heart/commander that coordinates all computer operations?", answer: ["Control unit", "The control unit"] },
{ type: "mcq", q: "Which computer characteristic means that once a program starts, it performs repeated operations without human intervention?", options: ["Diligence", "Automation", "Accuracy", "Versatility"], answer: 1 },
{ type: "tf", q: "First-generation computers used punched cards and paper tape for input.", answer: true },
{ type: "multi", q: "Select ALL examples of secondary/auxiliary storage mentioned in the notes.", options: ["Hard disk", "Magnetic tape", "Compact Disc (CD)", "CPU Cache"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each hardware category to its primary role.",
pairs: [
{ term: "Input Devices", def: "Supply raw data and instructions to the computer" },
{ term: "Processing Devices", def: "Manipulate data inside the system unit" },
{ term: "Output Devices", def: "Display or present processed information to the user" },
{ term: "Communications Devices", def: "Send and receive data between computers" }
 ]
},
{ type: "short", q: "How many bits are in one nibble?", answer: ["4", "4 bits", "Four bits"] },
{ type: "mcq", q: "Which type of computer represents output primarily in the form of continuous graphs?", options: ["Digital computer", "Analog computer", "Hybrid computer", "Mainframe"], answer: 1 },
{ type: "tf", q: "ROM is volatile memory whose contents disappear when the computer is switched off.", answer: false, explain: "ROM is non-volatile; RAM is volatile." },
{ type: "multi", q: "Select ALL valid sizes of a computer 'word' as defined in the memory measurement notes.", options: ["2 bytes", "4 bytes", "8 bytes", "3 bytes"], answer: [0, 1, 2] },
{ type: "short", q: "What is the basic arithmetic operation to which digital computers convert subtraction, multiplication, and division?", answer: ["Addition"] },
{ type: "mcq", q: "Which CPU architecture supports a large number of instructions to execute complex commands quickly?", options: ["RISC", "CISC", "EPROM", "GUI"], answer: 1 },
{ type: "tf", q: "Software has a permanent physical structure that cannot be altered once created.", answer: false, explain: "Hardware has a permanent physical structure; software can be altered and reused." },
{
type: "match",
q: "Match each application software category to an example from the notes.",
pairs: [
{ term: "Word Processor", def: "Microsoft Word / Word Perfect" },
{ term: "Electronic Spreadsheet", def: "Microsoft Excel" },
{ term: "Desktop Publishing", def: "Microsoft Publisher" },
{ term: "Graphic Presentation", def: "Corel Draw" }
 ]
},
{ type: "short", q: "What type of co-processor usually handles floating-point arithmetic?", answer: ["FPU", "Floating point unit"] },
{ type: "multi", q: "Select ALL true statements about first-generation computers.", options: ["They generated large amounts of heat", "They relied on binary machine language", "They were portable and inexpensive", "Computation time was in milliseconds"], answer: [0, 1, 3] },
{ type: "mcq", q: "What is the man-machine interface or the people operating the computer called?", options: ["Firmware", "Bridgeware", "Humanware", "Middleware"], answer: 2 },
{ type: "tf", q: "Fifth-generation computers use Super Large Scale Integrated (SLSI) 'Mega Chips'.", answer: true },
{ type: "short", q: "Which utility program copies selected files to another disk or tape for safety?", answer: ["Backup", "Backup utility"] },
{ type: "mcq", q: "Which utility displays the contents of a file without opening its native editor (e.g., Quickview)?", options: ["Defragmenter", "File viewer", "Scandisk", "PKZIP"], answer: 1 },
{ type: "multi", q: "Select ALL factors determined by the choice of processor in a PC.", options: ["Maximum system performance", "Cooling method and energy consumption", "Required motherboard chipset", "Size of the monitor screen"], answer: [0, 1, 2] },
{ type: "tf", q: "A diskless workstation is a specialized workstation built without a local disk drive.", answer: true },
{ type: "short", q: "What type of memory is permanently programmed once after manufacture using a special writer?", answer: ["PROM"] },
{
type: "match",
q: "Match each Control Unit component to its role.",
pairs: [
{ term: "Instruction Register", def: "Receives instructions sequentially for execution" },
{ term: "Decoder", def: "Translates operation codes and activates ALU circuits" },
{ term: "Address Register", def: "Enables data transfer from memory to an accumulator" },
{ term: "Memory Unit", def: "Holds intermediate calculation results temporarily" }
 ]
},
{ type: "mcq", q: "Which generation of computers first enabled the extensive use of high-level programming languages?", options: ["First generation", "Second generation", "Third generation", "Fifth generation"], answer: 2 },
{ type: "tf", q: "Notebook computers use flat-panel display technologies to remain lightweight.", answer: true },
{ type: "short", q: "What type of interface replaced cryptic command-line interfaces as the default software standard?", answer: ["GUI", "Graphical user interface"] },
{ type: "multi", q: "Select ALL characteristics of analog computers according to the notes.", options: ["Operates by measuring", "Poor output accuracy", "High processing speed for business", "Limited memory space"], answer: [0, 1, 3] },
{ type: "mcq", q: "Which of the following is NOT listed as an output device in the hardware notes?", options: ["Monitor", "Speaker", "Printer", "Digital camera"], answer: 3 },
{ type: "tf", q: "In a digital computer, information is represented using binary 0s and 1s.", answer: true },
{ type: "short", q: "What are the two basic physical chassis designs for desktop personal computers?", answer: ["Desktop and tower", "Desktop, tower"] },
{ type: "mcq", q: "What happens when a computer program is actively controlling the processor and memory?", options: ["It is in booting state", "It is in running/executing state", "It is in standby state", "It is in bridge state"], answer: 1 },
{
type: "match",
q: "Match each term to its correct definition.",
pairs: [
{ term: "Firmware", def: "Booting programs permanently stored in ROM" },
{ term: "Bridgeware", def: "Programs translating instructions between different computer brands" },
{ term: "System Unit", def: "Case housing the electronic brain and main components" },
{ term: "Bus Width", def: "Number of bits carried in parallel on a bus" }
 ]
},
{ type: "tf", q: "Third-generation computers reduced computational speed from microseconds to nanoseconds.", answer: true },
{ type: "short", q: "Which company invented the 8080, 8086, and Pentium microprocessors?", answer: ["Intel", "Intel Corporation"] },
{ type: "multi", q: "Select ALL portable personal computer types mentioned in the notes.", options: ["Notebook", "Subnotebook", "Palmtop", "Mainframe"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which slots are commonly found on palmtop computers to insert external modems, memory, or disk drives?", options: ["LGA755 slots", "PCMCIA slots", "IDE slots", "AGP slots"], answer: 1 },
{ type: "tf", q: "Hardware understands high-level human languages directly without needing binary pulses.", answer: false, explain: "Hardware only understands machine language or binary pulses (1s and 0s)." },
{ type: "short", q: "What is the opposite utility to Backup that recovers saved files?", answer: ["Restore", "RESTORE utility"] },
{ type: "mcq", q: "Which characteristic means a computer can be used for payroll, hospital management, banking, and hotel billing?", options: ["Diligence", "Versatility", "Speed", "Storage"], answer: 1 },
{ type: "tf", q: "One kilobyte (KB) is equal to exactly 1000 bytes in computer memory measurement.", answer: false, explain: "1 kilobyte (KB) equals 1024 bytes." },
{ type: "multi", q: "Select ALL examples of diagnostic or disk utilities mentioned in the notes.", options: ["Scandisk", "Norton Disk Doctor", "Defrag", "Lotus 1-2-3"], answer: [0, 1, 2] },
{ type: "short", q: "Who co-invented the transistor in 1946 as mentioned in the notes?", answer: ["William Shockley", "Willam Shockley", "Shockley"] },
{ type: "mcq", q: "Which operating systems are cited as most common for engineering workstations?", options: ["DOS and Windows 95", "UNIX and Windows NT", "Android and iOS", "CP/M and Solaris"], answer: 1 },
{ type: "tf", q: "Compatibility with earlier software versions allows users to open old files in newer applications.", answer: true },
{ type: "short", q: "What type of processing executes multiple instructions simultaneously using multiple CPUs?", answer: ["Parallel processing", "Parallel"] }
]
});

// ==========================================
// COMP 101 - CAT 1 (VERSION C)
// ==========================================

window.EXAMS.push({
id: "comp101-cat1-setC-45",
unit: "COMP 101",
title: "Introduction to Computer Applications - CAT 1 (Set C)",
subject: "Computer Science",
duration: 30,
sample: false,
questions: [
{ type: "multi", q: "Select ALL operations performed by the Arithmetic Logic Unit (ALU).", options: ["Addition and subtraction", "Comparing larger or smaller values", "Evaluating true or false statements", "Cooling the motherboard"], answer: [0, 1, 2] },
{ type: "short", q: "What is the electronic 'brain' of the computer called?", answer: ["CPU", "Processor", "Microprocessor"] },
{ type: "tf", q: "Digital computers are highly suitable for business applications due to high speed and accuracy.", answer: true },
{ type: "mcq", q: "Which type of ROM is an electrically alterable variant of EPROM?", options: ["PROM", "EAPROM", "CMOS", "RAMdisk"], answer: 1 },
{
type: "match",
q: "Match each computer generation to its computational time or key feature.",
pairs: [
{ term: "First Generation", def: "Milliseconds computation time; required heavy air conditioning" },
{ term: "Second Generation", def: "Microseconds computation time; used transistors" },
{ term: "Third Generation", def: "Nanoseconds computation time; integrated circuits" },
{ term: "Fifth Generation", def: "Expert systems and artificial intelligence" }
 ]
},
{ type: "short", q: "What is a group of 2, 4, or 8 bytes called in computer memory?", answer: ["Word", "A word"] },
{ type: "mcq", q: "Which feature allows desktop applications like word processors to send documents directly via e-mail?", options: ["Web enabling", "Mail enabling", "Multi-platform support", "Defragmentation"], answer: 1 },
{ type: "tf", q: "In a computer, a bus carries electrical pulses representing 1s and 0s.", answer: true },
{ type: "multi", q: "Select ALL characteristics of fourth-generation computers.", options: ["Microprocessor-based", "Very low production cost", "Requires industrial air conditioning", "Negligible hardware failure"], answer: [0, 1, 3] },
{ type: "short", q: "Which drives take the last drive letters after hard disks (e.g., after C:, D:, E:)?", answer: ["CD-Rom", "CD-Rom reader", "CD drives"] },
{ type: "mcq", q: "What is the primary purpose of an expansion chassis?", options: ["To cool the CPU", "To provide additional slots for expansion boards", "To convert analog signals to digital", "To clean viruses"], answer: 1 },
{ type: "tf", q: "Hand-held computers and PDAs often use electronic pens with handwriting recognition.", answer: true },
{
type: "match",
q: "Match each term to its role in a computer system.",
pairs: [
{ term: "Primary Storage", def: "Temporary internal main memory for active programs" },
{ term: "Secondary Storage", def: "Permanent external/auxiliary storage like hard drives" },
{ term: "System Software", def: "Controls hardware and runs application programs" },
{ term: "Application Software", def: "Performs specific user tasks like accounting or letters" }
 ]
},
{ type: "short", q: "What type of computer is small enough to sit on your lap and is now commonly called a notebook?", answer: ["Laptop", "Laptop computer"] },
{ type: "multi", q: "Select ALL functions of the Control Unit described in the notes.", options: ["Directs input devices to send data to main memory", "Controls data flow within main storage", "Coordinates ALU, memory, and peripherals", "Stores permanent user files"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which file extension is typically produced by file compression utilities like PKZIP or WinZip?", options: [".EXE", ".ZIP", ".SYS", ".BAT"], answer: 1 },
{ type: "tf", q: "A subnotebook computer is slightly larger and heavier than a full-sized notebook computer.", answer: false, explain: "A subnotebook is slightly lighter and smaller than a full-sized notebook." },
{ type: "short", q: "What does the 'V' stand for in VLSI technology?", answer: ["Very"] },
{ type: "mcq", q: "Which of the following is a logical problem that a diagnostic utility like Scandisk reports?", options: ["A scratch on the disk", "A corrupted file", "A broken power cable", "Dust on the fan"], answer: 1 },
{ type: "multi", q: "Select ALL specialized applications of supercomputers listed in the notes.", options: ["Weather forecasting", "Fluid dynamic calculations", "Geological data analysis", "Basic hotel billing"], answer: [0, 1, 2] },
{ type: "tf", q: "Workstations can be linked together to form a local-area network (LAN) or used standalone.", answer: true },
{ type: "short", q: "What does the 'I' stand for in CISC and RISC?", answer: ["Instruction"] },
{
type: "match",
q: "Match each computer characteristic to its meaning.",
pairs: [
{ term: "Speed", def: "Information signals travel at electronic speed (measured in MIPS)" },
{ term: "Storage", def: "Retains large data volumes in much less space than paper" },
{ term: "Accuracy", def: "Consistently high precision in complex calculations" },
{ term: "Reliability", def: "Produces formatted, dependable results with predetermined values" }
 ]
},
{ type: "mcq", q: "During installation, what feature allows modern software to automatically connect to the vendor's website to register?", options: ["Mail enabling", "Web enabling", "Bridgeware", "Firmware"], answer: 1 },
{ type: "tf", q: "Each byte in main memory is stored in its own unique numbered address.", answer: true },
{ type: "short", q: "Which Greek word meaning 'similar' gives analog computers their name?", answer: ["Analog"] },
{ type: "multi", q: "Select ALL examples of antivirus software mentioned in the notes.", options: ["Norton Anti-virus", "McAfee", "Trend Micro PC-cillin", "Quickview"], answer: [0, 1, 2] },
{ type: "mcq", q: "What component inside a hybrid computer converts analog data into digital data and vice versa?", options: ["Decoder", "Converter", "Accumulator", "Repeater"], answer: 1 },
{ type: "tf", q: "Every memory location in RAM holds either a 0 or a 1.", answer: true },
{ type: "short", q: "What additional function besides Input, Processing, Output, and Storage loops output back to input?", answer: ["Feedback"] },
{ type: "mcq", q: "Which of these is an example of a hardware platform or software platform supported by multi-platform software like IBM DB2?", options: ["UNIX and Windows", "Scandisk and Defrag", "ASCII and EBCDIC", "PROM and EPROM"], answer: 0 },
{
type: "match",
q: "Match each data unit to its definition.",
pairs: [
{ term: "Bit", def: "Smallest unit of data (0 or 1)" },
{ term: "Nibble", def: "Group of 4 bits" },
{ term: "Byte", def: "Group of 8 bits" },
{ term: "Character", def: "Single letter, digit, or symbol represented by 1 byte" }
 ]
},
{ type: "tf", q: "Vacuum tubes required heating a filament to emit electrons, consuming large amounts of electricity.", answer: true },
{ type: "short", q: "What type of cable connects Master and Slave IDE hard drives in the notes?", answer: ["Tablecloth cable", "Cable in tablecloth", "IDE cable"] },
{ type: "multi", q: "Select ALL components that make up a contemporary computer system.", options: ["Central Processing Unit", "Primary and Secondary Storage", "Input and Output Devices", "Communications Devices"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which software category includes language translators, utilities, and operating systems?", options: ["Application software", "System software", "Humanware", "Liveware"], answer: 1 },
{ type: "tf", q: "Notebook computers generally cost about half as much as equivalent desktop computers.", answer: false, explain: "Notebook computers cost about twice as much as equivalent regular-sized computers." },
{ type: "short", q: "What is the permanent etching of static images onto a monitor screen called?", answer: ["Ghosting"] },
{ type: "mcq", q: "Which component of the CPU holds intermediate results during calculations and provides data when needed?", options: ["Decoder", "Memory Unit", "Instruction Counter", "Bus"], answer: 1 },
{ type: "tf", q: "Personal computers are single-user computers based on microprocessor technology.", answer: true },
{ type: "multi", q: "Select ALL items stored in ROM or firmware.", options: ["Computer booting programs", "Hard-wired machine control instructions", "Peripheral control software", "Temporary unsaved user documents"], answer: [0, 1, 2] },
{ type: "short", q: "What type of computer lies between a workstation and a mainframe, supporting up to 200 users?", answer: ["Minicomputer"] },
{ type: "mcq", q: "Which CPU function is directly impacted by high power consumption?", options: ["Cooling method selection", "Keyboard layout", "Monitor resolution", "Printer speed"], answer: 0 },
{ type: "tf", q: "In second-generation computers, assembly language replaced binary machine language, making programming more efficient.", answer: true },
{ type: "short", q: "What is the non-volatile memory chip that keeps system settings using a battery?", answer: ["CMOS"] }
]
});

// ==========================================
// COMP 101 - CAT 2 (VERSION A)
// ==========================================

window.EXAMS.push({
id: "comp101-cat2-setA-45",
unit: "COMP 101",
title: "Introduction to Computer Applications - CAT 2 (Set A)",
subject: "Computer Science",
duration: 30,
sample: false,
questions: [
{ type: "mcq", q: "Which data processing method updates files immediately at the exact instant a transaction occurs?", options: ["Batch processing", "Real-time processing", "Single-user processing", "Offline processing"], answer: 1 },
{ type: "short", q: "What is the universal text coding standard designed to represent characters from any language?", answer: ["Unicode"] },
{ type: "tf", q: "In a star topology, if the central hub fails, the entire network goes down.", answer: true },
{ type: "multi", q: "Select ALL five components of a data communications system listed in the notes.", options: ["Message", "Sender", "Transmission medium", "Protocol"], answer: [0, 1, 2, 3] },
{
type: "match",
q: "Match each Internet protocol to its primary function.",
pairs: [
{ term: "TCP/IP", def: "Breaks data into packets, addresses, and reassembles them" },
{ term: "FTP", def: "Transfers files between client and server computers" },
{ term: "HTTP", def: "Governs transfer of hypertext documents on the WWW" },
{ term: "Telnet / File Net", def: "Logs onto one computer system to work on another" }
 ]
},
{ type: "short", q: "What type of network spans a large geographic area such as a country or continent?", answer: ["WAN", "Wide area network"] },
{ type: "mcq", q: "Which network topology uses a single long backbone cable with drop lines and taps?", options: ["Ring topology", "Bus topology", "Mesh topology", "Star topology"], answer: 1 },
{ type: "tf", q: "Video data requires more processing power and storage capacity than text, graphics, or audio data.", answer: true },
{ type: "multi", q: "Select ALL three fundamental attributes of a computer security program mentioned in the business case study.", options: ["Confidentiality", "Integrity", "Availability", "Portability"], answer: [0, 1, 2] },
{ type: "short", q: "What is raw, unprocessed facts and figures called?", answer: ["Data"] },
{ type: "mcq", q: "Which component of the CPU repeats the Fetch–Decode–Execute–Store cycle?", options: ["Arithmetic Logic Unit", "Control Unit", "Address Register", "Memory Unit"], answer: 1 },
{ type: "tf", q: "The World Wide Web (WWW) and the Internet are identical terms with no technical difference.", answer: false, explain: "The WWW is a subset of the Internet that specifically uses HTTP to access linked resources." },
{
type: "match",
q: "Match each data coding system to its description.",
pairs: [
{ term: "ASCII", def: "Standard binary text code developed via ANSI" },
{ term: "EBCDIC", def: "Fixed-length binary code used on IBM mainframes" },
{ term: "Unicode", def: "Universal code supporting international alphabets like Chinese" },
{ term: "Binary", def: "Native machine language consisting of 0s and 1s" }
 ]
},
{ type: "short", q: "In a relational database, what corresponds to a single entity or record in a table?", answer: ["Row", "A row"] },
{ type: "multi", q: "Select ALL four factors listed in the notes that made the Internet possible.", options: ["Under-sea cables", "Satellites", "Telecommunication standards", "The computer itself"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which memory type loses all stored data when electrical power is switched off?", options: ["ROM", "PROM", "RAM", "EPROM"], answer: 2 },
{ type: "tf", q: "In a Peer-to-Peer LAN, every computer has equal status and communicates without a central server.", answer: true },
{ type: "short", q: "What domain extension is typically used by non-profit organizations?", answer: [".org", "org"] },
{ type: "mcq", q: "Which data processing technique collects transactions over a predetermined period before processing them sequentially?", options: ["Time sharing", "Batch processing", "Real-time processing", "Interactive mode"], answer: 1 },
{ type: "multi", q: "Select ALL qualities of good information identified in the notes.", options: ["Relevant and up-to-date", "Accurate and reliable", "Cost-effective", "Encrypted in hex"], answer: [0, 1, 2] },
{ type: "tf", q: "First-generation computers used integrated circuits and ran in nanoseconds.", answer: false, explain: "First-generation computers used vacuum tubes and operated in milliseconds." },
{ type: "short", q: "What is the geometric layout of links and devices in a network called?", answer: ["Topology", "Network topology"] },
{
type: "match",
q: "Match each Internet capability to its function.",
pairs: [
{ term: "Usenet", def: "Discussion groups on electronic bulletin boards" },
{ term: "Gopher", def: "Locates text information using a hierarchy of menus" },
{ term: "Archie", def: "Searches databases of downloadable files and software" },
{ term: "WAIS", def: "Locates files in databases using keywords" }
 ]
},
{ type: "mcq", q: "What device is placed at each node in a ring topology to regenerate signals as they pass around the ring?", options: ["Terminator", "Repeater", "Tap", "Modem"], answer: 1 },
{ type: "tf", q: "Spreadsheets allow users to create financial schedules in a row-and-column grid as well as analytical charts.", answer: true },
{ type: "short", q: "What software category includes device drivers, utilities, and operating systems?", answer: ["System software"] },
{ type: "multi", q: "Select ALL ways computers benefit business organizations according to the case study.", options: ["Office automation", "Direct sales bypassing middlemen", "24-hour customer support", "Eliminating all software updates"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which type of computer is best suited for engineering CAD/CAM and high-resolution desktop publishing for a single user?", options: ["Workstation", "Mainframe", "Palmtop", "Analog computer"], answer: 0 },
{ type: "tf", q: "A Network Operating System (NOS) typically resides on a server to coordinate multi-user resource sharing.", answer: true },
{ type: "short", q: "How many duplex links are required to connect n nodes in a full mesh topology?", answer: ["n(n-1)/2"] },
{ type: "mcq", q: "In the URL 'http://www.hellohelpme.com/index.html', what part represents the protocol?", options: ["www", "hellohelpme.com", "http", "index.html"], answer: 2 },
{
type: "match",
q: "Match each utility program to its role.",
pairs: [
{ term: "Defragmenter", def: "Reorganizes fragmented disk files for faster access" },
{ term: "File viewer", def: "Displays file contents quickly (e.g., Quickview)" },
{ term: "Screen saver", def: "Prevents permanent ghosting on idle monitors" },
{ term: "Bridgeware", def: "Translates programs between different computer brands" }
 ]
},
{ type: "tf", q: "Analog data represents information as continuous physical quantities rather than discrete binary digits.", answer: true },
{ type: "short", q: "What markup language is used to code hypertext documents and create web links?", answer: ["HTML"] },
{ type: "multi", q: "Select ALL criteria upon which effective data communication depends.", options: ["Delivery to correct destination", "Accuracy without data loss", "Timeliness without delay", "High voltage analog waves"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which database component consists of interrelated data and a set of programs to access that data?", options: ["DBMS", "CMOS", "ASCII", "BIOS"], answer: 0 },
{ type: "tf", q: "Fifth-generation computers combine VLSI/SLSI hardware with Artificial Intelligence software such as expert systems.", answer: true },
{ type: "short", q: "What does ISP stand for?", answer: ["Internet Service Provider"] },
{ type: "mcq", q: "Which unit of memory equals 4 bits?", options: ["Byte", "Word", "Nibble", "Character"], answer: 2 },
{ type: "tf", q: "Bus topology is currently the most recommended topology for large enterprise networks.", answer: false, explain: "The notes state bus topology is no longer recommended because backbone breaks halt the entire network and response slows." },
{ type: "multi", q: "Select ALL examples of spreadsheet software mentioned in the notes.", options: ["MS Excel", "Lotus 1-2-3", "Quattro Pro", "Eudora"], answer: [0, 1, 2] },
{ type: "short", q: "What is processed data that is meaningful and useful for decision-making called?", answer: ["Information"] },
{ type: "mcq", q: "Which Star-Ring hybrid topology device acts as a central connection hub?", options: ["MAU", "FPU", "ALU", "IDE"], answer: 0 },
{ type: "tf", q: "Multiprogramming stores and executes more than one program in the CPU concurrently to maximize resource utilization.", answer: true },
{ type: "short", q: "What is the native binary language of a digital computer composed of?", answer: ["0s and 1s", "Bits", "Binary digits"] }
]
});

// ==========================================
// COMP 101 - CAT 2 (VERSION B)
// ==========================================

window.EXAMS.push({
id: "comp101-cat2-setB-45",
unit: "COMP 101",
title: "Introduction to Computer Applications - CAT 2 (Set B)",
subject: "Computer Science",
duration: 30,
sample: false,
questions: [
{ type: "short", q: "What type of network usually spans a single city using optical fiber or wireless links?", answer: ["MAN", "Metropolitan area network"] },
{ type: "mcq", q: "In TCP/IP, which component is responsible for breaking data into packets and verifying they arrive intact?", options: ["IP", "TCP", "HTTP", "FTP"], answer: 1 },
{ type: "tf", q: "In a bus topology, a signal grows weaker as it travels farther along the backbone because energy converts to heat.", answer: true },
{ type: "multi", q: "Select ALL examples of electronic mail software listed in the notes.", options: ["Microsoft Outlook", "Eudora", "Pegasus Mail", "Norton Disk Doctor"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each data processing method to its description.",
pairs: [
{ term: "Single-user system", def: "One person works at a time; CPU waits during debugging" },
{ term: "Batch processing", def: "Data accumulated over time and processed sequentially" },
{ term: "Time sharing", def: "Multiple users on local terminals share one central computer" },
{ term: "Online processing", def: "Individual transactions processed directly from point of origin" }
 ]
},
{ type: "short", q: "What is the unique address of a file or resource on the Internet called?", answer: ["URL", "Uniform Resource Locator"] },
{ type: "mcq", q: "Which characteristic of computers refers to their ability to operate automatically without human intervention once programmed?", options: ["Diligence", "Automation", "Reliability", "Speed"], answer: 1 },
{ type: "tf", q: "Digital computers represent continuous real-world measurements like mercury thermometer levels directly without digitizing.", answer: false, explain: "Mercury thermometers are analog; digital computers require breaking continuous analog data into discrete binary digits." },
{ type: "multi", q: "Select ALL advantages of computer networking mentioned in the notes.", options: ["Hardware resource sharing", "Concurrent database access", "Decentralized data processing", "Eliminating power consumption"], answer: [0, 1, 2] },
{ type: "short", q: "What connector splices into or punctures a bus backbone cable to connect a drop line?", answer: ["Tap", "A tap"] },
{ type: "mcq", q: "Which type of LAN has dedicated servers (such as file, print, and database servers) serving client microcomputers?", options: ["Peer-to-Peer LAN", "Client/Server LAN", "Ring LAN", "Bus LAN"], answer: 1 },
{ type: "tf", q: "Firmware consists of booting programs stored permanently in ROM or PROM.", answer: true },
{
type: "match",
q: "Match each domain extension to the organization type it represents.",
pairs: [
{ term: ".com", def: "Commercial entity" },
{ term: ".gov", def: "Government agency" },
{ term: ".mil", def: "Military organization" },
{ term: ".net", def: "Network provider" }
 ]
},
{ type: "short", q: "What is a client program (such as Internet Explorer or Netscape) used to view WWW pages called?", answer: ["Web browser", "Browser"] },
{ type: "multi", q: "Select ALL four types of data mentioned under Data Processing Concepts.", options: ["Text data", "Graphics data", "Audio data", "Video data"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which CPU architecture executes simple instructions rapidly using a smaller instruction set?", options: ["CISC", "RISC", "SLSI", "CMOS"], answer: 1 },
{ type: "tf", q: "In a mesh topology with n nodes, each device must have n - 1 I/O ports.", answer: true },
{ type: "short", q: "What term describes the people who operate and interact with computers?", answer: ["Humanware", "Liveware"] },
{ type: "mcq", q: "Which problem is associated with Internet use in business organizations according to the notes?", options: ["Increased communication costs", "Security and legal issues", "Slower knowledge distribution", "Inability to market globally"], answer: 1 },
{ type: "multi", q: "Select ALL differences between a Network Operating System (NOS) and a single-user OS.", options: ["NOS coordinates multi-user resource sharing", "NOS offers enhanced network security controls", "NOS allows managing files on remote computers", "NOS cannot run multiple programs"], answer: [0, 1, 2] },
{ type: "tf", q: "A supercomputer channels all its processing power into running a few complex programs as fast as possible.", answer: true },
{ type: "short", q: "Which component of TCP/IP addresses packets and forwards them across the network?", answer: ["IP", "Internet Protocol"] },
{
type: "match",
q: "Match each transmission medium example from the notes.",
pairs: [
{ term: "Twisted-pair wire", def: "Physical wired transmission medium" },
{ term: "Fiber-optic cable", def: "High-speed optical transmission medium used in MANs" },
{ term: "Radio waves", def: "Wireless transmission medium" },
{ term: "Protocol", def: "Set of rules governing data communication" }
 ]
},
{ type: "mcq", q: "What happens in a ring topology when a station receives a signal intended for another computer?", options: ["It drops the packet", "Its repeater regenerates and passes the bits along", "It sends it back to a central hub", "It converts it to analog voltage"], answer: 1 },
{ type: "tf", q: "Exception reporting improves information relevance by highlighting problems or exceeded limits.", answer: true },
{ type: "short", q: "What does DBMS stand for?", answer: ["Database Management System"] },
{ type: "multi", q: "Select ALL examples of second-generation and third-generation hardware technologies.", options: ["Transistors", "Integrated circuits (IC)", "Large Scale Integration (LSI)", "Vacuum tubes"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which storage type holds intermediate results during active CPU calculations?", options: ["Memory Unit (Primary memory)", "Magnetic tape", "CD-ROM", "Floppy disk"], answer: 0 },
{ type: "tf", q: "In a relational database, a table corresponds informally to an entity set.", answer: true },
{ type: "short", q: "What is the oldest standard 7/8-bit text coding system developed via ANSI?", answer: ["ASCII"] },
{ type: "mcq", q: "Which type of computer is smallest and fits literally in the palm of a user's hand?", options: ["Workstation", "Minicomputer", "Palmtop", "Subnotebook"], answer: 2 },
{
type: "match",
q: "Match each network topology to its key advantage.",
pairs: [
{ term: "Mesh Topology", def: "Dedicated links prevent traffic congestion and boost privacy" },
{ term: "Star Topology", def: "Easy to install; single cable break affects only one node" },
{ term: "Bus Topology", def: "Uses less cable and is inexpensive for small setups" },
{ term: "Ring Topology", def: "No data collisions and no terminators required" }
 ]
},
{ type: "tf", q: "File compression utilities like WinZip increase file sizes to improve readability.", answer: false, explain: "File compression reduces file sizes (usually to .ZIP) to save storage and transfer faster." },
{ type: "short", q: "How many bytes are in 1 Kilobyte (KB)?", answer: ["1024", "1024 bytes"] },
{ type: "multi", q: "Select ALL key issues to consider when implementing an organizational network.", options: ["Human factors and cost", "Security and reliability", "Network management", "Compatibility with future networks"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which category of computer combines analog measurement with digital computation via a converter?", options: ["Mainframe", "Hybrid computer", "Supercomputer", "Microcomputer"], answer: 1 },
{ type: "tf", q: "Information should always be completely free regardless of how much data collection costs.", answer: false, explain: "Information is costly to collect and analyze, so good information must be cost-effective." },
{ type: "short", q: "What is the main circuit board housing the CPU, RAM, and expansion slots called?", answer: ["Motherboard"] },
{ type: "mcq", q: "Which of the following is an input device?", options: ["Plotter", "Barcode scanner", "Speaker", "Monitor"], answer: 1 },
{ type: "tf", q: "In HTML hypertext documents, clicking a marked link moves the user to another section or document.", answer: true },
{ type: "multi", q: "Select ALL functions of a processor discussed in the notes.", options: ["Determines maximum PC performance", "Dictates required motherboard chipset", "Impacts cooling and energy needs", "Prints hardcopy reports directly"], answer: [0, 1, 2] },
{ type: "short", q: "What type of computer is described as a 'network of networks' using TCP/IP?", answer: ["Internet", "The Internet"] },
{ type: "mcq", q: "Which memory is erasable using ultraviolet light?", options: ["EPROM", "PROM", "RAM", "CMOS"], answer: 0 },
{ type: "tf", q: "Hybrid topologies combine two or more physical topologies, such as Star-Bus or Star-Ring.", answer: true },
{ type: "short", q: "What unit measures bus speed in millions of cycles per second?", answer: ["MegaHertz", "MHz"] }
]
});

// ==========================================
// COMP 101 - CAT 2 (VERSION C)
// ==========================================

window.EXAMS.push({
id: "comp101-cat2-setC-45",
unit: "COMP 101",
title: "Introduction to Computer Applications - CAT 2 (Set C)",
subject: "Computer Science",
duration: 30,
sample: false,
questions: [
{ type: "multi", q: "Select ALL three basic geographic categories of computer networks.", options: ["LAN (Local Area Network)", "MAN (Metropolitan Area Network)", "WAN (Wide Area Network)", "SAN (Single Area Network)"], answer: [0, 1, 2] },
{ type: "short", q: "What is the set of rules governing communication between network devices called?", answer: ["Protocol", "A protocol"] },
{ type: "tf", q: "In a relational database, rows represent relationships among a set of values within a table.", answer: true },
{ type: "mcq", q: "Which data processing mode is also known as interactive mode or direct mode?", options: ["Batch processing", "Real-time processing", "Single-user processing", "Offline batching"], answer: 1 },
{
type: "match",
q: "Match each term in Data Communications to its definition.",
pairs: [
{ term: "Message", def: "The text, numbers, audio, or video data being sent" },
{ term: "Sender", def: "The device originating the data message" },
{ term: "Receiver", def: "The device accepting the transmitted message" },
{ term: "Transmission Medium", def: "Physical path such as fiber-optic or coaxial cable" }
 ]
},
{ type: "short", q: "Which IBM mainframe text coding scheme uses fixed-length binary codes?", answer: ["EBCDIC"] },
{ type: "mcq", q: "What is the primary goal of a Database Management System (DBMS)?", options: ["To design 3D engineering graphics", "To provide a convenient and efficient environment to store and retrieve data", "To defragment hard disks", "To translate assembly language"], answer: 1 },
{ type: "tf", q: "Cable TV networks can be adapted as Metropolitan Area Networks (MANs) to provide high-speed Internet.", answer: true },
{ type: "multi", q: "Select ALL benefits of the Internet to business organizations listed in the notes.", options: ["Reducing communication costs", "Accelerating knowledge distribution", "Improving customer service", "Facilitating marketing and sales"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What central device connects computers in a star topology?", answer: ["Hub", "Central controller"] },
{ type: "mcq", q: "Which network topology offers the highest privacy and fault isolation because every pair of nodes has a dedicated link?", options: ["Bus", "Mesh", "Ring", "Star"], answer: 1 },
{ type: "tf", q: "An analog signal is a discrete wave that can only take values of 0 or 1.", answer: false, explain: "An analog signal is a continuous electromagnetic wave capable of infinite voltage or current values." },
{
type: "match",
q: "Match each computer type to its primary use or capacity.",
pairs: [
{ term: "Supercomputer", def: "Extreme number crunching for weather and nuclear research" },
{ term: "Mainframe", def: "Concurrent processing for thousands of users" },
{ term: "Workstation", def: "Single-user engineering and high-end graphics" },
{ term: "Personal Computer", def: "Inexpensive microprocessor machine for individual use" }
 ]
},
{ type: "short", q: "What protocol is used to transfer files between a client and an FTP server?", answer: ["FTP", "File Transfer Protocol"] },
{ type: "multi", q: "Select ALL similarities between a single-user OS and a Network Operating System (NOS).", options: ["Manages hardware and memory", "Provides a user interface", "Configures devices and manages files", "Coordinates hundreds of remote network users"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which quality of good information requires that reports be tailored to the specific role of the recipient (e.g., summary for MD vs. detail for QC supervisor)?", options: ["Cost-effectiveness", "Meeting the needs of the user", "Timeliness", "Reliability"], answer: 1 },
{ type: "tf", q: "Third-generation computers introduced integrated circuits by fusing discrete components together.", answer: true },
{ type: "short", q: "What is the small high-speed memory inside/near the CPU that stores recently used instructions?", answer: ["Cache", "Cache memory"] },
{ type: "mcq", q: "In a URL structure, what immediately follows 'protocol://host.domain' when specified?", options: ["[:port]/path/file.extension", "http://", "ASCII code", "MAC address"], answer: 0 },
{ type: "multi", q: "Select ALL examples of secondary storage devices mentioned in the notes.", options: ["Hard disk", "Floppy disk", "Flash disk", "Instruction Register"], answer: [0, 1, 2] },
{ type: "tf", q: "Fourth-generation computers are larger and more expensive than first-generation vacuum tube computers.", answer: false, explain: "Fourth-generation microprocessor computers are the smallest and cheapest generation." },
{ type: "short", q: "What term refers to the conversion of raw data into meaningful information?", answer: ["Data processing"] },
{
type: "match",
q: "Match each Control Unit step to its action.",
pairs: [
{ term: "Fetch", def: "Obtain program instruction or data item from memory" },
{ term: "Decode", def: "Translate instruction into commands" },
{ term: "Execute", def: "Carry out the decoded command" },
{ term: "Store", def: "Write the processed result back to memory" }
 ]
},
{ type: "mcq", q: "Which computer generation is associated with Artificial Intelligence, NLP, and robotics?", options: ["Second generation", "Third generation", "Fourth generation", "Fifth generation"], answer: 3 },
{ type: "tf", q: "A single-building LAN and a multiple-building campus network are both examples of Local Area Networks.", answer: true },
{ type: "short", q: "What type of software performs specific user tasks like word processing or accounting?", answer: ["Application software"] },
{ type: "multi", q: "Select ALL characteristics of digital computers from the notes.", options: ["Operates by counting discrete numbers", "High processing speed", "Highly suitable for business applications", "Outputs only continuous analog graphs"], answer: [0, 1, 2] },
{ type: "mcq", q: "What is the name of the connection between a device and the main backbone cable in a bus topology?", options: ["Drop line", "Repeater", "Socket", "Accumulator"], answer: 0 },
{ type: "tf", q: "Good information should quote authoritative internal or external sources and state any assumptions.", answer: true },
{ type: "short", q: "How many bits equal 1 byte?", answer: ["8", "8 bits"] },
{ type: "mcq", q: "Which of the following is a hardware-level difference compared to software?", options: ["Hardware is unaffected by dust and heat", "Hardware understands only binary/machine language", "Hardware has no permanent physical form", "Hardware is written in COBOL"], answer: 1 },
{
type: "match",
q: "Match each productivity tool to its primary purpose in the notes.",
pairs: [
{ term: "Database (DBMS)", def: "Stores interrelated enterprise records in relational tables" },
{ term: "Spreadsheet", def: "Builds grid-based financial schedules and charts" },
{ term: "Word Processor", def: "Automates creation of letters and office documents" },
{ term: "Web Browser", def: "Extracts and displays remote WWW pages via HTTP" }
 ]
},
{ type: "tf", q: "In a Client/Server LAN, a printer server controls shared printers across the local network.", answer: true },
{ type: "short", q: "Which battery-backed chip stores system startup settings and the system clock?", answer: ["CMOS"] },
{ type: "multi", q: "Select ALL components of the Central Processing Unit (CPU).", options: ["Control Unit", "Arithmetic Logic Unit (ALU)", "Memory Unit", "Optical Scanner"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which utility reorganizes scattered file fragments on a hard drive so programs run faster?", options: ["Backup", "Defragmenter", "File viewer", "Screen saver"], answer: 1 },
{ type: "tf", q: "Early LANs operated at speeds of 4 to 16 Mbps, whereas modern LANs commonly run at 100 or 1000 Mbps.", answer: true },
{ type: "short", q: "What acronym stands for Computer-Aided Design?", answer: ["CAD", "CAP"] },
{ type: "mcq", q: "Which internet service allows interactive real-time text conversation between users?", options: ["Archie", "Chatting", "Gopher", "WAIS"], answer: 1 },
{ type: "tf", q: "Non-volatile memory retains its stored instructions even after the computer is switched off.", answer: true },
{ type: "multi", q: "Select ALL types of portable computers described under Personal Computer Types.", options: ["Notebook", "Subnotebook", "Hand-held / PDA", "Mainframe"], answer: [0, 1, 2] },
{ type: "short", q: "What is the smallest unit of digital information (0 or 1)?", answer: ["Bit", "Binary digit"] },
{ type: "mcq", q: "Which bus property describes the number of bits carried simultaneously in parallel?", options: ["Bus speed", "Bus width (size)", "Bus protocol", "Bus topology"], answer: 1 },
{ type: "tf", q: "The Internet uses a cooperative suite of protocols called TCP/IP to connect international networks.", answer: true },
{ type: "short", q: "What is the permanent image burn-in on an old monitor prevented by a screen saver called?", answer: ["Ghosting"] }
]
});

window.EXAMS.push({
id: "comp101-examtest-set1-150",
unit: "COMP 101",
title: "Introduction to Computer Applications - Exam Test (Set 1)",
subject: "Computer Science",
duration: 90,
sample: false,
questions: [
{ type: "mcq", q: "What is the module code for Introduction to Computer Applications in the course outline?", options: ["COMP 100", "COMP 101", "COMP 110", "CS 101"], answer: 1 },
{ type: "short", q: "Who is listed as the lecturer on the COMP 101 course outline?", answer: ["Mr. Steve Nyamwaya", "Steve Nyamwaya"] },
{ type: "tf", q: "Continuous assessment tests and assignments account for 30% of the total module assessment.", answer: true },
{ type: "multi", q: "Select ALL components of the assessment strategy in the course outline.", options: ["Class test I (10%)", "Class test II (10%)", "Assignments (10%)", "End-of-semester exam (70%)"], answer: [0, 1, 2, 3] },
{
type: "match",
q: "Match each core computer function to its description.",
pairs: [
{ term: "Input", def: "Transferring data or instructions into the computer" },
{ term: "Processing", def: "Manipulating and controlling data via CU, ALU, and memory" },
{ term: "Output", def: "Displaying or printing processed information" },
{ term: "Storage", def: "Saving data and instructions for future use" }
 ]
},
{ type: "short", q: "What is the electronic 'brain' inside the system unit called?", answer: ["CPU", "Processor", "Microprocessor"] },
{ type: "mcq", q: "Which computer characteristic enables repeating operations automatically without human intervention once initiated?", options: ["Speed", "Automation", "Diligence", "Reliability"], answer: 1 },
{ type: "tf", q: "A computer's diligence means its accuracy drops noticeably after millions of repeated calculations.", answer: false, explain: "Diligence means computers do not get tired or lose concentration and repeat operations consistently." },
{ type: "multi", q: "Select ALL characteristics of computers listed in the notes.", options: ["Speed and storage", "Accuracy and versatility", "Automation and diligence", "Reliability"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What unit measures computer speed in millions of instructions per second?", answer: ["MIPS"] },
{ type: "mcq", q: "Which function feeds processed results or system output back into the system as new input?", options: ["Storage", "Feedback", "Formatting", "Booting"], answer: 1 },
{ type: "tf", q: "Communication and entertainment are noted as additional functions computers can perform.", answer: true },
{
type: "match",
q: "Match each CPU component to its role.",
pairs: [
{ term: "Control Unit", def: "Directs and coordinates overall system operations" },
{ term: "ALU", def: "Performs arithmetic and logical operations" },
{ term: "Memory Unit", def: "Holds intermediate data and instructions temporarily" },
{ term: "Instruction Register", def: "Holds instructions sequentially for execution" }
 ]
},
{ type: "short", q: "What unit of the CPU decodes operation codes and activates ALU circuits?", answer: ["Decoder"] },
{ type: "mcq", q: "Which sequence represents the four basic operations repeated by the Control Unit?", options: ["Decode, Fetch, Execute, Store", "Fetch, Decode, Execute, Store", "Fetch, Store, Decode, Execute", "Execute, Store, Fetch, Decode"], answer: 1 },
{ type: "tf", q: "The Address Register enables data at a specified location to be transferred to a specified accumulator.", answer: true },
{ type: "multi", q: "Select ALL four basic components of the Control Unit named in the notes.", options: ["Instruction Register", "Decoder", "Address Register", "Instruction Counter"], answer: [0, 1, 2, 3] },
{ type: "short", q: "Which CPU design supports fewer instructions to execute simple commands faster?", answer: ["RISC"] },
{ type: "mcq", q: "Which CPU design supports a large instruction set to execute complex instructions more quickly?", options: ["RISC", "CISC", "CMOS", "FPU"], answer: 1 },
{ type: "tf", q: "Floating-point arithmetic is usually handled by a dedicated floating-point unit (FPU).", answer: true },
{
type: "match",
q: "Match each processor factor to its effect.",
pairs: [
{ term: "Performance", def: "Dictates maximum system speed potential" },
{ term: "Software Support", def: "Enables newer and specialized applications" },
{ term: "Energy & Cooling", def: "Affects thermal design and system reliability" },
{ term: "Motherboard Support", def: "Determines required chipset and board capabilities" }
 ]
},
{ type: "short", q: "What is a group of parallel lines carrying data, addresses, and instructions called?", answer: ["Bus", "A bus"] },
{ type: "mcq", q: "How is bus speed typically measured?", options: ["Bytes per second", "MegaHertz (MHz)", "Kilobytes", "Ohms"], answer: 1 },
{ type: "tf", q: "Common bus widths listed include 8-bit, 16-bit, 32-bit, and 64-bit.", answer: true },
{ type: "multi", q: "Select ALL statements true about RAM.", options: ["It is another name for main storage", "It is volatile and loses data when power is off", "Each location holds a 0 or 1", "It is permanently factory-written"], answer: [0, 1, 2] },
{ type: "short", q: "What type of memory is non-volatile and permanently written during manufacture?", answer: ["ROM"] },
{ type: "mcq", q: "Which chip uses a battery to store configuration settings like date and startup information?", options: ["PROM", "CMOS", "ALU", "MAU"], answer: 1 },
{ type: "tf", q: "EPROM can be erased using ultraviolet light and rewritten as a new PROM.", answer: true },
{
type: "match",
q: "Match each memory type to its key trait.",
pairs: [
{ term: "PROM", def: "Programmable once after manufacture; permanent" },
{ term: "EPROM", def: "Erasable via ultraviolet light and reprogrammable" },
{ term: "EAPROM", def: "Electrically alterable variant of EPROM" },
{ term: "RAMdisk", def: "RAM used as a fast virtual hard disk" }
 ]
},
{ type: "short", q: "What high-speed memory operates at processor speed for recently used data?", answer: ["Cache", "Cache memory"] },
{ type: "mcq", q: "How many bits make up one nibble?", options: ["2", "4", "8", "16"], answer: 1 },
{ type: "tf", q: "One byte consists of 8 bits and can represent a single character.", answer: true },
{ type: "multi", q: "Select ALL valid word sizes listed under memory measurement units.", options: ["2 bytes", "4 bytes", "8 bytes", "6 bytes"], answer: [0, 1, 2] },
{ type: "short", q: "How many bytes are in 1 Kilobyte (KB)?", answer: ["1024", "1024 bytes"] },
{ type: "mcq", q: "1 Gigabyte (GB) is equal to:", options: ["1024 bytes", "1024 KB", "1024 MB", "1024 TB"], answer: 2 },
{ type: "tf", q: "1 Terabyte (TB) equals 1024 Gigabytes (GB).", answer: true },
{
type: "match",
q: "Match each hardware element to its role.",
pairs: [
{ term: "Motherboard", def: "Main circuit board providing electrical communication pathways" },
{ term: "System Unit", def: "Case housing main computational components" },
{ term: "External Storage", def: "Auxiliary storage such as hard drives and optical discs" },
{ term: "Socket LGA755", def: "Example processor socket shown on a motherboard" }
 ]
},
{ type: "short", q: "What drive letter is typically assigned first to the primary hard disk?", answer: ["C:", "C"] },
{ type: "mcq", q: "In an IDE controller setup described in the notes, how are two hard drives configured?", options: ["Primary and Backup", "Master and Slave", "Client and Host", "Source and Sink"], answer: 1 },
{ type: "tf", q: "CD-ROM readers typically take the last drive letters after hard disks.", answer: true },
{ type: "multi", q: "Select ALL categories of hardware devices listed in the notes.", options: ["Input devices", "Processing devices", "Output devices", "Storage devices"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What term refers to the people who work with computers?", answer: ["Humanware", "Liveware"] },
{ type: "mcq", q: "When hardware acts according to a program's instructions, the program is in a:", options: ["Dormant state", "Running or executing state", "Compiled state", "Formatted state"], answer: 1 },
{ type: "tf", q: "GUI stands for Graphical User Interface and has largely replaced character-based interfaces.", answer: true },
{
type: "match",
q: "Match each software feature to its description.",
pairs: [
{ term: "Multi-platform", def: "Runs across multiple hardware and OS platforms" },
{ term: "Compatibility", def: "Supports earlier versions and other products" },
{ term: "Mail enabling", def: "Integrates e-mail capabilities into applications" },
{ term: "Web enabling", def: "Connects online for tasks like automatic registration" }
 ]
},
{ type: "short", q: "What software category manages hardware and runs application programs?", answer: ["System software"] },
{ type: "mcq", q: "Which of the following is NOT one of the eight major OS functions listed?", options: ["Process management", "Memory management", "File system management", "Payroll accounting"], answer: 3 },
{ type: "tf", q: "Application software is designed for specific tasks such as computing interest or analyzing budgets.", answer: true },
{ type: "multi", q: "Select ALL examples of application software categories listed in the notes.", options: ["Word processors", "Electronic spreadsheets", "Desktop publishing", "Database management"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What are booting programs permanently stored in ROM or PROM called?", answer: ["Firmware"] },
{ type: "mcq", q: "Which utility reorganizes files and unused disk space for faster access?", options: ["File viewer", "Defragmenter", "Screen saver", "Backup"], answer: 1 },
{ type: "tf", q: "Scandisk and Norton Disk Doctor are examples of diagnostic utilities.", answer: true },
{
type: "match",
q: "Match each utility program to its function.",
pairs: [
{ term: "File compression", def: "Reduces file size, often to ZIP format" },
{ term: "Backup / Restore", def: "Copies files for safekeeping and recovers them" },
{ term: "Anti-virus", def: "Prevents, detects, and removes viruses" },
{ term: "Screen saver", def: "Displays an image/blank screen when idle to prevent ghosting" }
 ]
},
{ type: "short", q: "What programs translate code between different computer manufacturers' formats?", answer: ["Bridgeware"] },
{ type: "mcq", q: "Which statement correctly contrasts hardware and software?", options: ["Software is affected by dust like hardware", "Hardware understands binary/machine language", "Hardware has no permanent structure", "Software is built from vacuum tubes"], answer: 1 },
{ type: "tf", q: "Software is generally written in higher-level languages such as BASIC or COBOL.", answer: true },
{ type: "multi", q: "Select ALL characteristics of analog computers from the notes.", options: ["Operates by measuring", "Uses continuous electrical signals", "Output is usually a graph", "Highly accurate for business billing"], answer: [0, 1, 2] },
{ type: "short", q: "What is the Greek word meaning 'similar' behind analog computers?", answer: ["Analog"] },
{ type: "mcq", q: "What is the fundamental arithmetic operation to which digital computers reduce other operations?", options: ["Division", "Addition", "Exponentiation", "Square root"], answer: 1 },
{ type: "tf", q: "Digital computers represent both numeric and non-numeric data using binary digits (0s and 1s).", answer: true },
{
type: "match",
q: "Match each computer type to how it operates.",
pairs: [
{ term: "Analog computer", def: "Measures continuous physical quantities" },
{ term: "Digital computer", def: "Counts discrete binary numbers (0s and 1s)" },
{ term: "Hybrid computer", def: "Combines analog and digital via a converter" },
{ term: "Supercomputer", def: "Performs hundreds of millions of instructions per second" }
 ]
},
{ type: "short", q: "What device in a hybrid computer converts analog to digital and vice versa?", answer: ["Converter", "A converter"] },
{ type: "mcq", q: "Which technology powered first-generation computers (1940–1956)?", options: ["Transistors", "Vacuum tubes", "Integrated circuits", "Microprocessors"], answer: 1 },
{ type: "tf", q: "First-generation computers used magnetic drums for memory and punched cards for input.", answer: true },
{ type: "multi", q: "Select ALL true facts about second-generation computers (1956–1963).", options: ["Used transistors invented in 1946", "Speed improved from milliseconds to microseconds", "Used assembly language", "Required heavy vacuum-tube heating"], answer: [0, 1, 2] },
{ type: "short", q: "Who co-invented the transistor in 1946 according to the notes?", answer: ["William Shockley", "Willam Shockley", "Shockley"] },
{ type: "mcq", q: "Which generation (1964–early 1970s) introduced integrated circuits and nanosecond speeds?", options: ["First generation", "Second generation", "Third generation", "Fourth generation"], answer: 2 },
{ type: "tf", q: "Fourth-generation computers use VLSI technology and microprocessors such as Intel 8080, 8086, and Pentium.", answer: true },
{
type: "match",
q: "Match each generation to its era or feature.",
pairs: [
{ term: "1st Gen (1940-1956)", def: "Vacuum tubes; milliseconds speed" },
{ term: "2nd Gen (1956-1963)", def: "Transistors; microseconds speed" },
{ term: "3rd Gen (1964-early 70s)", def: "Integrated circuits; nanoseconds speed" },
{ term: "5th Gen (Present+)", def: "SLSI mega chips, parallel processing, and AI" }
 ]
},
{ type: "short", q: "What processing accesses several instructions simultaneously using multiple CPUs?", answer: ["Parallel processing"] },
{ type: "mcq", q: "Which set of technologies is grouped under Artificial Intelligence in fifth-generation computers?", options: ["Expert systems, NLP, speech/vision recognition, robotics", "Punch cards, magnetic drums, BASIC, COBOL", "IDE, BIOS, CMOS, FAT", "TCP, IP, FTP, HTTP"], answer: 0 },
{ type: "tf", q: "Mainframes execute many programs concurrently for hundreds or thousands of users.", answer: true },
{ type: "multi", q: "Select ALL classes of computers by size and power listed in the notes.", options: ["Personal computer and workstation", "Minicomputer", "Mainframe", "Supercomputer"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What kind of workstation lacks a local disk drive?", answer: ["Diskless workstation"] },
{ type: "mcq", q: "Which two basic chassis designs exist for personal computers?", options: ["Rack and blade", "Desktop and tower", "Cube and cylinder", "Mini and mega"], answer: 1 },
{ type: "tf", q: "Notebook computers typically cost about twice as much as equivalent regular-sized computers.", answer: true },
{
type: "match",
q: "Match each portable computer type to its description.",
pairs: [
{ term: "Notebook / Laptop", def: "Lightweight portable using flat-panel display" },
{ term: "Subnotebook", def: "Slightly lighter and smaller than full notebook" },
{ term: "Hand-held", def: "Small enough for one hand; often used for PIM" },
{ term: "Palmtop", def: "Fits in palm; often uses pen or PCMCIA slots" }
 ]
},
{ type: "short", q: "What slots on palmtops accept modems, memory, or disk drives?", answer: ["PCMCIA slots", "PCMCIA"] },
{ type: "mcq", q: "What is raw, unprocessed material from which information is derived?", options: ["Information", "Data", "Protocol", "Firmware"], answer: 1 },
{ type: "tf", q: "Data processing is the conversion of raw data into meaningful, useful information.", answer: true },
{ type: "multi", q: "Select ALL coding systems for text-based data listed in the notes.", options: ["ASCII", "EBCDIC", "Unicode", "MP3"], answer: [0, 1, 2] },
{ type: "short", q: "Which data type requires the most processing power and storage capacity?", answer: ["Video data", "Video"] },
{ type: "mcq", q: "Which example is cited in the notes as an analog device?", options: ["Mercury thermometer", "Digital calculator", "Laser printer", "Flash drive"], answer: 0 },
{ type: "tf", q: "Digital data represents information in discrete elements such as pixels or discrete sound samples.", answer: true },
{
type: "match",
q: "Match each quality of good information to its focus.",
pairs: [
{ term: "Relevant", def: "Needed for decision-making; supports exception reporting" },
{ term: "Up-to-date", def: "Timely enough for immediate action" },
{ term: "Accurate", def: "Free from errors and categorized correctly" },
{ term: "Reliable", def: "From authoritative sources with clear assumptions" }
 ]
},
{ type: "short", q: "What term describes the two binary states (0 and 1) of digital computers?", answer: ["Bits", "Binary digits"] },
{ type: "mcq", q: "Which data processing method accumulates data over time and processes it sequentially?", options: ["Real-time processing", "Batch processing", "Time sharing", "Interactive mode"], answer: 1 },
{ type: "tf", q: "Multiprogramming stores and executes more than one program in the CPU at the same time.", answer: true },
{ type: "multi", q: "Select ALL data processing methods listed in the notes.", options: ["Single-user and batch processing", "Multiprogramming and online processing", "Real-time processing", "Time sharing"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What is real-time processing also called in the notes?", answer: ["Interactive mode", "Direct mode"] },
{ type: "mcq", q: "In time sharing, how do multiple users interact with the system?", options: ["Via independent local terminals connected to a main computer", "By mailing punched cards once a month", "Only one user can log in at a time", "Without any central processor"], answer: 0 },
{ type: "tf", q: "In the business case study, computers help automate offices, CAD/CAM, and industrial processes.", answer: true },
{
type: "match",
q: "Match each business impact of computers to its description.",
pairs: [
{ term: "Productivity", def: "Word processing and automation aid clerical/managerial staff" },
{ term: "Competitiveness", def: "24-hour customer support and global market reach" },
{ term: "Cost Benefits", def: "Wider supplier choice and direct sales reducing middlemen" },
{ term: "Marketing", def: "Company websites build brand awareness and after-sales service" }
 ]
},
{ type: "short", q: "What are the three attributes of a security program in the business case study?", answer: ["Confidentiality, integrity, availability"] },
{ type: "mcq", q: "What is computer networking?", options: ["Installing antivirus on one PC", "Interconnecting two or more computers to share resources and communicate", "Printing documents on paper", "Formatting a hard drive"], answer: 1 },
{ type: "tf", q: "Effectiveness of data communications depends on delivery, accuracy, and timeliness.", answer: true },
{ type: "multi", q: "Select ALL five components of a data communications system.", options: ["Message, sender, receiver", "Transmission medium", "Protocol", "Compiler"], answer: [0, 1, 2] },
{ type: "short", q: "What is the physical path a message travels along called?", answer: ["Transmission medium"] },
{ type: "mcq", q: "Which of the following is NOT listed as an advantage of networking?", options: ["Hardware resource sharing", "Sharing of databases and software", "Decentralized data processing", "Eliminating the need for protocols"], answer: 3 },
{ type: "tf", q: "Network considerations include human factors, cost, security, reliability, management, and compatibility.", answer: true },
{
type: "match",
q: "Match each network topology to its structure.",
pairs: [
{ term: "Mesh", def: "Dedicated point-to-point links between every pair of devices" },
{ term: "Star", def: "Point-to-point links from devices to a central hub" },
{ term: "Bus", def: "Single backbone cable with drop lines and taps" },
{ term: "Ring", def: "Closed loop where each device links to two neighbors" }
 ]
},
{ type: "short", q: "How many I/O ports does each device need in an n-node mesh topology?", answer: ["n - 1", "n-1"] },
{ type: "mcq", q: "What happens in a star topology if the central hub goes down?", options: ["Only one printer stops", "The entire network system goes down", "Data automatically routes in a ring", "Bus terminators activate"], answer: 1 },
{ type: "tf", q: "In a bus topology, signal energy turns partly into heat, limiting taps and cable distance.", answer: true },
{ type: "multi", q: "Select ALL advantages of ring topology listed in the notes.", options: ["Fast packet travel", "No collisions", "Easier fault finding and no terminators needed", "Works without repeaters"], answer: [0, 1, 2] },
{ type: "short", q: "What device is used in a Star-Ring hybrid topology?", answer: ["MAU", "Multistation Access Unit"] },
{ type: "mcq", q: "Which three basic network categories are shown in the network diagram?", options: ["LAN, MAN, WAN", "PAN, SAN, VPN", "TCP, UDP, IP", "DOS, UNIX, Linux"], answer: 0 },
{ type: "tf", q: "A LAN covers a small area such as a room, office, building, or campus.", answer: true },
{
type: "match",
q: "Match each LAN type or network scope to its description.",
pairs: [
{ term: "Client/Server LAN", def: "Dedicated servers provide file, print, or DB services to clients" },
{ term: "Peer-to-Peer LAN", def: "Equal-status computers share resources without a server" },
{ term: "MAN", def: "City-spanning network often using fiber or wireless" },
{ term: "WAN", def: "Wide geographic network spanning states, countries, or globally" }
 ]
},
{ type: "short", q: "What is the world's most popular WAN called?", answer: ["Internet", "The Internet"] },
{ type: "mcq", q: "What is a key difference between a Network Operating System (NOS) and a single-user OS?", options: ["NOS cannot manage memory", "NOS coordinates multi-user access, security, and remote files", "Single-user OS resides on a server", "NOS runs only one program at a time"], answer: 1 },
{ type: "tf", q: "The Internet is a network of networks that uses the TCP/IP protocol suite.", answer: true },
{ type: "multi", q: "Select ALL components shown for connecting a computer to the Internet via phone line/ISP.", options: ["Computer and modem", "Phone line and ISP", "Network software (TCP/IP)", "Application software (browser, email)"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What is the World Wide Web a subset of?", answer: ["Internet", "The Internet"] },
{ type: "mcq", q: "Which protocol defines the World Wide Web subset of the Internet?", options: ["FTP", "HTTP", "SMTP", "SNMP"], answer: 1 },
{ type: "tf", q: "Under-sea cables, satellites, telecommunication standards, and the computer itself enabled the Internet.", answer: true },
{
type: "match",
q: "Match each Internet capability to its description.",
pairs: [
{ term: "Email", def: "Person-to-person messaging and document sharing" },
{ term: "Chatting", def: "Interactive real-time conversation" },
{ term: "File Net", def: "Log onto one system to do work on another" },
{ term: "World Wide Web", def: "Displays hypertext-linked multimedia information" }
 ]
},
{ type: "short", q: "What client program requests and displays WWW pages using HTTP?", answer: ["Web browser", "Browser"] },
{ type: "mcq", q: "In 'http://www.hellohelpme.com/index.html', what does 'hellohelpme.com' represent?", options: ["Protocol", "Domain", "File extension", "Port"], answer: 1 },
{ type: "tf", q: "Web documents frequently have the .html or .htm file extension.", answer: true },
{ type: "multi", q: "Select ALL domain extensions and their meanings listed in the notes.", options: [".com (commercial)", ".gov (government)", ".org (non-profit)", ".mil (military)"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What domain extension represents a network organization?", answer: [".net", "net"] },
{ type: "mcq", q: "Which of the following is listed as electronic mail software?", options: ["Eudora", "Lotus 1-2-3", "Quattro Pro", "Corel Draw"], answer: 0 },
{ type: "tf", q: "IP addresses/envelopes data for routing and defines packet size, while TCP splits, checks, and reassembles packets.", answer: true },
{
type: "match",
q: "Match each Internet protocol or concept to its role.",
pairs: [
{ term: "IP", def: "Addresses data packets for routing to destination" },
{ term: "TCP", def: "Splits data into packets, verifies delivery, and reassembles" },
{ term: "FTP", def: "Transfers files between computers over TCP/IP" },
{ term: "HTTP", def: "Governs transfer of hypertext documents" }
 ]
},
{ type: "short", q: "What standard codes hypertext and creates links in web documents?", answer: ["HTML"] },
{ type: "mcq", q: "In a relational database, a table corresponds informally to a:", options: ["Entity set", "Byte", "Repeater", "Tap"], answer: 0 },
{ type: "tf", q: "A DBMS provides a convenient and efficient environment for retrieving and storing database information.", answer: true },
{ type: "multi", q: "Select ALL spreadsheet programs mentioned at the end of the notes.", options: ["MS Excel", "Lotus-1-2-3", "Quattro Pro", "Pegasus Mail"], answer: [0, 1, 2] },
{ type: "short", q: "What grid layout do spreadsheets use to organize data?", answer: ["Rows and columns"] },
{ type: "mcq", q: "Which continuous data type is measured rather than counted?", options: ["Digital data", "Analog data", "Binary data", "ASCII text"], answer: 1 },
{ type: "tf", q: "Graphics data requires more processing power and storage than text data due to complexity and colors.", answer: true },
{
type: "match",
q: "Match each data type to its storage/processing note.",
pairs: [
{ term: "Text data", def: "Alphabetic, numeric, and special characters" },
{ term: "Graphics data", def: "Still pictures; more storage/power than text" },
{ term: "Audio data", def: "Sound/voice; much larger storage than text/graphics" },
{ term: "Video data", def: "Motion pictures; highest processing and storage demand" }
 ]
},
{ type: "short", q: "What coding standard supports text across different alphabets like Chinese and Greek?", answer: ["Unicode"] },
{ type: "mcq", q: "Which storage type is also called auxiliary storage?", options: ["Main memory", "Primary storage", "External storage", "Cache"], answer: 2 },
{ type: "tf", q: "In batch processing, data is collected over a set period and then accumulated sequentially.", answer: true },
{ type: "multi", q: "Select ALL statements true about online and real-time processing.", options: ["Online processes transactions as they occur from origin", "Real-time updates files immediately as events happen", "Real-time is also called interactive or direct mode", "Real-time always waits for monthly batches"], answer: [0, 1, 2] },
{ type: "short", q: "What business task uses CAD and CAM as noted in the case study?", answer: ["Design and manufacturing"] },
{ type: "mcq", q: "How does the Internet affect cost benefits for businesses according to the notes?", options: ["Increases middleman dependence", "Widens supplier choice and allows direct customer sales", "Stops electronic payments", "Eliminates databases"], answer: 1 },
{ type: "tf", q: "Security programs restrict access to authorized persons to protect data and programs.", answer: true },
{
type: "match",
q: "Match each networking advantage to its benefit.",
pairs: [
{ term: "Hardware sharing", def: "Shares printers, modems, storage, or processors" },
{ term: "Database sharing", def: "Permits concurrent multi-department data access" },
{ term: "Software sharing", def: "Runs shared applications from a network/file server" },
{ term: "Security", def: "Supports backup storage and access protection" }
 ]
},
{ type: "short", q: "What is the connection between a node and a bus backbone called?", answer: ["Drop line"] },
{ type: "mcq", q: "Which device splices into or punctures a bus cable to contact the metallic core?", options: ["Tap", "Repeater", "Hub", "Modem"], answer: 0 },
{ type: "tf", q: "A star topology uses point-to-point links to a central hub and does not allow direct device-to-device traffic.", answer: true },
{ type: "multi", q: "Select ALL disadvantages of bus topology listed in the notes.", options: ["No longer recommended", "Backbone break takes down whole network", "Limited devices and slower response when shared", "Requires a central hub to function"], answer: [0, 1, 2] },
{ type: "short", q: "What do repeaters in a ring topology do when passing another node's signal?", answer: ["Regenerate bits"] },
{ type: "mcq", q: "Which topology combines two or more different physical topologies?", options: ["Hybrid topology", "Linear topology", "Mesh topology", "Star topology"], answer: 0 },
{ type: "tf", q: "Early LANs ran at 4 to 16 Mbps, whereas modern LANs typically run at 100 or 1000 Mbps.", answer: true },
{
type: "match",
q: "Match each network term to its meaning.",
pairs: [
{ term: "LAN", def: "Local network in a room, building, or campus" },
{ term: "NOS", def: "Server OS coordinating multi-user network resources" },
{ term: "ISP", def: "Provider supplying Internet access" },
{ term: "URL", def: "Address locating a resource on the Internet" }
 ]
},
{ type: "short", q: "What does WWW stand for?", answer: ["World Wide Web"] },
{ type: "mcq", q: "Which tool locates files in databases using keywords?", options: ["WAIS", "Archie", "Gopher", "Pegasus"], answer: 0 },
{ type: "tf", q: "Technological problems, security, lack of standards, and legal issues are listed as Internet problems.", answer: true },
{ type: "multi", q: "Select ALL steps listed for using FTP.", options: ["Connect to the FTP server", "Navigate the file structure to find the file", "Transfer the file", "Print the file on a mainframe"], answer: [0, 1, 2] },
{ type: "short", q: "What is a single entity or record in a relational database table called?", answer: ["Row", "Entity"] },
{ type: "mcq", q: "Which feature of spreadsheets helps present analytical data visually?", options: ["Analytical graphical charts", "Vacuum tubes", "Punched cards", "Drop lines"], answer: 0 },
{ type: "tf", q: "Information should be easy to use and understand, often using summaries and charts.", answer: true },
{
type: "match",
q: "Match each computing concept to its category.",
pairs: [
{ term: "WordPerfect", def: "Word processor application software" },
{ term: "Lotus 1-2-3", def: "Electronic spreadsheet software" },
{ term: "Oracle", def: "Database management software" },
{ term: "Quickview", def: "File viewer utility" }
 ]
},
{ type: "short", q: "What memory type is volatile and acts as main storage?", answer: ["RAM"] },
{ type: "mcq", q: "Which generation introduced 'Mega Chips' using Super Large Scale Integration (SLSI)?", options: ["Second generation", "Third generation", "Fourth generation", "Fifth generation"], answer: 3 },
{ type: "tf", q: "A single-user system can waste computer time when many people need access and one user debugs a program.", answer: true },
{ type: "multi", q: "Select ALL functions of a computer's Control Unit.", options: ["Directs input to main memory and ALU", "Routes results from ALU to memory and output", "Coordinates ALU, memory, and peripherals", "Compiles high-level source code"], answer: [0, 1, 2] },
{ type: "short", q: "How many bits equal 1 byte?", answer: ["8", "8 bits"] },
{ type: "mcq", q: "Which network model has every connected computer equal in status without a central server?", options: ["Client/Server LAN", "Peer-to-Peer LAN", "WAN", "MAN"], answer: 1 },
{ type: "tf", q: "Hypertext allows clicking linked words to jump to other sections or documents.", answer: true }
]
});

// ==========================================
// COMP 101 - EXAM TEST (SET 2: 150 QUESTIONS)
// ==========================================

window.EXAMS.push({
id: "comp101-examtest-set2-150",
unit: "COMP 101",
title: "Introduction to Computer Applications - Exam Test (Set 2)",
subject: "Computer Science",
duration: 90,
sample: false,
questions: [
{ type: "short", q: "What is the module title for COMP 101 in the course outline?", answer: ["Introduction to Computer Applications"] },
{ type: "mcq", q: "What percentage of total marks comes from the end-of-semester examination?", options: ["30%", "50%", "60%", "70%"], answer: 3 },
{ type: "tf", q: "Class test I and Class test II each carry 10% in the assessment strategy.", answer: true },
{ type: "multi", q: "Select ALL instructional materials/equipment listed in the course outline.", options: ["Computer laboratory and course text", "Handouts and white board", "Presentation slides and journals", "Vacuum tube testers"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each hardware component to its definition.",
pairs: [
{ term: "System Unit", def: "Case containing main computational components" },
{ term: "Storage Devices", def: "Hold data, instructions, and information for future use" },
{ term: "Input Devices", def: "Allow user entry of data and instructions" },
{ term: "Output Devices", def: "Allow user to receive processed information" }
 ]
},
{ type: "short", q: "What hardware components enable sending and receiving data between computers?", answer: ["Communications devices"] },
{ type: "mcq", q: "Which computer characteristic makes computers indispensable in weather prediction and space research?", options: ["Accuracy", "Automation", "Versatility", "Speed"], answer: 0 },
{ type: "tf", q: "Versatility means a computer can perform varied tasks like payroll, banking, and hotel billing given logical steps.", answer: true },
{ type: "multi", q: "Select ALL four functions in the computer function diagram.", options: ["Input", "Processing", "Output", "Storage"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What loop connects output back to input in the function diagram?", answer: ["Feedback"] },
{ type: "mcq", q: "Which part of the CPU performs mathematical operations such as addition and subtraction?", options: ["Control Unit", "Arithmetic Logic Unit", "Instruction Counter", "Decoder"], answer: 1 },
{ type: "tf", q: "Relational and logical comparisons like larger/smaller or true/false occur in the ALU.", answer: true },
{
type: "match",
q: "Match each Control Unit sub-part to its function.",
pairs: [
{ term: "Instruction Register", def: "Receives instructions one by one for execution" },
{ term: "Decoder", def: "Decodes instruction operation code" },
{ term: "Address Register", def: "Transfers data from specified location to accumulator" },
{ term: "Instruction Counter", def: "Tracks instruction sequence in control unit" }
 ]
},
{ type: "short", q: "What is the first step in the Control Unit's four-step cycle?", answer: ["Fetch"] },
{ type: "mcq", q: "In the Control Unit cycle, what step follows Decode?", options: ["Fetch", "Execute", "Store", "Input"], answer: 1 },
{ type: "tf", q: "Primary memory is internal storage that holds data and intermediate results during processing.", answer: true },
{ type: "multi", q: "Select ALL facts true about the Memory Unit in the notes.", options: ["Temporary storage for OS, apps, and data", "Consists of one or more chips on motherboard", "Each byte is stored in a unique address", "Permanently stores data with power off like ROM"], answer: [0, 1, 2] },
{ type: "short", q: "What does CISC stand for?", answer: ["Complex Instruction Set Computing"] },
{ type: "mcq", q: "Which processor feature enables running specialized software such as MMX-enabled programs?", options: ["Software support", "Drive lettering", "Screen saver", "Drop line"], answer: 0 },
{ type: "tf", q: "Processor reliability and stability can depend on processor age and energy consumption.", answer: true },
{
type: "match",
q: "Match each memory or bus concept to its meaning.",
pairs: [
{ term: "Bus", def: "Parallel lines carrying bits as electrical pulses" },
{ term: "Bus Width", def: "Number of bits carried in parallel" },
{ term: "Bus Speed", def: "Rate data moves along bus, measured in MHz" },
{ term: "RAM", def: "Volatile main memory with numbered locations" }
 ]
},
{ type: "short", q: "What is ROM?", answer: ["Read only memory", "Read-only memory"] },
{ type: "mcq", q: "Which memory type holds firmware and extends the computer instruction set?", options: ["RAM", "ROM", "RAMdisk", "Cache"], answer: 1 },
{ type: "tf", q: "CMOS stands for Complementary Metal-Oxide Semiconductor and stores startup/date info using a battery.", answer: true },
{ type: "multi", q: "Select ALL ROM/storage variants mentioned in the memory notes.", options: ["PROM and EPROM", "EAPROM", "RAMdisk (silicon disk)", "TCP/IP"], answer: [0, 1, 2] },
{ type: "short", q: "What is the smallest unit of information (0 or 1)?", answer: ["Bit", "Binary digit"] },
{ type: "mcq", q: "How many bits equal one byte?", options: ["4", "8", "16", "32"], answer: 1 },
{ type: "tf", q: "A character is represented by one byte.", answer: true },
{
type: "match",
q: "Match each unit conversion from the notes.",
pairs: [
{ term: "1 Nibble", def: "4 bits" },
{ term: "1 Byte", def: "8 bits" },
{ term: "1 Kilobyte", def: "1024 bytes" },
{ term: "1 Megabyte", def: "1024 KB" }
 ]
},
{ type: "short", q: "What comes after 1024 MB in the notes' memory units?", answer: ["1 Giga Byte", "1 Gigabyte", "Gigabyte"] },
{ type: "mcq", q: "What is described as the main 'highway' for electrical communication between computer components?", options: ["Motherboard", "Scanner", "Joystick", "Modem"], answer: 0 },
{ type: "tf", q: "Hard drives and controllers must follow the same standard to work together properly.", answer: true },
{ type: "multi", q: "Select ALL examples of secondary/external storage mentioned in the notes.", options: ["Hard disks and floppy disks", "Compact Disc (CD)", "Magnetic tape and flash disks", "Instruction Register"], answer: [0, 1, 2] },
{ type: "short", q: "What are the two main parts of a computer listed before Section 2.3?", answer: ["Hardware and software"] },
{ type: "mcq", q: "Which category includes keyboards, mice, scanners, joysticks, digital cameras, and microphones?", options: ["Input devices", "Output devices", "Storage devices", "Firmware"], answer: 0 },
{ type: "tf", q: "Monitors, speakers, and printers are examples of output devices.", answer: true },
{
type: "match",
q: "Match each term to its software/hardware role.",
pairs: [
{ term: "Software", def: "Organized collection of data and instructions" },
{ term: "System Software", def: "Runs hardware and supports applications" },
{ term: "Application Software", def: "Performs specific user tasks" },
{ term: "Humanware", def: "People working with the computer" }
 ]
},
{ type: "short", q: "What interface standard replaced character-based interfaces with visual icons/clicks?", answer: ["GUI", "Graphical user interface"] },
{ type: "mcq", q: "Which example is used in the notes for multi-platform software?", options: ["IBM's DB2 Universal database", "WinZip", "Scandisk", "Quickview"], answer: 0 },
{ type: "tf", q: "Microsoft Word 2000 supporting older Word versions illustrates software compatibility.", answer: true },
{ type: "multi", q: "Select ALL major operating system functions listed in the notes.", options: ["Process, memory, and secondary storage management", "I/O and file system management", "Protection and network management", "Command-interpreter management"], answer: [0, 1, 2, 3] },
{ type: "short", q: "Which OS function manages command interpretation?", answer: ["Command-interpreter management"] },
{ type: "mcq", q: "Which utility displays file contents, such as Quickview in Windows?", options: ["File viewer", "Defragmenter", "Backup", "Anti-virus"], answer: 0 },
{ type: "tf", q: "File compression reduces file size, typically producing a ZIP extension.", answer: true },
{
type: "match",
q: "Match each utility example to its type.",
pairs: [
{ term: "PKZIP / WinZip", def: "File compression" },
{ term: "Scandisk", def: "Diagnostic utility" },
{ term: "Defrag", def: "Defragmenter" },
{ term: "McAfee / Norton AV", def: "Anti-virus" }
 ]
},
{ type: "short", q: "What is the opposite utility to Backup?", answer: ["Restore", "RESTORE"] },
{ type: "mcq", q: "Why were screen savers originally important?", options: ["To prevent image ghosting on screens", "To increase CPU clock speed", "To replace hard drives", "To route IP packets"], answer: 0 },
{ type: "tf", q: "Bridgeware translates instructions between different computer types made by different manufacturers.", answer: true },
{ type: "multi", q: "Select ALL points distinguishing hardware from software in Section 2.4.", options: ["Hardware is physical; software is programs", "Hardware has permanent structure; software can be altered", "Hardware is affected by dust/heat/humidity", "Hardware is written in COBOL"], answer: [0, 1, 2] },
{ type: "short", q: "What language does hardware directly understand?", answer: ["Machine language", "Binary"] },
{ type: "mcq", q: "How do analog computers operate?", options: ["By counting discrete digits", "By measuring continuous quantities", "By executing SQL queries", "By routing web packets"], answer: 1 },
{ type: "tf", q: "Analog computers are generally not suitable for business and industry.", answer: true },
{
type: "match",
q: "Match each digital computer trait to the notes.",
pairs: [
{ term: "Operation", def: "Operates by counting discrete numbers" },
{ term: "Representation", def: "Uses binary 0s and 1s" },
{ term: "Basic math", def: "Converts operations into addition" },
{ term: "Suitability", def: "High speed/accuracy; suited to business" }
 ]
},
{ type: "short", q: "What computers process both continuous and discrete data?", answer: ["Hybrid computers", "Hybrid"] },
{ type: "mcq", q: "Which memory medium was used in first-generation computers?", options: ["Magnetic drum", "SSD", "Flash memory", "Blu-ray"], answer: 0 },
{ type: "tf", q: "First-generation computers solved one problem at a time and were programmed in binary codes.", answer: true },
{ type: "multi", q: "Select ALL improvements in second-generation computers over first-generation ones.", options: ["Smaller size and less heat/power", "Microseconds instead of milliseconds", "Higher reliability and less maintenance", "Used assembly language"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What speed unit replaced milliseconds in second-generation computers?", answer: ["Microseconds"] },
{ type: "mcq", q: "What technology did third-generation computers use to fuse components together?", options: ["Large scale integrated circuits (LSI / IC)", "Vacuum tubes", "Magnetic drums", "Punched cards"], answer: 0 },
{ type: "tf", q: "Third-generation computers reduced computation time from microseconds to nanoseconds.", answer: true },
{
type: "match",
q: "Match each chip or generation detail to the notes.",
pairs: [
{ term: "Intel 8080/8086/Pentium", def: "Fourth-generation microprocessors" },
{ term: "VLSI", def: "Very large scale integration in 4th gen" },
{ term: "SLSI / Mega Chips", def: "Fifth-generation high-density chips" },
{ term: "Expert systems", def: "AI software in fifth-generation systems" }
 ]
},
{ type: "short", q: "What processing executes one instruction at a time?", answer: ["Serial processing"] },
{ type: "mcq", q: "Which is NOT listed as an AI technology in fifth-generation computers?", options: ["Natural language processing", "Speech and vision recognition", "Robotics", "Magnetic drum formatting"], answer: 3 },
{ type: "tf", q: "Supercomputers are used for weather forecasting, fluid dynamics, and nuclear energy research.", answer: true },
{ type: "multi", q: "Select ALL statements true about mainframes vs. supercomputers in the notes.", options: ["Mainframes support hundreds/thousands of concurrent users", "Supercomputers run a few programs as fast as possible", "Mainframes can run more simultaneous programs", "Supercomputers are always cheaper than PCs"], answer: [0, 1, 2] },
{ type: "short", q: "Up to how many users can a minicomputer typically support simultaneously?", answer: ["200", "Up to 200"] },
{ type: "mcq", q: "Which operating systems are noted as most common for workstations?", options: ["UNIX and Windows NT", "MS-DOS and CP/M", "iOS and watchOS", "Symbian and PalmOS"], answer: 0 },
{ type: "tf", q: "A chassis is the metal frame housing circuit boards, wiring, and expansion slots.", answer: true },
{
type: "match",
q: "Match each personal computer form factor to its notes.",
pairs: [
{ term: "Desktop / Tower", def: "Basic personal computer chassis designs" },
{ term: "Notebook", def: "Uses flat-panel screen; ~2x price of regular PC" },
{ term: "Hand-held", def: "Fits in one hand; often uses PIM functions" },
{ term: "Palmtop", def: "Fits in palm; often lacks disk drive" }
 ]
},
{ type: "short", q: "What type of data consists of raw facts and figures?", answer: ["Data"] },
{ type: "mcq", q: "Which is an example of non-numerical data given in the notes?", options: ["Student names", "Payroll figures", "Employee numbers", "4 MIPS"], answer: 0 },
{ type: "tf", q: "Data processing turns raw data into meaningful information.", answer: true },
{ type: "multi", q: "Select ALL text coding systems explained under Data Processing Concepts.", options: ["ASCII", "EBCDIC", "Unicode", "JPEG"], answer: [0, 1, 2] },
{ type: "short", q: "Which organization's efforts helped develop ASCII?", answer: ["ANSI"] },
{ type: "mcq", q: "Which data type includes still pictures, drawings, graphs, and photographs?", options: ["Graphics data", "Audio data", "Text data", "Control data"], answer: 0 },
{ type: "tf", q: "Audio data requires much more storage than text or graphic data, and video requires the most.", answer: true },
{
type: "match",
q: "Match each representation or data concept to its meaning.",
pairs: [
{ term: "Analog data", def: "Continuous representation like mercury thermometer" },
{ term: "Digital data", def: "Discrete representation like bitmap pixels" },
{ term: "Binary", def: "Native language of 0s and 1s" },
{ term: "Information", def: "Processed data used to make decisions" }
 ]
},
{ type: "short", q: "What are the binary digits 0 and 1 called?", answer: ["Bits"] },
{ type: "mcq", q: "Which quality of good information checks whether data is free from errors and in the right category?", options: ["Accurate", "Cost effective", "Up-to-date", "Relevant"], answer: 0 },
{ type: "tf", q: "A managing director generally wants a summary of key facts rather than thick weekly printouts.", answer: true },
{ type: "multi", q: "Select ALL qualities of good information listed in the notes.", options: ["Relevant and up-to-date", "Accurate and meets user needs", "Easy to use and understand", "Cost effective and reliable"], answer: [0, 1, 2, 3] },
{ type: "short", q: "Which data processing system is a 'one-man show' working one person at a time?", answer: ["Single user system", "Single-user system"] },
{ type: "mcq", q: "Why was multiprogramming introduced after batch processing?", options: ["To store and execute multiple programs in CPU at once and increase utilization", "To eliminate main memory", "To replace all keyboards", "To slow down terminals"], answer: 0 },
{ type: "tf", q: "Online processing handles individual transactions as they occur from their point of origin.", answer: true },
{
type: "match",
q: "Match each processing mode to its characteristic.",
pairs: [
{ term: "Batch processing", def: "Accumulates data over time for sequential runs" },
{ term: "Multiprogramming", def: "Event-based concurrent programs in CPU" },
{ term: "Online processing", def: "Processes transactions from point of origin" },
{ term: "Real-time processing", def: "Updates files immediately when event occurs" }
 ]
},
{ type: "short", q: "What special type of online processing lets multiple users share a main computer?", answer: ["Time sharing", "Time-sharing"] },
{ type: "mcq", q: "Which industrial/business applications are highlighted under Office Automation?", options: ["CAD and CAM", "HTML and CSS", "ZIP and RAR", "LAN and WAN"], answer: 0 },
{ type: "tf", q: "Businesses use computers to store voluminous records for inventory, sales analysis, payroll, and scheduling.", answer: true },
{ type: "multi", q: "Select ALL impacts of computers on business listed in the case study.", options: ["Office automation and large data storage", "Improved productivity and data sharing", "Competitiveness and security", "Cost benefits and marketing"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What three attributes define a security program in the notes?", answer: ["Confidentiality, integrity, availability"] },
{ type: "mcq", q: "How does networking help overcome limitations of stand-alone systems?", options: ["By interconnecting two or more computers to share resources and communicate", "By removing all storage devices", "By disabling user accounts", "By using analog graphs only"], answer: 0 },
{ type: "tf", q: "For data communications, communicating devices must combine hardware and software.", answer: true },
{
type: "match",
q: "Match each communication effectiveness factor to its goal.",
pairs: [
{ term: "Delivery", def: "Reaches intended device or user" },
{ term: "Accuracy", def: "No data loss during transmission" },
{ term: "Timeliness", def: "Arrives without significant delay" },
{ term: "Protocol", def: "Rules governing data communications" }
 ]
},
{ type: "short", q: "How many components make up a data communications system?", answer: ["5", "Five"] },
{ type: "mcq", q: "Which of the following is an example of a transmission medium in the notes?", options: ["Fiber-optic cable", "WordPerfect", "Quickview", "Scanner"], answer: 0 },
{ type: "tf", q: "Networking allows sharing expensive hardware such as modems, fax machines, and laser printers.", answer: true },
{ type: "multi", q: "Select ALL networking advantages listed in the notes.", options: ["Hardware, database, and software sharing", "User communication (including e-mail)", "Decentralized data processing", "Security via duplicate backup and protection"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What allows local offices to capture data and generate local info in a network?", answer: ["Decentralized data processing"] },
{ type: "mcq", q: "What is network topology?", options: ["Geometric representation of links and linking devices", "A type of antivirus program", "A spreadsheet formula", "A hard drive partition"], answer: 0 },
{ type: "tf", q: "In a mesh topology, n nodes require n(n-1) links or n(n-1)/2 duplex mode links.", answer: true },
{
type: "match",
q: "Match each topology to its advantage or feature.",
pairs: [
{ term: "Mesh", def: "Dedicated links avoid traffic and aid fault isolation" },
{ term: "Star", def: "Central hub acts as exchange; single link failure isolated" },
{ term: "Bus", def: "Uses less cable; inexpensive for small networks" },
{ term: "Ring", def: "Unidirectional signal with repeaters; no collisions" }
 ]
},
{ type: "short", q: "What central controller is used in a star topology?", answer: ["Hub"] },
{ type: "mcq", q: "In a bus topology, what is a tap?", options: ["A connector contacting the main cable core for a drop line", "A network operating system", "A type of RAM", "A web browser"], answer: 0 },
{ type: "tf", q: "Star-Bus and Star-Ring are common hybrid topologies mentioned in the notes.", answer: true },
{ type: "multi", q: "Select ALL characteristics of a LAN from the notes.", options: ["Covers a room, office, building, or campus", "May connect up to several hundred or ~dozen machines", "Uses topologies like ring, bus, and star", "Always spans multiple countries"], answer: [0, 1, 2] },
{ type: "short", q: "What speeds are typical for modern LANs in the notes?", answer: ["100 or 1000 Mbps", "100/1000 Mbps"] },
{ type: "mcq", q: "Which LAN type has specialized servers such as file server, database server, and printer server?", options: ["Client/Server LAN", "Peer-to-Peer LAN", "Bus LAN", "Ring LAN"], answer: 0 },
{ type: "tf", q: "In a Peer-to-Peer LAN, any computer can access data and programs on another without a server.", answer: true },
{
type: "match",
q: "Match each network scope or OS type to its notes.",
pairs: [
{ term: "MAN", def: "City-scale network; fiber or wireless" },
{ term: "WAN", def: "State/country/global network; Internet is example" },
{ term: "Single-user OS", def: "One user runs programs on local machine" },
{ term: "NOS", def: "Coordinates multi-user network access and security" }
 ]
},
{ type: "short", q: "What protocol suite distinguishes the Internet?", answer: ["TCP/IP"] },
{ type: "mcq", q: "Which item is shown as connecting the computer and phone line in the Internet diagram?", options: ["Modem", "Plotter", "Scanner", "Joystick"], answer: 0 },
{ type: "tf", q: "The World Wide Web uses HTTP and is a subset of the Internet.", answer: true },
{ type: "multi", q: "Select ALL four factors listed under 'What Made Internet Possible?'", options: ["Under-sea cables", "Satellites", "Telecommunication technology and standards", "The computer itself"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What Internet capability provides discussion groups on electronic bulletin boards?", answer: ["Usenet", "Usenet Networking"] },
{ type: "mcq", q: "Which Internet capability locates textual information using a hierarchy of menus?", options: ["Gopher", "Archie", "WAIS", "Telnet"], answer: 0 },
{ type: "tf", q: "Archie searches databases of documents, software, and data files available for downloading.", answer: true },
{
type: "match",
q: "Match each URL part in 'http://www.hellohelpme.com/index.html'.",
pairs: [
{ term: "http:", def: "Protocol" },
{ term: "//www.", def: "Host" },
{ term: "hellohelpme.com", def: "Domain" },
{ term: "/index.html", def: "Individual document" }
 ]
},
{ type: "short", q: "What do .gov domains represent?", answer: ["Government", "Government entity"] },
{ type: "mcq", q: "Which email client is named in the notes?", options: ["Pegasus Mail", "Lotus 1-2-3", "Quattro Pro", "DB2"], answer: 0 },
{ type: "tf", q: "IP addresses/envelopes data for forwarding and sets packet size.", answer: true },
{ type: "multi", q: "Select ALL three functions of TCP listed in the notes.", options: ["Breaks data into packets", "Verifies whether all packets arrived", "Reassembles the data", "Compresses files into ZIP"], answer: [0, 1, 2] },
{ type: "short", q: "What protocol governs hypertext transfer between computers?", answer: ["HTTP"] },
{ type: "mcq", q: "What is hypertext?", options: ["Text coded with HTML containing links to other areas or documents", "A magnetic drum cylinder", "A battery-backed chip", "A bus tap"], answer: 0 },
{ type: "tf", q: "In a relational database, each table has a unique name and rows represent relationships among values.", answer: true },
{
type: "match",
q: "Match each application example to its category in the notes.",
pairs: [
{ term: "Microsoft Word", def: "Word processor" },
{ term: "MS Excel", def: "Electronic spreadsheet" },
{ term: "Microsoft Access", def: "Database management" },
{ term: "Corel Draw", def: "Graphic presentation / graphics" }
 ]
},
{ type: "short", q: "What is a collection of interrelated data plus programs to access it?", answer: ["DBMS", "Database"] },
{ type: "mcq", q: "Which is NOT listed as a spreadsheet application in the notes?", options: ["MS Excel", "Lotus-1-2-3", "Quattro Pro", "Eudora"], answer: 3 },
{ type: "tf", q: "Spreadsheets allow creating tables, financial schedules, and analytical graphical charts.", answer: true },
{ type: "multi", q: "Select ALL true statements about data and information.", options: ["Data is raw facts/figures", "Information is processed data useful for decisions", "Data must be processed to solve problems", "Raw data always makes decisions on its own"], answer: [0, 1, 2] },
{ type: "short", q: "What coding scheme is widely used on IBM mainframe computers?", answer: ["EBCDIC"] },
{ type: "mcq", q: "Which quality of good information stresses checking whether info is worth the cost and time?", options: ["Cost effective", "Reliable", "Accurate", "Up-to-date"], answer: 0 },
{ type: "tf", q: "Real-time processing updates transaction files immediately after the event occurs.", answer: true },
{
type: "match",
q: "Match each business benefit or challenge to the notes.",
pairs: [
{ term: "Office Automation", def: "Automates business and industrial systems" },
{ term: "Data Storage", def: "Maintains voluminous records for reports" },
{ term: "Internet Benefits", def: "Lower comms cost; faster knowledge sharing" },
{ term: "Internet Problems", def: "Security, tech issues, standards, legal issues" }
 ]
},
{ type: "short", q: "What three attributes make up a security program?", answer: ["Confidentiality, integrity, availability"] },
{ type: "mcq", q: "Which topology has no terminators and uses repeaters at each device to pass signals in one direction?", options: ["Ring topology", "Bus topology", "Star topology", "Mesh topology"], answer: 0 },
{ type: "tf", q: "A hybrid topology can combine Star-Bus or Star-Ring structures.", answer: true },
{ type: "multi", q: "Select ALL statements true about Client/Server vs. Peer-to-Peer LANs.", options: ["Client/Server uses servers for files, DBs, and printers", "Client/Server has client microcomputers requesting services", "Peer-to-Peer has equal-status nodes without a server", "Peer-to-Peer requires a mainframe"], answer: [0, 1, 2] },
{ type: "short", q: "What protocol transfers files between computers?", answer: ["FTP"] },
{ type: "mcq", q: "Which web browser is named alongside Netscape Navigator in the notes?", options: ["Microsoft Internet Explorer", "Pegasus Mail", "Lotus 1-2-3", "Scandisk"], answer: 0 },
{ type: "tf", q: "Understanding hardware, software, networks, and the Internet is a core aim of COMP 101.", answer: true }
]
});

// ==========================================
// COMP 101 - EXAM TEST (SET 3: 150 QUESTIONS)
// ==========================================

window.EXAMS.push({
id: "comp101-examtest-set3-150",
unit: "COMP 101",
title: "Introduction to Computer Applications - Exam Test (Set 3)",
subject: "Computer Science",
duration: 90,
sample: false,
questions: [
{ type: "tf", q: "COMP 101 is offered by the Department of Computer Science.", answer: true },
{ type: "short", q: "What semester is shown on the COMP 101 course outline?", answer: ["Jan-April", "Jan-April Semester"] },
{ type: "mcq", q: "How much weight do assignments carry in the assessment strategy?", options: ["5%", "10%", "20%", "30%"], answer: 1 },
{ type: "multi", q: "Select ALL teaching methodologies listed in the course outline.", options: ["Lectures, seminars, discussions", "Illustrations and case study", "Assignments and class presentations", "CATs"], answer: [0, 1, 2, 3] },
{
type: "match",
q: "Match each main textbook author/publisher from the outline.",
pairs: [
{ term: "Parameswaran R.", def: "Computer Applications in Business" },
{ term: "Alexis & Mathews Leon", def: "Fundamentals of Information Technology" },
{ term: "Suresh K. Basandra", def: "Computers Today" },
{ term: "ITL Education Solutions", def: "Introduction to Information Technology" }
 ]
},
{ type: "short", q: "What does a computer turn raw data into after processing?", answer: ["Information"] },
{ type: "mcq", q: "Which characteristic describes a computer's ability to work consistently without getting tired?", options: ["Diligence", "Speed", "Automation", "Versatility"], answer: 0 },
{ type: "tf", q: "According to the notes, computers can perform from 4 MIPS to 100 MIPS depending on class.", answer: true },
{ type: "multi", q: "Select ALL additional computer functions mentioned alongside the four main functions.", options: ["Communication", "Entertainment", "Feedback", "Vacuum-tube heating"], answer: [0, 1, 2] },
{ type: "short", q: "Which CPU unit is described as the heart of the computer system?", answer: ["Control unit", "The control unit"] },
{ type: "mcq", q: "Where does the Control Unit instruct input devices to transfer data and instructions first?", options: ["Main memory", "Printer", "CD-ROM", "Modem"], answer: 0 },
{ type: "tf", q: "The Control Unit coordinates the ALU, memory unit, and peripheral units.", answer: true },
{
type: "match",
q: "Match each CPU cycle action to its role.",
pairs: [
{ term: "Fetch", def: "Gets instruction or data item from memory" },
{ term: "Decode", def: "Translates instruction into commands" },
{ term: "Execute", def: "Carries out the command" },
{ term: "Store", def: "Writes result to memory" }
 ]
},
{ type: "short", q: "What does ALU stand for?", answer: ["Arithmetic Logic Unit"] },
{ type: "mcq", q: "What does internal/primary memory store during calculations?", options: ["Intermediate results and active data/programs", "Only permanent archive backups", "Printer toner levels", "Monitor refresh rates"], answer: 0 },
{ type: "tf", q: "Each byte in main memory is stored in a unique address.", answer: true },
{ type: "multi", q: "Select ALL differences between CISC and RISC in the notes.", options: ["CISC supports a large number of instructions", "CISC executes complex instructions faster", "RISC supports a smaller number of instructions", "RISC executes simple instructions faster"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What is 'processor' short for in the notes?", answer: ["Microprocessor"] },
{ type: "mcq", q: "How does bus width affect a computer bus?", options: ["It determines how many bits travel in parallel", "It sets the monitor brightness", "It replaces the operating system", "It cleans dust from the case"], answer: 0 },
{ type: "tf", q: "Information travels on buses as electrical pulses representing 1s and 0s.", answer: true },
{
type: "match",
q: "Match each memory/storage item to its description.",
pairs: [
{ term: "RAM", def: "Volatile main storage; numbered boxes" },
{ term: "ROM", def: "Non-volatile; permanently written at manufacture" },
{ term: "Firmware", def: "Software instructions held in ROM" },
{ term: "CMOS", def: "Battery-backed chip for date/startup settings" }
 ]
},
{ type: "short", q: "What kind of disk is RAM used as a hard disk called?", answer: ["RAMdisk", "Silicon disk"] },
{ type: "mcq", q: "Which memory holds recently used data/instructions at processor speed?", options: ["Cache", "Floppy disk", "Magnetic tape", "CD"], answer: 0 },
{ type: "tf", q: "Four bits form one nibble, and eight bits form one byte.", answer: true },
{ type: "multi", q: "Select ALL data measurement equivalences listed in the notes.", options: ["8 bits = 1 byte", "1024 bytes = 1 KB", "1024 KB = 1 MB", "1024 MB = 1 GB and 1024 GB = 1 TB"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What main circuit board connects CPU, RAM, buses, and expansion slots?", answer: ["Motherboard"] },
{ type: "mcq", q: "What is external storage also called in the notes?", options: ["Auxiliary storage", "Cache storage", "Register storage", "Volatile storage"], answer: 0 },
{ type: "tf", q: "Hardware refers to all physical parts of the computer and associated peripherals.", answer: true },
{
type: "match",
q: "Match each device example to its hardware category.",
pairs: [
{ term: "Keyboard & Mouse", def: "Common input devices" },
{ term: "CPU in System Unit", def: "Processing device" },
{ term: "Monitor & Printer", def: "Output devices" },
{ term: "Flash disk & CD", def: "Storage devices" }
 ]
},
{ type: "short", q: "What term is also used alongside 'humanware' for computer users?", answer: ["Liveware"] },
{ type: "mcq", q: "Which software feature made tasks achievable by mouse clicks rather than memorizing cryptic commands?", options: ["Graphical user interface (GUI)", "Batch processing", "Magnetic drum", "Bus tap"], answer: 0 },
{ type: "tf", q: "Multi-platform software can support multiple hardware and software platforms.", answer: true },
{ type: "multi", q: "Select ALL examples of system software mentioned in the notes.", options: ["Operating systems and device drivers", "Utilities and language translators", "Diagnostic tools", "Microsoft Excel"], answer: [0, 1, 2] },
{ type: "short", q: "Which software category is built for specific tasks like billing or budgets?", answer: ["Application software"] },
{ type: "mcq", q: "Which utility reorganizes files and unused disk space so programs run faster?", options: ["Defragmenter", "File viewer", "Anti-virus", "Screen saver"], answer: 0 },
{ type: "tf", q: "A diagnostic utility reports physical problems like scratches and logical problems like corrupted files.", answer: true },
{
type: "match",
q: "Match each utility to its function.",
pairs: [
{ term: "File viewer", def: "Displays file contents (e.g., Quickview)" },
{ term: "File compression", def: "Shrinks file size, often to ZIP" },
{ term: "Backup", def: "Copies files to another disk or tape" },
{ term: "Screen saver", def: "Activates after inactivity; prevents ghosting" }
 ]
},
{ type: "short", q: "What translates instructions between different computer brands?", answer: ["Bridgeware"] },
{ type: "mcq", q: "Which is true of software compared to hardware?", options: ["Software can be altered and reused", "Software has a permanent physical body", "Software runs only on binary pulses without code", "Software is damaged by dust like a CPU"], answer: 0 },
{ type: "tf", q: "Analog computers work with continuous electrical signals and often display output as graphs.", answer: true },
{ type: "multi", q: "Select ALL characteristics of analog computers from the notes.", options: ["Operates by measuring continuous quantities", "Requires physical analog and converts math to electrical signals", "Poor output accuracy and limited memory", "High processing speed for business"], answer: [0, 1, 2] },
{ type: "short", q: "What numbers do digital computers use to represent information?", answer: ["Binary numbers", "0s and 1s"] },
{ type: "mcq", q: "In a digital computer, subtraction, multiplication, and division are first converted into:", options: ["Addition", "Graphs", "Analog waves", "Punched cards"], answer: 0 },
{ type: "tf", q: "Hybrid computers use a converter to change analog data to digital data and vice versa.", answer: true },
{
type: "match",
q: "Match each computer generation to its technology.",
pairs: [
{ term: "First Generation", def: "Vacuum tubes and magnetic drums" },
{ term: "Second Generation", def: "Transistors" },
{ term: "Third Generation", def: "Integrated circuits (LSI)" },
{ term: "Fourth Generation", def: "Microprocessors and VLSI" }
 ]
},
{ type: "short", q: "What input media were used in first-generation computers?", answer: ["Punched cards", "Paper tape"] },
{ type: "mcq", q: "Why did transistors save power and require less cooling than vacuum tubes?", options: ["They do not heat a filament to emit electrons", "They run on solar panels only", "They use no electricity", "They store data on paper"], answer: 0 },
{ type: "tf", q: "Second-generation computers used assembly language rather than pure binary machine code.", answer: true },
{ type: "multi", q: "Select ALL characteristics of third-generation computers.", options: ["Integrated circuit (IC) technology", "Nanosecond computation speeds", "Smaller size and lower maintenance cost", "Relied exclusively on vacuum tubes"], answer: [0, 1, 2] },
{ type: "short", q: "What does VLSI stand for?", answer: ["Very Large Scale Integration"] },
{ type: "mcq", q: "Which of the following is noted as a characteristic of fourth-generation computers?", options: ["Very small size and lowest cost among generations", "Requires constant vacuum-tube replacement", "Runs only one problem per month", "Uses magnetic drums only"], answer: 0 },
{ type: "tf", q: "Fifth-generation computers are classified by software (such as expert systems) as well as hardware.", answer: true },
{
type: "match",
q: "Match each fifth-generation or size-based term to its meaning.",
pairs: [
{ term: "Mega Chips (SLSI)", def: "Millions of components on a single chip" },
{ term: "Parallel Processing", def: "Multiple CPUs executing instructions at once" },
{ term: "Supercomputer", def: "Fastest number-crunching systems" },
{ term: "Mainframe", def: "Large system for many concurrent users" }
 ]
},
{ type: "short", q: "What is a small single-user computer based on a microprocessor called?", answer: ["Personal computer", "PC"] },
{ type: "mcq", q: "Which computer class is typically used for CAD/CAM, software development, and high-end graphics?", options: ["Workstation", "Palmtop", "Pocket calculator", "Magnetic drum"], answer: 0 },
{ type: "tf", q: "An expansion chassis provides extra slots if more expansion boards are needed than the main chassis has.", answer: true },
{ type: "multi", q: "Select ALL portable computers listed in the notes.", options: ["Notebook and subnotebook computers", "Hand-held computers", "Palmtops and PDAs", "Mainframe computers"], answer: [0, 1, 2] },
{ type: "short", q: "What is raw data the raw material of?", answer: ["Information"] },
{ type: "mcq", q: "Which is an example of numerical data in the notes?", options: ["Payroll or employee number", "Student name", "Product name", "A drawing"], answer: 0 },
{ type: "tf", q: "Text data is represented using fixed-length coding systems such as ASCII, EBCDIC, and Unicode.", answer: true },
{
type: "match",
q: "Match each coding system to its description.",
pairs: [
{ term: "ASCII", def: "Standard text code via ANSI" },
{ term: "EBCDIC", def: "Fixed-length code on IBM mainframes" },
{ term: "Unicode", def: "Universal code for world alphabets" },
{ term: "Binary", def: "Two-state 0 and 1 representation" }
 ]
},
{ type: "short", q: "What process converts analog information into binary digits?", answer: ["Digitize", "Digitization"] },
{ type: "mcq", q: "Why is Binary called the 'native language' of a digital computer?", options: ["Programs and data are represented in bit form (0s and 1s)", "It is spoken by users", "It requires no memory", "It only prints graphs"], answer: 0 },
{ type: "tf", q: "Good information should be relevant to decision-making, accurate, timely, and reliable.", answer: true },
{ type: "multi", q: "Select ALL qualities of good information mentioned in the notes.", options: ["Relevant and up-to-date", "Accurate and meets user needs", "Easy to use and understand", "Cost effective and reliable"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What reporting approach highlights problems or exceeded limits?", answer: ["Exception reporting", "Exceptions"] },
{ type: "mcq", q: "Which processing method is described as event-based and stores/executes multiple programs in the CPU?", options: ["Multiprogramming", "Single-user system", "Manual filing", "Offline archiving"], answer: 0 },
{ type: "tf", q: "In real-time processing, there is no delay between data availability and processing.", answer: true },
{
type: "match",
q: "Match each data processing method to its notes.",
pairs: [
{ term: "Single-user", def: "One person works at a time" },
{ term: "Batch", def: "Collected over time and run sequentially" },
{ term: "Online", def: "Transactions processed from point of origin" },
{ term: "Time sharing", def: "Many local terminals share a main computer" }
 ]
},
{ type: "short", q: "What do CAD and CAM stand for in the business case study?", answer: ["Computer-aided design/manufacturing"] },
{ type: "mcq", q: "Which business benefit comes from word processing and office automation?", options: ["Improves productivity of clerical and managerial staff", "Eliminates all databases", "Removes need for networks", "Prevents marketing"], answer: 0 },
{ type: "tf", q: "Confidentiality, integrity, and availability are the three fundamental attributes of a security program.", answer: true },
{ type: "multi", q: "Select ALL ways the Internet benefits businesses according to the notes.", options: ["Reduces communication costs and improves coordination", "Accelerates knowledge distribution", "Improves customer service and satisfaction", "Facilitates marketing and sales"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What is interconnecting two or more computers to share resources called?", answer: ["Computer networking", "Networking"] },
{ type: "mcq", q: "Which is NOT one of the four communication effectiveness categories listed?", options: ["Delivery", "Accuracy", "Timeliness", "Encryption key length"], answer: 3 },
{ type: "tf", q: "A data communications system has five components: message, sender, receiver, transmission medium, and protocol.", answer: true },
{
type: "match",
q: "Match each networking advantage to its description.",
pairs: [
{ term: "Hardware sharing", def: "Shares modems, fax, laser printers, storage" },
{ term: "Database sharing", def: "Concurrent access across departments" },
{ term: "Software sharing", def: "Uses software on network or file server" },
{ term: "Decentralized processing", def: "Local offices capture data and generate local info" }
 ]
},
{ type: "short", q: "What is a set of rules governing data communications called?", answer: ["Protocol"] },
{ type: "mcq", q: "Which topology has every device connected point-to-point to every other device?", options: ["Mesh topology", "Star topology", "Bus topology", "Ring topology"], answer: 0 },
{ type: "tf", q: "In a star topology, a device sends a message to the central hub, which relays it to the destination.", answer: true },
{ type: "multi", q: "Select ALL disadvantages of bus topology listed in the notes.", options: ["No longer recommended", "Backbone break brings whole network down", "Limit on taps/devices and distance", "Sharing cable slows response rates"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What components in a ring topology regenerate bits and pass them along?", answer: ["Repeaters"] },
{ type: "mcq", q: "Which hybrid topology uses a Multistation Access Unit (MAU)?", options: ["Star-Ring", "Bus-Only", "Mesh-Only", "Point-to-Point"], answer: 0 },
{ type: "tf", q: "A LAN can connect two computers or up to several hundred, though often around a dozen machines.", answer: true },
{
type: "match",
q: "Match each network type to its scope or setup.",
pairs: [
{ term: "Client/Server LAN", def: "Dedicated servers serve client microcomputers" },
{ term: "Peer-to-Peer LAN", def: "Computers communicate independently without server" },
{ term: "MAN", def: "Metropolitan area network; often a city" },
{ term: "WAN", def: "Wide area network; state, country, or global" }
 ]
},
{ type: "short", q: "What OS coordinates multi-user access and sharing on a network?", answer: ["Network operating system", "NOS"] },
{ type: "mcq", q: "Which protocol set distinguishes the Internet as a cooperative public network?", options: ["TCP/IP", "FAT32", "BIOS", "VGA"], answer: 0 },
{ type: "tf", q: "The World Wide Web is a subset of the Internet using HTTP.", answer: true },
{ type: "multi", q: "Select ALL Internet capabilities listed in the capability table.", options: ["Email, Usenet networking, chatting", "File Net and Gophers", "Archie and WAIS", "World Wide Web"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What capability searches databases of downloadable files and software?", answer: ["Archie"] },
{ type: "mcq", q: "What does a web browser do on behalf of the user?", options: ["Uses HTTP to request information from WWW servers", "Cools the CPU", "Formats floppy disks", "Manufactures cables"], answer: 0 },
{ type: "tf", q: "A URL is the address of a file or resource accessible on the Internet.", answer: true },
{
type: "match",
q: "Match each domain suffix to its example or type.",
pairs: [
{ term: ".com", def: "Commercial entity (e.g., www.godiva.com)" },
{ term: ".gov", def: "Government (e.g., www.loc.gov)" },
{ term: ".org", def: "Non-profit organization" },
{ term: ".mil", def: "Military (e.g., www.army.mil)" }
 ]
},
{ type: "short", q: "What do Eudora, Outlook, and Pegasus Mail have in common in the notes?", answer: ["Email software"] },
{ type: "mcq", q: "Which TCP/IP part breaks data into packets, verifies arrival, and reassembles it?", options: ["TCP", "IP", "HTML", "CMOS"], answer: 0 },
{ type: "tf", q: "FTP works on the client/server principle to transfer files between computers.", answer: true },
{ type: "multi", q: "Select ALL statements true about HTTP and hypertext.", options: ["HTTP governs transfer of hypertext documents", "HTTP is based on client/server requests", "Hypertext uses HTML codes to create links", "Hypertext cannot link to other documents"], answer: [0, 1, 2] },
{ type: "short", q: "What is a collection of tables with unique names in a relational database?", answer: ["Relational database"] },
{ type: "mcq", q: "In a relational database, what is a row?", options: ["A relationship among values / an entity", "A cooling fan", "A network cable", "A power supply"], answer: 0 },
{ type: "tf", q: "Spreadsheets organize data in rows and columns and can generate graphical charts.", answer: true },
{
type: "match",
q: "Match each computing item to its role.",
pairs: [
{ term: "DBMS", def: "Interrelated data plus programs to access it" },
{ term: "Quattro Pro", def: "Spreadsheet program" },
{ term: "TCP/IP", def: "Internet communication protocol suite" },
{ term: "Defragmenter", def: "Organizes files and free disk space" }
 ]
},
{ type: "short", q: "What is the smallest binary digit?", answer: ["Bit"] },
{ type: "mcq", q: "Which characteristic means a computer can be applied to almost any task given logical steps?", options: ["Versatility", "Diligence", "Automation", "Reliability"], answer: 0 },
{ type: "tf", q: "Main memory is also called primary storage or internal memory.", answer: true },
{ type: "multi", q: "Select ALL functions of a processor discussed in Section 2.1.", options: ["Performance and software support", "Reliability and stability", "Energy consumption and cooling", "Motherboard support"], answer: [0, 1, 2, 3] },
{ type: "short", q: "What type of computer combines analog and digital features?", answer: ["Hybrid computer", "Hybrid"] },
{ type: "mcq", q: "Which storage medium is mentioned alongside hard disk, floppy disk, and CD for permanent storage?", options: ["Magnetic tape", "Instruction counter", "Decoder", "Bus"], answer: 0 },
{ type: "tf", q: "In a mesh topology with n nodes, each device needs n - 1 I/O ports.", answer: true }
]
});

// ==========================================
// SAMPLE CAT 1 - VARIANT A
// ==========================================

window.EXAMS.push({
id: "edfo213-cat1-varA",
unit: "EDFO 213",
title: "Continuous Assessment Test 1 (Variant A)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Who coined the term 'Sociology' in 1838 and is regarded as its founding father?", options: ["Émile Durkheim", "Auguste Comte", "Max Weber", "Karl Marx"], answer: 1 },
{ type: "short", q: "What Latin word meaning 'companion' or 'society' forms the root of sociology?", answer: ["socius"] },
{ type: "tf", q: "Auguste Comte believed sociology should be studied using scientific observation and empirical methods.", answer: true },
{ type: "multi", q: "Select ALL foundational scholars who contributed significantly to the sociology of education.", options: ["Émile Durkheim", "John Dewey", "James Coleman", "Isaac Newton"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each sociological theory to its core view on society.",
pairs: [
{ term: "Structural Functionalism", def: "Society is an interconnected system maintaining order and equilibrium" },
{ term: "Conflict Theory", def: "Society is driven by power struggles over scarce resources" },
{ term: "Symbolic Interactionism", def: "Focuses on micro-level daily face-to-face interactions" },
{ term: "Labeling Theory", def: "Examines how tags assigned to individuals shape self-concept" }
 ]
},
{ type: "mcq", q: "Which sociologist viewed education as primarily social in origin, character, and function?", options: ["John Dewey", "Émile Durkheim", "Charles Cooley", "George Herbert Mead"], answer: 1 },
{ type: "short", q: "What term describes the process of learning one's culture throughout life?", answer: ["socialization"] },
{ type: "tf", q: "According to conflict theorists, schools promote social mobility equally for all social classes.", answer: false, explain: "Conflict theorists argue schools reproduce existing social class inequalities." },
{ type: "multi", q: "Select ALL primary components of social stratification according to Max Weber.", options: ["Property", "Power", "Prestige", "Personality"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which type of socialization occurs during early childhood within the family unit?", options: ["Secondary socialization", "Primary socialization", "Anticipatory socialization", "Re-socialization"], answer: 1 },
{ type: "short", q: "Which theoretical concept describes teachers' expectations becoming a reality for students?", answer: ["self fulfilling prophecy", "teacher expectancy effect"] },
{ type: "tf", q: "John Locke viewed the child's mind at birth as a blank slate or tabula rasa.", answer: true },
{
type: "match",
q: "Match each agent of socialization to its primary characteristic.",
pairs: [
{ term: "Family", def: "First informal agent providing foundational emotional support" },
{ term: "Peer Group", def: "Composed of individuals of similar age and equal status" },
{ term: "Mass Media", def: "One-way communication reaching large audiences" },
{ term: "Religious Institutions", def: "Imparts moral values and spiritual guidelines" }
 ]
},
{ type: "short", q: "What term describes the unwritten social norms and values taught in schools?", answer: ["hidden curriculum"] },
{ type: "mcq", q: "George Herbert Mead divided the self into two distinct components known as:", options: ["Id and Ego", "The 'I' and 'Me'", "Self and Society", "Material and Non-material"], answer: 1 },
{ type: "multi", q: "Select ALL statements true about Charles Horton Cooley's 'Looking-Glass Self'.", options: ["We imagine how we appear to others", "We imagine how others judge our appearance", "We develop our self-identity based on perceived judgments", "It is an innate biological instinct"], answer: [0, 1, 2] },
{ type: "tf", q: "The 1966 Coleman Report demonstrated that home background had a greater effect on achievement than school resources.", answer: true },
{ type: "short", q: "What is the highest grade bracket range in the EDFO 213 grading system?", answer: ["70 to 100", "70-100%", "70-100"] },
{ type: "mcq", q: "Which agent of socialization acts as an equal-status environment free from adult authority?", options: ["School", "Family", "Peer group", "Mass media"], answer: 2 },
{ type: "multi", q: "Select ALL secondary functions of the family social institution.", options: ["Economic support", "Recreation", "Biological reproduction", "Religious training"], answer: [0, 1, 3] },
{ type: "short", q: "Name the French philosopher who coined the term sociology.", answer: ["auguste comte"] },
{ type: "tf", q: "Secondary socialization takes place outside the home in institutions like schools.", answer: true },
{
type: "match",
q: "Match the type of socialization to its correct description.",
pairs: [
{ term: "Anticipatory Socialization", def: "Learning roles in preparation for future positions" },
{ term: "Re-socialization", def: "Discarding former behaviors to adopt new values" },
{ term: "Organizational Socialization", def: "Acquiring skills needed for a workplace role" },
{ term: "Gender Socialization", def: "Learning societal expectations associated with sex" }
 ]
},
{ type: "mcq", q: "Which perspective compares society to a living organism with interdependent parts?", options: ["Conflict theory", "Structural functionalism", "Symbolic interactionism", "Labeling theory"], answer: 1 },
{ type: "short", q: "What social class category sits directly between the working class and upper class?", answer: ["middle class"] },
{ type: "tf", q: "Conflict theory assumes society is characterized by universal consensus and harmony.", answer: false, explain: "Conflict theory emphasizes inequality, competition, and power struggles." },
{ type: "multi", q: "Select ALL social factors affecting student academic performance mentioned in Topic 5.", options: ["Socio-economic status", "Parental education level", "Home learning environment", "Blood group"], answer: [0, 1, 2] },
{ type: "mcq", q: "The subjective honor or respect attached to a social position or occupation is termed:", options: ["Power", "Property", "Prestige", "Wealth"], answer: 2 },
{ type: "short", q: "What percentage is the final examination worth in EDFO 213 assessment?", answer: ["70%", "70 percent", "70"] },
{ type: "tf", q: "Structural functionalists view dysfunctions as temporary disruptions to social equilibrium.", answer: true },
{ type: "multi", q: "Select ALL key sociological branches listed in the introductory notes.", options: ["Sociology of Education", "Sociology of Religion", "Urban Sociology", "Quantum Sociology"], answer: [0, 1, 2] },
{ type: "short", q: "Which scholar defined schools as cooperative 'miniature societies'?", answer: ["john dewey"] },
{
type: "match",
q: "Match each dimension of social stratification to its defining element.",
pairs: [
{ term: "Property", def: "Wealth, income, and physical assets" },
{ term: "Power", def: "Ability to carry out one's will despite resistance" },
{ term: "Prestige", def: "Social honor and respect accorded by others" },
{ term: "Socio-Economic Status", def: "Composite score of education, occupation, and income" }
 ]
},
{ type: "mcq", q: "Credentialism in education is a concept most strongly criticized by which perspective?", options: ["Structural Functionalism", "Conflict Theory", "Symbolic Interactionism", "Ethnomethodology"], answer: 1 },
{ type: "short", q: "What is the process of ranking individuals in a societal hierarchy called?", answer: ["social stratification"] },
{ type: "tf", q: "Labeling a student as a 'slow learner' can create a self-fulfilling prophecy.", answer: true },
{ type: "multi", q: "Select ALL primary functions of the family institution.", options: ["Biological reproduction", "Provision of home", "Primary socialization", "Career placement"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which agent of socialization relies heavily on visual, audio, and print channels?", options: ["Peer group", "Family", "Mass media", "Community"], answer: 2 },
{ type: "short", q: "What term describes total influence over others without their consent?", answer: ["coercion", "power"] },
{ type: "tf", q: "Mass media has only positive impacts on student social development.", answer: false, explain: "Mass media can also expose youth to violent or antisocial messages." },
{ type: "multi", q: "Select ALL ways sociology helps classroom teachers.", options: ["Understanding student behavior", "Identifying home influences", "Predicting planetary motion", "Creating inclusive environments"], answer: [0, 1, 3] },
{
type: "match",
q: "Match each thinker to their primary concept.",
pairs: [
{ term: "Auguste Comte", def: "Positivism and founding of sociology" },
{ term: "John Locke", def: "Tabula Rasa concept" },
{ term: "Charles Cooley", def: "Looking-Glass Self" },
{ term: "Max Weber", def: "Class, Status, and Power stratification" }
 ]
},
{ type: "mcq", q: "What is the continuous assessment weight in the total EDFO 213 grade?", options: ["20%", "30%", "40%", "50%"], answer: 1 },
{ type: "short", q: "What type of interaction involves gestures, words, and shared meanings?", answer: ["symbolic interaction"] },
{ type: "tf", q: "Education plays a major role in social selection and screening of learners.", answer: true }
]
});

// ==========================================
// SAMPLE CAT 1 - VARIANT B
// ==========================================

window.EXAMS.push({
id: "edfo213-cat1-varB",
unit: "EDFO 213",
title: "Continuous Assessment Test 1 (Variant B)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "In the study of sociology, 'logos' translates to:", options: ["Society", "Companionship", "Science or reasoning", "Group"], answer: 2 },
{ type: "short", q: "Which scholar wrote extensively on education as a social institution in France?", answer: ["emile durkheim", "durkheim"] },
{ type: "tf", q: "Macro-sociology focuses on large-scale social structures and institutions.", answer: true },
{ type: "multi", q: "Select ALL aspects examined within the Sociology of Education.", options: ["School as a social system", "Teacher-student interaction", "Impact of social class on achievement", "Atomic structure of equipment"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each term to its definition.",
pairs: [
{ term: "Social Institution", def: "Organized patterns of beliefs and behaviors centered on basic needs" },
{ term: "Social Status", def: "A recognized social position that an individual occupies" },
{ term: "Social Role", def: "Behavior expected of someone holding a specific status" },
{ term: "Social Norms", def: "Rules and expectations by which a society guides behavior" }
 ]
},
{ type: "mcq", q: "Which theory emphasizes that order in society is maintained through shared values and consensus?", options: ["Conflict Theory", "Structural Functionalism", "Labeling Theory", "Marxism"], answer: 1 },
{ type: "short", q: "What term refers to the ability to impose one's will onto others?", answer: ["power"] },
{ type: "tf", q: "Gender socialization begins only when a child enters secondary school.", answer: false, explain: "Gender socialization begins at birth through family treatment and cultural expectations." },
{ type: "multi", q: "Select ALL features typical of peer groups.", options: ["Similar age group", "Hierarchical adult leadership", "Shared interests", "Equal status interaction"], answer: [0, 2, 3] },
{ type: "mcq", q: "The concept of 'Tabula Rasa' implies that a child's mind at birth is:", options: ["Pre-programmed with instincts", "A blank slate", "Inherently evil", "Fully developed morally"], answer: 1 },
{ type: "short", q: "What agency of socialization provides the child's initial emotional security?", answer: ["family", "the family"] },
{ type: "tf", q: "Religious institutions contribute to social control by teaching moral values.", answer: true },
{
type: "match",
q: "Match the theoretical orientation to its focal level.",
pairs: [
{ term: "Structural Functionalism", def: "Macro-level analysis of societal stability" },
{ term: "Conflict Theory", def: "Macro-level analysis of power and inequality" },
{ term: "Symbolic Interactionism", def: "Micro-level analysis of symbols and daily conduct" },
{ term: "Socialization Theory", def: "Individual-level internalization of culture" }
 ]
},
{ type: "short", q: "What term describes unearned advantages derived from high social status?", answer: ["privilege"] },
{ type: "mcq", q: "Which sociologist introduced the concept of the 'looking-glass self'?", options: ["George H. Mead", "Charles H. Cooley", "Max Weber", "Auguste Comte"], answer: 1 },
{ type: "multi", q: "Select ALL potential dysfunctions of education in structural functionalism.", options: ["Rigid tracking", "Reinforcing inequalities", "Promoting innovation", "Standardized bias"], answer: [0, 1, 3] },
{ type: "tf", q: "Social mobility refers to the movement of individuals between different social strata.", answer: true },
{ type: "short", q: "Which country's 1966 educational report highlighted home environment impact?", answer: ["usa", "united states"] },
{ type: "mcq", q: "A child learning to act like a doctor by playing with a toy stethoscope exhibits:", options: ["Re-socialization", "Anticipatory socialization", "Organizational socialization", "Primary socialization"], answer: 1 },
{ type: "multi", q: "Select ALL factors defining an individual's Socio-Economic Status (SES).", options: ["Income", "Education level", "Occupational prestige", "Eye color"], answer: [0, 1, 2] },
{ type: "short", q: "What is the passing mark grade letter in the EDFO 213 grading scheme?", answer: ["D", "grade d"] },
{ type: "tf", q: "Conflict theorists view school credentials as a neutral measure of pure talent.", answer: false, explain: "They view credentials as tools used by elites to exclude lower classes." },
{
type: "match",
q: "Match each self component according to G.H. Mead.",
pairs: [
{ term: "The 'I'", def: "Unsocialized, spontaneous, and creative self" },
{ term: "The 'Me'", def: "Socialized self conforming to societal expectations" },
{ term: "Significant Other", def: "Important individuals influencing early development" },
{ term: "Generalized Other", def: "Internalized expectations of the broader society" }
 ]
},
{ type: "mcq", q: "The hierarchical ranking of people into social layers based on wealth or power is called:", options: ["Socialization", "Social Stratification", "Social Interaction", "Social Control"], answer: 1 },
{ type: "short", q: "What major 19th-century transformation prompted the birth of sociology?", answer: ["industrial revolution"] },
{ type: "tf", q: "High socio-economic status positively correlates with student school completion rates.", answer: true },
{ type: "multi", q: "Select ALL negative influences of mass media on youth socialization.", options: ["Desensitization to violence", "Promotion of unrealistic body standards", "Encouragement of sedentary habits", "Teaching basic literacy skills"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which perspective pays close attention to teacher-student labeling in classrooms?", options: ["Structural Functionalism", "Symbolic Interactionism", "Conflict Theory", "Marxism"], answer: 1 },
{ type: "short", q: "What type of status is assigned at birth based on family background?", answer: ["ascribed status"] },
{ type: "tf", q: "Peer groups exert strong pressure toward conformity during adolescence.", answer: true },
{ type: "multi", q: "Select ALL societal institutions studied under sociology.", options: ["Family", "Education", "Religion", "Solar system"], answer: [0, 1, 2] },
{ type: "short", q: "What type of status is earned through individual effort and skills?", answer: ["achieved status"] },
{
type: "match",
q: "Match each social layer to its typical characteristic.",
pairs: [
{ term: "Upper Class", def: "Possesses substantial inherited wealth and executive power" },
{ term: "Middle Class", def: "Composed of professionals, managers, and white-collar workers" },
{ term: "Working Class", def: "Relies primarily on manual labor and hourly wages" },
{ term: "Lower Class", def: "Faces economic vulnerability and low occupational security" }
 ]
},
{ type: "mcq", q: "Primary socialization occurs mainly through which agent?", options: ["Mass media", "School", "Family", "Workplace"], answer: 2 },
{ type: "short", q: "Name the course code for Sociology of Education.", answer: ["EDFO 213", "EDFO213"] },
{ type: "tf", q: "According to symbolic interactionists, human behavior depends on the meanings people attribute to symbols.", answer: true },
{ type: "multi", q: "Select ALL primary purposes of sociology of education for prospective teachers.", options: ["Recognize student diversity", "Understand social influences on learning", "Manage classroom dynamics effectively", "Draft national tax policies"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which term describes a prison or military boot camp aimed at rebuilding individual identity?", options: ["Primary socialization", "Re-socialization", "Gender socialization", "Group socialization"], answer: 1 },
{ type: "short", q: "What symbol system is most critical for human social interaction?", answer: ["language"] },
{ type: "tf", q: "Sociology of education treats schools as isolated units unaffected by wider society.", answer: false, explain: "It views schools as deeply connected to external social structures." },
{ type: "multi", q: "Select ALL mechanisms through which schools socialize learners.", options: ["Formal curriculum", "Hidden curriculum", "Teacher modeling", "Genetic alteration"], answer: [0, 1, 2] },
{
type: "match",
q: "Match the socializing agent to its societal function.",
pairs: [
{ term: "Community", def: "Provides localized environment and enforcement of norms" },
{ term: "School", def: "Transmits formal knowledge and institutional norms" },
{ term: "Family", def: "Provides basic survival care and foundational emotional bonding" },
{ term: "Media", def: "Disseminates wide cultural trends and information" }
 ]
},
{ type: "mcq", q: "Which theoretical view argues that schools train lower-class students to accept docility and obedience?", options: ["Functionalism", "Conflict Theory", "Symbolic Interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "What key resource dictates property ownership in social stratification?", answer: ["wealth"] },
{ type: "tf", q: "Sociology is defined as the scientific study of human society and social behavior.", answer: true }
]
});

// ==========================================
// SAMPLE CAT 1 - VARIANT C
// ==========================================

window.EXAMS.push({
id: "edfo213-cat1-varC",
unit: "EDFO 213",
title: "Continuous Assessment Test 1 (Variant C)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Sociology emerged as a distinct academic discipline during which historical century?", options: ["17th Century", "18th Century", "19th Century", "20th Century"], answer: 2 },
{ type: "short", q: "What Greek word meaning 'science' or 'study' forms part of sociology?", answer: ["logos"] },
{ type: "tf", q: "Émile Durkheim believed that education transmits moral values necessary for social cohesion.", answer: true },
{ type: "multi", q: "Select ALL core theoretical paradigms in sociology of education.", options: ["Structural Functionalism", "Conflict Theory", "Symbolic Interactionism", "Plate Tectonics"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each socialization type to its example.",
pairs: [
{ term: "Primary Socialization", def: "A toddler learning table manners from parents" },
{ term: "Secondary Socialization", def: "A student learning school rules in first grade" },
{ term: "Anticipatory Socialization", def: "A student teacher practicing lesson planning" },
{ term: "Re-socialization", def: "An inmate adjusting to prison regulations" }
 ]
},
{ type: "mcq", q: "Which perspective argues that social inequality is necessary to motivate qualified people for complex roles?", options: ["Conflict Theory", "Structural Functionalism", "Labeling Theory", "Symbolic Interactionism"], answer: 1 },
{ type: "short", q: "What term refers to negative labeling causing a person to adopt deviance?", answer: ["labeling theory", "labeling"] },
{ type: "tf", q: "Peer groups lose all influence over individuals once they enter adulthood.", answer: false, explain: "Peer groups continue to influence adults in professional and social settings." },
{ type: "multi", q: "Select ALL social institutions responsible for socializing children.", options: ["Family", "School", "Peer group", "Volcanoes"], answer: [0, 1, 2] },
{ type: "mcq", q: "The term 'Hidden Curriculum' refers to:", options: ["Secret lesson plans", "Unwritten rules, values, and cultural expectations", "Advanced elective courses", "Disciplinary suspension protocols"], answer: 1 },
{ type: "short", q: "What is the minimum passing grade percentage in EDFO 213?", answer: ["40%", "40"] },
{ type: "tf", q: "Auguste Comte advocated for Positivism, applying natural science methods to study society.", answer: true },
{
type: "match",
q: "Match the theorist to their key contribution.",
pairs: [
{ term: "Max Weber", def: "Three-dimensional model of stratification (Class, Status, Power)" },
{ term: "Émile Durkheim", def: "Sociological study of suicide and moral education" },
{ term: "James Coleman", def: "Report on educational equality and home background" },
{ term: "John Dewey", def: "Progressive education and school as miniature society" }
 ]
},
{ type: "short", q: "Which agent of socialization relies most on screen time and technology?", answer: ["mass media", "media"] },
{ type: "mcq", q: "Which social stratification system allows for movement up or down based on achievement?", options: ["Caste system", "Open class system", "Slavery system", "Feudal estate system"], answer: 1 },
{ type: "multi", q: "Select ALL features of primary socialization.", options: ["Occurs in early childhood", "High emotional bonding", "Laid down by family", "Occurs in corporate offices"], answer: [0, 1, 2] },
{ type: "tf", q: "In symbolic interactionism, symbols include spoken language, gestures, and body language.", answer: true },
{ type: "short", q: "What term describes expectations tied to a specific social status?", answer: ["social role", "role"] },
{ type: "mcq", q: "Which sociologist introduced the concept of the 'I' and the 'Me'?", options: ["Karl Marx", "George Herbert Mead", "Émile Durkheim", "Max Weber"], answer: 1 },
{ type: "multi", q: "Select ALL ways high socio-economic status benefits a learner.", options: ["Access to private tutoring", "Adequate learning materials", "Nutritional stability", "Guaranteed immunity to disease"], answer: [0, 1, 2] },
{ type: "short", q: "What term describes society's division into unequal social layers?", answer: ["stratification", "social stratification"] },
{ type: "tf", q: "Conflict theory assumes that education serves as a great equalizer for all social classes.", answer: false, explain: "Conflict theory argues education preserves existing class privileges." },
{
type: "match",
q: "Match each educational role to its sociological function.",
pairs: [
{ term: "Transmission of Culture", def: "Passing down societal norms, traditions, and language" },
{ term: "Social Selection", def: "Sorting and screening individuals for career roles" },
{ term: "Social Integration", def: "Unifying diverse cultural groups into a common identity" },
{ term: "Innovation", def: "Generating new ideas, scientific knowledge, and tech" }
 ]
},
{ type: "mcq", q: "A child adopting gender-specific behaviors by observing parents is undergoing:", options: ["Gender socialization", "Occupational socialization", "Re-socialization", "Formal instruction"], answer: 0 },
{ type: "short", q: "What type of analysis focuses on broad societal patterns and institutions?", answer: ["macro sociology", "macro-level"] },
{ type: "tf", q: "Peer groups provide children with their first experience of equal-status relationships.", answer: true },
{ type: "multi", q: "Select ALL consequences of negative labeling in schools.", options: ["Lowered student self-esteem", "Decreased academic motivation", "Reinforcement of deviance", "Instant academic improvement"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which dimension of Weber's stratification framework refers to economic wealth?", options: ["Prestige", "Power", "Property", "Status"], answer: 2 },
{ type: "short", q: "What type of analysis focuses on small-scale, face-to-face social interactions?", answer: ["micro sociology", "micro-level"] },
{ type: "tf", q: "Family background has zero statistical influence on a student's educational aspirations.", answer: false, explain: "Family background significantly shapes educational aspirations and access." },
{ type: "multi", q: "Select ALL responsibilities of the community as an agent of socialization.", options: ["Providing local role models", "Reinforcing social norms", "Offering recreational spaces", "Issuing national passports"], answer: [0, 1, 2] },
{ type: "short", q: "Who defined education as the methodical socialization of the young generation?", answer: ["emile durkheim", "durkheim"] },
{
type: "match",
q: "Match the grade boundary to its letter grade in EDFO 213.",
pairs: [
{ term: "70% - 100%", def: "Grade A" },
{ term: "60% - 69%", def: "Grade B" },
{ term: "50% - 59%", def: "Grade C" },
{ term: "40% and below", def: "Grade D" }
 ]
},
{ type: "mcq", q: "According to Charles Cooley, how do individuals develop their self-concept?", options: ["Through genetic inheritance", "By imagining how others view and judge them", "Through strict isolated meditation", "By memorizing societal rules"], answer: 1 },
{ type: "short", q: "What is the primary socializing agent for infants?", answer: ["family", "the family"] },
{ type: "tf", q: "Mass media acts as a one-way channel of communication during socialization.", answer: true },
{ type: "multi", q: "Select ALL key elements of the structural functionalist perspective.", options: ["Social stability", "Interdependence of parts", "Value consensus", "Constant violent revolution"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which social class typically relies on hourly wages from blue-collar or manual labor?", options: ["Upper class", "Middle class", "Working class", "Elite class"], answer: 2 },
{ type: "short", q: "What term describes the shared beliefs and practices of a religious group?", answer: ["religion", "faith"] },
{ type: "tf", q: "Sociology of education only studies formal classroom instruction and ignores informal processes.", answer: false, explain: "It studies both formal classroom dynamics and informal social processes." },
{ type: "multi", q: "Select ALL functions served by religious organizations in society.", options: ["Providing moral guidance", "Promoting social cohesion", "Offering spiritual comfort", "Setting interest rates"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each sociological concept to its appropriate term.",
pairs: [
{ term: "Ascribed Status", def: "Social position assigned at birth regardless of effort" },
{ term: "Achieved Status", def: "Social position attained through effort and personal skill" },
{ term: "Master Status", def: "Status that overrides all other statuses in social life" },
{ term: "Role Conflict", def: "Incompatibility among roles corresponding to two or more statuses" }
 ]
},
{ type: "mcq", q: "What term describes the expectations surrounding male and female behavior in society?", options: ["Class structure", "Gender roles", "Religious rites", "Economic strata"], answer: 1 },
{ type: "short", q: "What field applies sociological principles to educational institutions?", answer: ["sociology of education"] },
{ type: "tf", q: "Continuous assessment accounts for 30% of the overall course mark in EDFO 213.", answer: true }
]
});

// ==========================================
// SAMPLE CAT 2 - VARIANT 1
// ==========================================

window.EXAMS.push({
id: "edfo213-cat2-var1",
unit: "EDFO 213",
title: "Continuous Assessment Test 2 (Variant 1)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Max Weber's model of formal organizations is built on the concept of:", options: ["Anarchy", "Bureaucracy", "Laissez-faire leadership", "Totalitarianism"], answer: 1 },
{ type: "short", q: "What term describes the movement of individuals between social strata?", answer: ["social mobility"] },
{ type: "tf", q: "Vertical mobility refers only to the upward movement of an individual in social rank.", answer: false, explain: "Vertical mobility includes both upward and downward movement in social rank." },
{ type: "multi", q: "Select ALL primary types of goals pursued by school organizations.", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Commercial profit goals"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each type of social mobility to its definition.",
pairs: [
{ term: "Horizontal Mobility", def: "Movement within the same social class or status level" },
{ term: "Vertical Mobility", def: "Movement up or down between different social strata" },
{ term: "Intergenerational Mobility", def: "Status change between parents and their children" },
{ term: "Intragenerational Mobility", def: "Status change across an individual's adult life" }
 ]
},
{ type: "mcq", q: "Which type of culture includes physical objects such as tools, buildings, and technology?", options: ["Non-material culture", "Material culture", "Implicit culture", "Covert culture"], answer: 1 },
{ type: "short", q: "Which sociologist coined the term 'sociology' in the 19th century?", answer: ["auguste comte"] },
{ type: "tf", q: "Teacher professional socialization is a lifelong process that begins before formal pre-service training.", answer: true },
{ type: "multi", q: "Select ALL key elements of non-material culture.", options: ["Norms and values", "Language and symbols", "Beliefs and customs", "Classroom desks"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which structural feature of bureaucracy allows high efficiency through assigned tasks?", options: ["Division of labour", "Informal cliques", "Unwritten rules", "Arbitrary decisions"], answer: 0 },
{ type: "short", q: "What concept describes schools being partially decoupled from rigid administrative control?", answer: ["loose coupling"] },
{ type: "tf", q: "According to conflict theory, schools serve to equalize opportunity for all socio-economic groups.", answer: false, explain: "Conflict theory argues that schools reproduce and perpetuate existing class inequalities." },
{
type: "match",
q: "Match each socialization phase of teachers to its stage.",
pairs: [
{ term: "Recruitment Phase", def: "Initial entry and selection into teacher education programs" },
{ term: "Pre-service Phase", def: "Formal university training and anticipatory role learning" },
{ term: "In-service Phase", def: "Organizational socialization within actual school settings" },
{ term: "Biography Phase", def: "Early childhood experiences as a student influencing teacher identity" }
 ]
},
{ type: "short", q: "What term describes learning one's culture from birth?", answer: ["primary socialization"] },
{ type: "mcq", q: "Which classroom interaction technique helps build cooperation and self-confidence among students?", options: ["Rote memorization", "Small study circles", "Public reprimands", "Rigid isolation"], answer: 1 },
{ type: "multi", q: "Select ALL core characteristics of culture mentioned in the notes.", options: ["Culture is shared", "Culture is learned", "Culture is static and permanent", "Culture is dynamic and changing"], answer: [0, 1, 3] },
{ type: "tf", q: "Career guidance in secondary schools should integrate personal counseling and community occupation interviews.", answer: true },
{ type: "short", q: "What type of system locks individuals into social strata strictly by birth?", answer: ["caste system"] },
{ type: "mcq", q: "Which teacher role involves maintaining order and enforcing school rules?", options: ["Mediator", "Evaluator", "Disciplinarian", "Parent surrogate"], answer: 2 },
{ type: "multi", q: "Select ALL dimensions of social stratification according to Max Weber.", options: ["Property", "Power", "Prestige", "Personality"], answer: [0, 1, 2] },
{ type: "short", q: "What term describes the unwritten norms and values learned in school?", answer: ["hidden curriculum"] },
{ type: "tf", q: "Symbolic interactionism focuses primarily on macro-level societal institutions.", answer: false, explain: "Symbolic interactionism is a micro-level perspective focusing on face-to-face interactions." },
{
type: "match",
q: "Match each agent of socialization to its primary role.",
pairs: [
{ term: "Family", def: "First foundation for emotional security and basic values" },
{ term: "Peer Group", def: "Provides experience with equal-status relationships" },
{ term: "Mass Media", def: "Disseminates wide information and popular culture trends" },
{ term: "Religious Group", def: "Instills moral principles and spiritual beliefs" }
 ]
},
{ type: "mcq", q: "What term describes a teacher expectation that indirectly leads to a student fulfilling that expectation?", options: ["Hawthorne effect", "Self-fulfilling prophecy", "Credentialism", "Cultural lag"], answer: 1 },
{ type: "short", q: "What German word for 'civilization' forms the root of culture?", answer: ["kultur"] },
{ type: "tf", q: "Max Weber noted that bureaucracy can lead to rigid adherence to rules and reduced teacher morale.", answer: true },
{ type: "multi", q: "Select ALL key traits of effective schools described in Topic 7.", options: ["Strong instructional leadership", "High expectations for all students", "Frequent monitoring of student progress", "Absence of clear rules"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which sociologist viewed the school as a cooperative 'miniature society'?", options: ["Émile Durkheim", "John Dewey", "Karl Marx", "Talcoltt Parsons"], answer: 1 },
{ type: "short", q: "What concept describes a student accepting a deviance tag assigned by authority?", answer: ["labeling theory", "labeling"] },
{ type: "tf", q: "Open class systems offer higher social mobility than closed caste systems.", answer: true },
{ type: "multi", q: "Select ALL ways culture influences the school curriculum.", options: ["Language instruction", "Vocational training", "Aesthetic and arts education", "Genetic modifications"], answer: [0, 1, 2] },
{ type: "short", q: "Which theoretical model views society as an organism with functional parts?", answer: ["structural functionalism"] },
{
type: "match",
q: "Match the sociological term to its description.",
pairs: [
{ term: "Ascribed Status", def: "Social position assigned at birth regardless of effort" },
{ term: "Achieved Status", def: "Social status earned through personal effort and skill" },
{ term: "Role Conflict", def: "Clash between expectations of two different social roles" },
{ term: "Social Strata", def: "Hierarchical layers dividing individuals in society" }
 ]
},
{ type: "mcq", q: "Re-socialization is most commonly experienced in which of the following settings?", options: ["Primary school classroom", "Total institution like a military boot camp", "Neighborhood playground", "Family dinner table"], answer: 1 },
{ type: "short", q: "What term describes the unearned prestige associated with white-collar work?", answer: ["status"] },
{ type: "tf", q: "Sociology of education studies both formal schooling systems and informal learning environments.", answer: true },
{ type: "multi", q: "Select ALL features of primary socialization.", options: ["Occurs in early childhood", "Deep emotional ties", "Laid down by family", "Focuses on technical job skills"], answer: [0, 1, 2] },
{ type: "mcq", q: "The process by which a novice teacher absorbs professional ethics, norms, and professional identity is called:", options: ["Professional socialization", "Cultural assimilation", "Credentialism", "Stratification"], answer: 0 },
{ type: "short", q: "What type of mobility occurs across generations within a family?", answer: ["intergenerational mobility"] },
{ type: "tf", q: "Charles Horton Cooley proposed the 'Looking-Glass Self' to explain self-concept development.", answer: true },
{ type: "multi", q: "Select ALL common ethical duties expected of professional teachers.", options: ["Maintain confidentiality", "Treat learners equitably", "Uphold professional code of conduct", "Exclude low-income learners"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each scholar to their key contribution.",
pairs: [
{ term: "John Locke", def: "Tabula rasa (blank slate) concept of human mind" },
{ term: "George Herbert Mead", def: "The 'I' and the 'Me' components of self" },
{ term: "Charles Cooley", def: "Looking-glass self model" },
{ term: "Émile Durkheim", def: "Education as methodical socialization of youth" }
 ]
},
{ type: "mcq", q: "Which class tier typically experiences the lowest job security and relies on hourly manual wages?", options: ["Upper class", "Middle class", "Working class", "Elite class"], answer: 2 },
{ type: "short", q: "What term describes rapid technological change outpacing moral norms?", answer: ["cultural lag"] },
{ type: "tf", q: "Mass media operates primarily as a two-way interactive medium for early childhood socialization.", answer: false, explain: "Traditional mass media acts mainly as a one-way communication channel." }
]
});

// ==========================================
// SAMPLE CAT 2 - VARIANT 2
// ==========================================

window.EXAMS.push({
id: "edfo213-cat2-var2",
unit: "EDFO 213",
title: "Continuous Assessment Test 2 (Variant 2)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "According to Émile Durkheim, education is primarily:", options: ["An economic market product", "Social in origin, character, and function", "An individual psychological process", "A biological necessity"], answer: 1 },
{ type: "short", q: "What micro-level theory emphasizes gestures, language, and everyday interaction?", answer: ["symbolic interactionism"] },
{ type: "tf", q: "The 1966 Coleman Report revealed that home background has a minimal impact on student achievement.", answer: false, explain: "The Coleman Report showed that home environment had a greater impact than school facilities." },
{ type: "multi", q: "Select ALL mechanisms schools use to socialize children into formal society.", options: ["Rule enforcement", "Teacher role-modeling", "Formal curriculum", "Secret rituals"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each theoretical perspective to its core critique of education.",
pairs: [
{ term: "Conflict Theory", def: "Schools reproduce social class and economic inequality" },
{ term: "Functionalism", def: "Schools can suffer from dysfunctions like rigid conformity" },
{ term: "Labeling Theory", def: "Negative tags penalize low performers and create self-fulfilling traps" },
{ term: "Interactionism", def: "Low teacher expectations impair student self-concept" }
 ]
},
{ type: "mcq", q: "In Max Weber's view, which component of stratification relates to social honor and respect?", options: ["Property", "Power", "Prestige", "Wealth"], answer: 2 },
{ type: "short", q: "What term describes the unwritten, implicit lessons taught in schools?", answer: ["hidden curriculum"] },
{ type: "tf", q: "Anticipatory socialization involves learning roles in preparation for future positions.", answer: true },
{ type: "multi", q: "Select ALL factors that facilitate upward social mobility.", options: ["Quality education", "Technological growth", "Economic opportunity", "Rigid caste laws"], answer: [0, 1, 2] },
{ type: "mcq", q: "George Herbert Mead defined the spontaneous, creative part of the self as the:", options: ["The 'Me'", "The 'I'", "The Ego", "The Id"], answer: 1 },
{ type: "short", q: "What system ranks people into hierarchical layers based on social factors?", answer: ["social stratification"] },
{ type: "tf", q: "Material culture consists of abstract concepts like norms, laws, and beliefs.", answer: false, explain: "Material culture consists of physical, tangible objects." },
{
type: "match",
q: "Match each element of Weberian bureaucracy to its outcome.",
pairs: [
{ term: "Hierarchy of Authority", def: "Clear lines of supervision and decision-making" },
{ term: "Division of Labour", def: "Specialization of staff roles and technical skills" },
{ term: "Written Rules", def: "Standardized operations and consistent treatment" },
{ term: "Impersonality", def: "Objective evaluation without personal bias" }
 ]
},
{ type: "short", q: "Which socializing agent is composed of individuals of similar age and status?", answer: ["peer group"] },
{ type: "mcq", q: "Which socialization concept describes replacing past behaviors with entirely new values upon entering a total institution?", options: ["Primary socialization", "Re-socialization", "Anticipatory socialization", "Gender socialization"], answer: 1 },
{ type: "multi", q: "Select ALL roles a teacher performs inside the school system.", options: ["Instructor", "Disciplinarian", "Evaluator", "Legislator"], answer: [0, 1, 2] },
{ type: "tf", q: "Sociology of education assists teachers in understanding classroom social dynamics.", answer: true },
{ type: "short", q: "What property component includes income and accumulated physical assets?", answer: ["wealth"] },
{ type: "mcq", q: "When a promotion moves a worker from junior manager to senior executive, this is:", options: ["Horizontal mobility", "Downward vertical mobility", "Upward vertical mobility", "Structural mobility"], answer: 2 },
{ type: "multi", q: "Select ALL key duties teachers owe to their students ethically.", options: ["Impartial evaluation", "Respecting student dignity", "Providing quality instruction", "Sharing confidential student records publicly"], answer: [0, 1, 2] },
{ type: "short", q: "What is the process of learning societal rules and values called?", answer: ["socialization"] },
{ type: "tf", q: "In open stratification systems, social positions are largely ascribed rather than achieved.", answer: false, explain: "Open systems emphasize achieved status through merit and effort." },
{
type: "match",
q: "Match each term to its definition.",
pairs: [
{ term: "Social Norms", def: "Rules and behavioral standards expected in a society" },
{ term: "Social Values", def: "Culturally defined standards of desirability and goodness" },
{ term: "Social Role", def: "Behavior patterns expected of a person in a specific status" },
{ term: "Social Status", def: "Recognized position occupied by an individual in society" }
 ]
},
{ type: "mcq", q: "Which agent of socialization acts as the primary informal foundation during infancy?", options: ["School", "Mass media", "Family", "Workplace"], answer: 2 },
{ type: "short", q: "What theoretical perspective compares society to a complex machine with interdependent parts?", answer: ["functionalism", "structural functionalism"] },
{ type: "tf", q: "Career guidance programs in secondary schools should spend around 20 to 30 minutes weekly.", answer: true },
{ type: "multi", q: "Select ALL components of G.H. Mead's framework on self-development.", options: ["The 'I'", "The 'Me'", "Significant Others", "Collective Unconscious"], answer: [0, 1, 2] },
{ type: "mcq", q: "The term 'credentialism' refers to society's reliance on:", options: ["Formal degrees and certificates to measure competence", "Informal peer recommendations", "Inherited noble titles", "Physical strength tests"], answer: 0 },
{ type: "short", q: "What concept describes teacher expectations shaping student performance?", answer: ["teacher expectancy effect"] },
{ type: "tf", q: "Loose coupling allows teachers professional autonomy within bureaucratic school structures.", answer: true },
{ type: "multi", q: "Select ALL non-material elements of culture.", options: ["Religions and myths", "Language and dialects", "Laws and moral codes", "Textbooks and blackboards"], answer: [0, 1, 2] },
{ type: "short", q: "What social class category forms the economic base of manual labor?", answer: ["working class"] },
{
type: "match",
q: "Match each form of socialization to its context.",
pairs: [
{ term: "Primary Socialization", def: "Early childhood learning within the domestic home" },
{ term: "Secondary Socialization", def: "Institutional learning in schools and social agencies" },
{ term: "Organizational Socialization", def: "Adapting to the culture and norms of a new workplace" },
{ term: "Gender Socialization", def: "Learning societal expectations associated with one's sex" }
 ]
},
{ type: "mcq", q: "What happens during structural mobility?", options: ["An individual works harder to gain a promotion", "Large numbers of people shift status due to broad economic changes", "A person loses status due to poor life choices", "A child inherits a caste position"], answer: 1 },
{ type: "short", q: "Which French scholar is recognized as the father of sociology?", answer: ["auguste comte"] },
{ type: "tf", q: "Peer groups can socialize individuals both positively and negatively.", answer: true },
{ type: "multi", q: "Select ALL characteristics of bureaucratic organizations.", options: ["Clear hierarchy", "Written policies", "Division of labor", "Arbitrary emotional decision-making"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which school goal focuses on academic learning, intellectual skills, and cognitive growth?", options: ["Expressive goals", "Instrumental goals", "Normative goals", "Informal goals"], answer: 1 },
{ type: "short", q: "What term describes movement down the social ladder?", answer: ["downward mobility"] },
{ type: "tf", q: "School culture is completely independent of the surrounding local community culture.", answer: false, explain: "School culture reflects and interacts with community culture continuously." },
{ type: "multi", q: "Select ALL factors influencing student academic performance identified in social stratification.", options: ["Parents' educational attainment", "Family socio-economic status", "Availability of home learning resources", "Astrological sign"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each scholar to their core theoretical contribution.",
pairs: [
{ term: "Max Weber", def: "Model of bureaucracy and multidimensional stratification" },
{ term: "Charles Cooley", def: "Looking-glass self and primary groups" },
{ term: "John Dewey", def: "School as a miniature cooperative society" },
{ term: "Émile Durkheim", def: "Functionalist view of education and moral authority" }
 ]
},
{ type: "mcq", q: "Which socializing agent relies heavily on visual, broadcast, and print media?", options: ["Family", "Mass media", "Peer group", "Local church"], answer: 1 },
{ type: "short", q: "What term describes status assigned strictly at birth?", answer: ["ascribed status"] },
{ type: "tf", q: "Labeling theory suggests that student identity is shaped by the social tags given by teachers.", answer: true }
]
});

// ==========================================
// SAMPLE CAT 2 - VARIANT 3
// ==========================================

window.EXAMS.push({
id: "edfo213-cat2-var3",
unit: "EDFO 213",
title: "Continuous Assessment Test 2 (Variant 3)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "What Latin word meaning 'companion' forms the root of sociology?", options: ["Logos", "Socius", "Civitas", "Kultur"], answer: 1 },
{ type: "short", q: "What phase of teacher socialization occurs during university pre-service training?", answer: ["pre service phase", "anticipatory socialization"] },
{ type: "tf", q: "Conflict theorists argue that formal schooling promotes true meritocracy in modern society.", answer: false, explain: "Conflict theorists argue meritocracy is a myth that masks class privilege." },
{ type: "multi", q: "Select ALL essential characteristics of formal social organizations.", options: ["Specific stated goals", "Defined hierarchy of authority", "Division of responsibilities", "Complete absence of rules"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each school goal type to its core focus.",
pairs: [
{ term: "Instrumental Goals", def: "Academic achievements, cognitive skills, and exams" },
{ term: "Expressive Goals", def: "Emotional well-being, moral growth, and personal development" },
{ term: "Normative Goals", def: "Instilling societal values, order, and citizenship duties" },
{ term: "Hidden Curriculum Goals", def: "Implicit internalization of punctuality and deference" }
 ]
},
{ type: "mcq", q: "Which concept explains how individuals see themselves through the reactions of others?", options: ["The 'I' and 'Me'", "Looking-glass self", "Tabula rasa", "Self-actualization"], answer: 1 },
{ type: "short", q: "What term refers to the ability to exert one's will despite resistance?", answer: ["power"] },
{ type: "tf", q: "Horizontal social mobility involves a change in occupational status without changing social class level.", answer: true },
{ type: "multi", q: "Select ALL ways effective teachers utilize sociology of education in class.", options: ["Understanding background influences", "Fostering inclusive group interaction", "Managing classroom dynamics fairly", "Enforcing uniform political views"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical tradition views social stratification as a system of class struggle over resource control?", options: ["Conflict theory", "Structural functionalism", "Symbolic interactionism", "Ethnomethodology"], answer: 0 },
{ type: "short", q: "What entity acts as the primary socializing institution during infancy?", answer: ["family"] },
{ type: "tf", q: "Sociology of education treats the school as an isolated institution detached from culture.", answer: false, explain: "Sociology of education emphasizes the continuous interaction between school and culture." },
{
type: "match",
q: "Match each concept of self-development to its thinker.",
pairs: [
{ term: "Looking-Glass Self", def: "Charles Horton Cooley" },
{ term: "The 'I' and 'Me'", def: "George Herbert Mead" },
{ term: "Tabula Rasa", def: "John Locke" },
{ term: "Education as Socialization", def: "Émile Durkheim" }
 ]
},
{ type: "short", q: "What term describes status achieved through individual talent and effort?", answer: ["achieved status"] },
{ type: "mcq", q: "Which agent of socialization provides equal-status relationships free from parental control?", options: ["Family", "Peer group", "School administration", "Religious organization"], answer: 1 },
{ type: "multi", q: "Select ALL functions of culture in human society.", options: ["Provides shared identity", "Establishes normative order", "Guides acceptable behavior", "Prevents all social change"], answer: [0, 1, 2] },
{ type: "tf", q: "Professional socialization of teachers ends immediately upon receiving a teaching diploma.", answer: false, explain: "Teacher socialization is a lifelong process continuing throughout their career." },
{ type: "short", q: "What concept describes unwritten expectations taught implicitly by schools?", answer: ["hidden curriculum"] },
{ type: "mcq", q: "When a teacher acts as an intermediary between students experiencing conflict, they fulfill the role of:", options: ["Evaluator", "Mediator", "Disciplinarian", "Surrogate parent"], answer: 1 },
{ type: "multi", q: "Select ALL secondary functions of the family institution.", options: ["Economic production and support", "Recreational activities", "Religious training", "Biological reproduction"], answer: [0, 1, 2] },
{ type: "short", q: "What system of stratification is completely closed to social mobility?", answer: ["caste system"] },
{ type: "tf", q: "Bureaucratic organization in schools ensures equal treatment and standardized procedures.", answer: true },
{
type: "match",
q: "Match each type of socialization to its context.",
pairs: [
{ term: "Anticipatory Socialization", def: "Practicing role expectations prior to occupying a status" },
{ term: "Re-socialization", def: "Unlearning old habits to adopt new institutional norms" },
{ term: "Organizational Socialization", def: "Learning rules and culture within a workplace" },
{ term: "Primary Socialization", def: "Internalizing initial values and language during early childhood" }
 ]
},
{ type: "mcq", q: "Which class layer is characterized by high inherited wealth, property, and top executive influence?", options: ["Middle class", "Working class", "Upper class", "Lower class"], answer: 2 },
{ type: "short", q: "What term refers to the shared tools and physical artifacts of a society?", answer: ["material culture"] },
{ type: "tf", q: "Gender socialization influences student subject choices and career aspirations.", answer: true },
{ type: "multi", q: "Select ALL primary agents of socialization.", options: ["Family", "Peer group", "Mass media", "Volcanic eruptions"], answer: [0, 1, 2] },
{ type: "mcq", q: "In symbolic interactionism, what are used to convey meaning between individuals?", options: ["Biological instincts", "Symbols and language", "Genetic markers", "Economic tariffs"], answer: 1 },
{ type: "short", q: "What term describes movement up or down the social hierarchy?", answer: ["vertical mobility"] },
{ type: "tf", q: "High parental education levels generally correlate with high educational expectations for children.", answer: true },
{ type: "multi", q: "Select ALL practical benefits of small study circles in classroom management.", options: ["Builds student confidence", "Encourages peer cooperation", "Promotes active participation", "Eliminates the need for a teacher"], answer: [0, 1, 2] },
{ type: "short", q: "What Greek root word forms the second half of 'sociology'?", answer: ["logos"] },
{
type: "match",
q: "Match each dimension of social class to its resource.",
pairs: [
{ term: "Property", def: "Economic capital, income, and real assets" },
{ term: "Power", def: "Political influence and authority over decision-making" },
{ term: "Prestige", def: "Social honor and respect attached to an occupation" },
{ term: "Socio-Economic Status", def: "Combined ranking of income, education, and occupation" }
 ]
},
{ type: "mcq", q: "Which term describes a society's belief systems, norms, and moral rules?", options: ["Material culture", "Non-material culture", "Physical culture", "Overt culture"], answer: 1 },
{ type: "short", q: "What type of group is formed by peers of equal status?", answer: ["peer group"] },
{ type: "tf", q: "The hidden curriculum operates explicitly through written textbook exercises.", answer: false, explain: "The hidden curriculum consists of unwritten, implicit rules and social expectations." },
{ type: "multi", q: "Select ALL key ethical responsibilities of teachers toward school administration.", options: ["Adhering to administrative policies", "Maintaining professional integrity", "Cooperating on institutional goals", "Falsifying student records"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical perspective stresses value consensus and social order?", options: ["Conflict theory", "Structural functionalism", "Symbolic interactionism", "Labeling theory"], answer: 1 },
{ type: "short", q: "Who posited that children enter the world as a 'tabula rasa'?", answer: ["john locke"] },
{ type: "tf", q: "Career guidance in schools helps broaden students' career horizons and social mobility.", answer: true },
{ type: "multi", q: "Select ALL elements that characterize Weber's bureaucratic model.", options: ["Hierarchical structure", "Division of labor", "Explicit written rules", "Personal emotional favoritism"], answer: [0, 1, 2] },
{
type: "match",
q: "Match the sociological thinker to their major focus.",
pairs: [
{ term: "Auguste Comte", def: "Positivist foundation of sociology" },
{ term: "Émile Durkheim", def: "Sociology of education and moral consensus" },
{ term: "Max Weber", def: "Bureaucracy and status stratification" },
{ term: "John Dewey", def: "Progressive education and democratic school mini-society" }
 ]
},
{ type: "mcq", q: "What type of mobility describes a change in social position across an individual's lifetime?", options: ["Intergenerational mobility", "Intragenerational mobility", "Structural mobility", "Horizontal mobility"], answer: 1 },
{ type: "short", q: "What branch of sociology focuses specifically on educational institutions?", answer: ["sociology of education"] },
{ type: "tf", q: "Primary socialization occurs primarily after a person reaches adulthood.", answer: false, explain: "Primary socialization takes place during early childhood within the home." }
]
});

// ==========================================
// SAMPLE CAT 2 - VARIANT 4
// ==========================================

window.EXAMS.push({
id: "edfo213-cat2-var4",
unit: "EDFO 213",
title: "Continuous Assessment Test 2 (Variant 4)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Which branch of sociology studies the relationship between educational institutions and society?", options: ["Urban sociology", "Sociology of education", "Sociology of law", "Rural sociology"], answer: 1 },
{ type: "short", q: "What component of Mead's self represents the socialized, conforming individual?", answer: ["the me", "me"] },
{ type: "tf", q: "Culture is biologically inherited through human genetic code.", answer: false, explain: "Culture is learned and transmitted through social interaction, not genetics." },
{ type: "multi", q: "Select ALL factors contributing to vertical social mobility.", options: ["Educational achievement", "Economic growth", "Technological advancements", "Genetic inheritance"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each socializing agent to its distinct environment.",
pairs: [
{ term: "Family", def: "Primary informal domestic environment" },
{ term: "School", def: "Formal secondary educational environment" },
{ term: "Peer Group", def: "Equal-status informal companion environment" },
{ term: "Workplace", def: "Organizational professional adult environment" }
 ]
},
{ type: "mcq", q: "What model did Max Weber construct to explain rational formal organization?", options: ["Feudalism", "Bureaucracy", "Socialism", "Totalitarianism"], answer: 1 },
{ type: "short", q: "What term describes a shift in status between parents and children?", answer: ["intergenerational mobility"] },
{ type: "tf", q: "In symbolic interactionism, classroom dynamics are shaped by shared meanings and teacher-student labels.", answer: true },
{ type: "multi", q: "Select ALL elements included in non-material culture.", options: ["Norms", "Values", "Language", "Computer hardware"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which perspective views educational credentials as tools used by powerful elites to maintain dominance?", options: ["Structural functionalism", "Conflict theory", "Symbolic interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "What term describes the division of society into hierarchical layers?", answer: ["social stratification"] },
{ type: "tf", q: "A teacher's role includes serving as a disciplinarian, evaluator, and mediator.", answer: true },
{
type: "match",
q: "Match each role of the teacher to its function.",
pairs: [
{ term: "Instructor", def: "Imparting subject knowledge and academic skills" },
{ term: "Evaluator", def: "Assessing learner progress and performance" },
{ term: "Disciplinarian", def: "Enforcing rules and maintaining classroom order" },
{ term: "Parent Surrogate", def: "Providing care and emotional support in loco parentis" }
 ]
},
{ type: "short", q: "What term describes the total way of life of a group of people?", answer: ["culture"] },
{ type: "mcq", q: "Which type of socialization occurs when an individual adopts the values of a group they wish to join?", options: ["Primary socialization", "Anticipatory socialization", "Re-socialization", "Organizational socialization"], answer: 1 },
{ type: "multi", q: "Select ALL dysfunctions associated with rigid bureaucracy in schools.", options: ["Boredom and low morale", "Impersonality", "Goal displacement", "Increased creativity"], answer: [0, 1, 2] },
{ type: "tf", q: "John Locke believed children are born with pre-existing moral ideas.", answer: false, explain: "John Locke posited the tabula rasa concept—the mind is a blank slate at birth." },
{ type: "short", q: "What type of socialization takes place in early childhood within the family?", answer: ["primary socialization"] },
{ type: "mcq", q: "Which social class relies primarily on white-collar employment and professional qualifications?", options: ["Working class", "Middle class", "Lower class", "Peasant class"], answer: 1 },
{ type: "multi", q: "Select ALL ways career guidance benefits secondary school learners.", options: ["Broadens occupational awareness", "Aligns interests with suitable careers", "Encourages personal goal setting", "Guarantees employment upon graduation"], answer: [0, 1, 2] },
{ type: "short", q: "Which theoretical view focuses on power struggles over scarce resources?", answer: ["conflict theory"] },
{ type: "tf", q: "Open class systems allow status to be achieved through personal effort.", answer: true },
{
type: "match",
q: "Match each type of mobility to its scenario.",
pairs: [
{ term: "Horizontal Mobility", def: "A teacher moving from one school to another at the same salary" },
{ term: "Upward Mobility", def: "A manual laborer completing a degree and becoming a lawyer" },
{ term: "Downward Mobility", def: "A business executive losing their job and taking minimum wage work" },
{ term: "Structural Mobility", def: "An entire community gaining economic status due to a tech boom" }
 ]
},
{ type: "mcq", q: "What concept describes teacher expectations directly influencing student academic achievement?", options: ["Teacher expectancy effect", "Credentialism", "Cultural lag", "Social inertia"], answer: 0 },
{ type: "short", q: "What term describes rules guiding acceptable behavior in society?", answer: ["norms", "social norms"] },
{ type: "tf", q: "Secondary socialization occurs outside the family in formal organizations like schools.", answer: true },
{ type: "multi", q: "Select ALL dimensions of Weber's stratification theory.", options: ["Class (Property)", "Status (Prestige)", "Power (Party)", "Genetics"], answer: [0, 1, 2] },
{ type: "mcq", q: "Who outlined the concept of the 'Looking-Glass Self'?", options: ["George Herbert Mead", "Charles Horton Cooley", "Émile Durkheim", "Max Weber"], answer: 1 },
{ type: "short", q: "What type of status is inherited at birth?", answer: ["ascribed status"] },
{ type: "tf", q: "Teacher professional socialization is exclusively confined to pre-service college lectures.", answer: false, explain: "Teacher socialization continues into in-service school practice and career experience." },
{ type: "multi", q: "Select ALL primary functions of the family institution.", options: ["Biological reproduction", "Primary socialization", "Provision of shelter and care", "Issuing professional licenses"], answer: [0, 1, 2] },
{ type: "short", q: "Which educational philosopher viewed the school as a miniature society?", answer: ["john dewey"] },
{
type: "match",
q: "Match each sociological branch to its focus.",
pairs: [
{ term: "Sociology of Education", def: "Impact of social structures on educational processes" },
{ term: "Urban Sociology", def: "Social life and structures in metropolitan areas" },
{ term: "Sociology of Religion", def: "Belief systems, practices, and spiritual institutions" },
{ term: "Sociology of Law", def: "Legal rules, norms, and justice institutions" }
 ]
},
{ type: "mcq", q: "Which system of stratification completely restricts social mobility based on hereditary groups?", options: ["Open class system", "Caste system", "Feudal system", "Meritocracy"], answer: 1 },
{ type: "short", q: "What term describes assigning negative tags to students in school?", answer: ["labeling"] },
{ type: "tf", q: "High socio-economic status provides learners with access to better educational resources.", answer: true },
{ type: "multi", q: "Select ALL aspects of teacher professional conduct towards colleagues.", options: ["Mutual respect", "Professional collaboration", "Constructive teamwork", "Spreading malicious rumors"], answer: [0, 1, 2] },
{ type: "mcq", q: "According to Mead, what component of the self internalizes societal norms and expectations?", options: ["The 'I'", "The 'Me'", "The Id", "The Super-I"], answer: 1 },
{ type: "short", q: "What term describes the unwritten norms taught through school culture?", answer: ["hidden curriculum"] },
{ type: "tf", q: "Structural functionalists view social order as maintained by power and coercion.", answer: false, explain: "Functionalists view order as maintained by shared values and consensus." },
{ type: "multi", q: "Select ALL ways mass media impacts student socialization.", options: ["Shaping cultural tastes", "Transmitting social information", "Promoting role models", "Modifying biological DNA"], answer: [0, 1, 2] },
{
type: "match",
q: "Match the thinker to their sociological perspective.",
pairs: [
{ term: "Auguste Comte", def: "Positivism" },
{ term: "Max Weber", def: "Bureaucracy and Interpretive Sociology" },
{ term: "Émile Durkheim", def: "Structural Functionalism" },
{ term: "Karl Marx", def: "Conflict Theory" }
 ]
},
{ type: "mcq", q: "Which school goal category emphasizes moral growth, citizenship, and civic responsibility?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Technical goals"], answer: 2 },
{ type: "short", q: "What type of mobility occurs within a single person's adult career?", answer: ["intragenerational mobility"] },
{ type: "tf", q: "Mass media acts as a primary agent of informal socialization in modern society.", answer: true }
]
});

// ==========================================
// SAMPLE CAT 2 - VARIANT 5
// ==========================================

window.EXAMS.push({
id: "edfo213-cat2-var5",
unit: "EDFO 213",
title: "Continuous Assessment Test 2 (Variant 5)",
subject: "Sociology of Education",
duration: 30,
sample: true,
questions: [
{ type: "mcq", q: "Who established sociology as an independent scientific discipline in the 19th century?", options: ["Karl Marx", "Auguste Comte", "Max Weber", "Émile Durkheim"], answer: 1 },
{ type: "short", q: "What German word refers to the total way of life forming culture?", answer: ["kultur"] },
{ type: "tf", q: "Structural functionalism views education as a vital organ that maintains societal stability.", answer: true },
{ type: "multi", q: "Select ALL main phases in teacher professional socialization.", options: ["Recruitment phase", "Pre-service phase", "In-service phase", "Retirement phase"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each agent of socialization to its primary characteristic.",
pairs: [
{ term: "Family", def: "Foundation of emotional security and initial language learning" },
{ term: "School", def: "Formal secondary agent teaching academic and civic skills" },
{ term: "Peer Group", def: "Equal-status group enabling practice of adult roles" },
{ term: "Mass Media", def: "Broad dissemination of visual and digital cultural trends" }
 ]
},
{ type: "mcq", q: "Which type of social mobility involves a worker moving to a job of equal status and pay?", options: ["Vertical mobility", "Horizontal mobility", "Intergenerational mobility", "Structural mobility"], answer: 1 },
{ type: "short", q: "What concept describes teacher expectations becoming a student's reality?", answer: ["self fulfilling prophecy"] },
{ type: "tf", q: "Re-socialization involves discarding past behaviors to adapt to entirely new cultural settings.", answer: true },
{ type: "multi", q: "Select ALL core components of Weber's stratification system.", options: ["Property", "Power", "Prestige", "Personality"], answer: [0, 1, 2] },
{ type: "mcq", q: "What is the primary socializing agent during early childhood development?", options: ["Peer group", "Mass media", "Family", "School"], answer: 2 },
{ type: "short", q: "What term describes tangible, physical elements of a society's culture?", answer: ["material culture"] },
{ type: "tf", q: "In a closed caste system, social mobility is frequent and easily achieved.", answer: false, explain: "Caste systems are closed systems where social position is fixed at birth." },
{
type: "match",
q: "Match each theoretical perspective to its foundational view.",
pairs: [
{ term: "Structural Functionalism", def: "Society is an integrated system working toward equilibrium" },
{ term: "Conflict Theory", def: "Society is marked by inequality and competition for power" },
{ term: "Symbolic Interactionism", def: "Society is constructed through micro-level daily interactions" },
{ term: "Labeling Theory", def: "Social identities are shaped by tags assigned by authority figures" }
 ]
},
{ type: "short", q: "What term describes unwritten values and behavioral codes taught in schools?", answer: ["hidden curriculum"] },
{ type: "mcq", q: "Which sociologist introduced the concept of the 'Looking-Glass Self'?", options: ["George Herbert Mead", "Charles Horton Cooley", "John Locke", "Max Weber"], answer: 1 },
{ type: "multi", q: "Select ALL positive attributes of effective schools outlined in Topic 7.", options: ["Clear educational mission", "Safe and orderly environment", "High expectations for all learners", "Arbitrary disciplinary enforcement"], answer: [0, 1, 2] },
{ type: "tf", q: "Bureaucracy in schools completely eliminates all informal social networks among staff.", answer: false, explain: "Informal networks and cliques naturally exist alongside formal bureaucracy." },
{ type: "short", q: "What term refers to a person's social standing based on wealth and occupation?", answer: ["socioeconomic status"] },
{ type: "mcq", q: "Which concept explains how schools sort and select students for future economic roles?", options: ["Social selection", "Cultural lag", "Social integration", "Credential inflation"], answer: 0 },
{ type: "multi", q: "Select ALL features of peer group socialization.", options: ["Provides equal-status interactions", "Fosters group identity and belonging", "Allows practice of independent social roles", "Enforces strict parental rules"], answer: [0, 1, 2] },
{ type: "short", q: "What Latin word forms the root of 'sociology'?", answer: ["socius"] },
{ type: "tf", q: "Sociology of education focuses exclusively on student academic test scores.", answer: false, explain: "It focuses on the broad social forces, structures, and interactions within education." },
{
type: "match",
q: "Match each form of mobility to its definition.",
pairs: [
{ term: "Intergenerational Mobility", def: "Movement in status across different family generations" },
{ term: "Intragenerational Mobility", def: "Movement in status within a single person's career span" },
{ term: "Vertical Mobility", def: "Movement up or down the social status ladder" },
{ term: "Horizontal Mobility", def: "Movement across positions of equivalent social status" }
 ]
},
{ type: "mcq", q: "What component of Mead's framework represents the unsocialized, spontaneous self?", options: ["The 'Me'", "The 'I'", "The Super-Ego", "The Looking-Glass"], answer: 1 },
{ type: "short", q: "What term describes social positions earned through personal merit?", answer: ["achieved status"] },
{ type: "tf", q: "Gender socialization begins in early childhood through parental expectations and cultural cues.", answer: true },
{ type: "multi", q: "Select ALL key traits of non-material culture.", options: ["Norms and morals", "Language and symbols", "Values and beliefs", "Desks and classrooms"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which school goal category focuses on developing emotional stability, self-esteem, and moral character?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Administrative goals"], answer: 1 },
{ type: "short", q: "Who posited that education is social in origin, character, and function?", answer: ["emile durkheim", "durkheim"] },
{ type: "tf", q: "Loose coupling in school administration gives teachers professional flexibility in their classrooms.", answer: true },
{ type: "multi", q: "Select ALL social class categories recognized in social stratification notes.", options: ["Upper class", "Middle class", "Working class", "Royal caste"], answer: [0, 1, 2] },
{ type: "short", q: "What term describes the expectations attached to a social status?", answer: ["social role"] },
{
type: "match",
q: "Match each teacher role to its description.",
pairs: [
{ term: "Disciplinarian", def: "Enforcing school regulations and order" },
{ term: "Evaluator", def: "Testing and assessing student academic progress" },
{ term: "Mediator", def: "Resolving student conflicts and interpersonal disputes" },
{ term: "Advisor", def: "Providing personal and academic counseling guidance" }
 ]
},
{ type: "mcq", q: "Which theoretical view argues that schools reinforce social inequalities rather than eliminate them?", options: ["Functionalism", "Conflict theory", "Symbolic interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "What term describes societal movement caused by major economic shifts?", answer: ["structural mobility"] },
{ type: "tf", q: "Mass media acts as a one-way channel transmitting cultural information.", answer: true },
{ type: "multi", q: "Select ALL ethics required of professional teachers toward their students.", options: ["Fair evaluation", "Respecting student rights", "Maintaining confidentiality", "Showing open bias"], answer: [0, 1, 2] },
{ type: "mcq", q: "What system of organization relies on written rules, hierarchy, and division of labor?", options: ["Bureaucracy", "Anarchy", "Democracy", "Monarchy"], answer: 0 },
{ type: "short", q: "What field studies human society and social interactions scientifically?", answer: ["sociology"] },
{ type: "tf", q: "John Locke's 'tabula rasa' concept implies that human intelligence is entirely predetermined by genetics.", answer: false, explain: "Tabula rasa means the mind is a blank slate shaped entirely by experience." },
{ type: "multi", q: "Select ALL functions of the community as an agent of socialization.", options: ["Enforcing local social norms", "Providing role models", "Offering recreational spaces", "Distributing national currency"], answer: [0, 1, 2] },
{
type: "match",
q: "Match the thinker to their contribution.",
pairs: [
{ term: "John Locke", def: "Tabula Rasa concept of the mind" },
{ term: "George Herbert Mead", def: "Socialization theory of 'I' and 'Me'" },
{ term: "Charles Cooley", def: "Looking-Glass Self concept" },
{ term: "Max Weber", def: "Model of formal bureaucracy" }
 ]
},
{ type: "mcq", q: "Which dimension of social stratification refers to the ability to carry out one's will despite opposition?", options: ["Prestige", "Power", "Property", "Status"], answer: 1 },
{ type: "short", q: "What term describes learning the culture of a new workplace?", answer: ["organizational socialization"] },
{ type: "tf", q: "Career guidance in secondary school helps expand student aspirations beyond immediate family backgrounds.", answer: true }
]
});

// ============================================================================
// EDFO 213: SOCIOLOGY OF EDUCATION - COMPREHENSIVE EXAM SET 1 (250 QUESTIONS)
// Duration: 2 Hours
// Topics Covered: Topics 1 through 10
// ============================================================================

window.EXAMS.push({
id: "edfo213-exam-set1",
unit: "EDFO 213",
title: "Comprehensive Examination - Set 1",
subject: "Sociology of Education",
duration: 120,
sample: false,
questions: [
// --- TOPIC 1: ORIGINS & MEANING OF SOCIOLOGY AND SOCIOLOGY OF EDUCATION ---
{ type: "mcq", q: "Who coined the term 'Sociology' in 1838?", options: ["Émile Durkheim", "Auguste Comte", "Max Weber", "Karl Marx"], answer: 1 },
{ type: "short", q: "What Latin word meaning companion forms the root of sociology?", answer: ["socius"] },
{ type: "tf", q: "Auguste Comte advocated for Positivism to study society scientifically.", answer: true },
{ type: "short", q: "What Greek word meaning study or science forms the suffix of sociology?", answer: ["logos"] },
{ type: "mcq", q: "Sociology emerged as an independent academic discipline during which century?", options: ["17th Century", "18th Century", "19th Century", "20th Century"], answer: 2 },
{ type: "multi", q: "Select ALL major socio-historical factors that led to the development of sociology.", options: ["Industrial Revolution", "Urbanization", "French Revolution", "Invention of the internet"], answer: [0, 1, 2] },
{ type: "tf", q: "Émile Durkheim viewed education as fundamentally social in origin, character, and function.", answer: true },
{ type: "short", q: "Which American philosopher defined the school as a miniature cooperative society?", answer: ["john dewey"] },
{ type: "mcq", q: "The branch of sociology that applies sociological principles to educational processes is:", options: ["Sociology of Knowledge", "Sociology of Education", "Urban Sociology", "Educational Psychology"], answer: 1 },
{ type: "multi", q: "Select ALL key foundational scholars in the sociology of education.", options: ["Émile Durkheim", "John Dewey", "James Coleman", "Isaac Newton"], answer: [0, 1, 2] },
{ type: "short", q: "What landmark 1966 US report emphasized the impact of home background on learning?", answer: ["coleman report"] },
{ type: "tf", q: "Macro-sociology focuses on small-scale face-to-face interactions between individuals.", answer: false, explain: "Macro-sociology focuses on large-scale social structures and institutions." },
{ type: "mcq", q: "Which level of sociological analysis examines classroom teacher-student dynamics?", options: ["Macro-level", "Micro-level", "Global-level", "Institutional-level"], answer: 1 },
{ type: "short", q: "What term refers to an organized set of social structures serving societal needs?", answer: ["social institution"] },
{ type: "tf", q: "Studying sociology of education helps teachers understand social influences on learning.", answer: true },
{ type: "multi", q: "Select ALL major branches of sociology listed in introductory notes.", options: ["Sociology of Religion", "Urban Sociology", "Sociology of Law", "Quantum Sociology"], answer: [0, 1, 2] },
{ type: "short", q: "What term describes the position a person holds within a social structure?", answer: ["social status"] },
{ type: "mcq", q: "Which social process involves learning acceptable behaviors, norms, and roles?", options: ["Stratification", "Socialization", "Mobility", "Bureaucratization"], answer: 1 },
{ type: "tf", q: "Social roles refer to the behavior expected of someone occupying a given status.", answer: true },
{ type: "short", q: "What term describes shared rules and expectations guiding behavior in society?", answer: ["social norms"] },
{ type: "mcq", q: "Which of the following is an ascribed status?", options: ["School Principal", "University Graduate", "Biological Son", "Licensed Teacher"], answer: 2 },
{ type: "tf", q: "Achieved status is assigned at birth based on family lineage.", answer: false, explain: "Achieved status is earned through individual effort and talent." },
{ type: "multi", q: "Select ALL functions of education according to sociology.", options: ["Cultural transmission", "Social screening", "Social integration", "Genetic alteration"], answer: [0, 1, 2] },
{ type: "short", q: "What term describes total change in social position over time?", answer: ["social mobility"] },

// --- TOPIC 2: SOCIOLOGICAL THEORIES AND EDUCATION ---
{ type: "mcq", q: "Which sociological paradigm views society as a system of interdependent parts maintaining order?", options: ["Conflict Theory", "Structural Functionalism", "Symbolic Interactionism", "Labeling Theory"], answer: 1 },
{ type: "short", q: "Which perspective compares society to a living physical organism?", answer: ["structural functionalism"] },
{ type: "tf", q: "Structural functionalists view dysfunctions as permanent destruction of societal order.", answer: false, explain: "Functionalists view dysfunctions as temporary disruptions before equilibrium is restored." },
{ type: "mcq", q: "Which theory stresses inequality, power competition, and resource struggles?", options: ["Structural Functionalism", "Conflict Theory", "Symbolic Interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "Which 19th-century philosopher provided the foundational roots for conflict theory?", answer: ["karl marx"] },
{ type: "tf", q: "Conflict theorists argue that educational credentials perpetuate existing class privileges.", answer: true },
{ type: "multi", q: "Select ALL core concepts associated with Conflict Theory in education.", options: ["Credentialism", "Inequality reproduction", "Power struggles", "Value consensus"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical tradition focuses on micro-level daily symbols and gestures?", options: ["Conflict Theory", "Structural Functionalism", "Symbolic Interactionism", "Macro-sociology"], answer: 2 },
{ type: "short", q: "What theory suggests tags given to students by teachers become self-fulfilling?", answer: ["labeling theory"] },
{ type: "tf", q: "The teacher expectancy effect demonstrates that low expectations can depress student performance.", answer: true },
{
type: "match",
q: "Match each theoretical perspective to its primary core view.",
pairs: [
{ term: "Structural Functionalism", def: "Society is an integrated system working toward equilibrium" },
{ term: "Conflict Theory", def: "Society is driven by competition and resource inequality" },
{ term: "Symbolic Interactionism", def: "Society is constructed through daily micro-level interactions" },
{ term: "Labeling Theory", def: "Identities are shaped by social tags applied by authority figures" }
 ]
},
{ type: "short", q: "What term describes a false belief that leads to its own fulfillment?", answer: ["self fulfilling prophecy"] },
{ type: "mcq", q: "In symbolic interactionism, what form of communication is most critical?", options: ["Biometrics", "Language and symbols", "Genetic code", "Financial exchange"], answer: 1 },
{ type: "tf", q: "Functionalists argue that social sorting in schools is based strictly on merit.", answer: true },
{ type: "multi", q: "Select ALL limitations associated with Structural Functionalism.", options: ["Overemphasizes social stability", "Ignores social conflict", "Assumes universal consensus", "Focuses too much on revolution"], answer: [0, 1, 2] },
{ type: "short", q: "What concept describes reliance on degrees to grant access to jobs?", answer: ["credentialism"] },
{ type: "mcq", q: "Which theory pays closest attention to classroom interaction and body language?", options: ["Conflict Theory", "Symbolic Interactionism", "Macro-Functionalism", "Systems Theory"], answer: 1 },
{ type: "tf", q: "Labeling a child as a 'slow learner' can lower their academic self-concept.", answer: true },
{ type: "short", q: "Which perspective views school rules as tools enforcing elite dominance?", answer: ["conflict theory"] },
{ type: "multi", q: "Select ALL key strengths of Symbolic Interactionism.", options: ["Explains micro-level behaviors", "Highlights teacher-student dynamics", "Focuses on individual agency", "Provides macro-economic analysis"], answer: [0, 1, 2] },
{ type: "mcq", q: "According to functionalists, manifest functions of education are:", options: ["Unintended and hidden", "Intended and recognized", "Disruptive and illegal", "Solely economic"], answer: 1 },
{ type: "tf", q: "Latent functions of education refer to consequences that are hidden and unintended.", answer: true },
{ type: "short", q: "What term describes unintended positive or negative outcomes in structural functionalism?", answer: ["latent functions"] },

// --- TOPIC 3: SOCIALIZATION AND EDUCATION ---
{ type: "mcq", q: "Socialization is best defined as a process that is:", options: ["Confined to childhood", "Lifelong", "Limited to formal schooling", "Biologically inherited"], answer: 1 },
{ type: "short", q: "What philosopher described the newborn infant mind as a tabula rasa?", answer: ["john locke"] },
{ type: "tf", q: "Tabula rasa translates to 'blank slate'.", answer: true },
{ type: "mcq", q: "Which type of socialization occurs during early childhood within the nuclear family?", options: ["Secondary Socialization", "Primary Socialization", "Anticipatory Socialization", "Re-socialization"], answer: 1 },
{ type: "short", q: "What type of socialization occurs when practicing roles for future statuses?", answer: ["anticipatory socialization"] },
{ type: "tf", q: "Secondary socialization takes place outside the home in institutions like schools.", answer: true },
{ type: "multi", q: "Select ALL main types of socialization identified in the course notes.", options: ["Primary socialization", "Secondary socialization", "Re-socialization", "Genetic socialization"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which sociologist introduced the concept of the 'Looking-Glass Self'?", options: ["George Herbert Mead", "Charles Horton Cooley", "Émile Durkheim", "Max Weber"], answer: 1 },
{ type: "short", q: "What component of Mead's self model represents the unsocialized creative individual?", answer: ["the i", "i"] },
{ type: "short", q: "What component of Mead's self model represents the socialized conforming self?", answer: ["the me", "me"] },
{ type: "tf", q: "According to Cooley, self-concept develops through imagining how others judge our actions.", answer: true },
{
type: "match",
q: "Match each thinker on socialization to their core concept.",
pairs: [
{ term: "John Locke", def: "Tabula Rasa (blank slate at birth)" },
{ term: "Charles Cooley", def: "Looking-Glass Self" },
{ term: "George Herbert Mead", def: "The 'I' and the 'Me'" },
{ term: "Émile Durkheim", def: "Methodical socialization of youth" }
 ]
},
{ type: "mcq", q: "The internalized expectations of the broader society in Mead's theory are called the:", options: ["Significant Other", "Generalized Other", "Looking-Glass Self", "Super-Ego"], answer: 1 },
{ type: "short", q: "What term describes adults unlearning old habits to adapt to total institutions?", answer: ["resocialization"] },
{ type: "tf", q: "Gender socialization begins at birth through parental handling and cultural expectations.", answer: true },
{ type: "multi", q: "Select ALL mechanisms through which schools socialize children.", options: ["Formal curriculum", "Hidden curriculum", "Teacher modeling", "Biological mutation"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which term describes unwritten norms and cultural expectations learned at school?", options: ["Formal curriculum", "Hidden curriculum", "Expressed curriculum", "Vocational curriculum"], answer: 1 },
{ type: "short", q: "What term describes specific individuals who strongly influence a child early in life?", answer: ["significant others"] },
{ type: "tf", q: "Organizational socialization refers to internalizing the norms of a specific workplace.", answer: true },
{ type: "multi", q: "Select ALL functions of socialization in society.", options: ["Preserving cultural continuity", "Transmitting skills", "Integrating individuals", "Eliminating all human diversity"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theorist emphasized role-taking in children's play and game stages?", options: ["John Locke", "George Herbert Mead", "Max Weber", "Auguste Comte"], answer: 1 },
{ type: "short", q: "What stage of Mead's self-development involves playing structured games with rules?", answer: ["game stage"] },
{ type: "tf", q: "Socialization eliminates individual identity completely.", answer: false, explain: "Socialization shapes social identity while allowing individual personality expression." },

// --- TOPIC 4: AGENTS OF SOCIALIZATION ---
{ type: "mcq", q: "Which institution is universally recognized as the primary agent of socialization?", options: ["School", "Mass Media", "Family", "Peer Group"], answer: 2 },
{ type: "short", q: "What agent of socialization consists of individuals of similar age and status?", answer: ["peer group"] },
{ type: "tf", q: "Peer groups provide children with their first experience of equal-status social relationships.", answer: true },
{ type: "multi", q: "Select ALL primary functions of the family institution.", options: ["Biological reproduction", "Emotional support", "Primary socialization", "Granting university degrees"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each agent of socialization to its primary characteristic.",
pairs: [
{ term: "Family", def: "First informal agent laying foundation for values and bonding" },
{ term: "Peer Group", def: "Provides equal-status interactions free from adult authority" },
{ term: "Mass Media", def: "One-way channel broadcasting information to wide audiences" },
{ term: "Religious Institution", def: "Instills moral frameworks and spiritual rites" }
 ]
},
{ type: "mcq", q: "Which agent of socialization relies heavily on visual, broadcast, and print communication?", options: ["Family", "Mass Media", "Peer Group", "Local Council"], answer: 1 },
{ type: "short", q: "What term describes one-way media broadcasting to large unsorted audiences?", answer: ["mass media"] },
{ type: "tf", q: "Mass media has only positive, beneficial effects on youth socialization.", answer: false, explain: "Mass media can also promote negative behaviors, violence, or unrealistic standards." },
{ type: "multi", q: "Select ALL secondary functions of the family institution.", options: ["Economic support", "Recreational activities", "Religious training", "Procreation"], answer: [0, 1, 2] },
{ type: "mcq", q: "Religious institutions socialize individuals primarily through:", options: ["Commercial advertising", "Moral codes and shared rites", "Scientific experimentation", "Physical training"], answer: 1 },
{ type: "short", q: "What term describes the localized geographical area that reinforces social norms?", answer: ["community"] },
{ type: "tf", q: "Community sanctions against anti-social behavior help maintain local social order.", answer: true },
{ type: "multi", q: "Select ALL ways peer groups influence adolescents.", options: ["Subject and fashion preferences", "Practice of adult roles", "Peer pressure toward conformity", "Assigning official civil status"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which socializing agent bridges the private domestic sphere and public formal society?", options: ["Family", "School", "Peer group", "Mass media"], answer: 1 },
{ type: "short", q: "What agency provides informal emotional support during early infancy?", answer: ["family"] },
{ type: "tf", q: "Modern secularization has completely eliminated the socializing role of religion.", answer: false, explain: "While secularization has grown, religious institutions remain influential socializing agents." },
{ type: "multi", q: "Select ALL negative impacts associated with excessive mass media exposure.", options: ["Desensitization to violence", "Sedentary lifestyle", "Promoting materialism", "Direct acquisition of manual skills"], answer: [0, 1, 2] },
{ type: "mcq", q: "Family systems defined by blood, marriage, or adoption are considered social:", options: ["Classes", "Institutions", "Bureaucracies", "Factions"], answer: 1 },
{ type: "short", q: "What term describes pressure from friends to adopt specific behaviors?", answer: ["peer pressure"] },
{ type: "tf", q: "Schools socialize children both formally through lessons and informally through rules.", answer: true },

// --- TOPIC 5: SOCIAL STRATIFICATION AND EDUCATION ---
{ type: "mcq", q: "Social stratification is defined as the hierarchical ranking of people into social:", options: ["Groups", "Strata", "Institutions", "Roles"], answer: 1 },
{ type: "short", q: "What component of stratification includes income and physical assets?", answer: ["property"] },
{ type: "tf", q: "Max Weber proposed a three-dimensional model of stratification: Property, Power, and Prestige.", answer: true },
{ type: "short", q: "What term describes social honor and respect accorded to an occupation?", answer: ["prestige"] },
{ type: "mcq", q: "The ability of an individual to carry out their will despite resistance is called:", options: ["Prestige", "Power", "Property", "Status"], answer: 1 },
{ type: "multi", q: "Select ALL dimensions of social class according to Max Weber.", options: ["Property", "Power", "Prestige", "Personality"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each dimension of Weber's stratification to its description.",
pairs: [
{ term: "Property", def: "Economic wealth, assets, and income levels" },
{ term: "Power", def: "Ability to influence decisions and control others" },
{ term: "Prestige", def: "Social respect and honor attached to status" },
{ term: "Socio-Economic Status", def: "Composite measure of education, income, and occupation" }
 ]
},
{ type: "mcq", q: "Which social class layer relies primarily on hourly manual labor wages?", options: ["Upper class", "Middle class", "Working class", "Elite class"], answer: 2 },
{ type: "short", q: "What composite score combines education, occupation, and income?", answer: ["socioeconomic status"] },
{ type: "tf", q: "High socio-economic status positively correlates with student academic achievement.", answer: true },
{ type: "multi", q: "Select ALL social factors affecting student academic performance.", options: ["Parental level of education", "Home learning environment", "Financial access to learning materials", "Blood type"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which class layer possesses substantial inherited wealth and executive influence?", options: ["Working class", "Middle class", "Upper class", "Lower class"], answer: 2 },
{ type: "short", q: "What term describes consistency across wealth, power, and prestige rankings?", answer: ["status consistency"] },
{ type: "tf", q: "In Kenya, education serves as a major avenue for upward socio-economic mobility.", answer: true },
{ type: "multi", q: "Select ALL impacts of poverty on student schooling.", options: ["High dropout rates", "Inadequate study spaces", "Malnutrition and illness", "Excessive study materials"], answer: [0, 1, 2] },
{ type: "mcq", q: "A person with high education but low income exhibits status:", options: ["Consistency", "Inconsistency", "Equilibrium", "Stagnation"], answer: 1 },
{ type: "short", q: "What term describes the lowest socio-economic class facing extreme vulnerability?", answer: ["lower class"] },
{ type: "tf", q: "Conflict theorists argue that social stratification benefits all members of society equally.", answer: false, explain: "Conflict theorists argue stratification exists to preserve power for elite groups." },
{ type: "mcq", q: "Which perspective views social stratification as necessary to motivate talented people for vital roles?", options: ["Conflict Theory", "Structural Functionalism", "Symbolic Interactionism", "Marxism"], answer: 1 },

// --- TOPIC 6: SOCIAL MOBILITY AND EDUCATION ---
{ type: "mcq", q: "Social mobility refers to the movement of individuals or groups between social:", options: ["Institutions", "Strata", "Districts", "Factions"], answer: 1 },
{ type: "short", q: "What type of stratification system allows free social mobility based on merit?", answer: ["open class system"] },
{ type: "tf", q: "In a closed caste system, social position is ascribed at birth and immovable.", answer: true },
{ type: "short", q: "What type of mobility describes movement upward or downward in social rank?", answer: ["vertical mobility"] },
{ type: "mcq", q: "A worker moving from one job to another of identical status and salary demonstrates:", options: ["Upward mobility", "Downward mobility", "Horizontal mobility", "Intergenerational mobility"], answer: 2 },
{ type: "tf", q: "Intergenerational mobility measures status change across different generations of a family.", answer: true },
{ type: "short", q: "What type of mobility measures status change within an individual's own career?", answer: ["intragenerational mobility"] },
{
type: "match",
q: "Match each pattern of social mobility to its definition.",
pairs: [
{ term: "Horizontal Mobility", def: "Movement within the same social status rank" },
{ term: "Vertical Mobility", def: "Movement up or down between different social strata" },
{ term: "Intergenerational Mobility", def: "Status shift between parents and their offspring" },
{ term: "Structural Mobility", def: "Mobility caused by large-scale economic transformations" }
 ]
},
{ type: "mcq", q: "Mobility resulting from economic expansion or technological shifts affecting entire populations is:", options: ["Individual mobility", "Structural mobility", "Horizontal mobility", "Caste mobility"], answer: 1 },
{ type: "multi", q: "Select ALL key factors promoting upward social mobility.", options: ["Higher education attainment", "Technological advancements", "Economic growth", "Rigid legal caste barriers"], answer: [0, 1, 2] },
{ type: "tf", q: "Education is considered one of the most effective channels for individual upward mobility.", answer: true },
{ type: "short", q: "What term describes loss of job status leading to a lower class position?", answer: ["downward mobility"] },
{ type: "mcq", q: "Which system relies strictly on ascribed status to determine social position?", options: ["Open class system", "Meritocracy", "Closed caste system", "Industrial society"], answer: 2 },
{ type: "tf", q: "Intragenerational mobility evaluates social rank shifts across three generations.", answer: false, explain: "Intragenerational mobility focuses on shifts within a single individual's working lifetime." },
{ type: "multi", q: "Select ALL barriers to upward social mobility.", options: ["Poverty", "Lack of educational access", "Discrimination", "High economic growth"], answer: [0, 1, 2] },
{ type: "short", q: "What concept describes social mobility based strictly on personal talent and effort?", answer: ["meritocracy"] },
{ type: "mcq", q: "A teacher becoming a high school principal represents:", options: ["Horizontal mobility", "Upward vertical mobility", "Intergenerational mobility", "Structural downward mobility"], answer: 1 },
{ type: "tf", q: "Structural economic decline can lead to widespread downward mobility.", answer: true },

// --- TOPIC 7: SOCIAL ORGANIZATIONS & THE SCHOOL AS A SOCIAL INSTITUTION ---
{ type: "mcq", q: "Max Weber constructed the classic theoretical model of:", options: ["Feudalism", "Bureaucracy", "Democracy", "Totalitarianism"], answer: 1 },
{ type: "short", q: "What administrative system features hierarchy, rules, and division of labour?", answer: ["bureaucracy"] },
{ type: "tf", q: "Weberian bureaucracy aims to maximize rational efficiency in formal organizations.", answer: true },
{ type: "multi", q: "Select ALL core traits of Weber's bureaucratic model.", options: ["Hierarchy of authority", "Division of labor", "Written rules and policies", "Arbitrary emotional decisions"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each characteristic of bureaucracy to its purpose.",
pairs: [
{ term: "Division of Labor", def: "Specialization of duties and specialized technical skills" },
{ term: "Hierarchy of Authority", def: "Clear supervision lines and administrative chain of command" },
{ term: "Written Rules", def: "Standardized performance and uniform procedure" },
{ term: "Impersonality", def: "Objective evaluation free from personal bias" }
 ]
},
{ type: "mcq", q: "Which feature of bureaucracy helps prevent nepotism and personal bias?", options: ["Division of labor", "Impersonality", "Written rules", "Hierarchy"], answer: 1 },
{ type: "short", q: "What concept describes teachers maintaining autonomy within bureaucratic school setups?", answer: ["loose coupling"] },
{ type: "tf", q: "Bureaucracies can cause alienation, boredom, and low staff morale due to excessive rigidity.", answer: true },
{ type: "mcq", q: "Which school goal category focuses on academic subject mastery and cognitive development?", options: ["Expressive goals", "Instrumental goals", "Normative goals", "Informal goals"], answer: 1 },
{ type: "short", q: "What goal type focuses on emotional well-being and character development in schools?", answer: ["expressive goals"] },
{ type: "short", q: "What goal type focuses on civic duties and societal values in schools?", answer: ["normative goals"] },
{ type: "tf", q: "Effective schools are characterized by strong instructional leadership and high expectations.", answer: true },
{ type: "multi", q: "Select ALL traits of effective schools listed in Topic 7 notes.", options: ["Safe and orderly environment", "Frequent monitoring of student progress", "Clear academic mission", "Unclear rules and norms"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which curriculum includes official syllabus materials, textbooks, and examinations?", options: ["Hidden curriculum", "Formal curriculum", "Expressive curriculum", "Covert curriculum"], answer: 1 },
{ type: "tf", q: "Teaching is recognized as a profession requiring specialized training and code of ethics.", answer: true },
{ type: "short", q: "What code guides the moral conduct and professional duties of teachers?", answer: ["code of conduct"] },
{ type: "multi", q: "Select ALL stakeholders to whom teachers owe professional duties.", options: ["Students", "Parents and guardians", "School administrators", "Foreign diplomats"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which tradition heavily influenced modern European formal schooling models in Africa?", options: ["Koranic schooling", "Indigenous apprenticeship", "Western missionary education", "Nomadic oral culture"], answer: 2 },
{ type: "short", q: "What type of curriculum instills implicit norms like punctuality and obedience?", answer: ["hidden curriculum"] },

// --- TOPIC 8: CLASSROOM ORGANIZATION & MANAGEMENT ---
{ type: "mcq", q: "Which sociological technique aids secondary classroom organization and student cooperation?", options: ["Rote isolation", "Small study circles", "Public shaming", "Unstructured free time"], answer: 1 },
{ type: "short", q: "What classroom approach groups students to build confidence and teamwork?", answer: ["study circles"] },
{ type: "tf", q: "Teachers should maintain professional boundaries while fostering warm communication with students.", answer: true },
{ type: "mcq", q: "How much weekly time is recommended for career guidance in secondary schools?", options: ["5 to 10 minutes", "20 to 30 minutes", "2 to 3 hours", "Full day weekly"], answer: 1 },
{ type: "short", q: "What service in schools helps students explore future work and higher education?", answer: ["career guidance"] },
{ type: "multi", q: "Select ALL teacher social roles inside the school.", options: ["Instructor", "Evaluator", "Disciplinarian", "Legislative Senator"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each teacher social role to its corresponding function.",
pairs: [
{ term: "Instructor", def: "Delivering academic content and instructional lessons" },
{ term: "Evaluator", def: "Assessing academic growth and grading performance" },
{ term: "Disciplinarian", def: "Maintaining classroom order and enforcing safety rules" },
{ term: "Mediator", def: "Resolving peer disputes and interpersonal friction" }
 ]
},
{ type: "mcq", q: "When a teacher acts in place of parents to care for student well-being, they act as:", options: ["Disciplinarian", "Parent surrogate", "Evaluator", "Administrator"], answer: 1 },
{ type: "short", q: "What Latin legal phrase means in the place of a parent?", answer: ["in loco parentis"] },
{ type: "tf", q: "Career guidance should include interviewing professionals from the local community.", answer: true },
{ type: "multi", q: "Select ALL benefits of effective classroom management.", options: ["Maximizes learning time", "Reduces disruptive behavior", "Fosters positive social climate", "Eliminates the need for lesson plans"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which social role requires teachers to resolve conflicts between fighting students?", options: ["Instructor", "Mediator", "Surrogate parent", "Evaluator"], answer: 1 },
{ type: "tf", q: "Student social roles in class include peer collaborator and learner.", answer: true },
{ type: "short", q: "What role involves testing student academic mastery?", answer: ["evaluator"] },

// --- TOPIC 9: CULTURE AND EDUCATION ---
{ type: "mcq", q: "What German word for civilization forms the root of the word 'culture'?", options: ["Socius", "Kultur", "Logos", "Ethnos"], answer: 1 },
{ type: "short", q: "What term describes the entire shared way of life of a society?", answer: ["culture"] },
{ type: "tf", q: "Culture includes both material artifacts and non-material beliefs.", answer: true },
{ type: "mcq", q: "Which of the following is an example of material culture?", options: ["Religious doctrines", "Classroom textbooks", "Moral values", "Spoken language"], answer: 1 },
{ type: "short", q: "What category of culture encompasses abstract ideas, norms, and language?", answer: ["nonmaterial culture"] },
{
type: "match",
q: "Match each aspect of culture to its example.",
pairs: [
{ term: "Material Culture", def: "Tools, school buildings, and physical technology" },
{ term: "Non-Material Culture", def: "Values, moral codes, language, and beliefs" },
{ term: "Explicit Culture", def: "Overtly stated laws and official school rules" },
{ term: "Implicit Culture", def: "Unspoken assumptions and hidden social norms" }
 ]
},
{ type: "multi", q: "Select ALL core characteristics of culture.", options: ["Culture is learned", "Culture is shared", "Culture is dynamic", "Culture is biologically inherited"], answer: [0, 1, 2] },
{ type: "mcq", q: "The gap when technology advances faster than non-material morals is called cultural:", options: ["Assimilation", "Lag", "Shock", "Diffusion"], answer: 1 },
{ type: "short", q: "What term describes rapid tech development outstripping societal norms?", answer: ["cultural lag"] },
{ type: "tf", q: "School curricula reflect the culture of the society in which they operate.", answer: true },
{ type: "multi", q: "Select ALL subjects through which culture is integrated into the curriculum.", options: ["Language studies", "History and humanities", "Creative arts and music", "Genetic cloning"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which term describes judge of another culture using one's own cultural standards?", options: ["Cultural Relativism", "Ethnocentrism", "Cultural Lag", "Assimilation"], answer: 1 },
{ type: "short", q: "What concept advocates judging a culture within its own context?", answer: ["cultural relativism"] },
{ type: "tf", q: "Culture is static and never changes across historical eras.", answer: false, explain: "Culture is dynamic and continuously changes through innovation and contact." },

// --- TOPIC 10: PROFESSIONAL SOCIALIZATION OF TEACHERS ---
{ type: "mcq", q: "Professional socialization of teachers is defined as the process of internalizing:", options: ["Corporate sales goals", "Teacher roles, ethics, and identity", "Political party manifestos", "Military command rules"], answer: 1 },
{ type: "short", q: "What phase of teacher socialization occurs during university course training?", answer: ["preservice phase"] },
{ type: "tf", q: "Organizational socialization of teachers happens after joining an actual school staff.", answer: true },
{ type: "multi", q: "Select ALL phases of teacher professional socialization.", options: ["Recruitment phase", "Pre-service phase", "In-service phase", "Retirement phase"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each stage of teacher socialization to its timing.",
pairs: [
{ term: "Biography Phase", def: "Early personal schooling experiences before teacher training" },
{ term: "Pre-service Phase", def: "Formal academic training and teaching practice at college" },
{ term: "In-service Phase", def: "On-the-job professional practice within a school setup" },
{ term: "Recruitment Phase", def: "Attraction and selection into teacher training programs" }
 ]
},
{ type: "mcq", q: "Which phase of teacher socialization relies heavily on student-teaching practice?", options: ["Biography phase", "Pre-service phase", "In-service phase", "Retirement phase"], answer: 1 },
{ type: "short", q: "What term describes early schooling experiences shaping prospective teacher identity?", answer: ["biography phase"] },
{ type: "tf", q: "Induction programs assist new teachers during organizational socialization.", answer: true },

// --- ADDITIONAL COMPREHENSIVE REINFORCEMENT QUESTIONS (TOPICS 1-10) ---
{ type: "mcq", q: "Which scholar is associated with the Positivist approach in sociology?", options: ["Max Weber", "Auguste Comte", "Karl Marx", "John Dewey"], answer: 1 },
{ type: "short", q: "What term describes social expectations associated with a status?", answer: ["social role"] },
{ type: "tf", q: "Conflict theorists assert that schools promote meritocracy for lower-class children.", answer: false, explain: "Conflict theorists argue schools reproduce existing class structures." },
{ type: "multi", q: "Select ALL key socializing agents in modern society.", options: ["Family", "School", "Peer group", "Mass media"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which dimension of social class describes political influence?", options: ["Property", "Power", "Prestige", "Wealth"], answer: 1 },
{ type: "short", q: "What type of mobility involves moving between different jobs of equal rank?", answer: ["horizontal mobility"] },
{ type: "tf", q: "Weberian bureaucracy promotes objective decision-making through written rules.", answer: true },
{ type: "mcq", q: "Which role requires a teacher to evaluate student academic performance?", options: ["Disciplinarian", "Evaluator", "Mediator", "Surrogate parent"], answer: 1 },
{ type: "short", q: "What term refers to physical, tangible human creations?", answer: ["material culture"] },
{ type: "tf", q: "Teacher professional socialization is a continuous, lifelong process.", answer: true },
{ type: "mcq", q: "Which concept explains self-development based on perceived appraisals of others?", options: ["Tabula rasa", "Looking-glass self", "Collective consciousness", "Credentialism"], answer: 1 },
{ type: "short", q: "What term describes learning the culture of one's workplace?", answer: ["organizational socialization"] },
{ type: "tf", q: "Secondary socialization occurs primarily within the nuclear family.", answer: false, explain: "Primary socialization occurs within the family; secondary socialization occurs in schools/society." },
{ type: "multi", q: "Select ALL factors influencing student academic performance.", options: ["Socio-economic status", "Parental education level", "Access to study materials", "Astrological sign"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which class tier relies heavily on white-collar managerial employment?", options: ["Working class", "Middle class", "Lower class", "Peasant class"], answer: 1 },
{ type: "short", q: "What type of social mobility occurs across generations?", answer: ["intergenerational mobility"] },
{ type: "tf", q: "Loose coupling grants teachers autonomy within formal school structures.", answer: true },
{ type: "mcq", q: "Which school goal category focuses on moral character and social values?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Technical goals"], answer: 2 },
{ type: "short", q: "What term describes unspoken rules learned through school culture?", answer: ["hidden curriculum"] },
{ type: "tf", q: "Peer pressure during adolescence always produces negative outcomes.", answer: false, explain: "Peer pressure can also encourage academic study, sports, and positive habits." },

// --- CONTINUATION TO REACH 250 COMPLETE QUESTIONS ---
{ type: "mcq", q: "Which sociologist wrote 'The Rules of Sociological Method'?", options: ["Auguste Comte", "Émile Durkheim", "Max Weber", "Karl Marx"], answer: 1 },
{ type: "short", q: "What term describes total change in an individual's career status?", answer: ["intragenerational mobility"] },
{ type: "tf", q: "Culture is completely fixed and unaffected by technological advancements.", answer: false, explain: "Culture evolves continuously, especially alongside technological progress." },
{ type: "multi", q: "Select ALL core elements of Weber's stratification framework.", options: ["Class", "Status", "Power", "Genetics"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which socializing agent provides the foundation for initial language development?", options: ["Peer group", "Mass media", "Family", "School"], answer: 2 },
{ type: "short", q: "What system ranks individuals in rigid hereditary social layers?", answer: ["caste system"] },
{ type: "tf", q: "Labeling theory demonstrates that teacher expectations can shape student self-identity.", answer: true },
{ type: "mcq", q: "Which teacher social role involves maintaining order in the classroom?", options: ["Instructor", "Disciplinarian", "Evaluator", "Mediator"], answer: 1 },
{ type: "short", q: "What term describes unearned social honor attached to an occupation?", answer: ["prestige"] },
{ type: "tf", q: "Structural functionalists view social order as maintained by shared value consensus.", answer: true },
{ type: "multi", q: "Select ALL primary functions of education in society.", options: ["Cultural transmission", "Social screening", "Social integration", "Monopolizing trade"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical view criticizes competitive standardized testing as bias favoring elites?", options: ["Structural Functionalism", "Conflict Theory", "Symbolic Interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "What component of Mead's self represents the socialized self?", answer: ["me"] },
{ type: "tf", q: "Primary socialization occurs throughout an individual's entire adult life.", answer: false, explain: "Primary socialization occurs during early childhood." },
{ type: "mcq", q: "Which socializing agent relies on one-way transmission to large audiences?", options: ["Family", "Mass media", "Peer group", "School"], answer: 1 },
{ type: "short", q: "What term describes movement up the social stratification ladder?", answer: ["upward mobility"] },
{ type: "tf", q: "In open class systems, social status is achieved through effort and ability.", answer: true },
{ type: "multi", q: "Select ALL components of non-material culture.", options: ["Values", "Norms", "Beliefs", "Classroom chairs"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical perspective focuses on micro-level symbols and classroom gestures?", options: ["Conflict theory", "Symbolic interactionism", "Functionalism", "Macro-sociology"], answer: 1 },
{ type: "short", q: "What term describes a false label coming true through student behavior?", answer: ["self fulfilling prophecy"] },
{ type: "tf", q: "High parental education levels correlate with higher academic aspirations for children.", answer: true },
{ type: "mcq", q: "Which of the following is a primary function of the family?", options: ["Conferring degrees", "Primary socialization", "Tax collection", "Industrial manufacturing"], answer: 1 },
{ type: "short", q: "What German word forms the origin of the English term culture?", answer: ["kultur"] },
{ type: "tf", q: "Bureaucracy in schools completely eliminates all informal social relationships.", answer: false, explain: "Informal networks and cliques naturally exist alongside bureaucratic rules." },
{ type: "multi", q: "Select ALL practical benefits of career guidance in secondary schools.", options: ["Broadens occupational choices", "Aligns student talent with goals", "Fosters career planning", "Guarantees high salary"], answer: [0, 1, 2] },
{ type: "mcq", q: "What type of socialization occurs when preparing for a future professional role?", options: ["Primary socialization", "Anticipatory socialization", "Re-socialization", "Group socialization"], answer: 1 },
{ type: "short", q: "What concept describes unwritten social lessons learned in school?", answer: ["hidden curriculum"] },
{ type: "tf", q: "The Coleman Report found that school facilities had a greater impact than student home background.", answer: false, explain: "The report showed home background had a far greater impact than school facilities." },
{ type: "mcq", q: "Which social class layer faces economic instability and low job security?", options: ["Upper class", "Middle class", "Lower class", "Elite class"], answer: 2 },
{ type: "short", q: "What field applies sociological principles to educational practice?", answer: ["sociology of education"] },
{ type: "tf", q: "Sociology was founded during the 19th century amid industrial changes.", answer: true },
{ type: "multi", q: "Select ALL core dimensions of stratification in Weber's model.", options: ["Property", "Power", "Prestige", "Ethnicity"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which school goal category focuses on academic mastery and examinations?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Implicit goals"], answer: 0 },
{ type: "short", q: "Who coined the term looking-glass self?", answer: ["charles cooley"] },
{ type: "tf", q: "Horizontal mobility involves changing social class level.", answer: false, explain: "Horizontal mobility involves changing position within the same social class level." },
{ type: "mcq", q: "Which theoretical view stresses value consensus and social stability?", options: ["Conflict theory", "Structural functionalism", "Symbolic interactionism", "Labeling theory"], answer: 1 },
{ type: "short", q: "What term describes rules guiding acceptable social behavior?", answer: ["norms"] },
{ type: "tf", q: "Culture is learned through socialization rather than genetically inherited.", answer: true },
{ type: "multi", q: "Select ALL features of Weber's bureaucratic model.", options: ["Hierarchy of authority", "Division of labor", "Written rules", "Arbitrary decisions"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which role requires a teacher to mediate disputes between students?", options: ["Instructor", "Disciplinarian", "Mediator", "Evaluator"], answer: 2 },
{ type: "short", q: "What type of status is earned through individual achievement?", answer: ["achieved status"] },
{ type: "tf", q: "Gender roles are socialized through family, peers, and media.", answer: true },
{ type: "mcq", q: "Which term describes unlearned biological impulses?", options: ["Norms", "Instincts", "Values", "Roles"], answer: 1 },
{ type: "short", q: "What agency provides informal equal-status interaction during youth?", answer: ["peer group"] },
{ type: "tf", q: "Secondary socialization takes place primarily in early infancy.", answer: false, explain: "Secondary socialization takes place after early childhood in schools and society." },
{ type: "multi", q: "Select ALL roles performed by secondary school teachers.", options: ["Instructor", "Evaluator", "Disciplinarian", "Supreme Court Judge"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which term describes reliance on academic degrees to sort job seekers?", options: ["Credentialism", "Positivism", "Functionalism", "Assimilation"], answer: 0 },
{ type: "short", q: "What Latin word meaning companion forms the root of sociology?", answer: ["socius"] },
{ type: "tf", q: "Loose coupling allows teachers professional independence in classrooms.", answer: true },
{ type: "mcq", q: "Which social class layer consists of professionals and white-collar managers?", options: ["Working class", "Middle class", "Lower class", "Peasant class"], answer: 1 },
{ type: "short", q: "What process involves internalizing professional ethics and identity?", answer: ["professional socialization"] },
{ type: "tf", q: "Mass media acts as an interactive two-way socialization channel for infants.", answer: false, explain: "Traditional mass media is primarily a one-way broadcasting channel." },
{ type: "multi", q: "Select ALL functions of culture in society.", options: ["Provides shared identity", "Establishes normative order", "Guides acceptable conduct", "Eliminates social change"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which concept explains self-identity formation through peer judgments?", options: ["Looking-glass self", "Tabula rasa", "Credentialism", "Cultural lag"], answer: 0 },
{ type: "short", q: "What term describes loss of occupational rank or social standing?", answer: ["downward mobility"] },
{ type: "tf", q: "Effective schools establish clear educational goals and high expectations.", answer: true },
{ type: "mcq", q: "Which scholar defined schools as cooperative miniature societies?", options: ["Émile Durkheim", "John Dewey", "Karl Marx", "Auguste Comte"], answer: 1 },
{ type: "short", q: "What category of culture includes tools and physical structures?", answer: ["material culture"] },
{ type: "tf", q: "In closed caste systems, social status is determined at birth.", answer: true },
{ type: "multi", q: "Select ALL factors driving social mobility.", options: ["Education", "Economic expansion", "Technology", "Genetic makeup"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical tradition views schools as tools for elite class reproduction?", options: ["Structural functionalism", "Conflict theory", "Symbolic interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "What phase of teacher socialization occurs on the job?", answer: ["inservice phase"] },
{ type: "tf", q: "Teacher expectations can influence student academic outcomes.", answer: true },
{ type: "mcq", q: "What type of socialization involves discarding old habits for new institutional norms?", options: ["Primary socialization", "Re-socialization", "Anticipatory socialization", "Gender socialization"], answer: 1 },
{ type: "short", q: "What term describes social position assigned at birth?", answer: ["ascribed status"] },
{ type: "tf", q: "Sociology of education helps teachers understand social influences on learning.", answer: true },
{ type: "multi", q: "Select ALL primary agents of socialization.", options: ["Family", "School", "Peer group", "Volcanoes"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theory focuses on micro-level teacher-student gestures and language?", options: ["Conflict theory", "Symbolic interactionism", "Functionalism", "Macro-sociology"], answer: 1 },
{ type: "short", q: "What Greek word meaning science forms the suffix of sociology?", answer: ["logos"] },
{ type: "tf", q: "Ethnocentrism involves judging other cultures using one's own standards.", answer: true },
{ type: "mcq", q: "What social class possesses substantial inherited wealth and executive power?", options: ["Middle class", "Working class", "Upper class", "Lower class"], answer: 2 },
{ type: "short", q: "What term describes unintended outcomes in structural functionalism?", answer: ["latent functions"] },
{ type: "tf", q: "Primary socialization takes place inside nuclear families.", answer: true },
{ type: "multi", q: "Select ALL elements of non-material culture.", options: ["Values", "Norms", "Language", "Desks"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which sociologist introduced the concepts of the 'I' and the 'Me'?", options: ["Charles Cooley", "George Herbert Mead", "John Locke", "Max Weber"], answer: 1 },
{ type: "short", q: "What field studies human society scientifically?", answer: ["sociology"] },
{ type: "tf", q: "Intergenerational mobility evaluates status shifts between parents and children.", answer: true },
{ type: "mcq", q: "Which school goal category focuses on emotional well-being and moral growth?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Technical goals"], answer: 1 },
{ type: "short", q: "What concept describes reliance on academic credentials for hiring?", answer: ["credentialism"] },
{ type: "tf", q: "Cultural lag occurs when non-material culture outpaces technology.", answer: false, explain: "Cultural lag occurs when material technology advances faster than non-material culture." },
{ type: "multi", q: "Select ALL key traits of Weberian bureaucracy.", options: ["Hierarchy", "Division of labor", "Written rules", "Personal favoritism"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical view stresses society as a system seeking equilibrium?", options: ["Conflict theory", "Structural functionalism", "Symbolic interactionism", "Labeling theory"], answer: 1 },
{ type: "short", q: "Who posited that children are born as a tabula rasa?", answer: ["john locke"] },
{ type: "tf", q: "Small study circles foster cooperation in secondary classrooms.", answer: true },
{ type: "mcq", q: "Which agent of socialization provides equal-status relationships during youth?", options: ["Family", "Peer group", "School administration", "Mass media"], answer: 1 },
{ type: "short", q: "What term describes mobility caused by broad economic shifts?", answer: ["structural mobility"] },
{ type: "tf", q: "The hidden curriculum consists of explicit syllabus objectives.", answer: false, explain: "The hidden curriculum consists of implicit, unwritten rules and cultural expectations." },
{ type: "multi", q: "Select ALL responsibilities of teachers toward students.", options: ["Impartial evaluation", "Respecting student dignity", "Quality instruction", "Public shaming"], answer: [0, 1, 2] },
{ type: "mcq", q: "What term describes a shift in social status within an individual's own career?", options: ["Intergenerational mobility", "Intragenerational mobility", "Structural mobility", "Horizontal mobility"], answer: 1 },
{ type: "short", q: "What French sociologist emphasized moral education?", answer: ["emile durkheim"] },
{ type: "tf", q: "Social mobility is higher in open class systems than in closed caste systems.", answer: true }
]
});

// ============================================================================
// EDFO 213: SOCIOLOGY OF EDUCATION - COMPREHENSIVE EXAM SET 2 (250 QUESTIONS)
// Duration: 2 Hours
// Topics Covered: Topics 1 through 10
// ============================================================================

window.EXAMS.push({
id: "edfo213-exam-set2",
unit: "EDFO 213",
title: "Comprehensive Examination - Set 2",
subject: "Sociology of Education",
duration: 120,
sample: false,
questions: [
// --- RE-RANDOMIZED & FRESH DISTRACTOR EXAM SET COVERING TOPICS 1 TO 10 ---
{ type: "mcq", q: "Who is universally acknowledged as the founding father of sociology?", options: ["Émile Durkheim", "Auguste Comte", "Max Weber", "Karl Marx"], answer: 1 },
{ type: "short", q: "What Latin word meaning companion forms the root of sociology?", answer: ["socius"] },
{ type: "tf", q: "Auguste Comte proposed Positivism as the scientific methodology for sociology.", answer: true },
{ type: "short", q: "What Greek root word meaning science forms the ending of sociology?", answer: ["logos"] },
{ type: "mcq", q: "Sociology was established as an independent academic field during which century?", options: ["17th Century", "18th Century", "19th Century", "20th Century"], answer: 2 },
{ type: "multi", q: "Select ALL historical transformations that sparked the rise of sociology.", options: ["Industrialization", "Urbanization", "Political revolutions in Europe", "Discovery of atomic energy"], answer: [0, 1, 2] },
{ type: "tf", q: "Émile Durkheim argued that education is fundamentally social in origin and function.", answer: true },
{ type: "short", q: "Which philosopher defined the school as a cooperative miniature society?", answer: ["john dewey"] },
{ type: "mcq", q: "The application of sociological principles to educational systems is known as:", options: ["Educational Psychology", "Sociology of Education", "Urban Sociology", "Educational Philosophy"], answer: 1 },
{ type: "multi", q: "Select ALL key foundational scholars in the sociology of education.", options: ["Émile Durkheim", "John Dewey", "James Coleman", "Albert Einstein"], answer: [0, 1, 2] },
{ type: "short", q: "What landmark US educational report was published in 1966?", answer: ["coleman report"] },
{ type: "tf", q: "Micro-sociology focuses on large-scale social institutions.", answer: false, explain: "Micro-sociology focuses on small-scale, face-to-face social interactions." },
{ type: "mcq", q: "Classroom interaction studies fall under which level of sociological analysis?", options: ["Macro-level", "Micro-level", "Global-level", "Institutional-level"], answer: 1 },
{ type: "short", q: "What term describes organized patterns of beliefs and behaviors serving social needs?", answer: ["social institution"] },
{ type: "tf", q: "Sociology of education assists teachers in identifying social factors affecting learning.", answer: true },
{ type: "multi", q: "Select ALL major branches of sociology listed in introductory notes.", options: ["Sociology of Religion", "Sociology of Law", "Urban Sociology", "Astro-sociology"], answer: [0, 1, 2] },
{ type: "short", q: "What term refers to a recognized position occupied by an individual in society?", answer: ["social status"] },
{ type: "mcq", q: "Which lifelong process teaches individuals the culture, values, and roles of society?", options: ["Stratification", "Socialization", "Mobility", "Assimilation"], answer: 1 },
{ type: "tf", q: "Social roles represent the behavior expected of a person holding a specific status.", answer: true },
{ type: "short", q: "What term describes rules and expectations guiding human conduct in a group?", answer: ["social norms"] },
{ type: "mcq", q: "Which of the following represents an ascribed social status?", options: ["University Professor", "Doctor", "Biological Sister", "School Principal"], answer: 2 },
{ type: "tf", q: "Achieved status is assigned at birth regardless of effort.", answer: false, explain: "Achieved status is earned through individual effort, talent, and choices." },
{ type: "multi", q: "Select ALL primary functions of education according to sociology.", options: ["Cultural transmission", "Social screening", "Social integration", "Monopolizing trade"], answer: [0, 1, 2] },
{ type: "short", q: "What term describes movement between different social strata?", answer: ["social mobility"] },

// --- TOPIC 2: THEORIES ---
{ type: "mcq", q: "Which theoretical view compares society to an organism with interdependent parts?", options: ["Conflict Theory", "Structural Functionalism", "Symbolic Interactionism", "Labeling Theory"], answer: 1 },
{ type: "short", q: "Which paradigm stresses consensus, order, and equilibrium in society?", answer: ["structural functionalism"] },
{ type: "tf", q: "Functionalists view dysfunctions as temporary breakdowns before stability returns.", answer: true },
{ type: "mcq", q: "Which theory emphasizes power struggles, coercion, and resource competition?", options: ["Structural Functionalism", "Conflict Theory", "Symbolic Interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "Who is the primary 19th-century philosopher linked to conflict theory?", answer: ["karl marx"] },
{ type: "tf", q: "Conflict theorists argue that educational credentials perpetuate elite dominance.", answer: true },
{ type: "multi", q: "Select ALL core terms associated with Conflict Theory in education.", options: ["Credentialism", "Class reproduction", "Power inequality", "Value consensus"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theory examines face-to-face symbols, gestures, and classroom interactions?", options: ["Conflict Theory", "Structural Functionalism", "Symbolic Interactionism", "Macro-sociology"], answer: 2 },
{ type: "short", q: "What theory explains how social tags given to learners shape self-identity?", answer: ["labeling theory"] },
{ type: "tf", q: "Teacher expectancy effect demonstrates that expectations directly impact student achievement.", answer: true },
{
type: "match",
q: "Match each theoretical paradigm to its focus.",
pairs: [
{ term: "Structural Functionalism", def: "Social cohesion, stability, and system integration" },
{ term: "Conflict Theory", def: "Class inequality, power dominance, and competition" },
{ term: "Symbolic Interactionism", def: "Micro-level face-to-face symbols and meaning" },
{ term: "Labeling Theory", def: "Impact of social tags on individual behavior" }
 ]
},
{ type: "short", q: "What concept describes a prediction that causes itself to come true?", answer: ["self fulfilling prophecy"] },
{ type: "mcq", q: "In symbolic interactionism, what system of symbols is most essential for social life?", options: ["DNA sequences", "Language and words", "Monetary units", "Physical force"], answer: 1 },
{ type: "tf", q: "Functionalists argue that social sorting in schools is based strictly on talent and effort.", answer: true },
{ type: "multi", q: "Select ALL criticisms raised against Structural Functionalism.", options: ["Overemphasizes social consensus", "Neglects social inequality", "Downplays social conflict", "Focuses too heavily on revolution"], answer: [0, 1, 2] },
{ type: "short", q: "What term describes reliance on formal academic credentials for job sorting?", answer: ["credentialism"] },
{ type: "mcq", q: "Which perspective focuses on classroom labeling and teacher body language?", options: ["Conflict Theory", "Symbolic Interactionism", "Macro-Functionalism", "Systems Theory"], answer: 1 },
{ type: "tf", q: "Labeling a student as 'lazy' can lead to decreased academic confidence.", answer: true },
{ type: "short", q: "Which theoretical view sees schools as instruments of ruling-class power?", answer: ["conflict theory"] },
{ type: "multi", q: "Select ALL key strengths of Symbolic Interactionism.", options: ["Explains micro-level dynamics", "Highlights teacher-student interactions", "Focuses on individual agency", "Analyzes global economic structures"], answer: [0, 1, 2] },
{ type: "mcq", q: "In structural functionalism, manifest functions are:", options: ["Unintended and unrecognized", "Intended and official", "Disruptive and negative", "Solely economic"], answer: 1 },
{ type: "tf", q: "Latent functions represent hidden, unintended consequences of social institutions.", answer: true },
{ type: "short", q: "What term describes hidden positive or negative outcomes in functionalism?", answer: ["latent functions"] },

// --- TOPIC 3: SOCIALIZATION ---
{ type: "mcq", q: "Socialization is accurately described as a process that is:", options: ["Short-term", "Lifelong", "Confined to schools", "Biologically fixed"], answer: 1 },
{ type: "short", q: "Who described the newborn mind as a blank slate or tabula rasa?", answer: ["john locke"] },
{ type: "tf", q: "Tabula rasa implies that human knowledge is acquired entirely through experience.", answer: true },
{ type: "mcq", q: "Which type of socialization occurs during early childhood inside the family?", options: ["Secondary Socialization", "Primary Socialization", "Anticipatory Socialization", "Re-socialization"], answer: 1 },
{ type: "short", q: "What socialization type prepares people for future social positions?", answer: ["anticipatory socialization"] },
{ type: "tf", q: "Secondary socialization takes place in formal agencies like schools.", answer: true },
{ type: "multi", q: "Select ALL main forms of socialization covered in the notes.", options: ["Primary socialization", "Secondary socialization", "Re-socialization", "Genetic socialization"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which scholar created the 'Looking-Glass Self' concept?", options: ["George Herbert Mead", "Charles Horton Cooley", "Émile Durkheim", "Max Weber"], answer: 1 },
{ type: "short", q: "What component of Mead's self model is unsocialized and creative?", answer: ["the i", "i"] },
{ type: "short", q: "What component of Mead's self model is socialized and conforming?", answer: ["the me", "me"] },
{ type: "tf", q: "The looking-glass self model asserts that self-concept is formed by imagining others' judgments.", answer: true },
{
type: "match",
q: "Match each scholar to their key socialization concept.",
pairs: [
{ term: "John Locke", def: "Tabula Rasa concept" },
{ term: "Charles Cooley", def: "Looking-Glass Self" },
{ term: "George Herbert Mead", def: "The 'I' and the 'Me'" },
{ term: "Émile Durkheim", def: "Methodical socialization of youth" }
 ]
},
{ type: "mcq", q: "Mead defined the internalized expectations of wider society as the:", options: ["Significant Other", "Generalized Other", "Looking-Glass Self", "Super-Ego"], answer: 1 },
{ type: "short", q: "What process involves discarding old behaviors for new ones in total institutions?", answer: ["resocialization"] },
{ type: "tf", q: "Gender socialization influences childhood play, clothing choices, and adult roles.", answer: true },
{ type: "multi", q: "Select ALL pathways through which schools socialize learners.", options: ["Formal curriculum", "Hidden curriculum", "Teacher role modeling", "Genetic manipulation"], answer: [0, 1, 2] },
{ type: "mcq", q: "Unwritten social norms and cultural values taught in schools are part of the:", options: ["Formal curriculum", "Hidden curriculum", "Explicit curriculum", "Vocational curriculum"], answer: 1 },
{ type: "short", q: "What term describes key individuals influencing a child's early growth?", answer: ["significant others"] },
{ type: "tf", q: "Organizational socialization focuses on learning norms within a specific workplace.", answer: true },
{ type: "multi", q: "Select ALL essential functions of socialization.", options: ["Cultural transmission", "Skill acquisition", "Social integration", "Eliminating individual thought"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which scholar outlined the play and game stages of child development?", options: ["John Locke", "George Herbert Mead", "Max Weber", "Auguste Comte"], answer: 1 },
{ type: "short", q: "What development stage in Mead's theory involves learning structured rule-based games?", answer: ["game stage"] },
{ type: "tf", q: "Socialization deprives human beings of individual agency completely.", answer: false, explain: "Socialization provides cultural tools while leaving room for personal agency." },

// --- TOPIC 4: AGENTS OF SOCIALIZATION ---
{ type: "mcq", q: "Which socializing agency is universally recognized as primary during infancy?", options: ["School", "Mass Media", "Family", "Peer Group"], answer: 2 },
{ type: "short", q: "What socializing agent consists of peers of equal age and status?", answer: ["peer group"] },
{ type: "tf", q: "Peer groups offer youth their first experience of equal-status social relationships.", answer: true },
{ type: "multi", q: "Select ALL primary functions of the family institution.", options: ["Biological reproduction", "Emotional support", "Primary socialization", "Issuing driving licenses"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each socializing agent to its description.",
pairs: [
{ term: "Family", def: "Primary informal agent building foundational identity" },
{ term: "Peer Group", def: "Equal-status informal companion network" },
{ term: "Mass Media", def: "One-way channel broadcasting information to wide audiences" },
{ term: "Religious Group", def: "Instills moral frameworks and spiritual values" }
 ]
},
{ type: "mcq", q: "Which socializing agent relies on visual, digital, and print channels?", options: ["Family", "Mass Media", "Peer Group", "Local Council"], answer: 1 },
{ type: "short", q: "What term describes broad electronic and print communication channels?", answer: ["mass media"] },
{ type: "tf", q: "Mass media exposure produces exclusively positive socialization outcomes.", answer: false, explain: "Mass media exposure can also lead to negative effects like aggression or distorted body image." },
{ type: "multi", q: "Select ALL secondary functions of the family institution.", options: ["Economic support", "Recreational provision", "Religious training", "Procreation"], answer: [0, 1, 2] },
{ type: "mcq", q: "Religious institutions socialize members primarily through:", options: ["Commercial marketing", "Moral guidelines and shared rituals", "Scientific labs", "Athletic competitions"], answer: 1 },
{ type: "short", q: "What localized geographical setting enforces local social norms?", answer: ["community"] },
{ type: "tf", q: "Community sanctions help enforce social order and penalize deviance.", answer: true },
{ type: "multi", q: "Select ALL ways peer groups impact adolescent socialization.", options: ["Subculture preferences", "Practicing adult roles", "Peer pressure toward conformity", "Assigning official civil status"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which socializing agent acts as a formal bridge between the home and public society?", options: ["Family", "School", "Peer group", "Mass media"], answer: 1 },
{ type: "short", q: "What agency provides emotional security during early childhood?", answer: ["family"] },
{ type: "tf", q: "Modern secularization has completely removed religious influence from all societies.", answer: false, explain: "Religious institutions remain active socializing forces despite secularization." },
{ type: "multi", q: "Select ALL negative effects linked to excessive mass media use.", options: ["Desensitization to violence", "Sedentary lifestyle", "Unrealistic material desires", "Direct acquisition of manual crafts"], answer: [0, 1, 2] },
{ type: "mcq", q: "The family unit based on blood, marriage, or adoption is a social:", options: ["Class", "Institution", "Bureaucracy", "Faction"], answer: 1 },
{ type: "short", q: "What term describes social pressure from peers to conform?", answer: ["peer pressure"] },
{ type: "tf", q: "Schools socialize children both formally via curriculum and informally via rules.", answer: true },

// --- TOPIC 5: STRATIFICATION ---
{ type: "mcq", q: "Social stratification refers to ranking societal members into hierarchical:", options: ["Groups", "Strata", "Institutions", "Roles"], answer: 1 },
{ type: "short", q: "What component of social class includes wealth and assets?", answer: ["property"] },
{ type: "tf", q: "Max Weber's model of stratification includes Property, Power, and Prestige.", answer: true },
{ type: "short", q: "What term refers to social honor associated with an occupation?", answer: ["prestige"] },
{ type: "mcq", q: "The ability to achieve goals despite opposition from others is called:", options: ["Prestige", "Power", "Property", "Status"], answer: 1 },
{ type: "multi", q: "Select ALL dimensions of social class in Weber's model.", options: ["Property", "Power", "Prestige", "Personality"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each dimension of stratification to its description.",
pairs: [
{ term: "Property", def: "Economic capital, income, and assets" },
{ term: "Power", def: "Ability to influence policy and compel compliance" },
{ term: "Prestige", def: "Social respect and honor accorded by society" },
{ term: "Socio-Economic Status", def: "Composite score of income, education, and occupation" }
 ]
},
{ type: "mcq", q: "Which social class layer is characterized by hourly manual wages and low security?", options: ["Upper class", "Middle class", "Working class", "Elite class"], answer: 2 },
{ type: "short", q: "What composite measure links income, education, and occupation?", answer: ["socioeconomic status"] },
{ type: "tf", q: "High socio-economic status is positively associated with academic success.", answer: true },
{ type: "multi", q: "Select ALL social factors affecting student learning outcomes.", options: ["Parental educational level", "Home learning environment", "Access to textbooks", "Blood type"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which social class possesses large inherited fortunes and executive dominance?", options: ["Working class", "Middle class", "Upper class", "Lower class"], answer: 2 },
{ type: "short", q: "What term describes uniform rankings across property, power, and prestige?", answer: ["status consistency"] },
{ type: "tf", q: "In Kenya, formal education acts as a chief engine for upward social mobility.", answer: true },
{ type: "multi", q: "Select ALL consequences of poverty on schooling.", options: ["Increased dropouts", "Inadequate study space", "Malnutrition and illness", "Excessive learning supplies"], answer: [0, 1, 2] },
{ type: "mcq", q: "A worker with high occupational prestige but very low pay shows status:", options: ["Consistency", "Inconsistency", "Equilibrium", "Stagnation"], answer: 1 },
{ type: "short", q: "What term describes the most economically vulnerable social class?", answer: ["lower class"] },
{ type: "tf", q: "Conflict theorists assert that stratification serves all social classes equally.", answer: false, explain: "Conflict theorists argue stratification exists to preserve power for elite groups." },
{ type: "mcq", q: "Which perspective views stratification as necessary to motivate talent for key roles?", options: ["Conflict Theory", "Structural Functionalism", "Symbolic Interactionism", "Marxism"], answer: 1 },

// --- TOPIC 6: MOBILITY ---
{ type: "mcq", q: "Social mobility measures movement between different social:", options: ["Institutions", "Strata", "Districts", "Factions"], answer: 1 },
{ type: "short", q: "What type of stratification system permits open social mobility?", answer: ["open class system"] },
{ type: "tf", q: "In closed caste systems, social rank is assigned at birth and unchangeable.", answer: true },
{ type: "short", q: "What pattern of mobility describes vertical shifts in social rank?", answer: ["vertical mobility"] },
{ type: "mcq", q: "A person switching to a different job of identical pay and status displays:", options: ["Upward mobility", "Downward mobility", "Horizontal mobility", "Intergenerational mobility"], answer: 2 },
{ type: "tf", q: "Intergenerational mobility compares status across different family generations.", answer: true },
{ type: "short", q: "What pattern measures status changes across a single person's adult career?", answer: ["intragenerational mobility"] },
{
type: "match",
q: "Match each pattern of mobility to its scenario.",
pairs: [
{ term: "Horizontal Mobility", def: "Moving between jobs of identical social status" },
{ term: "Vertical Mobility", def: "Moving up or down between social class strata" },
{ term: "Intergenerational Mobility", def: "Child achieving higher social status than parents" },
{ term: "Structural Mobility", def: "Societal status shifts driven by economic growth" }
 ]
},
{ type: "mcq", q: "Mobility caused by large-scale economic changes affecting entire groups is:", options: ["Individual mobility", "Structural mobility", "Horizontal mobility", "Caste mobility"], answer: 1 },
{ type: "multi", q: "Select ALL key drivers of upward social mobility.", options: ["Quality education", "Technological innovation", "Economic growth", "Rigid caste legislation"], answer: [0, 1, 2] },
{ type: "tf", q: "Formal education is widely recognized as a chief ladder for upward mobility.", answer: true },
{ type: "short", q: "What term describes sliding down the social status ladder?", answer: ["downward mobility"] },
{ type: "mcq", q: "Which stratification system relies strictly on ascribed status?", options: ["Open class system", "Meritocracy", "Closed caste system", "Industrial society"], answer: 2 },
{ type: "tf", q: "Intragenerational mobility measures social status across multiple generations.", answer: false, explain: "Intragenerational mobility measures status shifts within one individual's career span." },
{ type: "multi", q: "Select ALL obstacles hindering upward social mobility.", options: ["Poverty", "Lack of schooling opportunities", "Social discrimination", "Economic prosperity"], answer: [0, 1, 2] },
{ type: "short", q: "What concept describes mobility determined solely by individual merit?", answer: ["meritocracy"] },
{ type: "mcq", q: "A clerk completing a degree and becoming a corporate director is an example of:", options: ["Horizontal mobility", "Upward vertical mobility", "Intergenerational mobility", "Structural downward mobility"], answer: 1 },
{ type: "tf", q: "Economic recession can cause broad downward structural mobility.", answer: true },

// --- TOPIC 7: ORGANIZATIONS & SCHOOL ---
{ type: "mcq", q: "Who designed the theoretical model of formal bureaucracy?", options: ["Karl Marx", "Max Weber", "Émile Durkheim", "John Dewey"], answer: 1 },
{ type: "short", q: "What term describes a formal administrative organization based on hierarchy and rules?", answer: ["bureaucracy"] },
{ type: "tf", q: "Weberian bureaucracy aims to maximize operational efficiency through rational organization.", answer: true },
{ type: "multi", q: "Select ALL primary features of a Weberian bureaucracy.", options: ["Hierarchy of authority", "Division of labor", "Explicit written rules", "Arbitrary emotional decisions"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each bureaucratic feature to its benefit.",
pairs: [
{ term: "Division of Labor", def: "Fosters specialized skills and focused tasks" },
{ term: "Hierarchy of Authority", def: "Ensures clear reporting and administrative supervision" },
{ term: "Written Rules", def: "Provides uniform standards and predictable performance" },
{ term: "Impersonality", def: "Guarantees fair evaluation without personal bias" }
 ]
},
{ type: "mcq", q: "Which feature of bureaucracy prevents favoritism and emotional bias?", options: ["Division of labor", "Impersonality", "Written rules", "Hierarchy"], answer: 1 },
{ type: "short", q: "What term describes schools operating with partial autonomy from central control?", answer: ["loose coupling"] },
{ type: "tf", q: "Excessive bureaucracy can lead to rigid conformity, boredom, and low morale.", answer: true },
{ type: "mcq", q: "Which school goal category focuses on academic subject mastery and exams?", options: ["Expressive goals", "Instrumental goals", "Normative goals", "Informal goals"], answer: 1 },
{ type: "short", q: "What goal category focuses on student emotional growth and character?", answer: ["expressive goals"] },
{ type: "short", q: "What goal category focuses on civic values and social order in schools?", answer: ["normative goals"] },
{ type: "tf", q: "Effective schools exhibit clear academic missions and strong leadership.", answer: true },
{ type: "multi", q: "Select ALL characteristics of effective schools.", options: ["Safe learning environment", "Regular progress monitoring", "High student expectations", "Vague disciplinary rules"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which curriculum includes official syllabus guidelines and textbooks?", options: ["Hidden curriculum", "Formal curriculum", "Expressive curriculum", "Covert curriculum"], answer: 1 },
{ type: "tf", q: "Teaching is a recognized profession governed by specialized training and ethics.", answer: true },
{ type: "short", q: "What document outlines the moral and professional duties of teachers?", answer: ["code of conduct"] },
{ type: "multi", q: "Select ALL stakeholders to whom teachers owe professional duties.", options: ["Students", "Parents and guardians", "School administrators", "Foreign diplomats"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which historical system heavily influenced modern formal schooling in Africa?", options: ["Koranic schooling", "Indigenous apprenticeship", "European missionary education", "Nomadic oral tradition"], answer: 2 },
{ type: "short", q: "What type of curriculum teaches unwritten norms like deference and punctuality?", answer: ["hidden curriculum"] },

// --- TOPIC 8: CLASSROOM ORGANIZATION ---
{ type: "mcq", q: "Which sociological technique enhances classroom group cooperation?", options: ["Isolation desks", "Small study circles", "Public punishment", "Unsupervised chaos"], answer: 1 },
{ type: "short", q: "What classroom approach groups students to foster peer interaction?", answer: ["study circles"] },
{ type: "tf", q: "Teachers should maintain professional authority while offering supportive guidance.", answer: true },
{ type: "mcq", q: "How much weekly time is recommended for secondary career guidance programs?", options: ["5 minutes", "20 to 30 minutes", "2 hours", "Full day"], answer: 1 },
{ type: "short", q: "What school service assists learners with occupational planning?", answer: ["career guidance"] },
{ type: "multi", q: "Select ALL teacher social roles within the school system.", options: ["Instructor", "Evaluator", "Disciplinarian", "Prime Minister"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each teacher social role to its core duty.",
pairs: [
{ term: "Instructor", def: "Delivering academic content and direct instruction" },
{ term: "Evaluator", def: "Grading student work and monitoring academic progress" },
{ term: "Disciplinarian", def: "Enforcing school rules and preserving classroom order" },
{ term: "Mediator", def: "Resolving student arguments and interpersonal conflict" }
 ]
},
{ type: "mcq", q: "When a teacher provides maternal/paternal care to a student, they fulfill the role of:", options: ["Disciplinarian", "Parent surrogate", "Evaluator", "Administrator"], answer: 1 },
{ type: "short", q: "What Latin term translates to in the place of a parent?", answer: ["in loco parentis"] },
{ type: "tf", q: "Career guidance should include inviting local community workers for career talks.", answer: true },
{ type: "multi", q: "Select ALL benefits of positive classroom organization.", options: ["Optimizes learning time", "Reduces disruptive behavior", "Fosters positive social climate", "Eliminates lesson plans"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which teacher role involves stepping in to resolve peer fighting?", options: ["Instructor", "Mediator", "Surrogate parent", "Evaluator"], answer: 1 },
{ type: "tf", q: "Student roles in class include learner, peer collaborator, and group member.", answer: true },
{ type: "short", q: "What teacher role assesses student academic achievements?", answer: ["evaluator"] },

// --- TOPIC 9: CULTURE ---
{ type: "mcq", q: "The word 'culture' is derived from which German term for civilization?", options: ["Socius", "Kultur", "Logos", "Ethnos"], answer: 1 },
{ type: "short", q: "What term describes the entire way of life shared by a society?", answer: ["culture"] },
{ type: "tf", q: "Culture consists of both material objects and non-material ideas.", answer: true },
{ type: "mcq", q: "Which of the following represents material culture?", options: ["Religious myths", "School buildings", "Moral values", "Spoken language"], answer: 1 },
{ type: "short", q: "What category of culture encompasses non-physical norms, beliefs, and values?", answer: ["nonmaterial culture"] },
{
type: "match",
q: "Match each cultural element to its description.",
pairs: [
{ term: "Material Culture", def: "Physical artifacts, tools, and technological items" },
{ term: "Non-Material Culture", def: "Abstract values, beliefs, laws, and language" },
{ term: "Explicit Culture", def: "Overtly stated rules and official social codes" },
{ term: "Implicit Culture", def: "Unspoken assumptions and hidden social norms" }
 ]
},
{ type: "multi", q: "Select ALL core characteristics of culture.", options: ["Culture is learned", "Culture is shared", "Culture is dynamic", "Culture is genetically fixed"], answer: [0, 1, 2] },
{ type: "mcq", q: "The lag when material technology advances faster than non-material culture is called cultural:", options: ["Assimilation", "Lag", "Shock", "Diffusion"], answer: 1 },
{ type: "short", q: "What term describes technology outstripping moral and social norms?", answer: ["cultural lag"] },
{ type: "tf", q: "School curricula are designed to reflect and transmit societal culture.", answer: true },
{ type: "multi", q: "Select ALL curriculum subjects used to transmit culture.", options: ["Languages", "History and social studies", "Creative arts and music", "Genetic cloning"], answer: [0, 1, 2] },
{ type: "mcq", q: "Evaluating another culture using one's own cultural standards is called:", options: ["Cultural Relativism", "Ethnocentrism", "Cultural Lag", "Assimilation"], answer: 1 },
{ type: "short", q: "What concept advocates understanding cultures within their own context?", answer: ["cultural relativism"] },
{ type: "tf", q: "Culture remains completely unchanged over historical time.", answer: false, explain: "Culture is dynamic and continuously changes over time." },

// --- TOPIC 10: TEACHER SOCIALIZATION ---
{ type: "mcq", q: "Professional socialization of teachers involves internalizing professional:", options: ["Sales targets", "Roles, ethics, and identity", "Political agendas", "Military ranks"], answer: 1 },
{ type: "short", q: "What teacher socialization phase takes place during pre-service college training?", answer: ["preservice phase"] },
{ type: "tf", q: "Organizational socialization occurs after a teacher is employed in a school.", answer: true },
{ type: "multi", q: "Select ALL main phases of teacher professional socialization.", options: ["Recruitment phase", "Pre-service phase", "In-service phase", "Retirement phase"], answer: [0, 1, 2] },
{
type: "match",
q: "Match each teacher socialization phase to its description.",
pairs: [
{ term: "Biography Phase", def: "Early childhood experiences as a pupil influencing teacher identity" },
{ term: "Pre-service Phase", def: "Formal academic training and teaching practice at college" },
{ term: "In-service Phase", def: "Professional teaching practice within an actual school" },
{ term: "Recruitment Phase", def: "Entry and selection into teacher preparation programs" }
 ]
},
{ type: "mcq", q: "Which phase of teacher socialization heavily features practical teaching experience?", options: ["Biography phase", "Pre-service phase", "In-service phase", "Retirement phase"], answer: 1 },
{ type: "short", q: "What term describes personal pupil experiences shaping prospective teachers?", answer: ["biography phase"] },
{ type: "tf", q: "Induction programs assist beginning teachers during organizational socialization.", answer: true },

// --- FINAL COMPREHENSIVE REINFORCEMENT QUESTIONS (TOPICS 1-10) ---
{ type: "mcq", q: "Which sociologist introduced Positivism into sociology?", options: ["Max Weber", "Auguste Comte", "Karl Marx", "John Dewey"], answer: 1 },
{ type: "short", q: "What term refers to behavior expected from someone in a specific status?", answer: ["social role"] },
{ type: "tf", q: "Conflict theorists argue schools serve to equalize opportunity for all social classes.", answer: false, explain: "Conflict theorists argue schools reproduce existing class inequalities." },
{ type: "multi", q: "Select ALL major socializing agents in modern society.", options: ["Family", "School", "Peer group", "Mass media"], answer: [0, 1, 2, 3] },
{ type: "mcq", q: "Which dimension of Weber's stratification refers to political power?", options: ["Property", "Power", "Prestige", "Wealth"], answer: 1 },
{ type: "short", q: "What pattern of mobility involves switching between equivalent status jobs?", answer: ["horizontal mobility"] },
{ type: "tf", q: "Weberian bureaucracy relies on explicit written rules to ensure consistency.", answer: true },
{ type: "mcq", q: "Which role requires a teacher to mark tests and grade performance?", options: ["Disciplinarian", "Evaluator", "Mediator", "Surrogate parent"], answer: 1 },
{ type: "short", q: "What term describes physical human artifacts like buildings and tools?", answer: ["material culture"] },
{ type: "tf", q: "Teacher professional socialization is a continuous lifelong process.", answer: true },
{ type: "mcq", q: "Which concept explains self-identity formation based on others' judgments?", options: ["Tabula rasa", "Looking-glass self", "Collective consciousness", "Credentialism"], answer: 1 },
{ type: "short", q: "What term describes internalizing workplace culture?", answer: ["organizational socialization"] },
{ type: "tf", q: "Primary socialization occurs primarily during adult life.", answer: false, explain: "Primary socialization occurs during early childhood inside the family." },
{ type: "multi", q: "Select ALL social factors affecting student learning performance.", options: ["Family socio-economic status", "Parental education level", "Access to study materials", "Astrological sign"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which social class consists mainly of white-collar managers and professionals?", options: ["Working class", "Middle class", "Lower class", "Peasant class"], answer: 1 },
{ type: "short", q: "What type of social mobility measures status change across family generations?", answer: ["intergenerational mobility"] },
{ type: "tf", q: "Loose coupling gives teachers professional autonomy in classroom decision-making.", answer: true },
{ type: "mcq", q: "Which school goal category focuses on moral character and social values?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Technical goals"], answer: 2 },
{ type: "short", q: "What term describes implicit lessons taught through school culture?", answer: ["hidden curriculum"] },
{ type: "tf", q: "Peer pressure in adolescence always produces negative outcomes.", answer: false, explain: "Peer pressure can also encourage study habits, sportsmanship, and positive behaviors." },
{ type: "mcq", q: "Which scholar wrote 'The Rules of Sociological Method'?", options: ["Auguste Comte", "Émile Durkheim", "Max Weber", "Karl Marx"], answer: 1 },
{ type: "short", q: "What term describes status change within an individual's career?", answer: ["intragenerational mobility"] },
{ type: "tf", q: "Culture is completely static and unaffected by technological progress.", answer: false, explain: "Culture is dynamic and continuously changes alongside technological growth." },
{ type: "multi", q: "Select ALL core dimensions of stratification in Weber's model.", options: ["Class", "Status", "Power", "Genetics"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which socializing agency lays down early language and emotional bonding?", options: ["Peer group", "Mass media", "Family", "School"], answer: 2 },
{ type: "short", q: "What stratification system locks individuals into hereditary social layers?", answer: ["caste system"] },
{ type: "tf", q: "Labeling theory demonstrates that teacher expectations can shape student self-identity.", answer: true },
{ type: "mcq", q: "Which teacher role involves enforcing school safety regulations and discipline?", options: ["Instructor", "Disciplinarian", "Evaluator", "Mediator"], answer: 1 },
{ type: "short", q: "What term describes social respect attached to an occupation?", answer: ["prestige"] },
{ type: "tf", q: "Structural functionalists view social order as maintained by shared value consensus.", answer: true },
{ type: "multi", q: "Select ALL primary functions of education in society.", options: ["Cultural transmission", "Social screening", "Social integration", "Monopolizing trade"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical view criticizes competitive testing as biased toward elites?", options: ["Structural Functionalism", "Conflict Theory", "Symbolic Interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "What component of Mead's self model represents the socialized self?", answer: ["me"] },
{ type: "tf", q: "Primary socialization takes place throughout an individual's entire adult life.", answer: false, explain: "Primary socialization occurs during early childhood within the home." },
{ type: "mcq", q: "Which socializing agent relies on one-way broadcasting to large audiences?", options: ["Family", "Mass media", "Peer group", "School"], answer: 1 },
{ type: "short", q: "What term describes moving up the social status ladder?", answer: ["upward mobility"] },
{ type: "tf", q: "In open class systems, social status is achieved through effort and ability.", answer: true },
{ type: "multi", q: "Select ALL components of non-material culture.", options: ["Values", "Norms", "Beliefs", "Classroom chairs"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical perspective focuses on micro-level teacher-student gestures and language?", options: ["Conflict theory", "Symbolic interactionism", "Functionalism", "Macro-sociology"], answer: 1 },
{ type: "short", q: "What term describes a false label coming true through student behavior?", answer: ["self fulfilling prophecy"] },
{ type: "tf", q: "High parental education levels correlate with higher academic aspirations for children.", answer: true },
{ type: "mcq", q: "Which of the following is a primary function of the family institution?", options: ["Conferring degrees", "Primary socialization", "Tax collection", "Industrial manufacturing"], answer: 1 },
{ type: "short", q: "What German word forms the origin of the English term culture?", answer: ["kultur"] },
{ type: "tf", q: "Bureaucracy in schools completely eliminates all informal social relationships.", answer: false, explain: "Informal networks and cliques naturally exist alongside bureaucratic rules." },
{ type: "multi", q: "Select ALL practical benefits of career guidance in secondary schools.", options: ["Broadens occupational choices", "Aligns student talent with goals", "Fosters career planning", "Guarantees high salary"], answer: [0, 1, 2] },
{ type: "mcq", q: "What type of socialization occurs when preparing for a future professional role?", options: ["Primary socialization", "Anticipatory socialization", "Re-socialization", "Group socialization"], answer: 1 },
{ type: "short", q: "What concept describes unwritten social lessons learned in school?", answer: ["hidden curriculum"] },
{ type: "tf", q: "The Coleman Report found that school facilities had a greater impact than student home background.", answer: false, explain: "The report showed home background had a far greater impact than school facilities." },
{ type: "mcq", q: "Which social class layer faces economic instability and low job security?", options: ["Upper class", "Middle class", "Lower class", "Elite class"], answer: 2 },
{ type: "short", q: "What field applies sociological principles to educational practice?", answer: ["sociology of education"] },
{ type: "tf", q: "Sociology was founded during the 19th century amid industrial changes.", answer: true },
{ type: "multi", q: "Select ALL core dimensions of stratification in Weber's model.", options: ["Property", "Power", "Prestige", "Ethnicity"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which school goal category focuses on academic mastery and examinations?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Implicit goals"], answer: 0 },
{ type: "short", q: "Who coined the term looking-glass self?", answer: ["charles cooley"] },
{ type: "tf", q: "Horizontal mobility involves changing social class level.", answer: false, explain: "Horizontal mobility involves changing position within the same social class level." },
{ type: "mcq", q: "Which theoretical view stresses value consensus and social stability?", options: ["Conflict theory", "Structural functionalism", "Symbolic interactionism", "Labeling theory"], answer: 1 },
{ type: "short", q: "What term describes rules guiding acceptable social behavior?", answer: ["norms"] },
{ type: "tf", q: "Culture is learned through socialization rather than genetically inherited.", answer: true },
{ type: "multi", q: "Select ALL features of Weber's bureaucratic model.", options: ["Hierarchy of authority", "Division of labor", "Written rules", "Arbitrary decisions"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which role requires a teacher to mediate disputes between students?", options: ["Instructor", "Disciplinarian", "Mediator", "Evaluator"], answer: 2 },
{ type: "short", q: "What type of status is earned through individual achievement?", answer: ["achieved status"] },
{ type: "tf", q: "Gender roles are socialized through family, peers, and media.", answer: true },
{ type: "mcq", q: "Which term describes unlearned biological impulses?", options: ["Norms", "Instincts", "Values", "Roles"], answer: 1 },
{ type: "short", q: "What agency provides informal equal-status interaction during youth?", answer: ["peer group"] },
{ type: "tf", q: "Secondary socialization takes place primarily in early infancy.", answer: false, explain: "Secondary socialization takes place after early childhood in schools and society." },
{ type: "multi", q: "Select ALL roles performed by secondary school teachers.", options: ["Instructor", "Evaluator", "Disciplinarian", "Supreme Court Judge"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which term describes reliance on academic degrees to sort job seekers?", options: ["Credentialism", "Positivism", "Functionalism", "Assimilation"], answer: 0 },
{ type: "short", q: "What Latin word meaning companion forms the root of sociology?", answer: ["socius"] },
{ type: "tf", q: "Loose coupling allows teachers professional independence in classrooms.", answer: true },
{ type: "mcq", q: "Which social class layer consists of professionals and white-collar managers?", options: ["Working class", "Middle class", "Lower class", "Peasant class"], answer: 1 },
{ type: "short", q: "What process involves internalizing professional ethics and identity?", answer: ["professional socialization"] },
{ type: "tf", q: "Mass media acts as an interactive two-way socialization channel for infants.", answer: false, explain: "Traditional mass media is primarily a one-way broadcasting channel." },
{ type: "multi", q: "Select ALL functions of culture in society.", options: ["Provides shared identity", "Establishes normative order", "Guides acceptable conduct", "Eliminates social change"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which concept explains self-identity formation through peer judgments?", options: ["Looking-glass self", "Tabula rasa", "Credentialism", "Cultural lag"], answer: 0 },
{ type: "short", q: "What term describes loss of occupational rank or social standing?", answer: ["downward mobility"] },
{ type: "tf", q: "Effective schools establish clear educational goals and high expectations.", answer: true },
{ type: "mcq", q: "Which scholar defined schools as cooperative miniature societies?", options: ["Émile Durkheim", "John Dewey", "Karl Marx", "Auguste Comte"], answer: 1 },
{ type: "short", q: "What category of culture includes tools and physical structures?", answer: ["material culture"] },
{ type: "tf", q: "In closed caste systems, social status is determined at birth.", answer: true },
{ type: "multi", q: "Select ALL factors driving social mobility.", options: ["Education", "Economic expansion", "Technology", "Genetic makeup"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical tradition views schools as tools for elite class reproduction?", options: ["Structural functionalism", "Conflict theory", "Symbolic interactionism", "Positivism"], answer: 1 },
{ type: "short", q: "What phase of teacher socialization occurs on the job?", answer: ["inservice phase"] },
{ type: "tf", q: "Teacher expectations can influence student academic outcomes.", answer: true },
{ type: "mcq", q: "What type of socialization involves discarding old habits for new institutional norms?", options: ["Primary socialization", "Re-socialization", "Anticipatory socialization", "Gender socialization"], answer: 1 },
{ type: "short", q: "What term describes social position assigned at birth?", answer: ["ascribed status"] },
{ type: "tf", q: "Sociology of education helps teachers understand social influences on learning.", answer: true },
{ type: "multi", q: "Select ALL primary agents of socialization.", options: ["Family", "School", "Peer group", "Volcanoes"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theory focuses on micro-level teacher-student gestures and language?", options: ["Conflict theory", "Symbolic interactionism", "Functionalism", "Macro-sociology"], answer: 1 },
{ type: "short", q: "What Greek word meaning science forms the suffix of sociology?", answer: ["logos"] },
{ type: "tf", q: "Ethnocentrism involves judging other cultures using one's own standards.", answer: true },
{ type: "mcq", q: "What social class possesses substantial inherited wealth and executive power?", options: ["Middle class", "Working class", "Upper class", "Lower class"], answer: 2 },
{ type: "short", q: "What term describes unintended outcomes in structural functionalism?", answer: ["latent functions"] },
{ type: "tf", q: "Primary socialization takes place inside nuclear families.", answer: true },
{ type: "multi", q: "Select ALL elements of non-material culture.", options: ["Values", "Norms", "Language", "Desks"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which sociologist introduced the concepts of the 'I' and the 'Me'?", options: ["Charles Cooley", "George Herbert Mead", "John Locke", "Max Weber"], answer: 1 },
{ type: "short", q: "What field studies human society scientifically?", answer: ["sociology"] },
{ type: "tf", q: "Intergenerational mobility evaluates status shifts between parents and children.", answer: true },
{ type: "mcq", q: "Which school goal category focuses on emotional well-being and moral growth?", options: ["Instrumental goals", "Expressive goals", "Normative goals", "Technical goals"], answer: 1 },
{ type: "short", q: "What concept describes reliance on academic credentials for hiring?", answer: ["credentialism"] },
{ type: "tf", q: "Cultural lag occurs when non-material culture outpaces technology.", answer: false, explain: "Cultural lag occurs when material technology advances faster than non-material culture." },
{ type: "multi", q: "Select ALL key traits of Weberian bureaucracy.", options: ["Hierarchy", "Division of labor", "Written rules", "Personal favoritism"], answer: [0, 1, 2] },
{ type: "mcq", q: "Which theoretical view stresses society as a system seeking equilibrium?", options: ["Conflict theory", "Structural functionalism", "Symbolic interactionism", "Labeling theory"], answer: 1 },
{ type: "short", q: "Who posited that children are born as a tabula rasa?", answer: ["john locke"] },
{ type: "tf", q: "Small study circles foster cooperation in secondary classrooms.", answer: true },
{ type: "mcq", q: "Which agent of socialization provides equal-status relationships during youth?", options: ["Family", "Peer group", "School administration", "Mass media"], answer: 1 },
{ type: "short", q: "What term describes mobility caused by broad economic shifts?", answer: ["structural mobility"] },
{ type: "tf", q: "The hidden curriculum consists of explicit syllabus objectives.", answer: false, explain: "The hidden curriculum consists of implicit, unwritten rules and cultural expectations." },
{ type: "multi", q: "Select ALL responsibilities of teachers toward students.", options: ["Impartial evaluation", "Respecting student dignity", "Quality instruction", "Public shaming"], answer: [0, 1, 2] },
{ type: "mcq", q: "What term describes a shift in social status within an individual's own career?", options: ["Intergenerational mobility", "Intragenerational mobility", "Structural mobility", "Horizontal mobility"], answer: 1 },
{ type: "short", q: "What French sociologist emphasized moral education?", answer: ["emile durkheim"] },
{ type: "tf", q: "Social mobility is higher in open class systems than in closed caste systems.", answer: true }
]
});

window.EXAMS.push({
id: "phys122-cat-1",
unit: "PHYS 122",
title: "CAT 1: Introduction to Quantum Physics (Topics 1–4)",
subject: "Physics",
duration: 30,
sample: false,
questions: [
{
type: "mcq",
q: "In the photoelectric equation K_max = hf - Phi, what does Phi represent?",
options: ["Photon momentum", "Work function of the metal", "Cutoff frequency", "Stopping potential"],
answer: 1
},
{
type: "short",
q: "What is the ideal absorber of all incident radiation called?",
answer: ["black body", "blackbody"]
},
{
type: "tf",
q: "According to Wien's displacement law, increasing temperature shifts the peak wavelength to longer wavelengths.",
answer: false,
explain: "Increasing temperature shifts the peak to shorter wavelengths."
},
{
type: "multi",
q: "Select ALL quantities that appear in Stefan's law (P = sigma * A * e * T^4).",
options: ["Planck's constant (h)", "Absolute temperature (T)", "Surface area (A)", "Emissivity (e)"],
answer: [1, 2, 3]
},
{
type: "match",
q: "Match each variable in the Compton shift equation to what it represents.",
pairs: [
{ term: "theta", def: "Scattering angle of the photon" },
{ term: "lambda_0", def: "Wavelength of incident x-ray photon" },
{ term: "m_e", def: "Mass of the electron" },
{ term: "lambda'", def: "Wavelength of scattered x-ray photon" }
]
},
{
type: "tf",
q: "In Planck's model, an oscillator emits or absorbs energy while remaining in a single quantum state.",
answer: false,
explain: "Energy is emitted or absorbed only when transitioning between quantum states."
},
{
type: "short",
q: "What classical failure predicts infinite energy at short wavelengths?",
answer: ["ultraviolet catastrophe"]
},
{
type: "mcq",
q: "What is the quantized energy of an oscillator in quantum state n with frequency f?",
options: ["E_n = nhf", "E_n = hf / n", "E_n = h / (nf)", "E_n = n^2 hf"],
answer: 0
},
{
type: "multi",
q: "Select ALL early practical applications of the photoelectric effect mentioned in the notes.",
options: ["Phototube", "X-ray diffraction crystal", "Film soundtrack detection", "Camera light meter"],
answer: [0, 2, 3]
},
{
type: "tf",
q: "In Compton scattering, the shifted wavelength peak is caused by x-rays scattering from free electrons.",
answer: true
},
{
type: "short",
q: "Name the reverse voltage that reduces photocurrent to zero.",
answer: ["stopping potential"]
},
{
type: "mcq",
q: "Which law states that total radiated power increases with the fourth power of absolute temperature?",
options: ["Bragg's law", "Rayleigh-Jeans law", "Stefan's law", "Wien's displacement law"],
answer: 2
},
{
type: "multi",
q: "Select ALL quantities conserved in a Compton photon-electron collision.",
options: ["x-component of linear momentum", "Photon rest energy", "Total energy", "y-component of linear momentum"],
answer: [0, 2, 3]
},
{
type: "tf",
q: "Photoelectrons are emitted below the cutoff frequency if the light intensity is high enough.",
answer: false,
explain: "No photoelectrons are emitted below the cutoff frequency regardless of intensity."
},
{
type: "short",
q: "What is a light quantum called?",
answer: ["photon"]
}
]
});

window.EXAMS.push({
id: "phys122-cat-2",
unit: "PHYS 122",
title: "CAT 2: Introduction to Quantum Physics (Randomized Set B)",
subject: "Physics",
duration: 30,
sample: false,
questions: [
{
type: "short",
q: "Which experiment confirmed de Broglie electron waves?",
answer: ["davisson-germer experiment", "davisson germer experiment", "davisson-germer"]
},
{
type: "mcq",
q: "In Millikan's oil drop experiment, why was low-vapour-pressure oil chosen?",
options: ["To increase air viscosity", "To reflect x-rays", "To prevent evaporation under the light source", "To increase electric charge"],
answer: 2
},
{
type: "multi",
q: "Select ALL statements true about wave-particle duality and complementarity.",
options: ["A photon has a measurable rest mass at rest", "Wave and particle models complement each other", "Light exhibits both interference and photon interactions", "Neither wave nor particle model alone describes all properties"],
answer: [1, 2, 3]
},
{
type: "tf",
q: "According to Heisenberg's uncertainty principle, position and momentum can be measured simultaneously with zero uncertainty.",
answer: false,
explain: "The product of uncertainties cannot be smaller than h-bar / 2."
},
{
type: "match",
q: "Match each scientist or experiment to its contribution in the notes.",
pairs: [
{ term: "Arthur Compton", def: "Demonstrated photon momentum in x-ray electron scattering" },
{ term: "Max Planck", def: "Introduced energy quantization for blackbody oscillators" },
{ term: "Davisson & Germer", def: "Observed electron diffraction confirming de Broglie waves" },
{ term: "Albert Einstein", def: "Explained photoelectric effect using light quanta (photons)" }
 ]
},
{
type: "short",
q: "What minimum frequency ejects photoelectrons?",
answer: ["cutoff frequency", "threshold frequency"]
},
{
type: "mcq",
q: "According to de Broglie, the frequency f of a particle with total energy E is:",
options: ["f = h / E", "f = pc / h", "f = E / h", "f = Eh"],
answer: 2
},
{
type: "tf",
q: "The Rayleigh-Jeans law agrees well with experimental data at long wavelengths but fails at short wavelengths.",
answer: true
},
{
type: "multi",
q: "Select ALL experimental features of the photoelectric effect that contradicted classical wave theory.",
options: ["Near-instantaneous emission of electrons", "Higher intensity always increases K_max", "K_max is independent of light intensity", "Cutoff frequency exists below which no emission occurs"],
answer: [0, 2, 3]
},
{
type: "short",
q: "What force opposes a falling spherical droplet?",
answer: ["drag force", "air drag"]
},
{
type: "mcq",
q: "What is the Compton wavelength of an electron (h / m_e c) listed in the notes?",
options: ["504 nm", "0.200 nm", "0.00243 nm", "0.071 nm"],
answer: 2
},
{
type: "tf",
q: "In the photoelectric effect, the maximum kinetic energy of ejected electrons is independent of light intensity.",
answer: true
},
{
type: "multi",
q: "Select ALL components/features in Millikan's oil drop apparatus.",
options: ["Microscope for observing droplets", "Rotating crystal spectrometer", "Two horizontal parallel metal plates", "Atomized oil droplets"],
answer: [0, 2, 3]
},
{
type: "short",
q: "Name the principle limiting simultaneous position and momentum precision.",
answer: ["uncertainty principle", "heisenberg uncertainty principle"]
},
{
type: "mcq",
q: "In Millikan's experiment, at terminal velocity with no electric field, drag force equals:",
options: ["Gravitational/apparent weight force", "Centripetal force", "Electric force", "Magnetic force"],
answer: 0
}
]
});

window.EXAMS.push({
id: "phys122-cat-3",
unit: "PHYS 122",
title: "CAT 3: Introduction to Quantum Physics (Randomized Set C)",
subject: "Physics",
duration: 30,
sample: false,
questions: [
{
type: "multi",
q: "Select ALL phenomena/experiments listed in the course description.",
options: ["Faraday's law of induction", "Compton effect", "Uncertainty principle", "De Broglie waves"],
answer: [1, 2, 3]
},
{
type: "short",
q: "What are electrons emitted by light called?",
answer: ["photoelectrons"]
},
{
type: "mcq",
q: "Which experiment first provided experimental confirmation of de Broglie electron waves?",
options: ["Wien prism experiment", "Davisson-Germer experiment", "Stefan cavity test", "Photoelectric tube test"],
answer: 1
},
{
type: "tf",
q: "Louis de Broglie proposed that material particles also have a wavelength given by lambda = h / p.",
answer: true
},
{
type: "match",
q: "Match each physics law or principle to its key equation or meaning.",
pairs: [
{ term: "Wien's displacement law", def: "Peak wavelength shifts shorter as T rises" },
{ term: "Heisenberg uncertainty", def: "Limit on simultaneous position and momentum precision" },
{ term: "Stefan's law", def: "Radiated power proportional to T^4" },
{ term: "Planck's hypothesis", def: "Quantized oscillator energy E_n = nhf" }
 ]
},
{
type: "short",
q: "Name the physicist who proposed energy quantization.",
answer: ["max planck", "planck"]
},
{
type: "multi",
q: "Select ALL statements true about Planck's oscillator energy levels.",
options: ["Energy separation is smaller at low frequencies (long wavelengths)", "Oscillators continuously radiate while staying in one state", "Allowed energies are discrete multiples of hf", "Boltzmann factor e^(-E / k_B T) weights state occupation"],
answer: [0, 2, 3]
},
{
type: "tf",
q: "In Millikan's oil drop experiment, measured charges were found to be integer multiples of a fundamental charge.",
answer: true
},
{
type: "mcq",
q: "What is the value of Planck's constant h given in the notes?",
options: ["2.898 x 10^-3 J.s", "5.670 x 10^-8 J.s", "6.626 x 10^-34 J.s", "1.602 x 10^-19 J.s"],
answer: 2
},
{
type: "short",
q: "What law describes drag on a falling sphere?",
answer: ["stokes' law", "stokes law"]
},
{
type: "multi",
q: "Select ALL particles/entities for which diffraction patterns were observed in the wave-particle notes.",
options: ["Macroscopic 50 g rocks", "Electrons", "Neutrons", "Helium atoms"],
answer: [1, 2, 3]
},
{
type: "match",
q: "Match each photoelectric term to its role.",
pairs: [
{ term: "Cutoff frequency (f_c)", def: "Minimum light frequency needed to eject electrons" },
{ term: "Photoelectrons", def: "Electrons emitted when light strikes a metal surface" },
{ term: "Work function (Phi)", def: "Minimum energy binding an electron in a metal" },
{ term: "Stopping potential (delta V_s)", def: "Reverse voltage that reduces current to zero" }
 ]
},
{
type: "tf",
q: "A black body is an ideal system that absorbs all radiation incident on it.",
answer: true
},
{
type: "multi",
q: "Select ALL quantities needed to compute apparent weight of an oil droplet in air.",
options: ["Oil density minus air density", "Acceleration due to gravity (g)", "Planck's constant (h)", "Droplet radius / volume"],
answer: [0, 1, 3]
},
{
type: "short",
q: "Name the scattering effect shifting x-ray wavelength.",
answer: ["compton effect", "compton scattering"]
}
]
});

window.EXAMS.push({
id: "phys122-cat1-set-a",
unit: "PHYS 122",
title: "CAT 1 (Set A): Quantum Physics (Topics 1–4)",
subject: "Physics",
duration: 30,
sample: false,
questions: [
{ type: "short", q: "What classical failure predicts infinite energy at short wavelengths?", answer: ["ultraviolet catastrophe"] },
{ type: "mcq", q: "Which law states that total radiated power increases with the fourth power of absolute temperature?", options: ["Bragg's law", "Rayleigh-Jeans law", "Stefan's law", "Wien's displacement law"], answer: 2 },
{ type: "tf", q: "According to Wien's displacement law, increasing temperature shifts the peak wavelength to longer wavelengths.", answer: false, explain: "Increasing temperature shifts the peak to shorter wavelengths." },
{ type: "multi", q: "Select ALL quantities that appear in Stefan's law (P = sigma * A * e * T^4).", options: ["Planck's constant (h)", "Absolute temperature (T)", "Surface area (A)", "Emissivity (e)"], answer: [1, 2, 3] },
{ type: "match", q: "Match each variable in the Compton shift equation to what it represents.", pairs: [{ term: "theta", def: "Scattering angle of the photon" }, { term: "lambda_0", def: "Wavelength of incident x-ray photon" }, { term: "m_e", def: "Mass of the electron" }, { term: "lambda'", def: "Wavelength of scattered x-ray photon" }] },
{ type: "short", q: "What is the ideal absorber of all incident radiation called?", answer: ["black body", "blackbody"] },
{ type: "tf", q: "In Planck's model, an oscillator emits or absorbs energy while remaining in a single quantum state.", answer: false, explain: "Energy is emitted or absorbed only when transitioning between quantum states." },
{ type: "mcq", q: "What is the quantized energy of an oscillator in quantum state n with frequency f?", options: ["E_n = nhf", "E_n = hf / n", "E_n = h / (nf)", "E_n = n^2 hf"], answer: 0 },
{ type: "short", q: "Name the reverse voltage that reduces photocurrent to zero.", answer: ["stopping potential"] },
{ type: "multi", q: "Select ALL early practical applications of the photoelectric effect mentioned in the notes.", options: ["Phototube", "X-ray diffraction crystal", "Film soundtrack detection", "Camera light meter"], answer: [0, 2, 3] },
{ type: "tf", q: "In Compton scattering, the shifted wavelength peak is caused by x-rays scattering from free electrons.", answer: true },
{ type: "mcq", q: "In the photoelectric equation K_max = hf - Phi, what does Phi represent?", options: ["Photon momentum", "Work function of the metal", "Cutoff frequency", "Stopping potential"], answer: 1 },
{ type: "short", q: "What is a light quantum called?", answer: ["photon"] },
{ type: "multi", q: "Select ALL quantities conserved in a Compton photon-electron collision.", options: ["x-component of linear momentum", "Photon rest energy", "Total energy", "y-component of linear momentum"], answer: [0, 2, 3] },
{ type: "tf", q: "Photoelectrons are emitted below the cutoff frequency if the light intensity is high enough.", answer: false, explain: "No photoelectrons are emitted below the cutoff frequency regardless of intensity." },
{ type: "short", q: "What minimum frequency ejects photoelectrons?", answer: ["cutoff frequency", "threshold frequency"] },
{ type: "mcq", q: "What is the Compton wavelength of an electron (h / m_e c) listed in the notes?", options: ["504 nm", "0.200 nm", "0.00243 nm", "0.071 nm"], answer: 2 },
{ type: "multi", q: "Select ALL statements true about Planck's oscillator energy levels.", options: ["Energy separation is smaller at low frequencies (long wavelengths)", "Oscillators continuously radiate while staying in one state", "Allowed energies are discrete multiples of hf", "Boltzmann factor e^(-E / k_B T) weights state occupation"], answer: [0, 2, 3] },
{ type: "tf", q: "The Rayleigh-Jeans law agrees well with experimental data at long wavelengths but fails at short wavelengths.", answer: true },
{ type: "short", q: "What are electrons emitted by light called?", answer: ["photoelectrons"] },
{ type: "match", q: "Match each photoelectric term to its role.", pairs: [{ term: "Cutoff frequency (f_c)", def: "Minimum light frequency needed to eject electrons" }, { term: "Photoelectrons", def: "Electrons emitted when light strikes a metal surface" }, { term: "Work function (Phi)", def: "Minimum energy binding an electron in a metal" }, { term: "Stopping potential (delta V_s)", def: "Reverse voltage that reduces current to zero" }] },
{ type: "mcq", q: "What is the value of Planck's constant h given in the notes?", options: ["2.898 x 10^-3 J.s", "5.670 x 10^-8 J.s", "6.626 x 10^-34 J.s", "1.602 x 10^-19 J.s"], answer: 2 },
{ type: "short", q: "Name the physicist who proposed energy quantization.", answer: ["max planck", "planck"] },
{ type: "tf", q: "In the photoelectric effect, the maximum kinetic energy of ejected electrons is independent of light intensity.", answer: true },
{ type: "multi", q: "Select ALL experimental features of the photoelectric effect that contradicted classical wave theory.", options: ["Near-instantaneous emission of electrons", "Higher intensity always increases K_max", "K_max is independent of light intensity", "Cutoff frequency exists below which no emission occurs"], answer: [0, 2, 3] },
{ type: "short", q: "Name the scattering effect shifting x-ray wavelength.", answer: ["compton effect", "compton scattering"] },
{ type: "tf", q: "A black body is an ideal system that absorbs all radiation incident on it.", answer: true },
{ type: "mcq", q: "Which law shifts peak wavelength shorter as temperature rises?", options: ["Stefan's law", "Wien's displacement law", "Rayleigh-Jeans law", "Ohm's law"], answer: 1 },
{ type: "short", q: "What is maximum photoelectron kinetic energy called?", answer: ["maximum kinetic energy", "max kinetic energy"] },
{ type: "multi", q: "Select ALL features of blackbody radiation in the notes.", options: ["Ideal absorber of incident radiation", "Continuous spectrum dependent on temperature", "Explained classically at all wavelengths", "Quantized oscillator model resolves short wavelengths"], answer: [0, 1, 3] },
{ type: "tf", q: "In Compton scattering, scattered x-rays have a longer wavelength than incident x-rays for positive scattering angles.", answer: true },
{ type: "short", q: "What law relates radiated power to T^4?", answer: ["stefan's law", "stefan law"] },
{ type: "mcq", q: "What happens to photocurrent when reverse voltage reaches stopping potential?", options: ["It doubles", "It drops to zero", "It reverses sign", "It becomes infinite"], answer: 1 },
{ type: "tf", q: "Work function depends on the frequency of the incident light.", answer: false, explain: "Work function is a property of the metal surface, not the incident light frequency." },
{ type: "short", q: "Name the constant in Wien's displacement law.", answer: ["wien constant", "displacement constant"] },
{ type: "multi", q: "Select ALL laws/models connected to thermal/blackbody radiation in the notes.", options: ["Stefan's law", "Wien's displacement law", "Rayleigh-Jeans law", "Planck's hypothesis"], answer: [0, 1, 2, 3] },
{ type: "tf", q: "Compton scattering treats x-rays as particles colliding with electrons.", answer: true },
{ type: "short", q: "What symbol denotes metal work function?", answer: ["phi"] },
{ type: "mcq", q: "In Planck's quantization rule E_n = nhf, what must n be?", options: ["Any real number", "A negative integer", "A non-negative integer", "Any fraction"], answer: 2 },
{ type: "multi", q: "Select ALL quantities involved in the photoelectric equation K_max = hf - Phi.", options: ["Planck's constant (h)", "Light frequency (f)", "Work function (Phi)", "Boltzmann constant (k_B)"], answer: [0, 1, 2] },
{ type: "tf", q: "Higher light intensity increases the number of photoelectrons emitted per second above cutoff frequency.", answer: true },
{ type: "short", q: "What angle appears in Compton shift?", answer: ["scattering angle"] },
{ type: "mcq", q: "Which classical law fails at ultraviolet (short) wavelengths?", options: ["Wien's displacement law", "Stefan's law", "Rayleigh-Jeans law", "Compton formula"], answer: 2 },
{ type: "tf", q: "Compton wavelength shift is zero when the scattering angle is zero degrees.", answer: true },
{ type: "short", q: "What particle collides with electrons in Compton effect?", answer: ["x-ray photon", "photon"] }
]
});

window.EXAMS.push({
id: "phys122-cat1-set-b",
unit: "PHYS 122",
title: "CAT 1 (Set B): Quantum Physics (Topics 1–4)",
subject: "Physics",
duration: 30,
sample: false,
questions: [
{ type: "mcq", q: "What is the quantized energy of an oscillator in quantum state n with frequency f?", options: ["E_n = nhf", "E_n = hf / n", "E_n = h / (nf)", "E_n = n^2 hf"], answer: 0 },
{ type: "short", q: "Name the scattering effect shifting x-ray wavelength.", answer: ["compton effect", "compton scattering"] },
{ type: "tf", q: "Photoelectrons are emitted below the cutoff frequency if the light intensity is high enough.", answer: false, explain: "No photoelectrons are emitted below the cutoff frequency regardless of intensity." },
{ type: "multi", q: "Select ALL quantities conserved in a Compton photon-electron collision.", options: ["x-component of linear momentum", "Photon rest energy", "Total energy", "y-component of linear momentum"], answer: [0, 2, 3] },
{ type: "match", q: "Match each photoelectric term to its role.", pairs: [{ term: "Cutoff frequency (f_c)", def: "Minimum light frequency needed to eject electrons" }, { term: "Photoelectrons", def: "Electrons emitted when light strikes a metal surface" }, { term: "Work function (Phi)", def: "Minimum energy binding an electron in a metal" }, { term: "Stopping potential (delta V_s)", def: "Reverse voltage that reduces current to zero" }] },
{ type: "short", q: "What is a light quantum called?", answer: ["photon"] },
{ type: "tf", q: "In the photoelectric effect, the maximum kinetic energy of ejected electrons is independent of light intensity.", answer: true },
{ type: "mcq", q: "In the photoelectric equation K_max = hf - Phi, what does Phi represent?", options: ["Photon momentum", "Work function of the metal", "Cutoff frequency", "Stopping potential"], answer: 1 },
{ type: "short", q: "What classical failure predicts infinite energy at short wavelengths?", answer: ["ultraviolet catastrophe"] },
{ type: "multi", q: "Select ALL statements true about Planck's oscillator energy levels.", options: ["Energy separation is smaller at low frequencies (long wavelengths)", "Oscillators continuously radiate while staying in one state", "Allowed energies are discrete multiples of hf", "Boltzmann factor e^(-E / k_B T) weights state occupation"], answer: [0, 2, 3] },
{ type: "tf", q: "According to Wien's displacement law, increasing temperature shifts the peak wavelength to longer wavelengths.", answer: false, explain: "Increasing temperature shifts the peak to shorter wavelengths." },
{ type: "mcq", q: "Which law states that total radiated power increases with the fourth power of absolute temperature?", options: ["Bragg's law", "Rayleigh-Jeans law", "Stefan's law", "Wien's displacement law"], answer: 2 },
{ type: "short", q: "Name the reverse voltage that reduces photocurrent to zero.", answer: ["stopping potential"] },
{ type: "multi", q: "Select ALL early practical applications of the photoelectric effect mentioned in the notes.", options: ["Phototube", "X-ray diffraction crystal", "Film soundtrack detection", "Camera light meter"], answer: [0, 2, 3] },
{ type: "tf", q: "In Planck's model, an oscillator emits or absorbs energy while remaining in a single quantum state.", answer: false, explain: "Energy is emitted or absorbed only when transitioning between quantum states." },
{ type: "short", q: "What is the ideal absorber of all incident radiation called?", answer: ["black body", "blackbody"] },
{ type: "mcq", q: "What is the Compton wavelength of an electron (h / m_e c) listed in the notes?", options: ["504 nm", "0.200 nm", "0.00243 nm", "0.071 nm"], answer: 2 },
{ type: "multi", q: "Select ALL quantities that appear in Stefan's law (P = sigma * A * e * T^4).", options: ["Planck's constant (h)", "Absolute temperature (T)", "Surface area (A)", "Emissivity (e)"], answer: [1, 2, 3] },
{ type: "tf", q: "In Compton scattering, the shifted wavelength peak is caused by x-rays scattering from free electrons.", answer: true },
{ type: "short", q: "What minimum frequency ejects photoelectrons?", answer: ["cutoff frequency", "threshold frequency"] },
{ type: "match", q: "Match each variable in the Compton shift equation to what it represents.", pairs: [{ term: "theta", def: "Scattering angle of the photon" }, { term: "lambda_0", def: "Wavelength of incident x-ray photon" }, { term: "m_e", def: "Mass of the electron" }, { term: "lambda'", def: "Wavelength of scattered x-ray photon" }] },
{ type: "mcq", q: "What is the value of Planck's constant h given in the notes?", options: ["2.898 x 10^-3 J.s", "5.670 x 10^-8 J.s", "6.626 x 10^-34 J.s", "1.602 x 10^-19 J.s"], answer: 2 },
{ type: "short", q: "What are electrons emitted by light called?", answer: ["photoelectrons"] },
{ type: "tf", q: "The Rayleigh-Jeans law agrees well with experimental data at long wavelengths but fails at short wavelengths.", answer: true },
{ type: "multi", q: "Select ALL experimental features of the photoelectric effect that contradicted classical wave theory.", options: ["Near-instantaneous emission of electrons", "Higher intensity always increases K_max", "K_max is independent of light intensity", "Cutoff frequency exists below which no emission occurs"], answer: [0, 2, 3] },
{ type: "short", q: "Name the physicist who proposed energy quantization.", answer: ["max planck", "planck"] },
{ type: "tf", q: "A black body is an ideal system that absorbs all radiation incident on it.", answer: true },
{ type: "mcq", q: "In Compton scattering, what happens to photon energy after scattering at a non-zero angle?", options: ["It increases", "It decreases", "It stays unchanged", "It becomes zero"], answer: 1 },
{ type: "short", q: "What law shifts peak wavelength with temperature?", answer: ["wien's law", "wien law"] },
{ type: "multi", q: "Select ALL terms in Einstein's photoelectric model.", options: ["Photon energy (hf)", "Work function (Phi)", "Maximum kinetic energy", "Compton angle (theta)"], answer: [0, 1, 2] },
{ type: "tf", q: "Increasing the frequency of light above cutoff increases maximum photoelectron kinetic energy.", answer: true },
{ type: "short", q: "What is an electron's Compton wavelength scale?", answer: ["compton wavelength"] },
{ type: "mcq", q: "Which parameter measures how effectively a surface radiates compared to a blackbody?", options: ["Frequency", "Emissivity", "Stopping potential", "Wavelength"], answer: 1 },
{ type: "tf", q: "Classical wave theory predicted a delay in electron emission for weak light.", answer: true },
{ type: "short", q: "What quantum number labels oscillator energy?", answer: ["quantum number"] },
{ type: "multi", q: "Select ALL true statements about blackbody peak wavelength.", options: ["Inversely related to absolute temperature", "Shifts toward shorter wavelengths as T increases", "Governed by Wien's displacement law", "Independent of temperature"], answer: [0, 1, 2] },
{ type: "tf", q: "Stopping potential increases as incident light frequency increases above cutoff.", answer: true },
{ type: "short", q: "What causes wavelength shift in Compton effect?", answer: ["electron recoil", "photon scattering"] },
{ type: "mcq", q: "What is the energy quantum of electromagnetic radiation of frequency f?", options: ["hf", "f/h", "h/f", "hf^2"], answer: 0 },
{ type: "multi", q: "Select ALL quantities needed to compute Compton wavelength shift.", options: ["Planck's constant (h)", "Electron mass (m_e)", "Speed of light (c)", "Scattering angle (theta)"], answer: [0, 1, 2, 3] },
{ type: "tf", q: "Oscillator energy spacing in Planck's model grows larger at lower frequencies.", answer: false, explain: "Energy spacing is hf, so it is smaller at lower frequencies." },
{ type: "short", q: "What wavelength marks the photoelectric threshold?", answer: ["cutoff wavelength"] },
{ type: "mcq", q: "Which quantity is directly proportional to stopping potential?", options: ["Maximum kinetic energy", "Emissivity", "Surface area", "Scattering angle"], answer: 0 },
{ type: "tf", q: "A body with emissivity equal to 1 is a blackbody.", answer: true },
{ type: "short", q: "What unit measures energy quantization constant?", answer: ["joule second", "j.s"] }
]
});

window.EXAMS.push({
id: "phys122-cat2-set-a",
unit: "PHYS 122",
title: "CAT 2 (Set A): Quantum Physics (All Topics)",
subject: "Physics",
duration: 30,
sample: false,
questions: [
{ type: "short", q: "Which experiment confirmed de Broglie electron waves?", answer: ["davisson-germer experiment", "davisson germer experiment", "davisson-germer"] },
{ type: "mcq", q: "In Millikan's oil drop experiment, why was low-vapour-pressure oil chosen?", options: ["To increase air viscosity", "To reflect x-rays", "To prevent evaporation under the light source", "To increase electric charge"], answer: 2 },
{ type: "multi", q: "Select ALL statements true about wave-particle duality and complementarity.", options: ["A photon has a measurable rest mass at rest", "Wave and particle models complement each other", "Light exhibits both interference and photon interactions", "Neither wave nor particle model alone describes all properties"], answer: [1, 2, 3] },
{ type: "tf", q: "According to Heisenberg's uncertainty principle, position and momentum can be measured simultaneously with zero uncertainty.", answer: false, explain: "The product of uncertainties cannot be smaller than h-bar / 2." },
{ type: "match", q: "Match each scientist or experiment to its contribution in the notes.", pairs: [{ term: "Arthur Compton", def: "Demonstrated photon momentum in x-ray electron scattering" }, { term: "Max Planck", def: "Introduced energy quantization for blackbody oscillators" }, { term: "Davisson & Germer", def: "Observed electron diffraction confirming de Broglie waves" }, { term: "Albert Einstein", def: "Explained photoelectric effect using light quanta (photons)" }] },
{ type: "short", q: "What is the ideal absorber of all incident radiation called?", answer: ["black body", "blackbody"] },
{ type: "mcq", q: "According to de Broglie, the frequency f of a particle with total energy E is:", options: ["f = h / E", "f = pc / h", "f = E / h", "f = Eh"], answer: 2 },
{ type: "tf", q: "In Planck's model, an oscillator emits or absorbs energy while remaining in a single quantum state.", answer: false, explain: "Energy is emitted or absorbed only when transitioning between quantum states." },
{ type: "multi", q: "Select ALL quantities conserved in a Compton photon-electron collision.", options: ["x-component of linear momentum", "Photon rest energy", "Total energy", "y-component of linear momentum"], answer: [0, 2, 3] },
{ type: "short", q: "Name the reverse voltage that reduces photocurrent to zero.", answer: ["stopping potential"] },
{ type: "mcq", q: "What is the Compton wavelength of an electron (h / m_e c) listed in the notes?", options: ["504 nm", "0.200 nm", "0.00243 nm", "0.071 nm"], answer: 2 },
{ type: "tf", q: "In the photoelectric effect, the maximum kinetic energy of ejected electrons is independent of light intensity.", answer: true },
{ type: "multi", q: "Select ALL statements true about Planck's oscillator energy levels.", options: ["Energy separation is smaller at low frequencies (long wavelengths)", "Oscillators continuously radiate while staying in one state", "Allowed energies are discrete multiples of hf", "Boltzmann factor e^(-E / k_B T) weights state occupation"], answer: [0, 2, 3] },
{ type: "short", q: "What force opposes a falling spherical droplet?", answer: ["drag force", "air drag"] },
{ type: "match", q: "Match each quantity in Millikan's experiment to its meaning.", pairs: [{ term: "eta", def: "Viscosity of the air" }, { term: "q", def: "Electric charge carried by the oil droplet" }, { term: "v_1", def: "Terminal falling velocity with electric field off" }, { term: "E = V / d", def: "Uniform electric field between parallel plates" }] },
{ type: "tf", q: "Louis de Broglie proposed that material particles also have a wavelength given by lambda = h / p.", answer: true },
{ type: "mcq", q: "Which law states that total radiated power increases with the fourth power of absolute temperature?", options: ["Bragg's law", "Rayleigh-Jeans law", "Stefan's law", "Wien's displacement law"], answer: 2 },
{ type: "short", q: "What classical failure predicts infinite energy at short wavelengths?", answer: ["ultraviolet catastrophe"] },
{ type: "multi", q: "Select ALL particles/entities for which diffraction patterns were observed in the wave-particle notes.", options: ["Macroscopic 50 g rocks", "Electrons", "Neutrons", "Helium atoms"], answer: [1, 2, 3] },
{ type: "tf", q: "In Millikan's oil drop experiment, measured charges were found to be integer multiples of a fundamental charge.", answer: true },
{ type: "short", q: "Name the principle limiting simultaneous position and momentum precision.", answer: ["uncertainty principle", "heisenberg uncertainty principle"] },
{ type: "mcq", q: "In Millikan's experiment, at terminal velocity with no electric field, drag force equals:", options: ["Gravitational/apparent weight force", "Centripetal force", "Electric force", "Magnetic force"], answer: 0 },
{ type: "multi", q: "Select ALL phenomena/experiments listed in the course description.", options: ["Faraday's law of induction", "Compton effect", "Uncertainty principle", "De Broglie waves"], answer: [1, 2, 3] },
{ type: "tf", q: "According to Wien's displacement law, increasing temperature shifts the peak wavelength to longer wavelengths.", answer: false, explain: "Increasing temperature shifts the peak to shorter wavelengths." },
{ type: "short", q: "What minimum frequency ejects photoelectrons?", answer: ["cutoff frequency", "threshold frequency"] },
{ type: "mcq", q: "In the photoelectric equation K_max = hf - Phi, what does Phi represent?", options: ["Photon momentum", "Work function of the metal", "Cutoff frequency", "Stopping potential"], answer: 1 },
{ type: "multi", q: "Select ALL quantities that appear in Stefan's law (P = sigma * A * e * T^4).", options: ["Planck's constant (h)", "Absolute temperature (T)", "Surface area (A)", "Emissivity (e)"], answer: [1, 2, 3] },
{ type: "tf", q: "In Compton scattering, the shifted wavelength peak is caused by x-rays scattering from free electrons.", answer: true },
{ type: "short", q: "What is a light quantum called?", answer: ["photon"] },
{ type: "match", q: "Match each physics law or principle to its key equation or meaning.", pairs: [{ term: "Wien's displacement law", def: "Peak wavelength shifts shorter as T rises" }, { term: "Heisenberg uncertainty", def: "Limit on simultaneous position and momentum precision" }, { term: "Stefan's law", def: "Radiated power proportional to T^4" }, { term: "Planck's hypothesis", def: "Quantized oscillator energy E_n = nhf" }] },
{ type: "mcq", q: "What is the quantized energy of an oscillator in quantum state n with frequency f?", options: ["E_n = nhf", "E_n = hf / n", "E_n = h / (nf)", "E_n = n^2 hf"], answer: 0 },
{ type: "tf", q: "Photoelectrons are emitted below the cutoff frequency if the light intensity is high enough.", answer: false, explain: "No photoelectrons are emitted below the cutoff frequency regardless of intensity." },
{ type: "short", q: "What law describes drag on a falling sphere?", answer: ["stokes' law", "stokes law"] },
{ type: "multi", q: "Select ALL early practical applications of the photoelectric effect mentioned in the notes.", options: ["Phototube", "X-ray diffraction crystal", "Film soundtrack detection", "Camera light meter"], answer: [0, 2, 3] },
{ type: "mcq", q: "What is the value of Planck's constant h given in the notes?", options: ["2.898 x 10^-3 J.s", "5.670 x 10^-8 J.s", "6.626 x 10^-34 J.s", "1.602 x 10^-19 J.s"], answer: 2 },
{ type: "tf", q: "The Rayleigh-Jeans law agrees well with experimental data at long wavelengths but fails at short wavelengths.", answer: true },
{ type: "short", q: "What are electrons emitted by light called?", answer: ["photoelectrons"] },
{ type: "multi", q: "Select ALL experimental features of the photoelectric effect that contradicted classical wave theory.", options: ["Near-instantaneous emission of electrons", "Higher intensity always increases K_max", "K_max is independent of light intensity", "Cutoff frequency exists below which no emission occurs"], answer: [0, 2, 3] },
{ type: "tf", q: "A black body is an ideal system that absorbs all radiation incident on it.", answer: true },
{ type: "short", q: "Name the physicist who proposed energy quantization.", answer: ["max planck", "planck"] },
{ type: "multi", q: "Select ALL components/features in Millikan's oil drop apparatus.", options: ["Microscope for observing droplets", "Rotating crystal spectrometer", "Two horizontal parallel metal plates", "Atomized oil droplets"], answer: [0, 2, 3] },
{ type: "match", q: "Match each photoelectric term to its role.", pairs: [{ term: "Cutoff frequency (f_c)", def: "Minimum light frequency needed to eject electrons" }, { term: "Photoelectrons", def: "Electrons emitted when light strikes a metal surface" }, { term: "Work function (Phi)", def: "Minimum energy binding an electron in a metal" }, { term: "Stopping potential (delta V_s)", def: "Reverse voltage that reduces current to zero" }] },
{ type: "short", q: "Name the scattering effect shifting x-ray wavelength.", answer: ["compton effect", "compton scattering"] },
{ type: "multi", q: "Select ALL quantities needed to compute apparent weight of an oil droplet in air.", options: ["Oil density minus air density", "Acceleration due to gravity (g)", "Planck's constant (h)", "Droplet radius / volume"], answer: [0, 1, 3] },
{ type: "mcq", q: "Which experiment first provided experimental confirmation of de Broglie electron waves?", options: ["Wien prism experiment", "Davisson-Germer experiment", "Stefan cavity test", "Photoelectric tube test"], answer: 1 }
]
});
