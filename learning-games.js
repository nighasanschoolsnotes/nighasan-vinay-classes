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

const R = n => Math.floor(Math.random() * n);
const P = a => a[R(a.length)];

const S = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let j = R(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const Q = (q, opts, correct) => {
  let answer = String(opts[correct]);
  let o = S(opts.map(String));
  return [q, o, o.indexOf(answer)];
};

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const hv = ["अ","आ","इ","ई","उ","ऊ","ऋ","ए","ऐ","ओ","औ","अं","अः"];

const hc = "क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह".split(" ");

const words = [
"APPLE","BALL","CAT","DOG","BOOK","PEN","SUN","MOON",
"TREE","FISH","BIRD","MILK","WATER","SCHOOL","MANGO",
"TABLE","CHAIR","HOUSE","FLOWER","RIVER","ORANGE",
"BANANA","GRAPES","PENCIL","ERASER","WINDOW","GARDEN",
"MOTHER","FATHER","SISTER","BROTHER","FRIEND","MARKET",
"MONKEY","TIGER","LION","HORSE","ELEPHANT","TRAIN",
"PLANE","CLOUD","RAIN","STAR","EARTH","GREEN","BLACK",
"WHITE","YELLOW","PURPLE","PINK","BROWN","CIRCLE",
"SQUARE","TRIANGLE","MONDAY","SUNDAY","SUMMER","WINTER",
"COMPUTER","TEACHER","STUDENT","COUNTRY","VILLAGE",
"FAMILY","DOCTOR","NURSE","POLICE","GUITAR","CRICKET",
"FOOTBALL","KITCHEN","BEDROOM","PICTURE","LIBRARY","PAPER"
];

const pics = [
["🐘","हाथी"],["🐎","घोड़ा"],["🐈","बिल्ली"],
["🐕","कुत्ता"],["🐄","गाय"],["🦁","शेर"],
["🐅","बाघ"],["🐒","बंदर"],["🐟","मछली"],
["🐦","पक्षी"],["🍎","सेब"],["🍌","केला"],
["🥭","आम"],["🍇","अंगूर"],["🍊","संतरा"],
["🍉","तरबूज"],["🥕","गाजर"],["🥔","आलू"],
["🚗","कार"],["🚌","बस"],["🚲","साइकिल"],
["🚂","रेलगाड़ी"],["✈️","हवाई जहाज"],
["🏠","घर"],["🏫","विद्यालय"],["📚","किताबें"],
["⚽","फुटबॉल"],["🏏","बल्ला"]
];

const syn = [
["सूरज","रवि"],["जल","पानी"],["आकाश","गगन"],
["पृथ्वी","धरती"],["वन","जंगल"],["मित्र","दोस्त"],
["घर","मकान"],["आग","अग्नि"],["चंद्रमा","चाँद"],
["वायु","हवा"],["खुशी","प्रसन्नता"],
["सुंदर","खूबसूरत"],["नदी","सरिता"],
["समुद्र","सागर"],["राजा","नरेश"],
["कमल","पंकज"],["पुस्तक","किताब"]
];

const ant = [
["दिन","रात"],["ऊपर","नीचे"],["अच्छा","बुरा"],
["बड़ा","छोटा"],["नया","पुराना"],["गर्म","ठंडा"],
["सुख","दुःख"],["सत्य","असत्य"],["आगे","पीछे"],
["पास","दूर"],["उजाला","अँधेरा"],
["मोटा","पतला"],["कठिन","सरल"],
["जीत","हार"],["खुला","बंद"],
["मीठा","कड़वा"],["तेज","धीमा"],["अमीर","गरीब"]
];

const gk = [
["भारत की राजधानी क्या है?",["नई दिल्ली","मुंबई","लखनऊ"],0],
["भारत का राष्ट्रीय पक्षी कौन है?",["मोर","तोता","कबूतर"],0],
["भारत का राष्ट्रीय पशु कौन है?",["बाघ","शेर","हाथी"],0],
["एक सप्ताह में कितने दिन होते हैं?",["7","5","6"],0],
["एक वर्ष में कितने महीने होते हैं?",["12","10","11"],0],
["सूर्य किस दिशा से निकलता है?",["पूर्व","पश्चिम","उत्तर"],0],
["भारत का राष्ट्रीय फूल कौन-सा है?",["कमल","गुलाब","गेंदा"],0],
["पानी का रासायनिक सूत्र क्या है?",["H₂O","CO₂","O₂"],0],
["हम किस ग्रह पर रहते हैं?",["पृथ्वी","मंगल","बृहस्पति"],0],
["इंद्रधनुष में कितने रंग होते हैं?",["7","5","8"],0],
["सबसे बड़ा स्थलीय जानवर कौन है?",["हाथी","घोड़ा","ऊँट"],0],
["मानव शरीर में रक्त पंप कौन करता है?",["हृदय","फेफड़े","मस्तिष्क"],0],
["भारत का राष्ट्रीय फल कौन-सा है?",["आम","सेब","केला"],0],
["कंप्यूटर का दिमाग किसे कहते हैं?",["CPU","माउस","कीबोर्ड"],0]
];

const colors = [
"लाल","नीला","हरा","पीला","काला",
"सफेद","गुलाबी","नारंगी","बैंगनी","भूरा"
];

const shapes = [
"गोला","वर्ग","आयत","त्रिभुज",
"अंडाकार","तारा","अर्धवृत्त"
];

function math() {
  return Array.from({length:500},(_,i)=>{
    let a=1+R(100),b=1+R(50),x,y,q,ans;

    if(i%4===0){
      ans=a+b;
      q=`${a} + ${b} = ?`;
      x=ans+1;
      y=Math.max(0,ans-1);
    } else if(i%4===1){
      a=Math.max(a,b);
      b=Math.min(a,b);
      ans=a-b;
      q=`${a} - ${b} = ?`;
      x=ans+1;
      y=ans+2;
    } else if(i%4===2){
      a=1+R(20);
      b=1+R(12);
      ans=a*b;
      q=`${a} × ${b} = ?`;
      x=ans+1;
      y=ans+2;
    } else {
      b=1+R(10);
      a=b*(1+R(12));
      ans=a/b;
      q=`${a} ÷ ${b} = ?`;
      x=ans+1;
      y=Math.max(0,ans-1);
    }

    return Q(q,[ans,x,y],0);
  });
}

function abc() {
  return Array.from({length:500},(_,i)=>{
    let n=R(24);

    return i%2
      ? Q(`${letters[n+1]} से पहले कौन आता है?`,
        [letters[n],letters[(n+2)%26],letters[(n+3)%26]],0)
      : Q(`${letters[n]} के बाद कौन आता है?`,
        [letters[n+1],letters[(n+2)%26],letters[(n+3)%26]],0);
  });
}

function spelling() {
  return Array.from({length:500},(_,i)=>{
    let w=words[i%words.length];
    let a=w.split("").reverse().join("");
    let b=w.slice(1)+w[0];

    if(a===w) a=w+"S";
    if(b===w) b=w+"E";

    return Q(`"${w}" की सही spelling चुनें।`,[w,a,b],0);
  });
}

function hindi() {
  return Array.from({length:500},(_,i)=>{
    let a=i%2?hc:hv;
    let n=R(a.length-1);

    return Q(`${a[n]} के बाद कौन-सा अक्षर आता है?`,
      [a[n+1],a[(n+2)%a.length],a[(n+3)%a.length]],0);
  });
}

function tables() {
  return Array.from({length:500},()=>{
    let a=2+R(18);
    let b=1+R(12);
    let v=a*b;

    return Q(`${a} × ${b} = ?`,[v,v+a,Math.max(0,v-b)],0);
  });
}

function pictures() {
  return Array.from({length:500},()=>{
    let x=P(pics);
    let d=S(pics.filter(y=>y[1]!==x[1]))
      .slice(0,2).map(y=>y[1]);

    return Q(`${x[0]} यह क्या है?`,[x[1],...d],0);
  });
}

function memory() {
  let seq=[
    ["लाल","नीला","हरा"],
    ["आम","सेब","केला"],
    ["2","4","6"],
    ["A","B","C"],
    ["सोमवार","मंगलवार","बुधवार"],
    ["गाय","बकरी","घोड़ा"],
    ["क","ख","ग"],
    ["जनवरी","फरवरी","मार्च"]
  ];

  return Array.from({length:500},()=>{
    let s=P(seq);
    let n=R(3);
    let d=S(s.filter(x=>x!==s[n])).slice(0,2);

    return Q(
      `${s.join(", ")} — ${n+1}वें स्थान पर क्या है?`,
      [s[n],...d],0
    );
  });
}

function matching() {
  return Array.from({length:500},(_,i)=>{
    let list=i%2?syn:ant;
    let p=P(list);
    let d=S(list.filter(x=>x[1]!==p[1]))
      .slice(0,2).map(x=>x[1]);

    return Q(
      i%2
        ? `${p[0]} का समान अर्थ वाला शब्द चुनें।`
        : `${p[0]} का विलोम शब्द चुनें।`,
      [p[1],...d],0
    );
  });
}

function colorGame() {
  return Array.from({length:500},(_,i)=>{
    if(i%2===0){
      let f=P([
        ["घास का सामान्य रंग क्या है?","हरा"],
        ["दूध का रंग क्या है?","सफेद"],
        ["कोयले का रंग क्या है?","काला"],
        ["साफ आसमान कैसा दिखता है?","नीला"],
        ["टमाटर सामान्यतः किस रंग का होता है?","लाल"],
        ["नींबू सामान्यतः किस रंग का होता है?","पीला"]
      ]);

      let d=S(colors.filter(x=>x!==f[1])).slice(0,2);
      return Q(f[0],[f[1],...d],0);
    }

    let s=P(shapes);

    let desc={
      "गोला":"गेंद जैसी आकृति",
      "वर्ग":"चार बराबर भुजाओं वाली आकृति",
      "आयत":"आमने-सामने की भुजाएँ बराबर",
      "त्रिभुज":"तीन भुजाओं वाली आकृति",
      "अंडाकार":"अंडे जैसी आकृति",
      "तारा":"तारे जैसी आकृति",
      "अर्धवृत्त":"आधे गोले जैसी आकृति"
    };

    return Q(
      `${desc[s]} कौन-सी है?`,
      [s,...S(shapes.filter(x=>x!==s)).slice(0,2)],
      0
    );
  });
}

function general() {
  return Array.from({length:500},(_,i)=>{
    let q=gk[i%gk.length];
    return Q(q[0],q[1],q[2]);
  });
}

const games = [
  ["गणित की गणना","🔢",math],
  ["ABCD पहचानो","🔤",abc],
  ["Spelling बनाओ","📝",spelling],
  ["हिंदी वर्णमाला","अ",hindi],
  ["पहाड़ा गेम","✖️",tables],
  ["तस्वीर पहचानो","🖼️",pictures],
  ["याददाश्त गेम","🧠",memory],
  ["शब्द मिलान","🔗",matching],
  ["रंग और आकृति","🎨",colorGame],
  ["सामान्य ज्ञान","🌍",general]
].map(([title,icon,fn])=>({
  title,
  icon,
  questions:fn()
}));

let current=null;
let index=0;
let score=0;
let wrongScore=0;
let attempted=0;
let answered=false;

/* आवाज और हल्का बैकग्राउंड संगीत */

let soundOn=true;
let audioCtx=null;
let musicTimer=null;
let musicStep=0;

function speakGame(message) {
  if(!soundOn || !("speechSynthesis" in window)) return;

  try {
    window.speechSynthesis.cancel();

    const speech=new SpeechSynthesisUtterance(message);
    speech.lang="hi-IN";
    speech.rate=0.92;
    speech.pitch=1.05;
    speech.volume=0.85;

    window.speechSynthesis.speak(speech);
  } catch(e) {
    console.warn("Speech unavailable",e);
  }
}

function playMusicNote() {
  if(!soundOn || !audioCtx) return;

  try {
    const notes=[523.25,659.25,587.33,783.99,659.25,587.33,523.25,440];

    const osc=audioCtx.createOscillator();
    const gain=audioCtx.createGain();
    const now=audioCtx.currentTime;

    osc.type="sine";
    osc.frequency.value=notes[musicStep%notes.length];

    gain.gain.setValueAtTime(0.0001,now);
    gain.gain.exponentialRampToValueAtTime(0.018,now+0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001,now+0.32);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now+0.34);

    musicStep++;
  } catch(e) {
    console.warn("Music unavailable",e);
  }
}

function startGameMusic() {
  if(!soundOn) return;

  try {
    const AudioContext=window.AudioContext||window.webkitAudioContext;
    if(!AudioContext) return;

    if(!audioCtx) audioCtx=new AudioContext();

    if(audioCtx.state==="suspended") audioCtx.resume();

    if(musicTimer) return;

    playMusicNote();
    musicTimer=setInterval(playMusicNote,650);
  } catch(e) {
    console.warn("Audio unavailable",e);
  }
}

function stopGameMusic() {
  if(musicTimer) {
    clearInterval(musicTimer);
    musicTimer=null;
  }
}

function stopGameSound() {
  stopGameMusic();

  if("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function soundButtonMarkup() {
  return `
    <button type="button" id="nvcSoundToggle" class="nvc-sound">
      ${soundOn?"🔊 आवाज़ चालू":"🔇 आवाज़ बंद"}
    </button>
  `;
}

function bindSoundButton(root) {
  const btn=root.querySelector("#nvcSoundToggle");

  if(!btn) return;

  btn.onclick=()=>{
    soundOn=!soundOn;

    if(soundOn) {
      startGameMusic();
      speakGame("आवाज़ चालू हो गई");
    } else {
      stopGameSound();
    }

    btn.textContent=soundOn?"🔊 आवाज़ चालू":"🔇 आवाज़ बंद";
  };
}

function classNo(v) {
  let m=String(v||"").match(/\d+/);
  return m?+m[0]:0;
}

function styles() {
  if(document.getElementById("nvcGamesStyle")) return;

  let s=document.createElement("style");
  s.id="nvcGamesStyle";

  s.textContent=`
  #nvcGames{margin-top:18px}

  #nvcGames .nvc-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(135px,1fr));
    gap:10px
  }

  #nvcGames button{
    cursor:pointer;
    border:0;
    border-radius:12px;
    padding:12px;
    font-size:16px
  }

  #nvcGames .nvc-card{
    background:#eef3ff;
    color:#102a70;
    font-weight:bold;
    border:1px solid #d5e0ff
  }

  #nvcGames .nvc-box{
    background:#f7f9ff;
    color:#102a70;
    border:1px solid #dce5ff;
    border-radius:14px;
    padding:15px;
    margin-top:12px
  }

  #nvcGames .nvc-option{
    display:block;
    width:100%;
    min-height:62px;
    text-align:left;
    margin:8px 0;
    background:#fff!important;
    color:#102a70!important;
    -webkit-text-fill-color:#102a70!important;
    font-weight:bold;
    font-size:19px!important;
    border:1px solid #ccd6e8
  }

  #nvcGames .nvc-primary{
    background:#102a70;
    color:white
  }

  #nvcGames .nvc-muted{
    color:#526078;
    font-size:13px
  }

  #nvcGames #nvcExit,
  #nvcGames #nvcBack{
    background:#e8ebf2;
    color:#102a70
  }

  #nvcGames .nvc-sound{
    background:#e5f5e9;
    color:#176b35;
    border:1px solid #b8e2c2;
    margin:5px 0 10px
  }

  #nvcGames .nvc-live-score{
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:8px;
    margin:12px 0;
  }

  #nvcGames .nvc-score-item{
    background:#fff;
    border:1px solid #dce5ff;
    border-radius:10px;
    padding:10px;
    font-weight:bold;
    text-align:center;
  }

  #nvcGames .nvc-correct{color:green}
  #nvcGames .nvc-wrong{color:#b42318}
  #nvcGames .nvc-total{color:#102a70}
  #nvcGames .nvc-points{color:#6b46c1}
  `;

  document.head.appendChild(s);
}

/* तुरंत स्कोर दिखाने वाला भाग */

function liveScoreMarkup() {
  return `
    <div id="nvcLiveScore" class="nvc-live-score">
      <div class="nvc-score-item nvc-correct">
        ✅ सही जवाब: ${score}
      </div>

      <div class="nvc-score-item nvc-wrong">
        ❌ गलत जवाब: ${wrongScore}
      </div>

      <div class="nvc-score-item nvc-total">
        📝 हल किए: ${attempted}
      </div>

      <div class="nvc-score-item nvc-points">
        🏆 स्कोर: ${score} / ${attempted}
      </div>
    </div>
  `;
}

function updateLiveScore() {
  const liveScore=document.getElementById("nvcLiveScore");

  if(!liveScore) return;

  liveScore.innerHTML=`
    <div class="nvc-score-item nvc-correct">
      ✅ सही जवाब: ${score}
    </div>

    <div class="nvc-score-item nvc-wrong">
      ❌ गलत जवाब: ${wrongScore}
    </div>

    <div class="nvc-score-item nvc-total">
      📝 हल किए: ${attempted}
    </div>

    <div class="nvc-score-item nvc-points">
      🏆 स्कोर: ${score} / ${attempted}
    </div>
  `;
}

function menu(root) {
  if(!root) return;

  root.innerHTML=`
    <div class="nvc-box">
      <h2>🎮 खेल-खेल में पढ़ाई</h2>

      <p class="nvc-muted">
        हर खेल में 500 प्रश्न हैं।
      </p>

      ${soundButtonMarkup()}

      <div class="nvc-grid">
        ${games.map((g,i)=>`
          <button class="nvc-card" data-game="${i}">
            <div style="font-size:26px">${g.icon}</div>
            ${g.title}
            <small style="display:block">500 प्रश्न</small>
          </button>
        `).join("")}
      </div>

      <div id="nvcGameArea"></div>
    </div>
  `;

  bindSoundButton(root);

  root.querySelectorAll("[data-game]").forEach(b=>{
    b.onclick=()=>start(+b.dataset.game);
  });
}

function start(i) {
  current=games[i];
  current.questions=S(current.questions);

  index=0;
  score=0;
  wrongScore=0;
  attempted=0;

  startGameMusic();
  showQ();
}

function showQ() {
  let area=document.getElementById("nvcGameArea");

  if(!area||!current) return;

  if(index>=current.questions.length) {
    finish();
    return;
  }

  answered=false;

  let q=current.questions[index];

  area.innerHTML=`
    <div class="nvc-box">

      <h3>${current.icon} ${current.title}</h3>

      ${soundButtonMarkup()}

      <p class="nvc-muted">
        प्रश्न ${index+1} / 500
      </p>

      ${liveScoreMarkup()}

      <h3>${q[0]}</h3>

      <div id="nvcOptions">
        ${q[1].map((v,i)=>`
          <button type="button" class="nvc-option" data-a="${i}">
            <span>${v}</span>
          </button>
        `).join("")}
      </div>

      <p id="nvcFeedback" aria-live="polite"></p>

      <button id="nvcNext" class="nvc-primary" style="display:none">
        अगला प्रश्न
      </button>

      <button id="nvcExit">
        खेल बंद करें
      </button>

    </div>
  `;

  bindSoundButton(area);

  area.querySelectorAll("[data-a]").forEach(b=>{
    b.onclick=()=>answer(+b.dataset.a);
  });

  document.getElementById("nvcNext").onclick=()=>{
    index++;
    showQ();
  };

  document.getElementById("nvcExit").onclick=()=>{
    stopGameSound();
    current=null;
    menu(document.getElementById("nvcGames"));
  };
}

function answer(n) {
  if(answered) return;

  answered=true;
  attempted++;

  let q=current.questions[index];
  let f=document.getElementById("nvcFeedback");

  if(n===q[2]) {
    score++;

    f.textContent="✅ बहुत अच्छा! सही जवाब।";
    f.style.color="green";

    speakGame("वाह! Very Good! शाबाश!");

  } else {
    wrongScore++;

    f.textContent=`❌ सही जवाब: ${q[1][q[2]]}`;
    f.style.color="#b42318";

    speakGame("कोई बात नहीं। फिर से कोशिश करो। तुम अच्छा कर रहे हो!");
  }

  /* हर जवाब के तुरंत बाद स्कोर अपडेट */

  updateLiveScore();

  document.querySelectorAll("#nvcOptions button").forEach(b=>{
    b.disabled=true;
  });

  document.getElementById("nvcNext").style.display="inline-block";
}

async function finish() {
  let done=current;
  let finalScore=score;
  let finalWrong=wrongScore;
  let finalAttempted=attempted;

  stopGameMusic();

  speakGame(
    finalScore>=400
      ?"शानदार प्रदर्शन! तुमने बहुत अच्छा किया।"
      :"खेल पूरा हुआ। अच्छी कोशिश! अभ्यास जारी रखो।"
  );

  let area=document.getElementById("nvcGameArea");

  area.innerHTML=`
    <div class="nvc-box">

      <h3>🎉 खेल पूरा हुआ!</h3>

      <h2>${finalScore} / ${finalAttempted} अंक</h2>

      <div class="nvc-live-score">

        <div class="nvc-score-item nvc-correct">
          ✅ सही: ${finalScore}
        </div>

        <div class="nvc-score-item nvc-wrong">
          ❌ गलत: ${finalWrong}
        </div>

        <div class="nvc-score-item nvc-total">
          📝 हल किए: ${finalAttempted}
        </div>

        <div class="nvc-score-item nvc-points">
          🏆 कुल प्रश्न: 500
        </div>

      </div>

      <p>
        ${finalScore>=400
          ?"शानदार प्रदर्शन!"
          :"अच्छी कोशिश! अभ्यास जारी रखें।"}
      </p>

      ${soundButtonMarkup()}

      <button id="nvcAgain" class="nvc-primary">
        फिर से खेलें
      </button>

      <button id="nvcBack">
        सभी खेल
      </button>

    </div>
  `;

  bindSoundButton(area);

  /* स्कोर Firebase में सेव करना */

  try {
    if(auth.currentUser) {
      await updateDoc(
        doc(db,"students",auth.currentUser.uid),
        {
          gameScores:arrayUnion({
            game:done.title,
            score:finalScore,
            wrong:finalWrong,
            attempted:finalAttempted,
            total:500,
            playedAt:new Date().toISOString()
          })
        }
      );
    }
  } catch(e) {
    console.warn("Game score save skipped",e);
  }

  document.getElementById("nvcAgain").onclick=()=>{
    current=done;
    current.questions=S(current.questions);

    index=0;
    score=0;
    wrongScore=0;
    attempted=0;

    startGameMusic();
    showQ();
  };

  document.getElementById("nvcBack").onclick=()=>{
    stopGameSound();
    current=null;
    menu(document.getElementById("nvcGames"));
  };
}

function mount(record) {
  let c=classNo(record.cls||record.class);
  let panel=document.getElementById("studentPanel");

  if(!panel||c<1||c>5) return;

  styles();

  let root=document.getElementById("nvcGames");

  if(!root) {
    root=document.createElement("div");
    root.id="nvcGames";
    panel.appendChild(root);
  }

  menu(root);
}

window.addEventListener("nvc-student-ready",e=>{
  if(e.detail) mount(e.detail);
});
