// =====================================================================
// WERKING VAN DE INTAKE-APP
// Alles wat de klant aantikt, blijft alleen in het geheugen van deze
// pagina. Er wordt niets opgeslagen of verstuurd. "Afsluiten" wist alles.
// =====================================================================

(function () {
  const C = window.CONTENT;
  const app = document.getElementById("app");
  const overlay = document.getElementById("overlay");
  const btnPhrases = document.getElementById("btn-phrases");
  const btnEnd = document.getElementById("btn-end");
  const btnRecord = document.getElementById("btn-record");
  const btnHome = document.getElementById("btn-home");

  // Tijdelijke toestand van het gesprek (alleen in het geheugen)
  let state = null;
  state = freshState();
  function freshState() {
    return { mode: state ? state.mode : null, lang: null, topicIndex: 0, questionIndex: 0, answers: {}, convo: [] };
  }

  // ---------- Hulpfuncties ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lang = () => C.languages.find((l) => l.code === state.lang);
  const tr = (obj) => obj[state.lang] || obj.nl;
  // Intake of balie: elk onderdeel heeft een eigen welkomsttekst en eigen vragen.
  const M = () => (state.mode === "balie" ? C.balie : C);
  const welcomeKey = () => (state.mode === "balie" ? "welcome_balie" : "welcome");
  const brand = document.getElementById("mode-label");
  function setBrand() {
    brand.textContent = state.mode === "balie" ? "Balie" : state.mode === "intake" ? "Intake" : "";
    btnHome.hidden = !state.mode; // op elke pagina behalve het hoofdscherm zelf
  }

  // ---------- Voorlezen ----------
  // Nu nog met de ingebouwde stem van het toestel. Later vervangen we dit
  // door eigen geluidsbestanden per zin.
  let voices = [];
  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  // Grappige of minder duidelijke stemmen van Apple slaan we liever over.
  const NOVELTY = /^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Albert|Fred|Junior|Kathy|Ralph)\b/i;
  function findVoice(code) {
    if (!voices.length) loadVoices();
    const base = code.split("-")[0].toLowerCase();
    const matches = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").split("-")[0] === base);
    const exact = (list) => list.find((v) => v.lang.toLowerCase() === code.toLowerCase()) || list[0];
    const good = matches.filter((v) => !NOVELTY.test(v.name));
    return exact(good) || exact(matches) || null;
  }
  function hasVoice() { return !!(window.speechSynthesis && findVoice(lang().speech)); }

  // Eerst de vooraf gemaakte opname (audio/<taal>/<sleutel>.m4a).
  // Alleen als die ontbreekt, valt de app terug op de stem van het toestel.
  const player = new Audio();
  player.preservesPitch = true;
  function stopAll() {
    player.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  function play(key, text, slow) {
    stopAll();
    let fellBack = false;
    const fallback = () => { if (!fellBack) { fellBack = true; ttsSpeak(text, slow); } };
    player.onerror = fallback;
    player.src = `audio/${state.lang}/${key}.m4a`;
    player.defaultPlaybackRate = player.playbackRate = slow ? 0.75 : 1;
    player.play().catch(fallback);
  }

  // De iPhone laat de app pas voorlezen nadat iemand op een knop heeft getikt.
  // Daarom "ontgrendelen" we het voorlezen bij elke tik in de tolk met een
  // stil fragment. Daarna mag de vertaling ook later automatisch worden voorgelezen.
  let speechUnlocked = false;
  function unlockSpeech() {
    if (!window.speechSynthesis || speechUnlocked) return;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
    speechUnlocked = true;
  }
  // Is er een stem voor deze taal, of weten we dat (nog) niet omdat het toestel
  // zijn stemmenlijst niet heeft doorgegeven? Dan tonen we de voorleesknoppen.
  function canSpeak() {
    if (!window.speechSynthesis) return false;
    if (!voices.length) loadVoices();
    return !!findVoice(lang().speech) || !voices.length;
  }

  function ttsSpeak(text, slow) {
    if (!window.speechSynthesis) return false;
    if (!voices.length) loadVoices();
    const v = findVoice(lang().speech);
    // Zonder stem voor deze taal lezen we NIET voor: anders probeert de
    // Nederlandse stem de buitenlandse tekst te lezen en hoor je alleen
    // losse leestekens ("punt, punt"). Uitzondering: geeft het toestel geen
    // stemmenlijst door (komt voor op de iPhone), dan laten we het toestel
    // zelf een stem kiezen op basis van de taal.
    if (!v && voices.length) return false;
    const u = new SpeechSynthesisUtterance(text);
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = lang().speech; }
    u.rate = slow ? 0.7 : 0.95;
    if (speechSynthesis.speaking || speechSynthesis.pending) {
      // Korte pauze na cancel(): sommige browsers slaan het volgende fragment anders over.
      speechSynthesis.cancel();
      setTimeout(() => speechSynthesis.speak(u), 60);
    } else {
      speechSynthesis.speak(u);
    }
    return true;
  }

  function speakRow() {
    const notice = `<p class="hint voice-info">Voorlezen met een vooraf gemaakte opname (prototype: Mac-stem).</p>`;
    return `
      <div class="speak-row">
        <button class="btn-primary" data-speak="normal">Voorlezen</button>
        <button class="btn-secondary" data-speak="slow">Herhaal langzaam</button>
      </div>${notice}`;
  }
  function wireSpeak(key, text) {
    app.querySelectorAll("[data-speak]").forEach((b) =>
      b.addEventListener("click", () => play(key, text, b.dataset.speak === "slow")));
  }

  function setNavbar(html) {
    let nav = document.querySelector(".navbar");
    if (!html) { if (nav) nav.remove(); return; }
    if (!nav) { nav = document.createElement("nav"); nav.className = "navbar"; document.body.appendChild(nav); }
    nav.innerHTML = `<div class="navbar-inner">${html}</div>`;
    return nav;
  }

  // ---------- Scherm 0: intake of balie ----------
  function showStart() {
    stopAll();
    state = freshState(); state.mode = null; setBrand();
    btnPhrases.hidden = true; btnEnd.hidden = true; btnRecord.hidden = true;
    setNavbar(null);
    app.innerHTML = `
      <span class="draft-label">PROTOTYPE · CONCEPTVERTALINGEN</span>
      <h1>Waar gebruikt u de app?</h1>
      <div class="mode-grid">
        <button class="mode-btn" data-mode="intake">
          <span class="mode-title">Intake</span>
          <span class="mode-sub">Aanmeldgesprek met een nieuwe klant: gezin, wonen, inkomen, lasten en eten.</span>
        </button>
        <button class="mode-btn" data-mode="balie">
          <span class="mode-title">Balie</span>
          <span class="mode-sub">Uitgifte op vrijdagochtend: legitimatie, naam en ophalen.</span>
        </button>
      </div>
      <p class="hint">In beide onderdelen kunt u met "Tolk" zelf iets inspreken en de klant laten antwoorden in zijn eigen taal.</p>`;
    app.querySelectorAll("[data-mode]").forEach((b) =>
      b.addEventListener("click", () => { state.mode = b.dataset.mode; setBrand(); showLanguages(); }));
  }

  // ---------- Scherm 1: taalkeuze ----------
  function showLanguages() {
    btnPhrases.hidden = true; btnEnd.hidden = true; btnRecord.hidden = true;
    setNavbar(null);
    app.innerHTML = `
      <span class="draft-label">PROTOTYPE · CONCEPTVERTALINGEN</span>
      <h1>Kies uw taal</h1>
      <div class="lang-grid">
        ${C.languages.map((l) => `
          <button class="lang-btn" data-lang="${l.code}">
            <span class="native" dir="${l.dir}">${esc(l.name)}</span>
            <span class="dutch">${esc(l.dutch)}</span>
          </button>`).join("")}
      </div>
      <p class="hint">Laat de klant zelf de taal aantikken.</p>`;
    app.querySelectorAll("[data-lang]").forEach((b) =>
      b.addEventListener("click", () => {
        state.lang = b.dataset.lang;
        if (state.backToTopics) { state.backToTopics = false; btnPhrases.hidden = false; btnEnd.hidden = false; btnRecord.hidden = false; showTopics(); }
        else showWelcome();
      }));
  }

  // ---------- Scherm 2: welkom ----------
  function showWelcome() {
    btnPhrases.hidden = false; btnEnd.hidden = false; btnRecord.hidden = false;
    stopAll();
    const l = lang();
    app.innerHTML = `
      <div class="card">
        <p class="dutch-text"><b>Welkom</b> · ${esc(M().welcome.nl)}</p>
        <p class="foreign-text" dir="${l.dir}" lang="${l.code}">${esc(tr(M().welcome))}</p>
        ${speakRow()}
      </div>`;
    wireSpeak(welcomeKey(), tr(M().welcome));
    const nav = setNavbar(`
      <button class="btn-outline" data-act="back">Andere taal</button>
      <button class="btn-primary" data-act="next">Naar de vragen</button>`);
    nav.querySelector('[data-act="back"]').onclick = () => { stopAll(); state.lang = null; showLanguages(); };
    nav.querySelector('[data-act="next"]').onclick = showTopics;
  }

  // ---------- Scherm 3: onderwerpen ----------
  function showTopics() {
    stopAll();
    const l = lang();
    app.innerHTML = `
      <h1>${state.mode === "balie" ? "Balie" : "Intake"}: onderwerpen</h1>
      <div class="topic-list">
        ${M().topics.map((t, i) => {
          const done = t.questions.filter((q) => state.answers[q.id] !== undefined).length;
          return `
          <button class="topic-btn" data-topic="${i}">
            <span>
              <span class="t-nl">${esc(t.title.nl)}</span><br>
              <span class="t-for" dir="${l.dir}">${esc(tr(t.title))}</span>
            </span>
            <span class="count">${done} van ${t.questions.length}</span>
          </button>`;
        }).join("")}
      </div>`;
    app.querySelectorAll("[data-topic]").forEach((b) =>
      b.addEventListener("click", () => { state.topicIndex = +b.dataset.topic; state.questionIndex = 0; showQuestion(); }));
    const nav = setNavbar(`
      <button class="btn-outline" data-act="lang">Andere taal</button>
      <button class="btn-primary" data-act="welcome">Welkomsttekst</button>`);
    nav.querySelector('[data-act="welcome"]').onclick = showWelcome;
    // Snel van taal wisselen: na de keuze terug naar de onderwerpen, antwoorden blijven staan.
    nav.querySelector('[data-act="lang"]').onclick = () => { stopAll(); state.backToTopics = true; showLanguages(); };
  }

  // ---------- Scherm 4: vraag ----------
  function answerButtons(q) {
    const l = lang();
    const btn = (value, obj, extra = "") => {
      const sel = state.answers[q.id] && state.answers[q.id].value === value ? " selected" : "";
      return `<button class="answer-btn${sel}" data-value="${esc(value)}" data-nl="${esc(obj.nl)}" dir="${l.dir}" ${extra}>
        ${esc(tr(obj))}<span class="nl" dir="ltr">${esc(obj.nl)}</span></button>`;
    };
    if (q.type === "yesno") {
      return `<div class="answers">${btn("ja", C.ui.yes)}${btn("nee", C.ui.no)}${btn("weet niet", C.ui.dontKnow)}</div>`;
    }
    if (q.type === "count") {
      let html = "";
      for (let n = 0; n <= 10; n++) {
        const sel = state.answers[q.id] && state.answers[q.id].value === String(n) ? " selected" : "";
        html += `<button class="answer-btn${sel}" data-value="${n}" data-nl="${n}">${n}</button>`;
      }
      return `<div class="answers count">${html}</div>`;
    }
    if (q.type === "choice") {
      return `<div class="answers">${q.options.map((o, i) => btn("o" + i, o)).join("")}</div>`;
    }
    if (q.type === "open") {
      return `<p class="foreign-text" style="font-size:22px" dir="${l.dir}">${esc(tr(C.ui.tell))}</p>
              <p class="hint">Noteer het antwoord in het intakeformulier.</p>`;
    }
    if (q.type === "info") {
      return `<p class="hint">Hier is geen antwoord nodig.</p>`;
    }
    if (q.type === "write") {
      // Naam typen: alleen zichtbaar op het scherm, wordt nergens bewaard.
      return `<input id="name-pad" class="name-input" type="text" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" placeholder="Voornaam Achternaam" aria-label="Naam in Europese letters">
              <p id="name-big" class="name-big" dir="ltr"></p>
              <p class="hint">Laat de klant zelf typen. De naam wordt niet bewaard en verdwijnt als u verder gaat.</p>`;
    }
    // free: klant laat iets zien of vertelt
    return `<p class="foreign-text" style="font-size:22px" dir="${l.dir}">${esc(tr(C.ui.showOrTell))}</p>
            <p class="hint">Noteer het antwoord in het intakeformulier.</p>`;
  }

  function showQuestion() {
    stopAll();
    const l = lang();
    const topic = M().topics[state.topicIndex];
    const q = topic.questions[state.questionIndex];
    const text = tr(q.text);
    const a = state.answers[q.id];

    app.innerHTML = `
      <div class="card">
        <div class="meta">
          <button class="link-btn" data-act="topics">‹ Onderwerpen · ${esc(topic.title.nl)}</button>
          <span>Vraag ${state.questionIndex + 1} van ${topic.questions.length}</span>
        </div>
        <p class="dutch-text"><b>${esc(q.text.nl)}</b></p>
        <p class="foreign-text" dir="${l.dir}" lang="${l.code}">${esc(text)}</p>
        ${speakRow()}
      </div>

      <div class="card">
        ${answerButtons(q)}
        <div class="speak-row">
          <button class="btn-warn" data-act="unclear"><span dir="${l.dir}">${esc(tr(C.ui.notClear))}</span> <span class="warn-nl">(${esc(C.ui.notClear.nl)})</span></button>
        </div>
        <div class="speak-row" id="client-row" ${q.type === "open" || q.type === "free" || (q.klantVraag && a && a.value === "ja") ? "" : "hidden"}>
          <button class="btn-secondary" data-act="client">Klant antwoordt (inspreken en vertalen)</button>
        </div>
        <div id="answer-box" class="answer-box ${a ? "" : "empty"}" ${q.type === "info" || q.type === "write" ? "hidden" : ""}>
          ${a ? "Antwoord: " + esc(a.nl) : "Nog geen antwoord aangetikt"}
        </div>
      </div>`;

    wireSpeak(q.id, text);

    const pad = app.querySelector("#name-pad");
    if (pad) {
      const big = app.querySelector("#name-big");
      pad.addEventListener("input", () => { big.textContent = pad.value.toUpperCase(); });
    }

    app.querySelectorAll(".answer-btn").forEach((b) =>
      b.addEventListener("click", () => {
        state.answers[q.id] = { value: b.dataset.value, nl: b.dataset.nl };
        app.querySelectorAll(".answer-btn").forEach((x) => x.classList.remove("selected"));
        b.classList.add("selected");
        const box = document.getElementById("answer-box");
        box.className = "answer-box";
        box.textContent = "Antwoord: " + b.dataset.nl;
        if (q.klantVraag) app.querySelector("#client-row").hidden = b.dataset.value !== "ja";
      }));
    app.querySelector('[data-act="client"]').onclick = () => showRecorder("klant");

    app.querySelector('[data-act="unclear"]').addEventListener("click", () => {
      const box = document.getElementById("answer-box");
      box.className = "answer-box alert"; box.hidden = false;
      box.textContent = "De klant begrijpt de vraag niet. De vraag wordt langzaam herhaald.";
      play(q.id, text, true);
    });

    app.querySelector('[data-act="topics"]').onclick = showTopics;

    // Vorige vraag / Volgende lopen door alle onderwerpen heen.
    const topics = M().topics;
    const atStart = state.topicIndex === 0 && state.questionIndex === 0;
    const atEnd = state.topicIndex === topics.length - 1 && state.questionIndex === topic.questions.length - 1;
    const nav = setNavbar(`
      <button class="btn-outline" data-act="prev" ${atStart ? "disabled" : ""}>Vorige vraag</button>
      <button class="btn-primary" data-act="next">${atEnd ? "Klaar" : "Volgende"}</button>`);
    nav.querySelector('[data-act="prev"]').onclick = () => {
      if (state.questionIndex > 0) state.questionIndex--;
      else if (state.topicIndex > 0) { state.topicIndex--; state.questionIndex = topics[state.topicIndex].questions.length - 1; }
      else return;
      showQuestion();
    };
    nav.querySelector('[data-act="next"]').onclick = () => {
      if (state.questionIndex < topic.questions.length - 1) state.questionIndex++;
      else if (state.topicIndex < topics.length - 1) { state.topicIndex++; state.questionIndex = 0; }
      else { showTopics(); return; }
      showQuestion();
    };
    window.scrollTo(0, 0);
  }

  // ---------- Hulpzinnen ----------
  function showPhrases() {
    const l = lang();
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="sheet" role="dialog" aria-label="Hulpzinnen">
        <div class="sheet-head"><h2>Hulpzinnen</h2><button class="btn-outline" data-act="close">Sluiten</button></div>
        <div id="phrase-detail"></div>
        ${C.phrases.map((p, i) => `<button class="phrase-btn" data-phrase="${i}">${esc(p.nl)}</button>`).join("")}
      </div>`;
    overlay.querySelector('[data-act="close"]').onclick = closeOverlay;
    overlay.querySelectorAll("[data-phrase]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = +b.dataset.phrase;
        const p = C.phrases[idx];
        const key = "zin" + (idx + 1);
        overlay.querySelector("#phrase-detail").innerHTML = `
          <div class="card">
            <p class="dutch-text"><b>${esc(p.nl)}</b></p>
            <p class="big-phrase" dir="${l.dir}" lang="${l.code}">${esc(tr(p))}</p>
            <div class="speak-row">
              <button class="btn-primary" data-ps="normal">Voorlezen</button>
              <button class="btn-secondary" data-ps="slow">Herhaal langzaam</button>
            </div>
          </div>`;
        overlay.querySelectorAll("[data-ps]").forEach((x) =>
          x.addEventListener("click", () => play(key, tr(p), x.dataset.ps === "slow")));
        play(key, tr(p), false);
        overlay.querySelector(".sheet").scrollTop = 0;
      }));
  }
  // ---------- Tolk: in twee richtingen inspreken, live vertalen en voorlezen ----------
  // "Ik spreek": u spreekt Nederlands, de app vertaalt naar de taal van de
  // klant en leest voor. "Klant spreekt": de klant spreekt in zijn eigen taal,
  // de app toont de Nederlandse vertaling.
  // Inspreken: spraakherkenning van de browser (Chrome stuurt het geluid
  // daarvoor naar Google). Vertalen: de vertaalfunctie die in Google Chrome
  // op laptop of computer is ingebouwd. Deze vertalingen zijn NIET gecontroleerd.
  let recognition = null;
  const translators = {};

  // Vertalen gaat in twee stappen:
  // 1. Google Chrome op laptop of computer: de ingebouwde vertaler (op het apparaat zelf).
  // 2. Lukt dat niet (telefoon, Safari, andere browser): de gratis dienst MyMemory
  //    via internet. Geen account of sleutel nodig.
  // Vul hieronder een algemeen e-mailadres van de stichting in voor een hogere
  // daglimiet bij MyMemory (50.000 in plaats van 5.000 tekens per dag per toestel).
  // Let op: dit adres is zichtbaar voor iedereen die de app bekijkt.
  const MYMEMORY_EMAIL = "";

  async function translateText(text, source, target, onStatus) {
    if ("Translator" in self) {
      try { return await translateBuiltIn(text, source, target, onStatus); }
      catch (e) { /* valt terug op MyMemory */ }
    }
    return translateMyMemory(text, source, target);
  }

  async function translateMyMemory(text, source, target) {
    if (!navigator.onLine) throw new Error("offline");
    if (text.length > 500) throw new Error("te-lang");
    const url = new URL("https://api.mymemory.translated.net/get");
    url.searchParams.set("q", text);
    url.searchParams.set("langpair", source + "|" + target);
    if (MYMEMORY_EMAIL) url.searchParams.set("de", MYMEMORY_EMAIL);
    let data;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
      data = await res.json();
    } catch (e) { throw new Error("dienst-onbereikbaar"); }
    if (data.quotaFinished || data.responseStatus == 429) throw new Error("limiet");
    if (data.responseStatus != 200 || !data.responseData) throw new Error("dienst-fout");
    // MyMemory zet soms losse leestekens of streepjes vooraan; die halen we weg.
    return String(data.responseData.translatedText).replace(/^[\s\-–—]+/, "").trim();
  }

  async function translateBuiltIn(text, source, target, onStatus) {
    const opts = { sourceLanguage: source, targetLanguage: target };
    // Sommige browsers hebben de vertaalfunctie wel, maar reageren niet: stop na 15 seconden.
    const av = await Promise.race([
      Translator.availability(opts),
      new Promise((_, rej) => setTimeout(() => rej(new Error("geen-reactie")), 15000))
    ]);
    if (av === "unavailable") throw new Error("taal-niet-beschikbaar");
    const key = source + ">" + target;
    if (!translators[key]) {
      if (av !== "available") onStatus("Taalpakket wordt gedownload. Dit gebeurt maar één keer...");
      translators[key] = await Translator.create({
        ...opts,
        monitor(m) {
          m.addEventListener("downloadprogress", (e) =>
            onStatus(`Taalpakket downloaden: ${Math.round(e.loaded * 100)}%`));
        }
      });
    }
    return translators[key].translate(text);
  }

  // startWho: "ik" of "klant". Als het venster vanuit een vraag wordt geopend
  // ("Klant antwoordt"), begint de opname van de klant meteen.
  function showRecorder(startWho) {
    const l = lang();
    // Op een iPhone werkt de spraakherkenning van de browser NIET als de app via
    // het icoon op het beginscherm is geopend. Dan gebruiken we de microfoon van
    // het toetsenbord (dicteren) en tikt u daarna op Vertaal.
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const iosIcon = isIOS && (navigator.standalone === true || matchMedia("(display-mode: standalone)").matches);
    const SR = iosIcon ? null : (window.SpeechRecognition || window.webkitSpeechRecognition);
    let who = "ik";
    let showingCurrent = false;
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="sheet" role="dialog" aria-label="Tolk">
        <div class="sheet-head"><h2>Tolk · ${esc(l.dutch)}</h2><button class="btn-outline" data-act="close">Sluiten</button></div>
        <p class="hint">Tik op wie er gaat praten. De app vertaalt het direct. Laat de klant geen namen, adressen of bedragen inspreken: het geluid gaat voor de herkenning naar Google.</p>
        <div class="card">
          <div class="who-row">
            <button class="who-btn" data-who="ik"><span class="who-main">Ik spreek</span><span class="who-sub">Nederlands</span></button>
            <button class="who-btn" data-who="klant"><span class="who-main">Klant spreekt</span><span class="who-sub" dir="${l.dir}">${esc(l.name)}</span></button>
          </div>
          ${SR ? "" : iosIcon
            ? `<div class="notice">Op de iPhone werkt de opnameknop niet als de app via het icoon is geopend. Zo spreekt u toch in: tik op wie er praat, tik in het tekstvak en gebruik de <b>microfoon onderaan het toetsenbord</b>. Tik daarna op Vertaal. Voor de klant kiest u eerst met het wereldbolletje op het toetsenbord de taal van de klant.</div>`
            : `<div class="notice">Inspreken werkt niet in deze browser. Tik op wie er praat en typ de tekst, of gebruik de microfoon van het toetsenbord. Tik daarna op Vertaal.</div>`}
          <textarea id="rec-text" rows="2" placeholder="Bijvoorbeeld: Eet u graag rijst?"></textarea>
          <label class="check-row" ${SR ? "" : "hidden"}><input type="checkbox" id="rec-auto" checked> Direct vertalen na het inspreken</label>
          <div class="speak-row">
            <button class="btn-secondary" data-act="translate">Vertaal</button>
          </div>
          <div id="rec-status" class="hint"></div>
          <div id="rec-result"></div>
        </div>
        <div id="rec-history"></div>
      </div>`;
    overlay.querySelector('[data-act="close"]').onclick = closeOverlay;
    const box = overlay.querySelector("#rec-text");
    const auto = overlay.querySelector("#rec-auto");
    const result = overlay.querySelector("#rec-result");
    const status = (t) => { overlay.querySelector("#rec-status").textContent = t; };
    const whoBtns = overlay.querySelectorAll("[data-who]");

    function markWho(recording) {
      whoBtns.forEach((b) => {
        const me = b.dataset.who === who;
        b.classList.toggle("active", me);
        b.classList.toggle("recording", me && recording);
        b.querySelector(".who-main").textContent =
          me && recording ? "Stop opname" : b.dataset.who === "ik" ? "Ik spreek" : "Klant spreekt";
      });
      box.dir = who === "klant" ? l.dir : "ltr";
      box.placeholder = who === "klant" ? "De klant spreekt in zijn eigen taal..." : "Bijvoorbeeld: Eet u graag rijst?";
    }

    // Eerdere zinnen van dit gesprek, nieuwste bovenaan.
    // Wat nu als resultaat in beeld staat, tonen we hier niet nog eens.
    function renderHistory() {
      const h = overlay.querySelector("#rec-history");
      const skip = showingCurrent ? 1 : 0;
      if (state.convo.length <= skip) { h.innerHTML = ""; return; }
      h.innerHTML = `<h3 class="history-head">Eerder in dit gesprek</h3>` +
        state.convo.slice(skip).map((c, i) => `
          <div class="history-item ${c.who === "klant" ? "from-client" : ""}">
            <div>
              <div class="h-who">${c.who === "klant" ? "Klant" : "U"}</div>
              <div class="h-nl">${esc(c.nl)}</div>
              <div class="h-for" dir="${l.dir}" lang="${l.code}">${esc(c.tr)}</div>
            </div>
            ${c.who === "klant" ? "" : `<button class="btn-outline" data-again="${i + skip}">Nog eens</button>`}
          </div>`).join("");
      h.querySelectorAll("[data-again]").forEach((b) =>
        b.addEventListener("click", () => ttsSpeak(state.convo[+b.dataset.again].tr, false)));
    }

    function startRec(w) {
      if (recognition) { recognition.stop(); return; }
      if (!SR) {
        // Geen opnameknop: alleen de richting kiezen en het tekstvak klaarzetten.
        if (showingCurrent || w !== who) { box.value = ""; result.innerHTML = ""; showingCurrent = false; renderHistory(); }
        who = w; markWho(false); box.focus();
        status(who === "klant" ? "Laat de klant typen of inspreken via het toetsenbord. Tik daarna op Vertaal." : "Typ of spreek in via het toetsenbord. Tik daarna op Vertaal.");
        return;
      }
      stopAll();
      // Na een vertaling, of bij wisselen van spreker, begint u met een leeg veld.
      if (showingCurrent || w !== who) {
        box.value = ""; result.innerHTML = ""; showingCurrent = false; renderHistory();
      }
      who = w;
      let hadError = false, started = false, stuck = false;
      recognition = new SR();
      recognition.onstart = () => { started = true; };
      recognition.lang = who === "klant" ? l.listen : "nl-NL";
      recognition.interimResults = true;
      recognition.continuous = false;
      const before = box.value ? box.value.trim() + " " : "";
      recognition.onresult = (e) => {
        let t = "";
        for (const r of e.results) t += r[0].transcript;
        box.value = before + t;
      };
      recognition.onerror = (e) => {
        hadError = true;
        if (stuck) return;
        status(e.error === "not-allowed" || e.error === "service-not-allowed" ? "Inspreken is op dit toestel niet toegestaan. Geef de browser toestemming voor de microfoon, of gebruik de microfoon van het toetsenbord en tik daarna op Vertaal."
             : e.error === "no-speech" ? "Er werd niets gehoord. Probeer het nog eens."
             : e.error === "language-not-supported" ? "Deze browser kan deze taal niet herkennen. Typ de tekst."
             : e.error === "aborted" ? ""
             : "Opnemen lukte niet (" + e.error + ").");
      };
      recognition.onend = () => {
        recognition = null;
        markWho(false);
        if (!hadError && auto.checked && box.value.trim()) translate();
      };
      const rec = recognition;
      try { rec.start(); } catch (e) { recognition = null; status("Inspreken start niet op dit toestel. Typ de tekst of gebruik de microfoon van het toetsenbord."); box.focus(); return; }
      // Start de opname na 4 seconden nog steeds niet, dan melden we dat in plaats van stil te blijven.
      setTimeout(() => {
        if (!started && recognition === rec) {
          stuck = true; rec.abort(); recognition = null; markWho(false);
          status("Inspreken start niet op dit toestel. Typ de tekst of gebruik de microfoon van het toetsenbord. Tik daarna op Vertaal.");
          box.focus();
        }
      }, 4000);
      markWho(true);
      status(who === "klant" ? "De klant kan nu spreken..." : "Spreek nu uw vraag in...");
    }

    async function translate() {
      const text = box.value.trim();
      if (!text) { status("Spreek eerst iets in of typ het."); return; }
      if (recognition) recognition.stop();
      const fromClient = who === "klant";
      status("Bezig met vertalen...");
      try {
        const out = fromClient
          ? await translateText(text, l.code, "nl", status)
          : await translateText(text, "nl", l.code, status);
        status("");
        // In de geschiedenis staat altijd het Nederlands (nl) en de taal van de klant (tr).
        state.convo.unshift(fromClient ? { who: "klant", nl: out, tr: text } : { who: "ik", nl: text, tr: out });
        showingCurrent = true; renderHistory();
        const hasV = canSpeak();
        const nextRow = `
          <div class="speak-row">
            <button class="btn-primary next-btn" data-next="ik">Volgende vraag</button>
            <button class="btn-secondary next-btn" data-next="klant">Klant antwoordt</button>
          </div>`;
        result.innerHTML = fromClient ? `
          <div class="result-box">
            <span class="draft-label">KLANT ZEGT · LIVE VERTALING · NIET GECONTROLEERD</span>
            <p class="client-said" dir="${l.dir}" lang="${l.code}">${esc(text)}</p>
            <p class="big-phrase" lang="nl">${esc(out)}</p>
            ${nextRow}
          </div>` : `
          <div class="result-box">
            <span class="draft-label">LIVE VERTALING · NIET GECONTROLEERD</span>
            <p class="big-phrase" dir="${l.dir}" lang="${l.code}">${esc(out)}</p>
            ${hasV ? `<div class="speak-row">
              <button class="btn-secondary" data-rs="normal">Nog eens voorlezen</button>
              <button class="btn-secondary" data-rs="slow">Herhaal langzaam</button>
            </div>` : `<div class="notice">Op dit toestel is geen voorleesstem voor ${esc(l.dutch)}. Laat de tekst lezen.</div>`}
            ${nextRow}
          </div>`;
        result.querySelectorAll("[data-rs]").forEach((x) =>
          x.addEventListener("click", () => ttsSpeak(out, x.dataset.rs === "slow")));
        result.querySelectorAll("[data-next]").forEach((x) =>
          x.addEventListener("click", () => startRec(x.dataset.next)));
        if (!fromClient && hasV) ttsSpeak(out, false);
      } catch (err) {
        status(err.message === "offline" || err.message === "dienst-onbereikbaar"
          ? "Vertalen lukte niet. Voor de tolk is internet nodig. Controleer de verbinding en probeer het opnieuw."
          : err.message === "limiet"
          ? "De gratis vertaallimiet voor vandaag is op. Gebruik de vaste vragen of probeer het morgen weer."
          : err.message === "te-lang"
          ? "Deze tekst is te lang om in één keer te vertalen. Spreek een kortere zin in."
          : "Vertalen lukte niet. Probeer het opnieuw of gebruik de vaste vragen.");
      }
    }

    whoBtns.forEach((b) => (b.onclick = () => { unlockSpeech(); startRec(b.dataset.who); }));
    overlay.querySelector('[data-act="translate"]').onclick = () => { unlockSpeech(); translate(); };
    // Elke tik in het tolkvenster geeft het voorlezen vrij (nodig op de iPhone).
    overlay.addEventListener("touchend", unlockSpeech, { passive: true });
    overlay.addEventListener("click", unlockSpeech);
    markWho(false);
    renderHistory();
    if (startWho === "klant") startRec("klant");
    else if (!SR) box.focus();
  }

  function closeOverlay() {
    if (recognition) { recognition.abort(); recognition = null; }
    overlay.hidden = true; overlay.innerHTML = "";
    stopAll();
  }
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeOverlay(); });

  // ---------- Afsluiten: alles wissen ----------
  btnPhrases.addEventListener("click", showPhrases);
  btnRecord.addEventListener("click", () => showRecorder("ik"));
  // Terug naar "Waar gebruikt u de app?". Is er al iets aangetikt of vertaald, dan eerst vragen.
  btnHome.addEventListener("click", () => {
    const busy = Object.keys(state.answers).length || state.convo.length;
    if (busy && !confirm("Terug naar het hoofdscherm? Alles wat in dit gesprek is aangetikt of vertaald, wordt gewist.")) return;
    closeOverlay();
    showStart();
  });
  btnEnd.addEventListener("click", () => {
    if (!confirm("Gesprek afsluiten? Alles wat in dit gesprek is aangetikt of vertaald, wordt gewist. Daarna kan de volgende klant een taal kiezen.")) return;
    closeOverlay();
    state = freshState();
    showLanguages();
  });

  // ---------- Offline werking ----------
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  showStart();
})();
