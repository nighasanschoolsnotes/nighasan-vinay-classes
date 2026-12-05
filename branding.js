
import { getApps } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const app = getApps()[0];
if (!app) throw new Error("Firebase app initialize nahi hua.");

const auth = getAuth(app);
const db = getFirestore(app);

const ADMIN_UID = "yAEagdzfxCcr7FQtN5z5spricNK2";
const settingsRef = doc(db, "settings", "branding");

let currentName = "Nighasan Vinay Classes";
let currentSubtitle = "Coaching Management App";
let currentTagline = "";
let observerStarted = false;

const oldNames = [
  "Nighasan Vinay Classes",
  "Nighasan Vinay Coaching"
];

const oldSubtitles = [
  "Coaching Management App",
  "Coaching Management System"
];

function replaceText(oldText, newText) {
  if (!oldText || !newText || oldText === newText) return;

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
  );

  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent) continue;

    if (["SCRIPT", "STYLE", "TEXTAREA"].includes(parent.tagName)) continue;

    let value = node.nodeValue;

    if (value.includes(oldText)) {
      node.nodeValue = value.split(oldText).join(newText);
    }
  }

  if (document.title.includes(oldText)) {
    document.title = document.title.split(oldText).join(newText);
  }
}

function applyBranding() {
  const names = [...oldNames, currentName];
  const subtitles = [...oldSubtitles, currentSubtitle];

  names.forEach(name => replaceText(name, currentName));
  subtitles.forEach(subtitle => replaceText(subtitle, currentSubtitle));

  if (currentTagline) {
    // Tagline केवल नए Branding Settings वाले हिस्से में दिखाई जाएगी।
    const tagline = document.getElementById("site-brand-tagline");
    if (tagline) tagline.textContent = currentTagline;
  }
}

function startObserver() {
  if (observerStarted) return;
  observerStarted = true;

  const observer = new MutationObserver(() => {
    applyBranding();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
}

function addAdminSettings() {
  if (document.getElementById("branding-admin-button")) return;

  const button = document.createElement("button");
  button.id = "branding-admin-button";
  button.textContent = "⚙️ वेबसाइट नाम सेटिंग";
  button.style.cssText = `
    position:fixed;bottom:18px;right:14px;z-index:99998;
    background:#123b83;color:white;border:0;border-radius:10px;
    padding:12px 15px;font-size:14px;font-weight:bold;
    box-shadow:0 3px 12px #0003;cursor:pointer;
  `;

  button.onclick = openSettings;
  document.body.appendChild(button);
}

function openSettings() {
  if (document.getElementById("branding-modal")) return;

  const modal = document.createElement("div");
  modal.id = "branding-modal";
  modal.style.cssText = `
    position:fixed;inset:0;background:#0009;z-index:99999;
    display:flex;align-items:center;justify-content:center;
    padding:15px;font-family:Arial,sans-serif;
  `;

  modal.innerHTML = `
    <div style="background:white;color:#222;width:100%;max-width:420px;
      padding:20px;border-radius:15px;box-shadow:0 5px 25px #0004">
      <h2 style="margin-top:0">वेबसाइट नाम सेटिंग</h2>

      <label>मुख्य नाम</label>
      <input id="brand-name-input" maxlength="60"
        style="width:100%;box-sizing:border-box;padding:12px;margin:7px 0 15px"
        placeholder="वेबसाइट का नाम">

      <label>नीचे की लाइन</label>
      <input id="brand-subtitle-input" maxlength="80"
        style="width:100%;box-sizing:border-box;padding:12px;margin:7px 0 15px"
        placeholder="जैसे Coaching Management App">

      <label>टैगलाइन</label>
      <input id="brand-tagline-input" maxlength="100"
        style="width:100%;box-sizing:border-box;padding:12px;margin:7px 0 15px"
        placeholder="आपकी शिक्षा, हमारा संकल्प">

      <div id="brand-status" style="font-size:13px;margin-bottom:12px"></div>

      <button id="brand-save"
        style="background:#16733b;color:white;border:0;padding:12px 18px;
        border-radius:8px;font-weight:bold">Save Changes</button>

      <button id="brand-close"
        style="background:#ddd;color:#222;border:0;padding:12px 18px;
        border-radius:8px;margin-left:5px">बंद करें</button>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector("#brand-name-input").value = currentName;
  modal.querySelector("#brand-subtitle-input").value = currentSubtitle;
  modal.querySelector("#brand-tagline-input").value = currentTagline;

  modal.querySelector("#brand-close").onclick = () => modal.remove();

  modal.querySelector("#brand-save").onclick = async () => {
    const name = modal.querySelector("#brand-name-input").value.trim();
    const subtitle = modal.querySelector("#brand-subtitle-input").value.trim();
    const tagline = modal.querySelector("#brand-tagline-input").value.trim();
    const status = modal.querySelector("#brand-status");
    const saveButton = modal.querySelector("#brand-save");

    if (!name || !subtitle) {
      status.textContent = "मुख्य नाम और नीचे की लाइन भरें।";
      status.style.color = "red";
      return;
    }

    saveButton.disabled = true;
    status.textContent = "सेव हो रहा है...";

    try {
      await setDoc(settingsRef, {
        name,
        subtitle,
        tagline,
        updatedAt: new Date().toISOString(),
        updatedBy: auth.currentUser.uid
      });

      status.textContent = "सेटिंग सेव हो गई।";
      status.style.color = "green";
      setTimeout(() => modal.remove(), 900);
    } catch (error) {
      console.error(error);
      status.textContent = "सेव नहीं हुआ। Firestore Rules जाँचें।";
      status.style.color = "red";
      saveButton.disabled = false;
    }
  };
}

onAuthStateChanged(auth, user => {
  if (!user) return;

  if (user.uid === ADMIN_UID) {
    addAdminSettings();
  }

  onSnapshot(settingsRef, snapshot => {
    if (snapshot.exists()) {
      const data = snapshot.data();

      currentName = data.name || currentName;
      currentSubtitle = data.subtitle || currentSubtitle;
      currentTagline = data.tagline || "";

      applyBranding();
    }
  }, error => {
    console.error("Branding settings error:", error);
  });

  startObserver();
});
