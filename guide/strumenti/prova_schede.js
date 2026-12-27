// Prova che spunte e note non si perdano quando Nuovo Mondo è aperta due volte nello stesso browser.
//   node strumenti/prova_schede.js
// Due casi: due schede aperte insieme, e una scheda sola con guida, Home, guida e due volte Indietro, dove Chrome
// rimette la pagina vecchia dalla sua cache. prova_pagina.js non ci arriva: lavora su una pagina sola, da file.
// Serve il sito da questo repository su una porta libera di 127.0.0.1, con il codice di accesso tolto al volo da
// gate.js, e usa un Chrome senza finestra con un profilo temporaneo: i dati dell'utente non si toccano. Alla fine
// chiude tutto. Esce con 1 se una prova fallisce.
const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const { GUIDA } = require("./comune");

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SITO = path.resolve(path.dirname(GUIDA), "../..");
const TIPI = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const pausa = ms => new Promise(r => setTimeout(r, ms));

function avviaServer() {
  const server = http.createServer((req, res) => {
    let file = path.join(SITO, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (file.endsWith(path.sep)) file = path.join(file, "index.html");
    if (!file.startsWith(SITO) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
    let corpo = fs.readFileSync(file);
    if (path.basename(file) === "gate.js") corpo = corpo.toString("utf8").replace(/const ACCESS_HASH = "[^"]*"/, 'const ACCESS_HASH = ""');
    res.writeHead(200, { "content-type": TIPI[path.extname(file)] || "application/octet-stream" });
    res.end(corpo);
  });
  return new Promise(r => server.listen(0, "127.0.0.1", () => r(server)));
}

async function avviaChrome(profilo) {
  const processo = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profilo, "--no-first-run",
    "--disable-background-networking", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1", "about:blank"], { stdio: "ignore" });
  const uscito = new Promise(r => processo.once("exit", r));
  // Chrome scrive in questo file la porta che ha scelto. A computer carico può metterci più di 10 secondi.
  const file = path.join(profilo, "DevToolsActivePort");
  let righe = [];
  for (let i = 0; i < 300 && righe.length < 2; i++) {
    await pausa(100);
    if (fs.existsSync(file)) righe = fs.readFileSync(file, "utf8").trim().split("\n");
  }
  if (righe.length < 2) { processo.kill(); await uscito; throw new Error("Chrome non è partito"); }
  const ws = new WebSocket("ws://127.0.0.1:" + righe[0].trim() + righe[1].trim());
  await new Promise((r, no) => { ws.onopen = r; ws.onerror = () => no(new Error("Chrome non risponde")); });
  let n = 0;
  const attese = new Map(), ascolti = [];
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (!d.id) return ascolti.forEach(f => f(d));
    const a = attese.get(d.id);
    attese.delete(d.id);
    if (d.error) a.no(new Error(a.metodo + ": " + d.error.message)); else a.si(d.result);
  };
  const manda = (metodo, params, sessionId) => new Promise((si, no) => {
    attese.set(++n, { si, no, metodo });
    ws.send(JSON.stringify({ id: n, method: metodo, params: params || {}, sessionId }));
  });
  const chiudi = async () => {
    manda("Browser.close").catch(() => {});
    await uscito;
  };
  return { manda, ascolti, chiudi };
}

// Gira in ogni pagina prima del suo codice: conta le scritture e dice se la pagina è tornata dalla cache.
const NELLA_PAGINA = `
  window.scritture = 0;
  const setItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) { if (k === "uaro-nw-guide") window.scritture++; return setItem.call(this, k, v); };
  addEventListener("pageshow", function (e) { window.dallaCache = e.persisted; });
  window.caselle = function () { return [...document.querySelectorAll(".step input[type=checkbox]")]; };
  window.campi = function () { return [...document.querySelectorAll("textarea.note")]; };
  window.spunta = function (da, a) { caselle().slice(da, a).forEach(function (c) { c.click(); }); };
  window.scrivi = function (n, testo) {
    const t = campi()[n];
    t.hidden = false; t.focus(); t.value = testo;
    t.dispatchEvent(new Event("input", { bubbles: true }));
  };
  window.mostrate = function () { return caselle().filter(function (c) { return c.checked; }).length + " spunte, " + campi().filter(function (t) { return t.value; }).length + " note"; };
  window.salvate = function () {
    const s = JSON.parse(localStorage.getItem("uaro-nw-guide") || '{"done":{},"notes":{}}');
    return Object.keys(s.done).length + " spunte, " + Object.keys(s.notes).length + " note";
  };`;

async function main() {
  const server = await avviaServer();
  const base = "http://127.0.0.1:" + server.address().port + "/";
  const GUIDA_URL = base + "guide/new-world/";
  const profilo = fs.mkdtempSync(path.join(os.tmpdir(), "uaro-schede-"));
  let chrome = null, errori = 0;

  async function scheda(browserContextId, controlla, url) {
    const { targetId } = await chrome.manda("Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId } = await chrome.manda("Target.attachToTarget", { targetId, flatten: true });
    chrome.ascolti.push(d => {
      if (d.sessionId === sessionId && d.method === "Runtime.exceptionThrown") controlla("errore nella pagina", d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text, "nessuno");
    });
    await chrome.manda("Page.enable", {}, sessionId);
    await chrome.manda("Runtime.enable", {}, sessionId);
    await chrome.manda("Page.addScriptToEvaluateOnNewDocument", { source: NELLA_PAGINA }, sessionId);
    const js = async espressione => {
      const r = await chrome.manda("Runtime.evaluate", { expression: espressione, returnByValue: true }, sessionId);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    // Aspetta che l'espressione dia il valore voluto e restituisce l'ultimo valore letto. Fra due schede bastano pochi
    // millisecondi; l'apertura di una pagina ha più tempo.
    const aspetta = async (espressione, valore, secondi = 1.5) => {
      let v;
      for (const fine = Date.now() + secondi * 1000; Date.now() < fine;) {
        v = await js(espressione).catch(() => undefined); // durante un cambio di pagina non risponde
        if (v === valore) break;
        await pausa(50);
      }
      return v;
    };
    const pronta = async indirizzo => {
      if (await aspetta("document.readyState === 'complete' && location.href.split('#')[0]", indirizzo, 15) !== indirizzo) throw new Error("La pagina non si è aperta: " + indirizzo);
    };
    const vai = async indirizzo => { await chrome.manda("Page.navigate", { url: indirizzo }, sessionId); await pronta(indirizzo); };
    const indietro = async indirizzo => { await js("history.back()"); await pronta(indirizzo); };
    await vai(url);
    return { js, aspetta, vai, indietro };
  }
  // Ogni caso ha un contesto suo, cioè un localStorage vuoto, condiviso fra le sue schede: i casi girano insieme.
  async function caso(titolo, prova) {
    const righe = [titolo];
    const controlla = (nome, avuto, atteso) => {
      const ok = avuto === atteso;
      if (!ok) errori++;
      righe.push((ok ? "OK      " : "ERRORE  ") + nome + ": " + avuto + (ok ? "" : " (atteso: " + atteso + ")"));
    };
    const { browserContextId } = await chrome.manda("Target.createBrowserContext");
    try { await prova(controlla, url => scheda(browserContextId, controlla, url)); }
    catch (e) { controlla("prova interrotta", e.message, "fino in fondo"); }
    return righe.join("\n");
  }

  try {
    chrome = await avviaChrome(profilo);
    const esiti = await Promise.all([
      caso("Due schede aperte", async (controlla, apri) => {
        const a = await apri(GUIDA_URL);
        await a.js("spunta(0, 10); scrivi(3, 'prima nota')");
        const b = await apri(GUIDA_URL);
        await b.js("spunta(10, 30); scrivi(12, 'npc spostato'); scrivi(15, 'altra coordinata')");
        controlla("la prima scheda mostra il lavoro della seconda", await a.aspetta("mostrate()", "30 spunte, 3 note"), "30 spunte, 3 note");
        await a.js("spunta(30, 31)");
        controlla("salvato dopo una spunta nella prima", await a.js("salvate()"), "31 spunte, 3 note");
        controlla("la seconda scheda si aggiorna", await b.aspetta("mostrate()", "31 spunte, 3 note"), "31 spunte, 3 note");

        // Una nota si salva a ogni tasto: una spunta nell'altra scheda, subito dopo, non la porta via.
        await a.js("scrivi(40, 'nota a metà'); campi()[40].setSelectionRange(4, 4)");
        controlla("nota salvata appena scritta", await a.js("salvate()"), "31 spunte, 4 note");
        await b.aspetta("mostrate()", "31 spunte, 4 note");
        await b.js("spunta(31, 32)");
        controlla("la prima scheda riceve la spunta", await a.aspetta("mostrate()", "32 spunte, 4 note"), "32 spunte, 4 note");
        controlla("il campo che si sta scrivendo resta com'era", await a.js("document.activeElement === campi()[40] && campi()[40].value + ', cursore ' + campi()[40].selectionStart"), "nota a metà, cursore 4");

        // Rileggere non deve riscrivere, se no due schede si rincorrono all'infinito.
        const prima = await a.js("scritture") + await b.js("scritture");
        await pausa(500);
        controlla("scritture nel mezzo secondo dopo", await a.js("scritture") + await b.js("scritture") - prima, 0);
      }),

      caso("Una scheda sola: guida, Home, guida, due volte Indietro", async (controlla, apri) => {
        const a = await apri(GUIDA_URL);
        await a.js("spunta(0, 5)");
        await a.vai(base);
        await a.vai(GUIDA_URL);
        await a.js("spunta(5, 20); scrivi(3, 'nota della seconda visita')");
        await a.indietro(base);
        await a.indietro(GUIDA_URL);
        // Se Chrome ricaricasse la pagina la prova passerebbe sempre, senza provare niente.
        controlla("la pagina torna dalla cache", await a.js("dallaCache"), true);
        controlla("la pagina mostra il lavoro della seconda visita", await a.aspetta("mostrate()", "20 spunte, 1 note"), "20 spunte, 1 note");
        await a.js("spunta(25, 26)");
        controlla("salvato dopo un'altra spunta", await a.js("salvate()"), "21 spunte, 1 note");
      }),

      caso("Una scheda sola: guida, Home, Indietro, senza cambiare niente", async (controlla, apri) => {
        const a = await apri(GUIDA_URL);
        await a.js("spunta(0, 5); document.querySelector('a[href=\"#phase-Q1\"]').click()");
        const Q1 = "document.querySelector('#phase-Q1 details').open";
        controlla("quest aperta dall'elenco", await a.js(Q1), true);
        await a.vai(base);
        await a.indietro(GUIDA_URL);
        controlla("la pagina torna dalla cache", await a.js("dallaCache"), true);
        controlla("la quest è ancora aperta", await a.js(Q1), true);
      }),
    ]);
    console.log(esiti.join("\n"));
  } finally {
    if (chrome) await chrome.chiudi();
    server.close();
    server.closeAllConnections();
    fs.rmSync(profilo, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
  console.log(errori ? "\n" + errori + " prove fallite." : "\nNessun errore.");
  process.exitCode = errori ? 1 : 0;
}

main().catch(e => { console.log("Prova interrotta: " + e.message); process.exitCode = 1; });
