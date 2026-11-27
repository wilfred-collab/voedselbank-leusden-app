// Maakt voor elke zin in content.js een geluidsbestand met de stemmen van de Mac.
// Gebruik (in Terminal, in de map intake-app):  node tools/maak-geluid.js
//
// Nederlandse namen (zoals Leusden) worden uitgesproken door de NEDERLANDSE
// stem en midden in de buitenlandse zin geplakt. Zo klinkt de plaatsnaam
// altijd goed, net zoals een tolk een plaatsnaam ook in het Nederlands zegt.
//
// Let op: Mac-stemmen zijn bedoeld voor een prototype. Voor de definitieve
// versie gebruik je opnames van moedertaalsprekers of een betaalde stemdienst.
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

global.window = {};
require(path.join(__dirname, "..", "content.js"));
const C = window.CONTENT;

const MAC_VOICE = { ar: "Majed", tr: "Yelda", en: "Daniel", fr: "Thomas" };
const DUTCH_VOICE = "Xander";

// Nederlandse namen: hoe de naam in elke taal geschreven staat -> wat de
// Nederlandse stem zegt. Voeg hier straatnamen of instanties toe als dat nodig is.
const NAMEN = [
  { zeg: "Leusden", schrijf: { ar: "لوسدن", tr: "Leusden", en: "Leusden", fr: "Leusden" } }
];

const FMT = ["--file-format=WAVE", "--data-format=LEI16@22050"];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "intake-geluid-"));
let teller = 0;

function sayToWav(voice, text) {
  const f = path.join(tmp, `deel${teller++}.wav`);
  execFileSync("say", ["-v", voice, "-o", f, ...FMT, text]);
  return f;
}

// Knipt de tekst op bij de Nederlandse namen en maakt per stuk een geluid.
function maakDelen(code, text) {
  const delen = [];
  let rest = text;
  while (rest.length) {
    let eerste = null;
    for (const n of NAMEN) {
      const w = n.schrijf[code];
      const i = w ? rest.indexOf(w) : -1;
      if (i >= 0 && (!eerste || i < eerste.i)) eerste = { i, w, zeg: n.zeg };
    }
    if (!eerste) { delen.push([MAC_VOICE[code], rest]); break; }
    const voor = rest.slice(0, eerste.i);
    if (voor.trim()) delen.push([MAC_VOICE[code], voor]);
    delen.push([DUTCH_VOICE, eerste.zeg]);
    rest = rest.slice(eerste.i + eerste.w.length);
  }
  return delen.filter(([, t]) => /[\p{L}\p{N}]/u.test(t)).map(([v, t]) => sayToWav(v, t));
}

function plakAanElkaar(wavs, uit) {
  const samen = path.join(tmp, `samen${teller++}.wav`);
  execFileSync("python3", ["-I", "-c", `
import sys, wave
uit = wave.open(sys.argv[1], "wb")
for i, f in enumerate(sys.argv[2:]):
    w = wave.open(f)
    if i == 0: uit.setparams(w.getparams())
    uit.writeframes(w.readframes(w.getnframes()))
uit.close()`, samen, ...wavs]);
  execFileSync("afconvert", ["-f", "m4af", "-d", "aac", samen, uit]);
}

const items = [["welcome", C.welcome]];
for (const t of C.topics) for (const q of t.questions) items.push([q.id, q.text]);
// Balie (uitgifte op vrijdag)
items.push(["welcome_balie", C.balie.welcome]);
for (const t of C.balie.topics) for (const q of t.questions) items.push([q.id, q.text]);
C.phrases.forEach((p, i) => items.push(["zin" + (i + 1), p]));
items.push(["notClear", C.ui.notClear], ["showOrTell", C.ui.showOrTell], ["tell", C.ui.tell]);

let n = 0;
for (const l of C.languages) {
  if (!MAC_VOICE[l.code]) { console.log("Geen Mac-stem ingesteld voor", l.code); continue; }
  const dir = path.join(__dirname, "..", "audio", l.code);
  fs.mkdirSync(dir, { recursive: true });
  for (const [key, obj] of items) {
    if (!obj[l.code]) continue;
    plakAanElkaar(maakDelen(l.code, obj[l.code]), path.join(dir, key + ".m4a"));
    n++;
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(n + " geluidsbestanden gemaakt.");
