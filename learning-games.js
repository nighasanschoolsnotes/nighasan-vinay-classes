
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, arrayUnion, updateDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBn_xxDofj6nl96TmbXqPxYG12zQEvACfQ",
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

const games = [
  { title: "गणित की गणना", icon: "🔢", questions: [
    ["5 + 3 = ?", ["7","8","9"], 1],
    ["12 - 4 = ?", ["6","8","9"], 1],
    ["3 × 4 = ?", ["7","12","14"], 1],
    ["20 ÷ 5 = ?", ["2","4","5"], 1],
    ["15 + 10 = ?", ["20","25","30"], 1]
  ]},
  { title: "ABCD पहचानो", icon: "🔤", questions: [
    ["A के बाद कौन-सा अक्षर आता है?", ["B","C","D"], 0],
    ["D से पहले कौन-सा अक्षर है?", ["B","C","E"], 1],
    ["अंग्रेजी वर्णमाला का पहला अक्षर?", ["Z","A","M"], 1],
    ["कौन-सा एक स्वर है?", ["B","E","T"], 1],
    ["C के बाद कौन आता है?", ["D","A","F"], 0]
  ]},
  { title: "Spelling बनाओ", icon: "📝", questions: [
    ["CAT की सही spelling चुनें", ["CTA","CAT","ACT"], 1],
    ["BOOK की सही spelling चुनें", ["BOOK","BOKO","BOOkK"], 0],
    ["APPLE की सही spelling चुनें", ["APLE","APPLE","EPPAL"], 1],
    ["SCHOOL की सही spelling चुनें", ["SCOOL","SCHOOL","SHCOOL"], 1],
    ["MANGO की सही spelling चुनें", ["MANGO","MANOG","MAGNO"], 0]
  ]},
  { title: "हिंदी वर्णमाला", icon: "अ", questions: [
    ["अ के बाद कौन-सा स्वर आता है?", ["आ","इ","ई"], 0],
    ["क के बाद कौन-सा अक्षर आता है?", ["ग","ख","घ"], 1],
    ["हिंदी का पहला स्वर कौन-सा है?", ["अ","क","च"], 0],
    ["ट के बाद कौन आता है?", ["ठ","ड","ढ"], 0],
    ["च के बाद कौन आता है?", ["ज","छ","झ"], 1]
  ]},
  { title: "पहाड़ा गेम", icon: "✖️", questions: [
    ["2 × 5 = ?", ["10","12","15"], 0],
    ["3 × 4 = ?", ["7","12","14"], 1],
    ["5 × 6 = ?", ["25","30","35"], 1],
    ["4 × 4 = ?", ["12","16","20"], 1],
    ["10 × 3 = ?", ["13","30","33"], 1]
  ]},
  { title: "तस्वीर पहचानो", icon: "🖼️", questions: [
    ["🐘 यह कौन-सा जानवर है?", ["हाथी","घोड़ा","बिल्ली"], 0],
    ["🍎 यह कौन-सा फल है?", ["केला","सेब","आम"], 1],
    ["🐟 यह क्या है?", ["मछली","पक्षी","कुत्ता"], 0],
    ["🌞 यह क्या है?", ["चाँद","तारा","सूरज"], 2],
    ["🚗 यह क्या है?", ["बस","कार","साइकिल"], 1]
  ]},
  { title: "याददाश्त गेम", icon: "🧠", questions: [
    ["पहला रंग लाल था। कौन-सा रंग था?", ["नीला","लाल","हरा"], 1],
    ["आम, सेब, केला। दूसरा फल?", ["आम","सेब","केला"], 1],
    ["2, 4, 6। आखिरी संख्या?", ["4","6","8"], 1],
    ["A, B, C। बीच का अक्षर?", ["A","B","C"], 1],
    ["सोमवार, मंगलवार, बुधवार। पहला दिन?", ["सोमवार","मंगलवार","बुधवार"], 0]
  ]},
  { title: "शब्द मिलान", icon: "🔗", questions: [
    ["सूरज का समान अर्थ वाला शब्द?", ["रवि","जल","पेड़"], 0],
    ["दिन का उल्टा शब्द?", ["सुबह","रात","दोपहर"], 1],
    ["जल का अर्थ क्या है?", ["आग","पानी","हवा"], 1],
    ["राजा का स्त्रीलिंग?", ["रानी","राजकुमारी","महाराजा"], 0],
    ["पुस्तक का दूसरा शब्द?", ["किताब","कलम","कागज"], 0]
  ]},
  { title: "रंग और आकृति", icon: "🎨", questions: [
    ["घास का रंग क्या होता है?", ["लाल","हरा","नीला"], 1],
    ["आसमान सामान्यतः किस रंग का दिखता है?", ["नीला","पीला","काला"], 0],
    ["गेंद जैसी आकृति?", ["वर्ग","त्रिभुज","गोला"], 2],
    ["तीन भुजाओं वाली आकृति?", ["वृत्त","त्रिभुज","वर्ग"], 1],
    ["दूध का रंग?", ["सफेद","हरा","लाल"], 0]
  ]},
  { title: "सामान्य ज्ञान", icon: "🌍", questions: [
    ["भारत की राजधानी क्या है?", ["मुंबई","नई दिल्ली","लखनऊ"], 1],
    ["राष्ट्रीय पक्षी कौन है?", ["मोर","तोता","कबूतर"], 0],
    ["एक सप्ताह में कितने दिन होते हैं?", ["5","6","7"], 2],
    ["साल में कितने महीने होते हैं?", ["10","12","11"], 1],
    ["भारत का राष्ट्रीय पशु कौन है?", ["शेर","बाघ","हाथी"], 1]
  ]}
];

let currentGame = null;
let questionIndex = 0;
let score = 0;
let answered = false;

function getClassNumber(value) {
  const match = String(value || "").match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function addStyles() {
  if (document.getElementById("nvcGamesStyle")) return;

  const style = document.createElement("style");
  style.id = "nvcGamesStyle";
  style.textContent = `
    #nvcGames{margin-top:18px}
    #nvcGames .nvc-game-grid{
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(135px,1fr));
      gap:10px
    }
    #nvcGames button{
      cursor:pointer;
      border:0;
      border-radius:12px;
      padding:12px;
      font-size:15px
    }
    #nvcGames .nvc-game-card{
      background:#eef3ff;
      color:#102a70;
      font-weight:700;
      border:1px solid #d5e0ff
    }
    #nvcGames .nvc-game-box{
      background:#f7f9ff;
      border:1px solid #dce5ff;
      border-radius:14px;
      padding:15px;
      margin-top:12px
    }
   #nvcGames .nvc-option{
  display:block;
  width:100%;
  text-align:left;
  margin:8px 0;
  background:white;
  color:#102a70 !important;
  font-weight:700;
  border:1px solid #ccd6e8
}
#nvcGames .nvc-option,
#nvcGames .nvc-option *{
  color:#102a70 !important;
  -webkit-text-fill-color:#102a70 !important;
  background-color:#ffffff !important;
  font-size:18px !important;
  font-weight:700 !important;
  opacity:1 !important;
}
    #nvcGames .nvc-primary{
      background:#102a70;
      color:white
    }
    #nvcGames .nvc-muted{
      color:#526078;
      font-size:13px
    }
  `;
  document.head.appendChild(style);
}

function mountGames(record) {
  const cls = getClassNumber(record.cls || record.class);
  const panel = document.getElementById("studentPanel");

  if (!panel || cls < 1 || cls > 5) return;

  addStyles();

  let root = document.getElementById("nvcGames");

  if (!root) {
    root = document.createElement("div");
    root.id = "nvcGames";
    panel.appendChild(root);
  }

  renderGameMenu(root);
}

function renderGameMenu(root) {
  root.innerHTML = `
    <div class="card nvc-game-box">
      <h2>🎮 खेल-खेल में पढ़ाई</h2>
      <p class="nvc-muted">
        अपनी कक्षा के अनुसार मजेदार खेल खेलें और अंक प्राप्त करें।
      </p>

      <div class="nvc-game-grid">
        ${games.map((g, i) => `
          <button class="nvc-game-card" data-game="${i}">
            <div style="font-size:26px">${g.icon}</div>
            ${g.title}
          </button>
        `).join("")}
      </div>

      <div id="nvcGameArea"></div>
    </div>
  `;

  root.querySelectorAll("[data-game]").forEach(button => {
    button.addEventListener("click", () => {
      startGame(Number(button.dataset.game));
    });
  });
}

function startGame(index) {
  currentGame = games[index];
  questionIndex = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  const area = document.getElementById("nvcGameArea");

  if (!area || !currentGame) return;

  if (questionIndex >= currentGame.questions.length) {
    finishGame();
    return;
  }

  answered = false;
  const q = currentGame.questions[questionIndex];

  area.innerHTML = `
    <div class="nvc-game-box">
      <h3>${currentGame.icon} ${currentGame.title}</h3>

      <p class="nvc-muted">
        प्रश्न ${questionIndex + 1} / ${currentGame.questions.length}
      </p>

      <h3>${q[0]}</h3>

      <div id="nvcOptions">
  ${q[1].map((option, i) => `
    <button
      type="button"
      class="nvc-option"
      data-answer="${i}"
      style="color:#102a70 !important;
      -webkit-text-fill-color:#102a70 !important;
      background:#ffffff !important;
      font-size:20px !important;
      font-weight:bold !important;
      min-height:65px;">
      <span style="color:#102a70 !important;
      -webkit-text-fill-color:#102a70 !important;">
        ${option}
      </span>
    </button>
  `).join("")}
</div>

      <p id="nvcFeedback" aria-live="polite"></p>

      <button id="nvcNext" class="nvc-primary" style="display:none">
        अगला प्रश्न
      </button>

      <button id="nvcExit" style="background:#e8ebf2;margin-left:6px">
        खेल बंद करें
      </button>
    </div>
  `;

  area.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => {
      chooseAnswer(Number(button.dataset.answer));
    });
  });

  document.getElementById("nvcNext").addEventListener("click", () => {
    questionIndex++;
    renderQuestion();
  });

  document.getElementById("nvcExit").addEventListener("click", () => {
    currentGame = null;
    renderGameMenu(document.getElementById("nvcGames"));
  });
}

function chooseAnswer(selected) {
  if (answered) return;

  answered = true;
  const q = currentGame.questions[questionIndex];
  const feedback = document.getElementById("nvcFeedback");

  if (selected === q[2]) {
    score++;
    feedback.textContent = "✅ बहुत अच्छा! सही जवाब।";
    feedback.style.color = "green";
  } else {
    feedback.textContent = `❌ सही जवाब: ${q[1][q[2]]}`;
    feedback.style.color = "#b42318";
  }

  document.querySelectorAll("#nvcOptions button").forEach(button => {
    button.disabled = true;
  });

  document.getElementById("nvcNext").style.display = "inline-block";
}

async function finishGame() {
  const area = document.getElementById("nvcGameArea");

  area.innerHTML = `
    <div class="nvc-game-box">
      <h3>🎉 खेल पूरा हुआ!</h3>
      <h2>${score} / ${currentGame.questions.length} अंक</h2>
      <p>${score >= 4 ? "शानदार प्रदर्शन!" : "अच्छी कोशिश! अभ्यास जारी रखें।"}</p>
      <p id="nvcSaveStatus" class="nvc-muted">
        स्कोर सेव किया जा रहा है...
      </p>
      <button id="nvcAgain" class="nvc-primary">फिर से खेलें</button>
      <button id="nvcBack" style="background:#e8ebf2;margin-left:6px">
        सभी खेल
      </button>
    </div>
  `;

  const gameName = currentGame.title;

  const result = {
    game: gameName,
    score: score,
    total: currentGame.questions.length,
    playedAt: new Date().toISOString()
  };

  try {
    if (!auth.currentUser) {
      throw new Error("विद्यार्थी लॉगिन नहीं है");
    }

    await updateDoc(doc(db, "students", auth.currentUser.uid), {
      gameScores: arrayUnion(result)
    });

    document.getElementById("nvcSaveStatus").textContent =
      "✅ आपका स्कोर सेव हो गया।";

  } catch (error) {
    console.error("Game score save error:", error);

    document.getElementById("nvcSaveStatus").textContent =
      "स्कोर सेव नहीं हो पाया। Firebase Rules में gameScores की अनुमति जाँचें।";
  }

  document.getElementById("nvcAgain").addEventListener("click", () => {
    questionIndex = 0;
    score = 0;
    renderQuestion();
  });

  document.getElementById("nvcBack").addEventListener("click", () => {
    currentGame = null;
    renderGameMenu(document.getElementById("nvcGames"));
  });
}

window.addEventListener("nvc-student-ready", event => {
  if (event.detail) {
    mountGames(event.detail);
  }
});
