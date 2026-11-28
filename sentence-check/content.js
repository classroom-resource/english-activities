/* Sentence check: shared content, marking and analysis.
   Used by index.html (pupils) and teacher.html (class summary). No data leaves the browser. */
"use strict";

const SC_VERSION = 1;
const PUPIL_KEY = "english-sentence-check-v1";
const TEACHER_KEY = "english-sentence-check-teacher-v1";

/* ---------- Skill strands, in teaching order ---------- */
const STRANDS = [
  { id: "bound", name: "Where a sentence ends", term: "sentence boundaries (run-ons and comma splices)",
    can: "You know where one sentence ends and the next begins.",
    target: "When a new idea starts, use a full stop and a capital letter, or join the ideas with a word like so or because.",
    key: "A sentence holds **one main idea**. When a new idea starts, you need a **full stop and a capital letter**. Or you can join the two ideas with a **joining word** like because, so or but. A **comma is not strong enough** to join two sentences.",
    wrong: "Ben likes football he goes every week.",
    right: ["Ben likes football. He goes every week.", "Ben likes football, so he goes every week."],
    tip: "Read your writing aloud. Where your voice stops and a **new idea** starts, put a full stop.",
    moves: [
      "**Count the ideas.** Show one run-on (\"Ben likes football he goes every week\"). Pupils count the ideas on mini whiteboards: two ideas, so two sentences or one joining word.",
      "**Read-aloud check.** Pupils read their own paragraph to a partner, who raises a hand where the voice drops and a new idea starts. Is there a full stop there?",
      "**Three ways to fix.** Take one run-on and fix it three ways: full stop and capital; so or because; when or after at the start. Make the point that a comma alone never fixes it."
    ] },
  { id: "frag", name: "Complete sentences", term: "fragments (sentences that are not complete)",
    can: "Your sentences make sense on their own.",
    target: "Check that every sentence makes sense on its own. Because, when and after need a main idea with them.",
    key: "A sentence must **make sense on its own**. Some groups of words leave you waiting for more. \"Because it was raining.\" Because it was raining… what happened? Add the **main idea**: \"We stayed in because it was raining.\" Words like **because, when, after, if** and **although** start a part that needs a main idea with it.",
    wrong: "When we got home.",
    right: ["When we got home, we had tea.", "We had tea when we got home."],
    tip: "Imagine saying it to a friend out of nowhere. Does it make sense, or would they say **\"And…?\"**",
    moves: [
      "**Does it make sense on its own?** Hold up cards such as \"When the bell rang.\" Pupils add a main clause on mini whiteboards.",
      "**Verb hunt.** A sentence needs a verb. Show noun phrases (\"The old man with the stick.\") and ask what he did.",
      "**Spot the hangers.** In pupils' own writing, underline sentences that start with because, when or after and check each has a main clause."
    ] },
  { id: "join", name: "Joining words", term: "conjunctions and relative clauses",
    can: "You choose joining words that show how ideas link.",
    target: "Use joining words other than and: because, so, but, when, if, although, who and which.",
    key: "Choose a **joining word** (conjunction) that shows how the ideas link. **because** tells why. **so** tells what happened as a result. **but** and **although** show something different or surprising. **when, after, before** and **until** tell when. **if** tells what might happen. **who** adds detail about a person; **which** and **that** add detail about a thing.",
    wrong: "Sam was tired and Sam went to bed early.",
    right: ["Sam was tired, so he went to bed early.", "Sam went to bed early because he was tired."],
    tip: "Ask yourself: am I saying **why**, **what happened next**, **when**, or **a surprise**? Pick the joining word that matches.",
    moves: [
      "**Conjunction meaning sort.** Sort because, so, but, although, when, until and if into why / result / contrast / time / condition, then use each in a sentence about the same picture.",
      "**Sentence combining starter.** Every lesson, give two short sentences and ask for three different joins (because, so, when). Discuss how the meaning changes.",
      "**Banned word: and.** For one piece of writing, pupils may not join with and. Display a conjunction bank on the board."
    ] },
  { id: "link", name: "Linking events", term: "time adverbials instead of \"and then\"",
    can: "You link events with time words instead of \"and then\".",
    target: "Instead of \"and then\", start a new sentence with a time word such as Later, After that or Suddenly.",
    key: "**\"And then\"** joins too many ideas into one long string. **Start a new sentence** instead, with a **time word or phrase**: First, Next, After that, Later, Meanwhile, Suddenly, Eventually, Finally, After lunch, By the evening. When the time phrase comes **first**, put a **comma** after it: \"After lunch, we went swimming.\"",
    wrong: "We went to the zoo and then we saw the lions and then we had lunch.",
    right: ["We went to the zoo. First, we saw the lions. After that, we had lunch."],
    tip: "Every time you write **\"and then\"**, stop. Put a full stop and start the next sentence with a time word.",
    moves: [
      "**Rewrite an \"and then\" chain together.** Display a pupil-style paragraph. The class replaces each \"and then\" with a full stop and a different time adverbial.",
      "**Time adverbial bank.** Give a bank sorted by meaning: order (first, next), same time (meanwhile), sudden (suddenly), end (finally, eventually), time passing (by the evening, a week later).",
      "**Comma after the opener.** Quick drill: say a fronted adverbial, pupils finish the sentence and add the comma in the right place."
    ] },
  { id: "agree", name: "Words that agree", term: "subject–verb agreement and Standard English",
    can: "Your verbs match who is doing them, in Standard English.",
    target: "Make the verb match the doer: we were, they were, I did, I saw.",
    key: "In **Standard English** the doer and the verb must **match**. I was, he was, she was, but **we were, you were, they were**. One dog **runs**; two dogs **run**. **I did it** (not I done it). **I saw it** (not I seen it). Done and seen need a helper: I **have** done it.",
    wrong: "We was playing outside and I done a cartwheel.",
    right: ["We were playing outside and I did a cartwheel."],
    tip: "Find the **doer** first (I, we, they, the dogs). Then check the verb matches it.",
    moves: [
      "**Say it, then write it.** Oral rehearsal of the Standard English forms (we were, they were, I did, I saw) before writing. Many of these errors come from speech.",
      "**Find the doer.** Underline the subject, then check the verb. Use plural subjects that look singular (\"the children\") and long subjects (\"my friends from school\").",
      "**Formal and informal.** Explain that \"we was\" is fine in some speech but writing for school uses Standard English. Pupils translate a short chatty text."
    ] },
  { id: "tense", name: "Staying in the past", term: "keeping tense consistent",
    can: "You keep your story in the same tense.",
    target: "When you tell a story in the past, keep every verb in the past: walked, saw, ran.",
    key: "Most stories are told in the **past tense**: walked, jumped, ran, saw, was. Once you start in the past, **keep every verb in the past**. Watch out for tricky verbs that change: run → **ran**, see → **saw**, go → **went**, catch → **caught**, come → **came**.",
    wrong: "I opened the door and the cat runs out.",
    right: ["I opened the door and the cat ran out."],
    tip: "Underline every verb in your sentence. Are they **all** in the past?",
    moves: [
      "**Verb highlight.** Pupils highlight every verb in a paragraph of their own narrative and mark any that slip into the present.",
      "**Irregular past tense bank.** Practise ran, saw, went, caught, came, took, threw orally, then in short dictation.",
      "**Tense switch game.** Read a present-tense paragraph; pupils rewrite it in the past, then check each verb with a partner."
    ] },
  { id: "speech", name: "Punctuating speech", term: "inverted commas and speech punctuation",
    can: "You punctuate speech correctly.",
    target: "Put inverted commas round the spoken words, with the comma, ! or ? inside them.",
    key: "**Inverted commas** (speech marks) go round the **exact words** someone says. The comma, full stop, ! or ? at the end of the spoken words goes **inside** the inverted commas. The first spoken word starts with a **capital letter**. Start a **new line** when a new person speaks.",
    wrong: "Look out yelled Sam.",
    right: ["“Look out!” yelled Sam.", "Sam yelled, “Look out!”"],
    tip: "Say only the words that come out of the person's mouth. **Those** go inside the inverted commas, with their punctuation.",
    moves: [
      "**Speech sandwich.** Inverted commas are the bread, spoken words and their punctuation are the filling. Build examples with cards.",
      "**Speech bubbles first.** Write the words in a speech bubble, then turn the bubble into a sentence with inverted commas.",
      "**New speaker, new line.** Take a short dialogue written as one paragraph and set it out correctly together."
    ] }
];
const STRAND = Object.fromEntries(STRANDS.map(s => [s.id, s]));

/* ---------- Misconception tags ---------- */
const TAGS = {
  "missed-run-on": { label: "Runs two sentences together", tip: "Look for where one idea ends and the next begins. That is where the full stop goes." },
  "comma-splice": { label: "Uses a comma to join two sentences", tip: "A comma cannot hold two sentences together. Use a full stop, or a joining word like so or because." },
  "over-correct": { label: "Marks correct sentences as wrong", tip: "A long sentence can still be correct if its parts are joined with a joining word." },
  "random-stops": { label: "Puts full stops in the middle of an idea", tip: "Only put a full stop where an idea is finished." },
  "frag-subordinate": { label: "Leaves a because / when / after part on its own", tip: "Words like because, when and after need a main idea in the same sentence." },
  "frag-no-verb": { label: "Writes sentences with no verb", tip: "A sentence needs a verb: what someone does or is." },
  "conj-meaning": { label: "Chooses joining words that don't fit the meaning", tip: "Choose the joining word that shows how the ideas link: why, what happened, when, or a surprise." },
  "and-only": { label: "Relies on \"and\" to join ideas", tip: "And works, but other joining words say more: because, so, but, when." },
  "and-then": { label: "Chains events with \"and then\"", tip: "Start a new sentence with a time word instead of \"and then\"." },
  "adverbial-meaning": { label: "Chooses time words that don't fit", tip: "Pick a word that shows when: first, later, meanwhile, finally." },
  "comma-place": { label: "Puts the comma in the wrong place after an opener", tip: "The comma goes straight after the opening phrase: After the film, we…" },
  "relative-word": { label: "Chooses the wrong relative pronoun (who / which / what)", tip: "Use who for people, and which or that for things and animals." },
  "was-were": { label: "Writes \"we was\" / \"they was\"", tip: "We were, you were, they were. I was, he was, she was." },
  "done-seen": { label: "Writes \"I done\" / \"I seen\"", tip: "I did it and I saw it. Done and seen need have: I have done it." },
  "s-agreement": { label: "Verb doesn't match the doer (one dog runs, two dogs run)", tip: "One dog runs, two dogs run. Find the doer, then match the verb." },
  "missing-helper": { label: "Uses an -ing verb without was / is", tip: "An -ing verb needs a helper: we were running." },
  "nonstandard-verb": { label: "Uses a non-standard verb form", tip: "Use the Standard English form of the verb." },
  "tense-shift": { label: "Switches between past and present", tip: "Keep every verb in the past when you tell a story." },
  "irregular-past": { label: "Adds -ed to irregular verbs (runned, catched)", tip: "Some verbs change instead: run → ran, catch → caught, go → went." },
  "speech-no-marks": { label: "Leaves out inverted commas", tip: "Put inverted commas round the words someone says." },
  "speech-punct-outside": { label: "Puts speech punctuation outside the inverted commas", tip: "The comma, !, ? or full stop goes inside the inverted commas." },
  "speech-marks-wrap": { label: "Puts inverted commas round the whole sentence", tip: "Only the spoken words go inside the inverted commas, not \"said Mum\"." },
  "speech-capital": { label: "Capital letter mistakes in speech", tip: "Spoken words start with a capital. The word said after speech does not." }
};

/* ---------- Helpers for write tasks ---------- */
const H = {
  norm: t => String(t || "").replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim(),
  low: t => H.norm(t).toLowerCase(),
  words: t => (H.low(t).match(/[a-z']+/g) || []),
  has: (t, w) => new RegExp("\\b" + w + "\\b", "i").test(H.norm(t)),
  hasAll: (t, ws) => ws.every(w => H.has(t, w)),
  missing: (t, ws) => ws.filter(w => !H.has(t, w)),
  cap: t => /^["']?[A-Z]/.test(H.norm(t)),
  end: t => /[.!?]["']?$/.test(H.norm(t)),
  /* Sentences: split after . ! ? (and any closing quote) followed by a space. */
  sents: t => H.norm(t).split(/(?<=[.!?]["']?)\s+(?=["']?[A-Za-z])/).filter(s => /[a-z]/i.test(s)),
  andThen: t => (H.low(t).match(/\band then\b/g) || []).length
};
const TIME_OPENERS = ["first", "firstly", "next", "then", "after", "afterwards", "later", "meanwhile", "suddenly", "eventually", "finally", "soon", "before", "when", "in", "on", "at", "by", "early", "that", "the", "once", "as", "during", "straight", "without", "all", "one", "a", "after that", "last", "yesterday", "this"];
const TIME_WORDS = /^(first(ly)?|next|after( that| a while| school| lunch| breakfast| tea| dinner)?|afterwards|later|meanwhile|suddenly|eventually|finally|soon|before long|in the (morning|afternoon|evening|end)|at (last|first|midnight|lunchtime|the end)|by the|early|that (night|evening|morning|afternoon)|the next|once|as soon as|during|straight away|a (few|little|moment|minute|week|day)|one (day|morning|evening)|last|yesterday|this (morning|afternoon)|without warning|all of a sudden|when|then)\b/i;

function checkBasics(t) {
  const s = H.norm(t);
  if (s.split(" ").length < 3) return "Write a whole sentence.";
  if (!H.cap(s)) return "Start with a capital letter.";
  if (!H.end(s)) return "End with a full stop (or ! or ?).";
  return null;
}
function oneSentence(t) {
  const n = H.sents(t).length;
  if (n > 1) return "This should be one sentence, so there should only be one full stop, at the end.";
  return null;
}
function noCommaSplice(t) {
  if (/,\s+(i|he|she|we|they|it|you)\s+/i.test(H.norm(t)) && !/\b(so|but|because|when|after|as|while|although|who|which|if|until|before|since|and|or)\b/i.test(H.norm(t).split(",").slice(1).join(","))) {
    const first = H.low(t).split(",")[0];
    if (!/^(when|after|as|while|although|if|until|before|since|because|once)\b/.test(first)) return "A comma can't join two sentences. Use a full stop, or a joining word.";
  }
  return null;
}

/* ---------- Diagnostic: 27 questions ---------- */
const DIAG = [
  // Where a sentence ends: spotting
  { id: "b1", s: "bound", sub: "spot", type: "judge", say: "strip", q: "Is this sentence correct, or does it need fixing?", text: "Ben likes football he goes every week.", ans: false, fix: "Ben likes football. He goes every week.", tag: "missed-run-on" },
  { id: "b2", s: "bound", sub: "spot", type: "judge", say: "strip", q: "Is this sentence correct, or does it need fixing?", text: "Ben likes football, he goes every week.", ans: false, fix: "Ben likes football. He goes every week.", tag: "comma-splice" },
  { id: "b3", s: "bound", sub: "spot", type: "judge", say: "strip", q: "Is this sentence correct, or does it need fixing?", text: "When the bell rang, we ran outside to play.", ans: true, fix: "It is correct: when joins the two ideas.", tag: "over-correct" },
  // Where a sentence ends: fixing
  { id: "b4", s: "bound", sub: "fix", type: "stops", say: "strip", q: "This should be two sentences. Tap where the full stop should go.", text: "The dog barked loudly it wanted its dinner.", ans: [3], tag: "missed-run-on" },
  { id: "b5", s: "bound", sub: "fix", type: "stops", say: "strip", q: "This should be three sentences. Tap where the full stops should go.", text: "We went to the beach the sun was hot we built a huge sandcastle.", ans: [4, 8], tag: "missed-run-on" },
  { id: "b6", s: "bound", sub: "fix", type: "stops", say: "strip", q: "This should be two sentences. Tap where the full stop should go.", text: "Mia missed the bus, she had to walk to school.", ans: [3], tag: "comma-splice" },
  // Complete sentences
  { id: "f1", s: "frag", type: "choice", q: "Which one is a complete sentence?", opts: [
    { t: "Because it was raining.", tag: "frag-subordinate" },
    { t: "We stayed inside because it was raining.", ok: true },
    { t: "When we got home.", tag: "frag-subordinate" },
    { t: "The big red bus.", tag: "frag-no-verb" }] },
  { id: "f2", s: "frag", type: "judge", q: "Is this a complete sentence?", text: "After we finished our lunch.", ans: false, fix: "After we finished our lunch, we went outside.", labels: ["Complete sentence", "Not complete"], tag: "frag-subordinate" },
  { id: "f3", s: "frag", type: "choice", q: "Which ending makes this a complete sentence?", text: "Although it was cold, ___", opts: [
    { t: "and windy.", tag: "frag-no-verb" },
    { t: "because of the snow.", tag: "frag-subordinate" },
    { t: "we went to the park.", ok: true },
    { t: "the frosty morning.", tag: "frag-no-verb" }] },
  // Joining words
  { id: "j1", s: "join", type: "choice", q: "Choose the best joining word.", text: "I put on my coat ___ it was cold.", opts: [
    { t: "but", tag: "conj-meaning" }, { t: "because", ok: true }, { t: "so", tag: "conj-meaning" }, { t: "and then", tag: "and-then" }] },
  { id: "j2", s: "join", type: "choice", q: "Choose the best joining word.", text: "It was raining, ___ we still went to the park.", opts: [
    { t: "because", tag: "conj-meaning" }, { t: "so", tag: "conj-meaning" }, { t: "when", tag: "conj-meaning" }, { t: "but", ok: true }] },
  { id: "j3", s: "join", type: "choice", q: "What is the best way to join these two sentences?", text: "Sam was tired. Sam went to bed early.", say: "prompt", opts: [
    { t: "Sam was tired and Sam went to bed early.", tag: "and-only" },
    { t: "Sam was tired, he went to bed early.", tag: "comma-splice" },
    { t: "Sam was tired, so he went to bed early.", ok: true },
    { t: "Sam was tired he went to bed early.", tag: "missed-run-on" }] },
  { id: "j4", s: "join", type: "choice", q: "Choose the right word.", text: "My sister, ___ is nine, loves swimming.", opts: [
    { t: "who", ok: true }, { t: "which", tag: "relative-word" }, { t: "what", tag: "relative-word" }, { t: "she", tag: "comma-splice" }] },
  // Linking events
  { id: "l1", s: "link", type: "choice", q: "This uses \"and then\" a lot. Which is the best way to write it?", text: "We went to the zoo and then we saw the lions and then we had lunch.", say: "prompt", opts: [
    { t: "We went to the zoo, then we saw the lions, then we had lunch.", tag: "comma-splice" },
    { t: "We went to the zoo and we saw the lions and we had lunch.", tag: "and-then" },
    { t: "We went to the zoo. First, we saw the lions. After that, we had lunch.", ok: true },
    { t: "We went to the zoo then we saw the lions then we had lunch.", tag: "missed-run-on" }] },
  { id: "l2", s: "link", type: "choice", q: "Choose the best start for the second sentence.", text: "We waited for ages. ___ the bus arrived.", opts: [
    { t: "And then", tag: "and-then" }, { t: "Eventually,", ok: true }, { t: "Because", tag: "conj-meaning" }, { t: "So then", tag: "and-then" }] },
  { id: "l3", s: "link", type: "choice", q: "Which sentence is punctuated correctly?", say: "prompt", opts: [
    { t: "After the film we, went for pizza.", tag: "comma-place" },
    { t: "After, the film we went for pizza.", tag: "comma-place" },
    { t: "After the film. We went for pizza.", tag: "frag-subordinate" },
    { t: "After the film, we went for pizza.", ok: true }] },
  { id: "l4", s: "link", type: "choice", q: "Which words show that time has passed?", text: "We planted the seed in spring. ___, it was taller than me.", opts: [
    { t: "By the summer", ok: true }, { t: "And then", tag: "and-then" }, { t: "Next to it", tag: "adverbial-meaning" }, { t: "Because", tag: "conj-meaning" }] },
  // Words that agree
  { id: "a1", s: "agree", type: "choice", q: "Choose the right word.", text: "We ___ late for school.", opts: [
    { t: "was", tag: "was-were" }, { t: "were", ok: true }, { t: "be", tag: "nonstandard-verb" }] },
  { id: "a2", s: "agree", type: "choice", q: "Choose the right word.", text: "Yesterday I ___ all my homework.", opts: [
    { t: "done", tag: "done-seen" }, { t: "doed", tag: "irregular-past" }, { t: "did", ok: true }, { t: "do", tag: "tense-shift" }] },
  { id: "a3", s: "agree", type: "choice", q: "Choose the right word.", text: "The dogs ___ across the field every morning.", opts: [
    { t: "runs", tag: "s-agreement" }, { t: "run", ok: true }, { t: "is running", tag: "s-agreement" }, { t: "running", tag: "missing-helper" }] },
  { id: "a4", s: "agree", type: "choice", q: "Which sentence is written in Standard English?", opts: [
    { t: "Me and Tom was playing outside.", tag: "was-were" },
    { t: "They was playing outside.", tag: "was-were" },
    { t: "They were playing outside.", ok: true },
    { t: "They playing outside.", tag: "missing-helper" }] },
  // Staying in the past
  { id: "t1", s: "tense", type: "choice", q: "Choose the right word.", text: "Last week, we visited the castle and ___ a knight's sword.", opts: [
    { t: "see", tag: "tense-shift" }, { t: "seen", tag: "done-seen" }, { t: "saw", ok: true }, { t: "sees", tag: "tense-shift" }] },
  { id: "t2", s: "tense", type: "judge", q: "Is this sentence correct, or does it need fixing?", text: "I opened the door and the cat runs out into the garden.", ans: false, fix: "I opened the door and the cat ran out into the garden.", tag: "tense-shift" },
  { id: "t3", s: "tense", type: "choice", q: "Which sentence stays in the past tense?", opts: [
    { t: "Ali grabbed his bag and runs to the gate.", tag: "tense-shift" },
    { t: "Ali grabs his bag and ran to the gate.", tag: "tense-shift" },
    { t: "Ali grabbed his bag and run to the gate.", tag: "irregular-past" },
    { t: "Ali grabbed his bag and ran to the gate.", ok: true }] },
  // Punctuating speech
  { id: "s1", s: "speech", type: "choice", say: "prompt", q: "Which one is punctuated correctly?", opts: [
    { t: "“Come here” shouted Mum!", tag: "speech-punct-outside" },
    { t: "“Come here!” shouted Mum.", ok: true },
    { t: "Come here! shouted Mum.", tag: "speech-no-marks" },
    { t: "“Come here! shouted Mum.”", tag: "speech-marks-wrap" }] },
  { id: "s2", s: "speech", type: "choice", say: "prompt", q: "Which one is punctuated correctly?", opts: [
    { t: "“Can I have a biscuit,” asked Leo?", tag: "speech-punct-outside" },
    { t: "“Can I have a biscuit? asked Leo.”", tag: "speech-marks-wrap" },
    { t: "“Can I have a biscuit” asked Leo?", tag: "speech-punct-outside" },
    { t: "“Can I have a biscuit?” asked Leo.", ok: true }] },
  { id: "s3", s: "speech", type: "choice", say: "prompt", q: "Which one is punctuated correctly?", opts: [
    { t: "Priya said, “The film starts at six.”", ok: true },
    { t: "Priya said “The film starts at six”.", tag: "speech-punct-outside" },
    { t: "Priya said, “the film starts at six.”", tag: "speech-capital" },
    { t: "Priya said, The film starts at six.", tag: "speech-no-marks" }] }
];

/* ---------- Writing task ---------- */
const WRITING = {
  prompts: ["A day out I remember", "A time something went wrong", "The best thing I did in the holidays"],
  ask: "Tell what happened, in order. Write at least 5 sentences. Check your full stops before you finish."
};

/* ---------- Practice sets ---------- */
const PRACTICE = {
  bound: [
    { id: "pb1", type: "judge", say: "strip", q: "Correct, or does it need fixing?", text: "My cat is fluffy she sleeps on my bed.", ans: false, tag: "missed-run-on", fb: "Two ideas: my cat is fluffy / she sleeps on my bed. It needs a full stop after fluffy." },
    { id: "pb2", type: "judge", say: "strip", q: "Correct, or does it need fixing?", text: "Tom ran to the shop because he needed milk.", ans: true, tag: "over-correct", fb: "It's correct: because joins the two ideas." },
    { id: "pb3", type: "judge", say: "strip", q: "Correct, or does it need fixing?", text: "It was snowing, we built a snowman.", ans: false, tag: "comma-splice", fb: "The comma is trying to join two sentences. Use a full stop (It was snowing. We built a snowman.) or so." },
    { id: "pb4", type: "stops", say: "strip", q: "Tap where the full stop should go.", text: "I love pizza my favourite topping is pineapple.", ans: [2], tag: "missed-run-on", fb: "I love pizza. My favourite topping is pineapple." },
    { id: "pb5", type: "stops", say: "strip", q: "This should be three sentences. Tap where the full stops go.", text: "The bell rang everyone lined up the teacher counted us.", ans: [2, 5], tag: "missed-run-on", fb: "The bell rang. Everyone lined up. The teacher counted us." },
    { id: "pb6", type: "stops", say: "strip", q: "Swap the comma for a full stop. Tap where it should go.", text: "Zara found a key, it was old and rusty.", ans: [3], tag: "comma-splice", fb: "Zara found a key. It was old and rusty." },
    { id: "pb7", type: "choice", say: "prompt", q: "Here are four ways to fix \"The film was funny we laughed a lot.\" Which one is still wrong?", opts: [
      { t: "The film was funny. We laughed a lot.", tag: "over-correct", fb: "This one is right: a full stop and a capital." },
      { t: "The film was funny, we laughed a lot.", ok: true, fb: "Yes. The comma can't join two sentences." },
      { t: "The film was funny, so we laughed a lot.", tag: "over-correct", fb: "This one is right: so joins the ideas." },
      { t: "We laughed a lot because the film was funny.", tag: "over-correct", fb: "This one is right: because joins the ideas." }] },
    { id: "pb8", type: "write", q: "Fix this run-on sentence in your own way.", text: "The rain stopped we went outside.", tag: "missed-run-on",
      model: "The rain stopped. We went outside.  Or: When the rain stopped, we went outside.",
      check: t => {
        const m = H.missing(t, ["rain", "stopped", "outside"]); if (m.length) return "Keep all the ideas: you need the word " + m[0] + ".";
        const b = checkBasics(t); if (b) return b;
        if (H.andThen(t)) return "Try it without \"and then\".";
        const ss = H.sents(t);
        if (ss.length >= 2) { if (!ss.every(H.cap)) return "Each new sentence needs a capital letter."; return null; }
        if (/\b(so|because|when|after|as|once|and)\b/i.test(t)) return noCommaSplice(t);
        if (/,/.test(t)) return "A comma can't join two sentences. Use a full stop and a capital, or a joining word like so or when.";
        return "It's still one run-on. Add a full stop and a capital, or a joining word like so or when.";
      } }
  ],
  frag: [
    { id: "pf1", type: "judge", q: "Is this a complete sentence?", labels: ["Complete sentence", "Not complete"], text: "When the lights went out.", ans: false, tag: "frag-subordinate", fb: "When the lights went out… what happened? It needs a main idea." },
    { id: "pf2", type: "judge", q: "Is this a complete sentence?", labels: ["Complete sentence", "Not complete"], text: "The lights went out.", ans: true, tag: "frag-subordinate", fb: "Yes: it makes sense on its own." },
    { id: "pf3", type: "judge", q: "Is this a complete sentence?", labels: ["Complete sentence", "Not complete"], text: "The tall boy with the green hat.", ans: false, tag: "frag-no-verb", fb: "There's no verb. What did the tall boy do?" },
    { id: "pf4", type: "choice", q: "Which one is a complete sentence?", opts: [
      { t: "If you see a fox.", tag: "frag-subordinate", fb: "If you see a fox… what then?" },
      { t: "Running down the hill.", tag: "missing-helper", fb: "Who was running? It needs a doer and a helper: I was running down the hill." },
      { t: "Jade laughed.", ok: true, fb: "Yes. Two words can be a whole sentence if they make sense on their own." },
      { t: "Which was really funny.", tag: "frag-subordinate", fb: "What was funny? It needs a main idea." }] },
    { id: "pf5", type: "choice", q: "Which one turns \"After the party.\" into a complete sentence?", opts: [
      { t: "After the party and the games.", tag: "frag-no-verb", fb: "Still no main idea: what happened after the party?" },
      { t: "After the party, we were very tired.", ok: true, fb: "Yes: we were very tired is the main idea." },
      { t: "After the party because it was late.", tag: "frag-subordinate", fb: "Two parts that both need a main idea." },
      { t: "After the party, the cake.", tag: "frag-no-verb", fb: "No verb: what did the cake do?" }] },
    { id: "pf6", type: "write", q: "Finish this so it makes sense on its own.", text: "Because I was hungry, …", tag: "frag-subordinate",
      model: "Because I was hungry, I ate two sandwiches.",
      check: t => {
        if (!/^because i was hungry\b/i.test(H.norm(t))) return "Start with: Because I was hungry,";
        const rest = H.norm(t).replace(/^because i was hungry,?/i, "").trim();
        if (rest.split(" ").filter(Boolean).length < 2) return "Add the main idea: what did you do because you were hungry?";
        if (!/^because i was hungry,/i.test(H.norm(t))) return "Put a comma after hungry.";
        return checkBasics(t) || oneSentence(t);
      } },
    { id: "pf7", type: "write", q: "Turn this into a complete sentence.", text: "When we got to the beach.", tag: "frag-subordinate",
      model: "When we got to the beach, we ran into the sea.  Or: We had an ice cream when we got to the beach.",
      check: t => {
        if (!/when we got to the beach/i.test(H.norm(t))) return "Keep the words: when we got to the beach.";
        if (H.words(t).length < 9) return "Add the main idea: what happened when you got to the beach?";
        const b = checkBasics(t); if (b) return b;
        if (/^when we got to the beach\s+\w/i.test(H.norm(t))) return "Put a comma after beach.";
        return oneSentence(t);
      } }
  ],
  join: [
    { id: "pj1", type: "choice", q: "Choose the best joining word.", text: "I was thirsty, ___ I had a drink of water.", opts: [
      { t: "because", tag: "conj-meaning", fb: "Because would mean the drink made you thirsty." }, { t: "so", ok: true, fb: "Yes: so tells what happened as a result." },
      { t: "but", tag: "conj-meaning", fb: "But shows a surprise. Having a drink isn't a surprise." }, { t: "if", tag: "conj-meaning", fb: "If would mean it might happen." }] },
    { id: "pj2", type: "choice", q: "Choose the best joining word.", text: "I had a drink of water ___ I was thirsty.", opts: [
      { t: "so", tag: "conj-meaning", fb: "So would mean the drink made you thirsty." }, { t: "until", tag: "conj-meaning", fb: "Until is about time." },
      { t: "because", ok: true, fb: "Yes: because tells why." }, { t: "but", tag: "conj-meaning", fb: "But shows a surprise." }] },
    { id: "pj3", type: "choice", q: "Choose the best joining word.", text: "I wanted to go out, ___ it was too windy.", opts: [
      { t: "but", ok: true, fb: "Yes: but shows something different from what you wanted." }, { t: "so", tag: "conj-meaning", fb: "So would mean the wind happened because you wanted to go out." },
      { t: "because", tag: "conj-meaning", fb: "The wind isn't the reason you wanted to go out." }, { t: "when", tag: "conj-meaning", fb: "When is about time; this is a problem." }] },
    { id: "pj4", type: "choice", q: "Choose the best joining word.", text: "Wait here ___ I come back.", opts: [
      { t: "because", tag: "conj-meaning", fb: "Because tells why. This is about how long." }, { t: "but", tag: "conj-meaning", fb: "But shows a surprise." },
      { t: "so", tag: "conj-meaning", fb: "So tells a result." }, { t: "until", ok: true, fb: "Yes: until tells how long to wait." }] },
    { id: "pj5", type: "choice", q: "Choose the best joining word.", text: "___ it was late, we kept on playing.", opts: [
      { t: "Because", tag: "conj-meaning", fb: "Being late isn't the reason we kept playing." }, { t: "Although", ok: true, fb: "Yes: although means even though. It was late, but we still played." },
      { t: "If", tag: "conj-meaning", fb: "If means it might happen." }, { t: "So", tag: "conj-meaning", fb: "So can't start this sentence." }] },
    { id: "pj6", type: "choice", q: "Choose the right word.", text: "We saw a dog ___ had three legs.", opts: [
      { t: "what", tag: "relative-word", fb: "What isn't Standard English here. Use which or that." }, { t: "which", ok: true, fb: "Yes. That would also work." },
      { t: "it", tag: "missed-run-on", fb: "That makes a run-on: We saw a dog it had three legs." }, { t: "and then", tag: "and-then", fb: "And then means another event happened." }] },
    { id: "pj7", type: "write", q: "Join these with a joining word that is not \"and\".", text: "The road was icy. We walked slowly.", tag: "and-only",
      model: "The road was icy, so we walked slowly.  Or: We walked slowly because the road was icy.",
      check: t => {
        const m = H.missing(t, ["road", "icy", "walked", "slowly"]); if (m.length) return "Keep all the ideas: you need the word " + m[0] + ".";
        const b = checkBasics(t); if (b) return b;
        if (!/\b(so|because|as|since|when|while|although|though)\b/i.test(t)) return /\band\b/i.test(t) ? "Use a joining word that isn't and: so or because." : "Use a joining word: so or because.";
        return oneSentence(t);
      } },
    { id: "pj8", type: "write", q: "Join these using who.", text: "My uncle lives in Spain. He makes the best pancakes.", tag: "relative-word",
      model: "My uncle, who lives in Spain, makes the best pancakes.",
      check: t => {
        if (!H.has(t, "who")) return "Use the word who.";
        if (/\bwho he\b/i.test(t)) return "Who replaces he, so you don't need both.";
        const m = H.missing(t, ["uncle", "spain", "pancakes"]); if (m.length) return "Keep all the ideas: you need the word " + m[0] + ".";
        return checkBasics(t) || oneSentence(t);
      } }
  ],
  link: [
    { id: "pl1", type: "choice", q: "Choose the best start for the second sentence.", text: "We packed the car. ___ we set off for the seaside.", opts: [
      { t: "And then", tag: "and-then", fb: "Try a time phrase instead of and then." }, { t: "Because", tag: "conj-meaning", fb: "Because tells why, not when." },
      { t: "Early the next morning,", ok: true, fb: "Yes: a time phrase, then a comma." }, { t: "Under the bridge,", tag: "adverbial-meaning", fb: "That tells where, not when." }] },
    { id: "pl2", type: "choice", say: "prompt", q: "Which sentence has the comma in the right place?", opts: [
      { t: "Later, that day we found the missing cat.", tag: "comma-place", fb: "The whole opener is Later that day." },
      { t: "Later that day we, found the missing cat.", tag: "comma-place", fb: "The comma goes straight after the opener." },
      { t: "Later that day, we found the missing cat.", ok: true, fb: "Yes: the comma comes after the whole time phrase." },
      { t: "Later that day we found, the missing cat.", tag: "comma-place", fb: "The comma goes straight after the opener." }] },
    { id: "pl3", type: "choice", q: "Which word shows two things happening at the same time?", text: "Dad cooked the dinner. ___, I laid the table.", opts: [
      { t: "Finally", tag: "adverbial-meaning", fb: "Finally means at the end." }, { t: "Meanwhile", ok: true, fb: "Yes: meanwhile means at the same time." },
      { t: "Before", tag: "adverbial-meaning", fb: "Before means earlier." }, { t: "And then", tag: "and-then", fb: "And then means one after the other." }] },
    { id: "pl4", type: "choice", q: "Which word fits the end of a story best?", text: "___, we arrived home, tired but happy.", opts: [
      { t: "Suddenly", tag: "adverbial-meaning", fb: "Suddenly is for a surprise." }, { t: "First", tag: "adverbial-meaning", fb: "First is for the start." },
      { t: "And then", tag: "and-then", fb: "Try a time word that shows the end." }, { t: "Finally", ok: true, fb: "Yes: finally shows the end." }] },
    { id: "pl5", type: "write", q: "Rewrite this without \"and then\". Start new sentences with time words.", text: "I woke up and then I had breakfast and then I went to school.", tag: "and-then",
      model: "I woke up early. After breakfast, I went to school.  Or: First, I woke up. Next, I had breakfast. Finally, I went to school.",
      check: t => {
        if (H.andThen(t)) return "There's still an \"and then\". Replace it with a full stop and a time word.";
        const m = H.missing(t, ["woke", "breakfast", "school"]); if (m.length) return "Keep all the events: you need the word " + m[0] + ".";
        const b = checkBasics(t); if (b) return b;
        const ss = H.sents(t);
        if (ss.length < 2) return "Use at least two sentences, with a full stop between them.";
        if (!ss.every(H.cap)) return "Each new sentence needs a capital letter.";
        if (!ss.slice(1).some(s => TIME_WORDS.test(s) && !/^then\b/i.test(s))) return "Start one of your sentences with a time word, such as Next, After that or Later.";
        return null;
      } },
    { id: "pl6", type: "write", q: "Write one sentence about yesterday that starts with a time phrase and a comma.", text: "For example, start with: After school,   or   In the morning,", say: "plain", tag: "comma-place",
      model: "After school, I played football with my brother.",
      check: t => {
        const s = H.norm(t);
        const b = checkBasics(t); if (b) return b;
        if (!TIME_WORDS.test(s)) return "Start with a time phrase, such as After school or In the morning.";
        if (!/^[^,]{3,35},\s+\S/.test(s)) return "Put a comma straight after your time phrase.";
        if (H.words(s.split(",").slice(1).join(",")).length < 3) return "Say what you did after the comma.";
        return oneSentence(t);
      } }
  ],
  agree: [
    { id: "pa1", type: "choice", q: "Choose the right word.", text: "You ___ brilliant in the play!", opts: [
      { t: "was", tag: "was-were", fb: "In Standard English it's you were." }, { t: "were", ok: true, fb: "Yes: you were." }, { t: "be", tag: "nonstandard-verb", fb: "Use were." }] },
    { id: "pa2", type: "choice", q: "Choose the right word.", text: "My friends ___ waiting at the gate.", opts: [
      { t: "is", tag: "s-agreement", fb: "Friends is more than one, so use were." }, { t: "was", tag: "was-were", fb: "Friends is more than one, so use were." }, { t: "were", ok: true, fb: "Yes: my friends were." }] },
    { id: "pa3", type: "choice", q: "Choose the right word.", text: "She ___ the best painting in the class.", opts: [
      { t: "done", tag: "done-seen", fb: "Done needs a helper: she has done. Here, use did." }, { t: "did", ok: true, fb: "Yes: she did." }, { t: "doed", tag: "irregular-past", fb: "Do changes to did." }] },
    { id: "pa4", type: "choice", q: "Choose the right word.", text: "I ___ a shooting star last night.", opts: [
      { t: "seen", tag: "done-seen", fb: "Seen needs a helper: I have seen. Here, use saw." }, { t: "see", tag: "tense-shift", fb: "Last night is in the past, so use saw." }, { t: "saw", ok: true, fb: "Yes: I saw." }] },
    { id: "pa5", type: "choice", q: "Choose the right word.", text: "The children ___ to the park every Sunday.", opts: [
      { t: "goes", tag: "s-agreement", fb: "Children is more than one: the children go." }, { t: "go", ok: true, fb: "Yes: the children go." }, { t: "going", tag: "missing-helper", fb: "Going needs a helper: are going." }] },
    { id: "pa6", type: "choice", q: "Choose the right word.", text: "My brother ___ the piano.", opts: [
      { t: "play", tag: "s-agreement", fb: "One brother: my brother plays." }, { t: "playing", tag: "missing-helper", fb: "Playing needs a helper: is playing." }, { t: "plays", ok: true, fb: "Yes: my brother plays." }] },
    { id: "pa7", type: "choice", q: "Which sentence is written in Standard English?", opts: [
      { t: "We was going to the shops.", tag: "was-were", fb: "In Standard English it's we were." },
      { t: "Us was going to the shops.", tag: "was-were", fb: "It's we were." },
      { t: "We were going to the shops.", ok: true, fb: "Yes." },
      { t: "We going to the shops.", tag: "missing-helper", fb: "Going needs a helper: we were going." }] }
  ],
  tense: [
    { id: "pt1", type: "choice", q: "Choose the right word.", text: "Yesterday, Ella ___ to the library.", opts: [
      { t: "goes", tag: "tense-shift", fb: "Yesterday is in the past." }, { t: "went", ok: true, fb: "Yes: go changes to went." }, { t: "goed", tag: "irregular-past", fb: "Go changes to went." }, { t: "go", tag: "tense-shift", fb: "Yesterday is in the past." }] },
    { id: "pt2", type: "judge", q: "Correct, or does it need fixing?", text: "We walked to the river and we see a heron.", ans: false, tag: "tense-shift", fb: "Walked is past, but see is present. It should be saw." },
    { id: "pt3", type: "judge", q: "Correct, or does it need fixing?", text: "The dog barked and chased the ball across the grass.", ans: true, tag: "over-correct", fb: "It's correct: barked and chased are both past." },
    { id: "pt4", type: "choice", q: "Choose the right word.", text: "The ball flew over the fence and ___ the window.", opts: [
      { t: "hits", tag: "tense-shift", fb: "Flew is past, so use the past: hit." }, { t: "hitted", tag: "irregular-past", fb: "Hit stays the same in the past." }, { t: "hit", ok: true, fb: "Yes: hit is the same in the past." }, { t: "hitting", tag: "missing-helper", fb: "Hitting needs a helper." }] },
    { id: "pt5", type: "choice", q: "Choose the right word.", text: "Max ___ the ball and threw it back.", opts: [
      { t: "caught", ok: true, fb: "Yes: catch changes to caught." }, { t: "catched", tag: "irregular-past", fb: "Catch changes to caught." }, { t: "catches", tag: "tense-shift", fb: "Threw is past, so use caught." }, { t: "catch", tag: "tense-shift", fb: "Threw is past, so use caught." }] },
    { id: "pt6", type: "choice", q: "Which verb is in the wrong tense?", text: "Gran smiled, opened the box and finds a puppy.", opts: [
      { t: "smiled", tag: "tense-shift", fb: "Smiled is past, like the others should be." }, { t: "opened", tag: "tense-shift", fb: "Opened is past." }, { t: "finds", ok: true, fb: "Yes: it should be found." }] },
    { id: "pt7", type: "write", q: "Write this in the past tense.", text: "I run to the door and I see a parcel.", tag: "tense-shift",
      model: "I ran to the door and I saw a parcel.",
      check: t => {
        if (/\bruns?\b/i.test(t) || /\bsees?\b/i.test(t)) return "Run and see are still in the present. What are they in the past?";
        if (H.has(t, "runned") || H.has(t, "seed")) return "Run and see change: ran, saw.";
        if (!H.has(t, "ran")) return "Run changes to ran.";
        if (!H.has(t, "saw")) return "See changes to saw.";
        const m = H.missing(t, ["door", "parcel"]); if (m.length) return "Keep the word " + m[0] + ".";
        return checkBasics(t);
      } }
  ],
  speech: [
    { id: "ps1", type: "choice", say: "prompt", q: "Which one is punctuated correctly?", opts: [
      { t: "“I’m starving”, said Jack.", tag: "speech-punct-outside", fb: "The comma goes inside the inverted commas." },
      { t: "“I’m starving,” Said Jack.", tag: "speech-capital", fb: "Said doesn't need a capital: the sentence carries on." },
      { t: "I’m starving, said Jack.", tag: "speech-no-marks", fb: "The spoken words need inverted commas." },
      { t: "“I’m starving,” said Jack.", ok: true, fb: "Yes: the comma is inside." }] },
    { id: "ps2", type: "choice", say: "prompt", q: "Which one is punctuated correctly?", opts: [
      { t: "Nia whispered, “over here.”", tag: "speech-capital", fb: "The first spoken word needs a capital: Over." },
      { t: "Nia whispered, “Over here.”", ok: true, fb: "Yes." },
      { t: "Nia whispered “Over here”.", tag: "speech-punct-outside", fb: "Put a comma after whispered, and the full stop inside." },
      { t: "“Nia whispered, over here.”", tag: "speech-marks-wrap", fb: "Only the spoken words go inside." }] },
    { id: "ps3", type: "choice", say: "prompt", q: "Which one is punctuated correctly?", opts: [
      { t: "“Where are you going?” asked Dad.", ok: true, fb: "Yes: the question mark is inside." },
      { t: "“Where are you going.” asked Dad?", tag: "speech-punct-outside", fb: "The question mark belongs to the spoken words, inside the inverted commas." },
      { t: "“Where are you going?” Asked Dad.", tag: "speech-capital", fb: "Asked doesn't need a capital." },
      { t: "“Where are you going? asked Dad.”", tag: "speech-marks-wrap", fb: "Only the spoken words go inside." }] },
    { id: "ps4", type: "choice", q: "Which words did Mum actually say?", text: "Hurry up, we’re late, called Mum.", opts: [
      { t: "Hurry up, we’re late, called Mum", tag: "speech-marks-wrap", fb: "Mum didn't say \"called Mum\"." },
      { t: "Hurry up, we’re late", ok: true, fb: "Yes: so “Hurry up, we’re late,” called Mum." },
      { t: "called Mum", tag: "speech-marks-wrap", fb: "Those words tell us who spoke." }] },
    { id: "ps5", type: "write", q: "Add the inverted commas and punctuation.", text: "Stop that said the teacher", tag: "speech-punct-outside",
      model: "“Stop that!” said the teacher.  Or: “Stop that,” said the teacher.",
      check: t => {
        const s = H.norm(t);
        if (!/"/.test(s)) return "Add inverted commas round the words the teacher said. On a keyboard, use Shift and 2.";
        if (/^"stop that/.test(s)) return "The first spoken word needs a capital: Stop.";
        if (/^"Stop that"\s*[,!.]/.test(s)) return "Put the comma or ! inside the inverted commas.";
        if (/^"Stop that said/i.test(s)) return "Only the spoken words go inside the inverted commas.";
        if (!/^"Stop that[,!]"/.test(s)) return "Start like this: \"Stop that,\" or \"Stop that!\"";
        if (/^"Stop that[,!]"\s+Said/.test(s)) return "said doesn't need a capital.";
        if (!/^"Stop that[,!]"\s+said the teacher\.$/.test(s)) return "Finish with: said the teacher.";
        return null;
      } },
    { id: "ps6", type: "write", q: "Write what Mia might shout. Use inverted commas.", text: "Start with: Mia shouted,", tag: "speech-no-marks",
      model: "Mia shouted, “Watch out!”",
      check: t => {
        const s = H.norm(t);
        if (!/^Mia shouted/.test(s)) return "Start with: Mia shouted,";
        if (!/^Mia shouted,/.test(s)) return "Put a comma after shouted.";
        if (!/"/.test(s)) return "Put inverted commas round Mia's words.";
        if (!/^Mia shouted, "[A-Z]/.test(s)) return "Open the inverted commas, then start Mia's words with a capital letter.";
        if (/"\s*[.!?]$/.test(s) && !/[.!?]"$/.test(s)) return "Put the ! or full stop inside the inverted commas.";
        if (!/^Mia shouted, "[A-Z][^"]*[.!?]"$/.test(s)) return "Close the inverted commas at the end, with ! or a full stop inside.";
        return null;
      } }
  ]
};

/* ---------- Marking ---------- */
/* Choice options are authored in a varied order (the right answer moves about), so they are shown as written. */
function markItem(item, a) {
  /* returns {ok, tags[]} */
  if (a === undefined || a === null) return { ok: false, tags: [], none: true };
  if (item.type === "judge") return a === item.ans ? { ok: true, tags: [] } : { ok: false, tags: [item.tag] };
  if (item.type === "choice") {
    const o = item.opts[a]; if (!o) return { ok: false, tags: [] };
    return o.ok ? { ok: true, tags: [] } : { ok: false, tags: o.tag ? [o.tag] : [] };
  }
  if (item.type === "stops") {
    const set = new Set(a), want = new Set(item.ans);
    const miss = item.ans.some(i => !set.has(i)), extra = a.some(i => !want.has(i));
    const tags = []; if (miss) tags.push(item.tag); if (extra) tags.push("random-stops");
    return { ok: !miss && !extra, tags };
  }
  if (item.type === "write") { const msg = item.check(a); return msg ? { ok: false, tags: [item.tag], msg } : { ok: true, tags: [] }; }
  return { ok: false, tags: [] };
}
function statusOf(right, total) {
  if (!total) return null;
  const p = right / total;
  return p >= 0.75 ? "secure" : p >= 0.5 ? "developing" : "focus";
}
const STATUS_WORD = { secure: "Secure", developing: "Developing", focus: "Focus" };
const STATUS_PUPIL = { secure: "Strong", developing: "Getting there", focus: "Next step" };
const STATUS_MARK = { secure: "●", developing: "◐", focus: "○" };

function scoreRecord(rec) {
  const out = {}; const answers = (rec.diag && rec.diag.answers) || {};
  for (const s of STRANDS) out[s.id] = { right: 0, total: 0, answered: 0, tags: {} };
  out.bound.spot = { right: 0, total: 0 }; out.bound.fix = { right: 0, total: 0 };
  for (const it of DIAG) {
    const r = out[it.s]; r.total++;
    const a = answers[it.id]; if (a === undefined) continue;
    r.answered++;
    const m = markItem(it, a);
    if (m.ok) r.right++;
    for (const t of m.tags) r.tags[t] = (r.tags[t] || 0) + 1;
    if (it.sub) { r[it.sub].total++; if (m.ok) r[it.sub].right++; }
  }
  for (const s of STRANDS) { const r = out[s.id]; r.status = r.answered ? statusOf(r.right, r.total) : null; }
  return out;
}

/* ---------- Writing analysis ---------- */
const SUBORD = ["because", "so", "but", "when", "if", "although", "while", "until", "after", "before", "since", "unless", "as soon as", "who", "which", "or"];
function analyseWriting(text) {
  const t = H.norm(text);
  const words = H.words(t);
  const out = { words: words.length, sentences: 0, avg: 0, longest: 0, andThen: 0, thenStarts: 0, andStarts: 0, longRuns: [], splices: [], noCaps: 0, openers: 0, topOpener: "", topOpenerN: 0, conj: [], timeStarts: 0 };
  if (!words.length) return out;
  const ss = H.sents(t);
  out.sentences = ss.length;
  const lens = ss.map(s => H.words(s).length);
  out.avg = Math.round(words.length / Math.max(1, ss.length) * 10) / 10;
  out.longest = Math.max(...lens);
  out.andThen = H.andThen(t);
  const firsts = ss.map(s => (H.words(s)[0] || ""));
  out.thenStarts = firsts.filter(w => w === "then").length;
  out.andStarts = firsts.filter(w => w === "and").length;
  out.noCaps = ss.filter(s => !H.cap(s)).length;
  const counts = {}; firsts.forEach(w => { if (w) counts[w] = (counts[w] || 0) + 1; });
  out.openers = Object.keys(counts).length;
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  if (top) { out.topOpener = top[0]; out.topOpenerN = top[1]; }
  out.conj = SUBORD.filter(c => new RegExp("\\b" + c + "\\b", "i").test(t));
  out.timeStarts = ss.filter(s => TIME_WORDS.test(s) && !/^(then|and then)\b/i.test(s)).length;
  ss.forEach((s, i) => {
    const n = lens[i]; const ands = (H.low(s).match(/\band\b/g) || []).length;
    if (n > 25 || ands >= 3) out.longRuns.push(s);
    /* possible comma splice: ", I/he/she/we/they/it + word" where the sentence doesn't open with a subordinate or a short opener */
    const parts = s.split(",");
    for (let k = 1; k < parts.length; k++) {
      const before = parts.slice(0, k).join(",").trim(), after = parts[k].trim();
      if (!/^(i|he|she|we|they|it|you|my|then)\s+\w+/i.test(after)) continue;
      if (/^(when|after|as|while|although|though|if|until|before|since|because|once|as soon as|suddenly|then|later|finally|eventually|first|next|meanwhile|soon|yes|no|oh|well)\b/i.test(before) && k === 1) continue;
      if (H.words(before).length <= 3 && k === 1) continue;
      if (/\b(said|asked|shouted|called|replied|whispered|yelled)\b/i.test(s) && /"/.test(s)) continue;
      out.splices.push(s); break;
    }
  });
  return out;
}
function writingFeedback(st) {
  const good = [], next = [];
  if (!st.words) return { good, next };
  if (st.sentences < 3 && st.words < 40) next.push("Write a little more next time, so you can show more of your sentences.");
  if (st.andThen >= 2) next.push(`You used "and then" ${st.andThen} times. Try starting a new sentence with a time word: Later, After that, Suddenly.`);
  if (st.longRuns.length) next.push(`One of your sentences is very long. Read it aloud: is there a place for a full stop?`);
  if (st.splices.length) next.push(`Check your commas. A comma can't join two sentences together.`);
  if (st.thenStarts >= 3) next.push(`${st.thenStarts} of your sentences start with "Then". Try other ways to start.`);
  if (st.noCaps) next.push(`Check that every sentence starts with a capital letter.`);
  if (st.sentences === 1 && st.words > 30) next.unshift("Your writing is all one sentence. Where does each idea end? Put full stops there.");
  const subs = st.conj.filter(c => !["so", "but", "or"].includes(c));
  if (subs.length >= 2) good.push(`You used joining words like ${subs.slice(0, 3).join(", ")}.`);
  if (st.timeStarts >= 2) good.push("You started sentences with time words.");
  if (!st.andThen && st.sentences >= 4 && !st.longRuns.length) good.push("You didn't use \"and then\" at all. Great.");
  if (st.sentences >= 5 && !st.longRuns.length && !st.splices.length && st.sentences > 1) good.push("Your full stops break your writing into clear sentences.");
  return { good, next: next.slice(0, 3) };
}

/* ---------- Practice plan ---------- */
function practicePlan(rec) {
  const sc = scoreRecord(rec); const w = rec.writing && rec.writing.stats;
  const order = STRANDS.map(s => s.id);
  const rank = { focus: 0, developing: 1 };
  const plan = order.filter(id => sc[id].status === "focus" || sc[id].status === "developing")
    .sort((a, b) => rank[sc[a].status] - rank[sc[b].status] || order.indexOf(a) - order.indexOf(b))
    .map(id => ({ id, why: "quiz" }));
  if (w) {
    if (w.andThen >= 2 && !plan.some(p => p.id === "link")) plan.push({ id: "link", why: "writing" });
    if ((w.longRuns.length || w.splices.length || (w.sentences === 1 && w.words > 30)) && !plan.some(p => p.id === "bound")) plan.push({ id: "bound", why: "writing" });
  }
  return plan;
}

/* ---------- Results file ---------- */
function cleanStr(v, max = 4000) { return typeof v === "string" ? v.slice(0, max) : ""; }
function cleanRecord(r) {
  if (!r || typeof r !== "object") return null;
  const name = cleanStr(r.name, 60).trim(); if (!name) return null;
  const out = { name, group: cleanStr(r.group, 30).trim(), started: cleanStr(r.started, 40), updated: cleanStr(r.updated, 40), secs: Math.max(0, Math.min(1e6, Number(r.secs) || 0)), diag: { answers: {}, done: !!(r.diag && r.diag.done) }, writing: { prompt: "", text: "", done: false }, practice: {} };
  const ans = (r.diag && r.diag.answers) || {};
  for (const it of DIAG) {
    const a = ans[it.id]; if (a === undefined) continue;
    if (it.type === "judge" && typeof a === "boolean") out.diag.answers[it.id] = a;
    if (it.type === "choice" && Number.isInteger(a) && a >= 0 && a < it.opts.length) out.diag.answers[it.id] = a;
    if (it.type === "stops" && Array.isArray(a)) out.diag.answers[it.id] = a.filter(Number.isInteger).filter(i => i >= 0 && i < 40).slice(0, 20);
  }
  if (r.writing) { out.writing.prompt = cleanStr(r.writing.prompt, 120); out.writing.text = cleanStr(r.writing.text, 6000); out.writing.done = !!r.writing.done; out.writing.skipped = !!r.writing.skipped; out.writing.stats = analyseWriting(out.writing.text); }
  for (const s of STRANDS) {
    const p = r.practice && r.practice[s.id]; if (!p || typeof p !== "object") continue;
    const items = {};
    for (const it of PRACTICE[s.id]) { const x = p.items && p.items[it.id]; if (x && typeof x === "object") items[it.id] = { first: !!x.first, tries: Math.min(99, Number(x.tries) || 0), shown: !!x.shown, done: !!x.done, tags: Array.isArray(x.tags) ? x.tags.filter(t => TAGS[t]).slice(0, 10) : [] }; }
    out.practice[s.id] = { items, done: !!p.done };
  }
  return out;
}
function encodeCode(obj) { return "SC1:" + btoa(unescape(encodeURIComponent(JSON.stringify(obj)))); }
function decodeCode(code) { return JSON.parse(decodeURIComponent(escape(atob(String(code).trim().replace(/^SC1:/, "").replace(/\s+/g, ""))))); }
const pupilKey = r => (r.name.trim().toLowerCase() + "|" + (r.group || "").trim().toLowerCase());
function progressAmount(r) { return Object.keys(r.diag.answers).length * 2 + (r.writing.done ? 5 : 0) + Object.values(r.practice).reduce((n, p) => n + Object.values(p.items).filter(x => x.done).length, 0); }

/* ---------- Shared tiny helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function stopsTokens(text) { return text.split(" "); }
function stopsRender(text, set) {
  /* returns the sentence with full stops placed after the chosen tokens */
  const tk = stopsTokens(text);
  return tk.map((w, i) => {
    let x = w; if (i > 0 && set.has(i - 1)) x = x.charAt(0).toUpperCase() + x.slice(1);
    if (set.has(i)) x = x.replace(/,$/, "") + ".";
    return x;
  }).join(" ");
}
function answerText(item, a) {
  if (a === undefined) return "No answer";
  if (item.type === "judge") return (item.labels || ["Correct", "Needs fixing"])[a ? 0 : 1];
  if (item.type === "choice") return item.opts[a] ? item.opts[a].t : "";
  if (item.type === "stops") return stopsRender(item.text, new Set(a));
  return String(a);
}
function rightText(item) {
  if (item.type === "judge") return (item.labels || ["Correct", "Needs fixing"])[item.ans ? 0 : 1] + (item.fix && !item.ans ? ": " + item.fix : "");
  if (item.type === "choice") return item.opts.filter(o => o.ok).map(o => o.t).join(" / ");
  if (item.type === "stops") return stopsRender(item.text, new Set(item.ans));
  return item.model || "";
}
