
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, arrayUnion, updateDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBn_xxDofj6nl96TmbXqYG12zQEvACfQ",
  authDomain: "nighasan-vinay-classes.firebaseapp.com",
  projectId: "nighasan-vinay-classes",
  storageBucket: "nighasan-vinay-classes.firebasestorage.app",
  messagingSenderId: "944295408116",
  appId: "1:944295408116:web:35bb813546aad2af4189a",
  measurementId: "G-VLHVW0T2QN"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const TOTAL_QUESTIONS = 30;

const rand = n => Math.floor(Math.random() * n);
const pick = a => a[rand(a.length)];

function shuffle(a) {
  const result = [...a];
  for (let i = result.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeQ(question, correct, wrong) {
  correct = String(correct);
  const options = [...new Set([correct, ...wrong.map(String)])];

  const fillers = [
    "इनमें से कोई नहीं",
    "सही विकल्प नहीं",
    "अन्य उत्तर",
    "इनमें से सभी"
  ];

  for (const f of fillers) {
    if (options.length >= 4) break;
    if (!options.includes(f) && f !== correct) options.push(f);
  }

  const opts = shuffle(options.slice(0, 4));
  return [question, opts, opts.indexOf(correct)];
}

function uniqueQuestions(generator) {
  const result = [];
  const seen = new Set();

  for (let i = 0; result.length < TOTAL_QUESTIONS && i < 10000; i++) {
    const q = generator(i);
    if (!seen.has(q[0])) {
      seen.add(q[0]);
      result.push(q);
    }
  }

  if (result.length !== TOTAL_QUESTIONS) {
    throw new Error("गेम में 30 अलग प्रश्न नहीं बन पाए।");
  }

  return result;
}

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const hindi = "अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह क्ष त्र ज्ञ".split(" ");

const englishWords = [
  ["APPLE","सेब"],["BALL","गेंद"],["CAT","बिल्ली"],
  ["DOG","कुत्ता"],["BOOK","किताब"],["PEN","कलम"],
  ["SUN","सूरज"],["MOON","चाँद"],["TREE","पेड़"],
  ["FISH","मछली"],["BIRD","पक्षी"],["MILK","दूध"],
  ["WATER","पानी"],["SCHOOL","विद्यालय"],["MANGO","आम"],
  ["TABLE","मेज"],["CHAIR","कुर्सी"],["HOUSE","घर"],
  ["FLOWER","फूल"],["RIVER","नदी"],["ORANGE","संतरा"],
  ["BANANA","केला"],["GRAPES","अंगूर"],["PENCIL","पेंसिल"],
  ["ERASER","रबड़"],["WINDOW","खिड़की"],["GARDEN","बगीचा"],
  ["MOTHER","माता"],["FATHER","पिता"],["SISTER","बहन"]
];

const pictures = [
  ["🐘","हाथी"],["🐎","घोड़ा"],["🐈","बिल्ली"],
  ["🐕","कुत्ता"],["🐄","गाय"],["🦁","शेर"],
  ["🐅","बाघ"],["🐒","बंदर"],["🐟","मछली"],
  ["🐦","पक्षी"],["🍎","सेब"],["🍌","केला"],
  ["🥭","आम"],["🍇","अंगूर"],["🍊","संतरा"],
  ["🍉","तरबूज"],["🥕","गाजर"],["🥔","आलू"],
  ["🚗","कार"],["🚌","बस"],["🚲","साइकिल"],
  ["🚂","रेलगाड़ी"],["✈️","हवाई जहाज"],["🏠","घर"],
  ["🏫","विद्यालय"],["📚","किताबें"],["⚽","फुटबॉल"],
  ["🏏","बल्ला"],["🌳","पेड़"],["🌻","सूरजमुखी"]
];

const synonyms = [
  ["सूरज","रवि"],["जल","पानी"],["आकाश","गगन"],
  ["पृथ्वी","धरती"],["वन","जंगल"],["मित्र","दोस्त"],
  ["घर","मकान"],["आग","अग्नि"],["चंद्रमा","चाँद"],
  ["वायु","हवा"],["खुशी","प्रसन्नता"],["सुंदर","खूबसूरत"],
  ["नदी","सरिता"],["समुद्र","सागर"],["राजा","नरेश"]
];

const antonyms = [
  ["दिन","रात"],["ऊपर","नीचे"],["अच्छा","बुरा"],
  ["बड़ा","छोटा"],["नया","पुराना"],["गर्म","ठंडा"],
  ["सुख","दुःख"],["सत्य","असत्य"],["आगे","पीछे"],
  ["पास","दूर"],["उजाला","अँधेरा"],["मोटा","पतला"],
  ["कठिन","सरल"],["जीत","हार"],["खुला","बंद"]
];

const colors = ["लाल","नीला","हरा","पीला","काला","सफेद","गुलाबी","नारंगी","बैंगनी","भूरा"];

const gk = [
  ["भारत की राजधानी क्या है?","नई दिल्ली",["मुंबई","लखनऊ","कोलकाता"]],
  ["भारत का राष्ट्रीय पक्षी कौन है?","मोर",["तोता","कबूतर","हंस"]],
  ["भारत का राष्ट्रीय पशु कौन है?","बाघ",["शेर","हाथी","घोड़ा"]],
  ["एक सप्ताह में कितने दिन होते हैं?","7",["5","6","8"]],
  ["एक वर्ष में कितने महीने होते हैं?","12",["10","11","13"]],
  ["सूर्य किस दिशा से निकलता है?","पूर्व",["पश्चिम","उत्तर","दक्षिण"]],
  ["भारत का राष्ट्रीय फूल कौन-सा है?","कमल",["गुलाब","गेंदा","चमेली"]],
  ["पानी का रासायनिक सूत्र क्या है?","H₂O",["CO₂","O₂","NaCl"]],
  ["हम किस ग्रह पर रहते हैं?","पृथ्वी",["मंगल","शुक्र","बृहस्पति"]],
  ["इंद्रधनुष में कितने रंग होते हैं?","7",["5","6","8"]],
  ["सबसे बड़ा स्थलीय जानवर कौन है?","हाथी",["घोड़ा","ऊँट","शेर"]],
  ["मानव शरीर में रक्त पंप कौन करता है?","हृदय",["फेफड़े","मस्तिष्क","गुर्दे"]],
  ["भारत का राष्ट्रीय फल कौन-सा है?","आम",["सेब","केला","अंगूर"]],
  ["कंप्यूटर का दिमाग किसे कहते हैं?","CPU",["माउस","कीबोर्ड","मॉनिटर"]],
  ["एक दिन में कितने घंटे होते हैं?","24",["12","18","36"]],
  ["एक घंटे में कितने मिनट होते हैं?","60",["30","45","100"]],
  ["पृथ्वी का प्राकृतिक उपग्रह कौन है?","चंद्रमा",["सूर्य","मंगल","शुक्र"]],
  ["भारत का राष्ट्रगान किसने लिखा?","रवीन्द्रनाथ टैगोर",["प्रेमचंद","महात्मा गांधी","बंकिमचंद्र"]],
  ["भारत का स्वतंत्रता दिवस कब मनाया जाता है?","15 अगस्त",["26 जनवरी","2 अक्टूबर","14 नवंबर"]],
  ["भारत का गणतंत्र दिवस कब मनाया जाता है?","26 जनवरी",["15 अगस्त","2 अक्टूबर","5 सितंबर"]],
  ["भारत की मुद्रा क्या है?","रुपया",["डॉलर","यूरो","पाउंड"]],
  ["ताजमहल किस शहर में है?","आगरा",["दिल्ली","जयपुर","लखनऊ"]],
  ["भारत का सबसे बड़ा राज्य क्षेत्रफल के अनुसार कौन है?","राजस्थान",["उत्तर प्रदेश","बिहार","गोवा"]],
  ["किस ग्रह को लाल ग्रह कहते हैं?","मंगल",["शुक्र","बुध","शनि"]],
  ["सौरमंडल का सबसे बड़ा ग्रह कौन है?","बृहस्पति",["पृथ्वी","मंगल","बुध"]],
  ["भारत का राष्ट्रीय वृक्ष कौन-सा है?","बरगद",["नीम","आम","पीपल"]],
  ["किस खेल में बल्ले का उपयोग होता है?","क्रिकेट",["फुटबॉल","कबड्डी","हॉकी"]],
  ["किस जानवर को रेगिस्तान का जहाज कहते हैं?","ऊँट",["घोड़ा","हाथी","गाय"]],
  ["किस दिन को शिक्षक दिवस मनाया जाता है?","5 सितंबर",["14 नवंबर","15 अगस्त","2 अक्टूबर"]],
  ["भारत के पहले प्रधानमंत्री कौन थे?","जवाहरलाल नेहरू",["महात्मा गांधी","सरदार पटेल","डॉ. राजेंद्र प्रसाद"]]
];

function mathGame() {
  return uniqueQuestions(i => {
    const a = 5 + i * 3;
    const b = 2 + i;
    const type = i % 4;
    let q, ans;

    if (type === 0) {
      ans = a + b;
      q = `${a} + ${b} कितना होगा?`;
    } else if (type === 1) {
      ans = a;
      q = `${a + b} - ${b} कितना होगा?`;
    } else if (type === 2) {
      const x = 2 + i % 10;
      const y = 2 + Math.floor(i / 10);
      ans = x * y;
      q = `${x} × ${y} कितना होगा?`;
    } else {
      const d = 2 + i % 8;
      ans = 3 + i;
      q = `${ans * d} ÷ ${d} कितना होगा?`;
    }

    return makeQ(q, ans, [ans + 2, ans + 5, Math.max(0, ans - 2)]);
  });
}

function abcGame() {
  return uniqueQuestions(i => {
    let q, correct;

    if (i < 25) {
      q = `${letters[i]} के बाद कौन-सा अक्षर आता है?`;
      correct = letters[i + 1];
    } else {
      const n = i - 24;
      q = `${letters[n]} से पहले कौन-सा अक्षर आता है?`;
      correct = letters[n - 1];
    }

    return makeQ(q, correct, [
      letters[(letters.indexOf(correct) + 2) % 26],
      letters[(letters.indexOf(correct) + 3) % 26],
      letters[(letters.indexOf(correct) + 4) % 26]
    ]);
  });
}

function spellingGame() {
  return uniqueQuestions(i => {
    const w = englishWords[i][0];
    const wrong = w.split("").reverse().join("");
    return makeQ(
      `"${w}" की सही spelling चुनें।`,
      w,
      [wrong, w + "S", w.slice(0, -1)]
    );
  });
}

function hindiGame() {
  return uniqueQuestions(i => {
    const n = i;
    const correct = hindi[n + 1];

    return makeQ(
      `"${hindi[n]}" के बाद कौन-सा अक्षर आता है?`,
      correct,
      [hindi[n + 2], hindi[n + 3], hindi[n + 4]]
    );
  });
}

function tableGame() {
  return uniqueQuestions(i => {
    const a = 2 + i % 10;
    const b = 1 + Math.floor(i / 10);
    const ans = a * b;

    return makeQ(
      `${a} का ${b} से गुणा कितना होगा?`,
      ans,
      [ans + a, ans + b + 1, ans + 5]
    );
  });
}

function pictureGame() {
  return uniqueQuestions(i => {
    const p = pictures[i];
    const wrong = shuffle(
      pictures.filter(x => x[1] !== p[1])
    ).slice(0, 3).map(x => x[1]);

    return makeQ(`${p[0]} यह कौन-सी चीज है?`, p[1], wrong);
  });
}

function memoryGame() {
  const sequences = [
    ["लाल","नीला","हरा"],
    ["आम","सेब","केला"],
    ["2","4","6"],
    ["A","B","C"],
    ["सोमवार","मंगलवार","बुधवार"],
    ["गाय","बकरी","घोड़ा"],
    ["क","ख","ग"],
    ["जनवरी","फरवरी","मार्च"],
    ["सूरज","चाँद","तारे"],
    ["किताब","कलम","कागज"]
  ];

  return uniqueQuestions(i => {
    const s = sequences[i % 10];
    const n = Math.floor(i / 10);

    return makeQ(
      `${s.join(" – ")} में ${n + 1}वें स्थान पर क्या है?`,
      s[n],
      s.filter(x => x !== s[n]).concat(["अन्य"])
    );
  });
}

function matchingGame() {
  return uniqueQuestions(i => {
    const isSyn = i < 15;
    const p = isSyn ? synonyms[i] : antonyms[i - 15];
    const list = isSyn ? synonyms : antonyms;

    const wrong = shuffle(
      list.filter(x => x[1] !== p[1])
    ).slice(0, 3).map(x => x[1]);

    return makeQ(
      isSyn
        ? `"${p[0]}" का समान अर्थ वाला शब्द चुनें।`
        : `"${p[0]}" का विलोम शब्द चुनें।`,
      p[1],
      wrong
    );
  });
}

function colorGame() {
  const colorQuestions = [
    ["घास का सामान्य रंग क्या है?","हरा"],
    ["दूध का रंग क्या है?","सफेद"],
    ["कोयले का रंग क्या है?","काला"],
    ["साफ आसमान सामान्यतः कैसा दिखता है?","नीला"],
    ["पके टमाटर का रंग क्या होता है?","लाल"],
    ["नींबू का सामान्य रंग क्या होता है?","पीला"],
    ["गुलाब का एक सामान्य रंग कौन-सा है?","गुलाबी"],
    ["गाजर का सामान्य रंग क्या होता है?","नारंगी"],
    ["बैंगन का सामान्य रंग क्या होता है?","बैंगनी"],
    ["चॉकलेट का सामान्य रंग क्या होता है?","भूरा"],
    ["बर्फ का रंग कैसा दिखाई देता है?","सफेद"],
    ["पत्तियों का सामान्य रंग क्या है?","हरा"],
    ["कोयले की राख का रंग कैसा हो सकता है?","काला"],
    ["संतरे का सामान्य रंग क्या है?","नारंगी"],
    ["पके आम का एक सामान्य रंग क्या हो सकता है?","पीला"]
  ];

  const shapeQuestions = [
    ["तीन भुजाओं वाली आकृति कौन-सी है?","त्रिभुज"],
    ["चार बराबर भुजाओं वाली आकृति कौन-सी है?","वर्ग"],
    ["गेंद जैसी आकृति को क्या कहते हैं?","गोला"],
    ["अंडे जैसी आकृति कौन-सी है?","अंडाकार"],
    ["आमने-सामने की भुजाएँ बराबर वाली आकृति कौन-सी है?","आयत"],
    ["तारे जैसी आकृति को क्या कहते हैं?","तारा"],
    ["आधे गोले जैसी आकृति क्या कहलाती है?","अर्धवृत्त"],
    ["वर्ग में कितनी भुजाएँ होती हैं?","चार"],
    ["त्रिभुज में कितनी भुजाएँ होती हैं?","तीन"],
    ["आयत में कितने कोने होते हैं?","चार"],
    ["गोले का उदाहरण क्या है?","गेंद"],
    ["घड़ी का सामान्य आकार कैसा हो सकता है?","गोल"],
    ["रोटी का सामान्य आकार कैसा होता है?","गोल"],
    ["किताब का पन्ना सामान्यतः किस आकार का होता है?","आयत"],
    ["सड़क संकेत में तीन कोनों वाली आकृति कौन-सी है?","त्रिभुज"]
  ];

  return uniqueQuestions(i => {
    if (i < 15) {
      const p = colorQuestions[i];
      return makeQ(
        p[0],
        p[1],
        shuffle(colors.filter(x => x !== p[1])).slice(0, 3)
      );
    }

    const p = shapeQuestions[i - 15];
    const shapeOptions = ["त्रिभुज","वर्ग","गोला","आयत","अंडाकार","तारा","अर्धवृत्त","चार","तीन","गेंद"];
    return makeQ(
      p[0],
      p[1],
      shuffle(shapeOptions.filter(x => x !== p[1])).slice(0, 3)
    );
  });
}

function gkGame() {
  return uniqueQuestions(i => {
    const p = gk[i];
    return makeQ(p[0], p[1], p[2]);
  });
}

const games = [
  ["गणित की गणना","🔢",mathGame],
  ["ABCD पहचानो","🔤",abcGame],
  ["Spelling बनाओ","📝",spellingGame],
  ["हिंदी वर्णमाला","अ",hindiGame],
  ["पहाड़ा गेम","✖️",tableGame],
  ["तस्वीर पहचानो","🖼️",pictureGame],
  ["याददाश्त गेम","🧠",memoryGame],
  ["शब्द मिलान","🔗",matchingGame],
  ["रंग और आकृति","🎨",colorGame],
  ["सामान्य ज्ञान","🌍",gkGame]
].map(([title, icon, fn]) => ({
  title,
  icon,
  questions: fn()
}));

let current = null;
let index = 0;
let score = 0;
let wrongScore = 0;
let attempted = 0;
let answered = false;
let soundOn = true;

let audioCtx = null;
let musicTimer = null;
let musicStep = 0;

function speakGame(message) {
  if (!soundOn || !("speechSynthesis" in window)) return;

  try {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "hi-IN";
    speech.rate = 0.92;
    speech.pitch = 1.05;
    window.speechSynthesis.speak(speech);
  } catch (e) {
    console.warn(e);
  }
}

function startGameMusic() {
  if (!soundOn) return;

  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    if (musicTimer) return;

    const notes = [523.25,659.25,587.33,783.99,659.25,587.33,523.25,440];

    function playNote() {
      if (!soundOn || !audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;

      osc.type = "sine";
      osc.frequency.value = notes[musicStep++ % notes.length];

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.018, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.34);
    }

    playNote();
    musicTimer = setInterval(playNote, 650);
  } catch (e) {
    console.warn(e);
  }
}

function stopGameSound() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function soundMarkup() {
  return `<button type="button" id="nvcSoundToggle" class="nvc-sound">${soundOn ? "🔊 आवाज़ चालू" : "🔇 आवाज़ बंद"}</button>`;
}

function bindSound(root) {
  const b = root.querySelector("#nvcSoundToggle");
  if (!b) return;

  b.onclick = () => {
    soundOn = !soundOn;

    if (soundOn) {
      startGameMusic();
      speakGame("आवाज़ चालू हो गई");
    } else {
      stopGameSound();
    }

    b.textContent = soundOn ? "🔊 आवाज़ चालू" : "🔇 आवाज़ बंद";
  };
}

function classNo(v) {
  const m = String(v || "").match(/\d+/);
  return m ? +m[0] : 0;
}

function styles() {
  if (document.getElementById("nvcGamesStyle")) return;

  const s = document.createElement("style");
  s.id = "nvcGamesStyle";

  s.textContent = `
  #nvcGames{margin-top:18px}
  #nvcGames .nvc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px}
  #nvcGames button{cursor:pointer;border:0;border-radius:12px;padding:12px;font-size:16px}
  #nvcGames .nvc-card{background:#eef3ff;color:#102a70;font-weight:bold;border:1px solid #d5e0ff}
  #nvcGames .nvc-box{background:#f7f9ff;color:#102a70;border:1px solid #dce5ff;border-radius:14px;padding:15px;margin-top:12px}
  #nvcGames .nvc-option{display:block;width:100%;min-height:55px;text-align:left;margin:8px 0;background:white;color:#102a70;font-weight:bold;font-size:18px;border:1px solid #ccd6e8}
  #nvcGames .nvc-primary{background:#102a70;color:white}
  #nvcGames .nvc-muted{color:#526078;font-size:13px}
  #nvcGames #nvcExit,#nvcGames #nvcBack{background:#e8ebf2;color:#102a70}
  #nvcGames .nvc-sound{background:#e5f5e9;color:#176b35;border:1px solid #b8e2c2;margin:5px 0 10px}
  #nvcGames .nvc-live-score{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}
  #nvcGames .nvc-score-item{background:white;border:1px solid #dce5ff;border-radius:10px;padding:10px;font-weight:bold;text-align:center}
  #nvcGames .nvc-correct{color:green}
  #nvcGames .nvc-wrong{color:#b42318}
  `;

  document.head.appendChild(s);
}

function liveScoreMarkup() {
  return `
    <div id="nvcLiveScore" class="nvc-live-score">
      <div class="nvc-score-item nvc-correct">✅ सही जवाब: ${score}</div>
      <div class="nvc-score-item nvc-wrong">❌ गलत जवाब: ${wrongScore}</div>
      <div class="nvc-score-item">📝 हल किए: ${attempted}</div>
      <div class="nvc-score-item">🏆 स्कोर: ${score} / ${attempted}</div>
    </div>
  `;
}

function updateLiveScore() {
  const box = document.getElementById("nvcLiveScore");
  if (!box) return;

  box.innerHTML = `
    <div class="nvc-score-item nvc-correct">✅ सही जवाब: ${score}</div>
    <div class="nvc-score-item nvc-wrong">❌ गलत जवाब: ${wrongScore}</div>
    <div class="nvc-score-item">📝 हल किए: ${attempted}</div>
    <div class="nvc-score-item">🏆 स्कोर: ${score} / ${attempted}</div>
  `;
}

function menu(root) {
  if (!root) return;

  root.innerHTML = `
    <div class="nvc-box">
      <h2>🎮 खेल-खेल में पढ़ाई</h2>
      <p class="nvc-muted">हर गेम में 30 अलग-अलग प्रश्न हैं।</p>
      ${soundMarkup()}
      <div class="nvc-grid">
        ${games.map((g, i) => `
          <button class="nvc-card" data-game="${i}">
            <div style="font-size:26px">${g.icon}</div>
            ${g.title}
            <small style="display:block">30 प्रश्न</small>
          </button>
        `).join("")}
      </div>
      <div id="nvcGameArea"></div>
    </div>
  `;

  bindSound(root);

  root.querySelectorAll("[data-game]").forEach(b => {
    b.onclick = () => start(+b.dataset.game);
  });
}

function start(i) {
  current = games[i];
  current.questions = shuffle(current.questions);
  index = 0;
  score = 0;
  wrongScore = 0;
  attempted = 0;

  startGameMusic();
  showQuestion();
}

function showQuestion() {
  const area = document.getElementById("nvcGameArea");
  if (!area || !current) return;

  if (index >= current.questions.length) {
    finishGame();
    return;
  }

  answered = false;
  const q = current.questions[index];

  area.innerHTML = `
    <div class="nvc-box">
      <h3>${current.icon} ${current.title}</h3>
      ${soundMarkup()}
      <p class="nvc-muted">प्रश्न ${index + 1} / ${TOTAL_QUESTIONS}</p>
      ${liveScoreMarkup()}
      <h3>${q[0]}</h3>
      <div id="nvcOptions">
        ${q[1].map((v, i) => `
          <button type="button" class="nvc-option" data-answer="${i}">${v}</button>
        `).join("")}
      </div>
      <p id="nvcFeedback" aria-live="polite"></p>
      <button id="nvcNext" class="nvc-primary" style="display:none">अगला प्रश्न</button>
      <button id="nvcExit">खेल बंद करें</button>
    </div>
  `;

  bindSound(area);

  area.querySelectorAll("[data-answer]").forEach(b => {
    b.onclick = () => answerQuestion(+b.dataset.answer);
  });

  document.getElementById("nvcNext").onclick = () => {
    index++;
    showQuestion();
  };

  document.getElementById("nvcExit").onclick = () => {
    stopGameSound();
    current = null;
    menu(document.getElementById("nvcGames"));
  };
}

function answerQuestion(n) {
  if (answered) return;
  answered = true;
  attempted++;

  const q = current.questions[index];
  const feedback = document.getElementById("nvcFeedback");

  if (n === q[2]) {
    score++;
    feedback.textContent = "✅ बहुत अच्छा! सही जवाब।";
    feedback.style.color = "green";
    speakGame("वाह! शाबाश!");
  } else {
    wrongScore++;
    feedback.textContent = `❌ सही जवाब: ${q[1][q[2]]}`;
    feedback.style.color = "#b42318";
    speakGame("कोई बात नहीं। फिर से कोशिश करो।");
  }

  updateLiveScore();

  document.querySelectorAll("#nvcOptions button").forEach(b => {
    b.disabled = true;
  });

  document.getElementById("nvcNext").style.display = "inline-block";
}

async function finishGame() {
  const done = current;
  const finalScore = score;
  const finalWrong = wrongScore;
  const finalAttempted = attempted;

  stopGameSound();

  const area = document.getElementById("nvcGameArea");

  area.innerHTML = `
    <div class="nvc-box">
      <h3>🎉 खेल पूरा हुआ!</h3>
      <h2>${finalScore} / ${finalAttempted} अंक</h2>
      <div class="nvc-live-score">
        <div class="nvc-score-item nvc-correct">✅ सही: ${finalScore}</div>
        <div class="nvc-score-item nvc-wrong">❌ गलत: ${finalWrong}</div>
        <div class="nvc-score-item">📝 हल किए: ${finalAttempted}</div>
        <div class="nvc-score-item">🏆 कुल प्रश्न: ${TOTAL_QUESTIONS}</div>
      </div>
      <p>${finalScore >= 24 ? "शानदार प्रदर्शन!" : "अच्छी कोशिश! अभ्यास जारी रखें।"}</p>
      ${soundMarkup()}
      <button id="nvcAgain" class="nvc-primary">फिर से खेलें</button>
      <button id="nvcBack">सभी खेल</button>
    </div>
  `;

  bindSound(area);

  try {
    if (auth.currentUser) {
      await updateDoc(doc(db, "students", auth.currentUser.uid), {
        gameScores: arrayUnion({
          game: done.title,
          score: finalScore,
          wrong: finalWrong,
          attempted: finalAttempted,
          total: TOTAL_QUESTIONS,
          playedAt: new Date().toISOString()
        })
      });
    }
  } catch (e) {
    console.warn("Game score save skipped:", e);
  }

  document.getElementById("nvcAgain").onclick = () => {
    current = done;
    current.questions = shuffle(current.questions);
    index = 0;
    score = 0;
    wrongScore = 0;
    attempted = 0;
    startGameMusic();
    showQuestion();
  };

  document.getElementById("nvcBack").onclick = () => {
    stopGameSound();
    current = null;
    menu(document.getElementById("nvcGames"));
  };
}

function mount(record) {
  const c = classNo(record.cls || record.class);
  const panel = document.getElementById("studentPanel");

  if (!panel || c < 1 || c > 5) return;

  styles();

  let root = document.getElementById("nvcGames");

  if (!root) {
    root = document.createElement("div");
    root.id = "nvcGames";
    panel.appendChild(root);
  }

  menu(root);
}

window.addEventListener("nvc-student-ready", e => {
  if (e.detail) mount(e.detail);
});
