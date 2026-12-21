/**
 * ============================================================================
 * LUMI & KAI — CYBER-ZEN SANCTUARY & INTERACTIVE BREATHWORK ENGINE
 * Zero external dependencies · Vanilla ES6 · Web Audio API 432Hz/528Hz Synth
 * ============================================================================
 */
(function () {
  "use strict";

  const CFG = window.LUMI_KAI_CONFIG || {};

  /* --------------------------------------------------------------------------
     1. BILINGUAL I18N DICTIONARY (EN / DE)
     -------------------------------------------------------------------------- */
  const I18N = {
    en: {
      "topbar.status": "SANCTUARY LIVE",
      "hero.subtitle":
        "Cyber-Zen Breathwork & Deep Sleep Sanctuary — Science-backed nervous system resets wrapped in cozy rain & healing frequencies.",
      "hero.subscribe": "Subscribe on YouTube",
      "hero.vaultCta": "Get the $9 Reset Kit",
      "hero.pill1": "🌙 4-7-8 Deep Sleep",
      "hero.pill2": "⚡ ADHD Box Focus",
      "hero.pill3": "🎧 432 Hz / 528 Hz Synth",
      "hero.quickSleep": "🌙 3 AM Racing Thoughts →",
      "hero.quickAdhd": "⚡ 100 Mental Tabs →",
      "hero.quickAnxiety": "💜 Heart Racing / Panic →",
      "proof.sanctuaries": "Breathwork Sanctuaries",
      "proof.resets": "Guided Resets",
      "proof.spotify": "Screen-Off Spotify",
      "proof.vault": "Ad-Free Offline Vault",

      "pacer.eyebrow": "LIVE INTERACTIVE SANCTUARY",
      "pacer.title": "Breathe With Lumi Now",
      "pacer.cycles": "Cycles",
      "pacer.ready": "READY",
      "pacer.tapStart": "Press Start to begin",
      "pacer.start": "Start Breathing",
      "pacer.pause": "Pause Session",
      "pacer.resume": "Resume Breathing",
      "pacer.reset": "Reset",

      "protocols.sleep.short": "Deep Sleep",
      "protocols.sleep.desc":
        "Activates your vagus nerve & lowers heart rate for effortless deep sleep (19s cycle).",
      "protocols.box.short": "SEAL Box",
      "protocols.box.desc":
        "4-4-4-4 tactical rhythm to quiet racing thoughts, boost ADHD focus & restore calm clarity (16s cycle).",
      "protocols.sigh.short": "Panic Relief",
      "protocols.sigh.desc":
        "Stanford double-inhale physiological sigh — the fastest biological off-switch for acute stress (12s cycle).",
      "protocols.sunrise.short": "Sunrise",
      "protocols.sunrise.desc":
        "4-2-6-2 gentle morning cadence to wake up calm, balanced & energized without cortisol spikes (14s cycle).",

      "phase.inhale": "INHALE",
      "phase.topUp": "TOP-UP INHALE",
      "phase.hold": "HOLD",
      "phase.exhale": "EXHALE",
      "phase.holdEmpty": "REST",
      "phase.cue.inhale": "Softly through your nose",
      "phase.cue.topUp": "One quick extra sip of air",
      "phase.cue.hold": "Float effortlessly, drop shoulders",
      "phase.cue.exhale": "Long, warm release through mouth",
      "phase.cue.holdEmpty": "Rest in the stillness",

      "audio.off": "Sound: Off",
      "audio.on": "Sound: On",
      "audio.volume": "Volume",

      "timer.label": "Sleep Timer",
      "timer.5m": "5 min",
      "timer.10m": "10 min",
      "timer.15m": "15 min",
      "timer.30m": "30 min",
      "timer.doneTitle": "REST",
      "timer.doneSub": "Timer complete · Sleep softly",

      "share.label": "Feel calmer? Share with someone tonight:",
      "share.copy": "Copy Link",
      "share.copied": "Copied!",
      "share.toast": "Link copied — share the calm",
      "share.text": "This free 432Hz breathwork & sleep sanctuary calmed my mind in 2 minutes. Try it tonight:",

      "shop.ribbon": "★ STARTER · INSTANT DOWNLOAD",
      "shop.coverChip": "100% Ad-Free · Offline ZIP",
      "shop.eyebrow": "LUMI & KAI SANCTUARY VAULT",
      "shop.title": "The 7-Day Cyber-Zen Reset Kit",
      "shop.desc":
        "Take Lumi & Kai completely offline — zero mid-roll ads waking you up. Built for deep sleep, flights, ADHD focus blocks & instant anxiety relief.",
      "shop.b1":
        "<strong>4 Studio-Mastered 320kbps MP3s</strong> (4-7-8 Sleep, Box Focus, Sigh & Sunrise)",
      "shop.b2":
        "<strong>6-Page Printable PDF Workbook</strong> (Vagus Nerve Guide + 7-Day Habit Tracker)",
      "shop.b3":
        "<strong>4 Ultra-HD 4K Wallpapers</strong> (Desktop 3840×2160 + Mobile Lockscreens)",
      "shop.cta": "Download the 7-Day Reset Kit — {price}",
      "shop.trust":
        "⚡ Instant digital delivery via Gumroad · Works on iPhone, Android, Mac & PC",

      "shop.proRibbon": "◆ PRO EDITION · 30-DAY VAULT",
      "shop.proCoverChip": "Best Value · Complete Offline Pack",
      "shop.proEyebrow": "ALL-NIGHT DEEP SLEEP UPGRADE",
      "shop.proTitle": "Deep Sleep Vault PRO",
      "shop.proDesc":
        "Everything for 30 nights of restorative sleep without screens or ads — extended 1-hour 432 Hz rain, voice talkdowns & our full sleep journal.",
      "shop.proB1":
        "<strong>1-Hour 432Hz + 4× Voice-Guided 320k MP3s</strong> (zero ads, offline-ready)",
      "shop.proB2":
        "<strong>10-Page Printable 30-Day Sleep Journal</strong> (Evening wind-down + tracking)",
      "shop.proB3":
        "<strong>4 Exclusive 4K Winter & Night Train Scenes</strong> (Desktop + Mobile)",
      "shop.proCta": "Unlock Deep Sleep Vault PRO — {price}",
      "shop.proTrust":
        "⚡ Instant offline access · One-time payment · Works on every device",

      "youtube.eyebrow": "WATCH FREE ON YOUTUBE",
      "youtube.title": "Guided Cyber-Zen Sessions",
      "youtube.all": "View Channel →",

      "spotify.eyebrow": "SCREEN-OFF AUDIO SANCTUARY",
      "spotify.title": "Listen While You Sleep on Spotify",
      "spotify.desc":
        "Stream our 1-Hour 432 Hz Deep Sleep Master & guided breathwork episodes with your phone screen locked — set your sleep timer and drift off.",
      "spotify.cta": "Open Spotify Show",
      "spotify.appleCta": "Apple Podcasts",

      "gear.eyebrow": "CURATED SANCTUARY ESSENTIALS",
      "gear.title": "Recommended Sleep & Focus Gear",
      "gear.intro":
        "Upgrade your physical sanctuary for deeper melatonin production and crystal-clear binaural audio.",
      "gear.disclosure":
        "Affiliate Disclosure: Some links above are Amazon Associate links. As an Amazon Associate, Lumi & Kai earns a small commission from qualifying purchases at no extra cost to you.",

      "footer.tagline": "Breathe deep. Quiet the static. Sleep softly.",
      "footer.pacer": "Breath Pacer",
      "footer.kit": "7-Day Reset Kit",
      "footer.gear": "Sleep Gear",

      "modal.fallbackCta": "Visit Lumi & Kai on YouTube",
      "modal.close": "Close",
      "modal.gumroad.eyebrow": "7-DAY RESET VAULT",
      "modal.gumroad.title": "Full Offline Vault Launching Soon",
      "modal.gumroad.body":
        "Our ad-free $9 7-Day Reset Kit ZIP is opening shortly. Tonight, download the Free 3 AM Emergency Reset PDF above and rest with our 8-Hour Dark Screen Sleep Rain on YouTube.",
      "modal.proGumroad.eyebrow": "DEEP SLEEP VAULT PRO",
      "modal.proGumroad.title": "PRO Edition Launching Soon",
      "modal.proGumroad.body":
        "Our complete 30-day offline Deep Sleep Vault PRO ($19) is opening shortly. Tonight, download the Free 3 AM Emergency Reset PDF above and drift off with our 8-Hour Dark Screen Sleep Rain on YouTube.",
      "modal.spotify.eyebrow": "SPOTIFY SANCTUARY",
      "modal.spotify.title": "Screen-Off Audio Launching Soon",
      "modal.spotify.body":
        "Our Spotify Sleep Sanctuary is going live shortly. Until then, press play on the 60-second preview above or drift off with our 8-Hour Dark Screen Rain on YouTube.",
      "modal.gear.eyebrow": "SANCTUARY GEAR",
      "modal.gear.title": "Recommendation Updating",
      "modal.gear.body":
        "This item link is refreshing right now. Explore our 4 active sleep essentials right above or visit Lumi & Kai on YouTube.",
      "hero.pdfCta": "Free 3 AM Reset PDF ↓",
      "preview.eyebrow": "STUDIO AUDIO PREVIEW · 60 SECONDS",
      "preview.title": "Hear Kai's Midnight Train Voice + 432Hz Rain",
      "preview.desc": "Press play for a real 60-second sample of our soft male bedtime talkdown layered over dark-screen 432Hz + 4.5Hz Theta rain.",
      "checkin.eyebrow": "30-SECOND NERVOUS SYSTEM CHECK",
      "checkin.title": "How Does Your Mind Feel Right Now?",
      "checkin.mood.sleep": "🌙 3 AM / Can't Sleep",
      "checkin.mood.adhd": "⚡ ADHD / Overstimulated",
      "checkin.mood.anxiety": "💜 Tight Chest / Anxiety",
      "checkin.mood.morning": "☀️ Tired / Morning Reset",
      "checkin.startBtn": "Start Recommended Breath Now",
      "checkin.ytBtn": "Watch Guided Video ↗",
      "checkin.kitLink": "Or take it ad-free offline ($9 Reset Kit) →"
    },

    de: {
      "topbar.status": "RUHEORT LIVE",
      "hero.subtitle":
        "Cyber-Zen Atemübungen & Tiefschlaf-Ruheort — Wissenschaftlich fundierte Nervensystem-Resets mit sanftem Regen & heilenden Frequenzen.",
      "hero.subscribe": "Auf YouTube abonnieren",
      "hero.vaultCta": "9 $ Reset-Kit sichern",
      "hero.pill1": "🌙 4-7-8 Tiefschlaf",
      "hero.pill2": "⚡ ADHS Box-Fokus",
      "hero.pill3": "🎧 432 Hz / 528 Hz Synth",
      "hero.quickSleep": "🌙 3 Uhr Gedankenkreisen →",
      "hero.quickAdhd": "⚡ 100 Tabs im Kopf →",
      "hero.quickAnxiety": "💜 Herzrasen / Unruhe →",
      "proof.sanctuaries": "Atem-Sanctuaries",
      "proof.resets": "Geführte Resets",
      "proof.spotify": "Spotify mit Display aus",
      "proof.vault": "Werbefreier Offline-Vault",

      "pacer.eyebrow": "INTERAKTIVER LIVE-ATEMTRAINER",
      "pacer.title": "Atme jetzt mit Lumi",
      "pacer.cycles": "Zyklen",
      "pacer.ready": "BEREIT",
      "pacer.tapStart": "Zum Starten tippen",
      "pacer.start": "Atmung starten",
      "pacer.pause": "Pause",
      "pacer.resume": "Weiteratmen",
      "pacer.reset": "Neu starten",

      "protocols.sleep.short": "Tiefschlaf",
      "protocols.sleep.desc":
        "Aktiviert deinen Vagusnerv & senkt den Puls für schnelles, tiefes Einschlafen (19s Zyklus).",
      "protocols.box.short": "SEAL Box",
      "protocols.box.desc":
        "4-4-4-4 Fokus-Rhythmus gegen Gedankenkarussell — ideal für Deep Work, Lernen & ADHS-Ruhe (16s Zyklus).",
      "protocols.sigh.short": "Akut-Ruhe",
      "protocols.sigh.desc":
        "Physiologischer Seufzer (Stanford) — die schnellste biologische Bremse bei akutem Stress (12s Zyklus).",
      "protocols.sunrise.short": "Morgenlicht",
      "protocols.sunrise.desc":
        "4-2-6-2 sanfter Morgen-Rhythmus für klaren, ausgeglichenen Start ohne Cortisol-Stress (14s Zyklus).",

      "phase.inhale": "EINATMEN",
      "phase.topUp": "KURZ NACHATMEN",
      "phase.hold": "HALTEN",
      "phase.exhale": "AUSATMEN",
      "phase.holdEmpty": "RUHEN",
      "phase.cue.inhale": "Sanft durch die Nase einatmen",
      "phase.cue.topUp": "Noch ein kleiner Atemzug oben drauf",
      "phase.cue.hold": "Schultern locker, entspannt halten",
      "phase.cue.exhale": "Lang & ruhig durch den Mund aus",
      "phase.cue.holdEmpty": "Kurz in der Stille ruhen",

      "audio.off": "Klang: Aus",
      "audio.on": "Klang: An",
      "audio.volume": "Lautstärke",

      "timer.label": "Sleep-Timer",
      "timer.5m": "5 Min",
      "timer.10m": "10 Min",
      "timer.15m": "15 Min",
      "timer.30m": "30 Min",
      "timer.doneTitle": "RUHE",
      "timer.doneSub": "Timer beendet · Schlaf sanft",

      "share.label": "Fühlst du dich ruhiger? Teile es heute Nacht:",
      "share.copy": "Link kopieren",
      "share.copied": "Kopiert!",
      "share.toast": "Link kopiert — teile die Ruhe",
      "share.text": "Dieser kostenlose 432Hz Atem- & Schlaf-Ruheort hat meinen Kopf in 2 Minuten beruhigt. Probier's heute Nacht:",

      "shop.ribbon": "★ STARTER · SOFORT-DOWNLOAD",
      "shop.coverChip": "100 % Werbefrei · Offline-ZIP",
      "shop.eyebrow": "LUMI & KAI SANCTUARY VAULT",
      "shop.title": "Das 7-Tage Cyber-Zen Reset-Kit",
      "shop.desc":
        "Nimm Lumi & Kai komplett offline mit — ohne störende YouTube-Werbung beim Einschlafen. Perfekt für Schlaf, Flüge, Fokus & sofortige Entspannung.",
      "shop.b1":
        "<strong>4 Studio-gemasterte 320kbps MP3s</strong> (4-7-8 Schlaf, Box-Fokus, Seufzer & Morgen)",
      "shop.b2":
        "<strong>6-seitiges PDF-Workbook zum Ausdrucken</strong> (Vagusnerv-Guide + 7-Tage Tracker)",
      "shop.b3":
        "<strong>4 Ultra-HD 4K Wallpaper</strong> (Desktop 3840×2160 + Handy-Sperrbildschirme)",
      "shop.cta": "7-Tage Reset-Kit sichern — {price}",
      "shop.trust":
        "⚡ Sofortiger Download über Gumroad · Für iPhone, Android, Mac & PC",

      "shop.proRibbon": "◆ PRO-EDITION · 30-TAGE-VAULT",
      "shop.proCoverChip": "Bester Wert · Komplettes Offline-Paket",
      "shop.proEyebrow": "GANZNACHT-TIEFSCHLAF UPGRADE",
      "shop.proTitle": "Deep Sleep Vault PRO",
      "shop.proDesc":
        "Alles für 30 Nächte erholsamen Schlaf ohne Bildschirm oder Werbung — 1 Std. 432 Hz Regen, Einschlaf-Stimmen & das komplette Schlaf-Journal.",
      "shop.proB1":
        "<strong>1 Std. 432Hz + 4× geführte 320k MP3s</strong> (werbefrei, offline nutzbar)",
      "shop.proB2":
        "<strong>10-seitiges 30-Tage Schlaf-Journal (PDF)</strong> (Abendroutine + Tracker)",
      "shop.proB3":
        "<strong>4 exklusive 4K Winter- & Nachtzug-Szenen</strong> (Desktop + Handy)",
      "shop.proCta": "Deep Sleep Vault PRO sichern — {price}",
      "shop.proTrust":
        "⚡ Sofortiger Offline-Zugang · Einmalzahlung · Für jedes Gerät",

      "youtube.eyebrow": "KOSTENLOS AUF YOUTUBE",
      "youtube.title": "Geführte Cyber-Zen Sessions",
      "youtube.all": "Zum Kanal →",

      "spotify.eyebrow": "AUDIO-RUHEORT BEI AUSGESCHALTETEM DISPLAY",
      "spotify.title": "Auf Spotify zum Einschlafen hören",
      "spotify.desc":
        "Streame unseren 1-Stunde 432 Hz Tiefschlaf-Master & alle Atem-Episoden mit gesperrtem Bildschirm — einfach Sleep-Timer stellen und abtauchen.",
      "spotify.cta": "Auf Spotify öffnen",
      "spotify.appleCta": "Apple Podcasts",

      "gear.eyebrow": "EMPFOHLENE RUHEORT-ESSENTIALS",
      "gear.title": "Empfohlenes Schlaf- & Fokus-Gear",
      "gear.intro":
        "Mach dein Schlafzimmer & deinen Schreibtisch zum echten Ruheort — für besseres Melatonin und glasklaren Klang.",
      "gear.disclosure":
        "Hinweis zu Affiliate-Links: Einige Links sind Amazon-Partnerlinks. Als Amazon-Partner verdient Lumi & Kai an qualifizierten Verkäufen — für dich entstehen keine Mehrkosten.",

      "footer.tagline": "Atme tief. Lass den Lärm los. Schlaf sanft.",
      "footer.pacer": "Atemtrainer",
      "footer.kit": "7-Tage Reset-Kit",
      "footer.gear": "Schlaf-Gear",

      "modal.fallbackCta": "Lumi & Kai auf YouTube öffnen",
      "modal.close": "Schließen",
      "modal.gumroad.eyebrow": "7-TAGE RESET VAULT",
      "modal.gumroad.title": "Offline-Vault öffnet in Kürze",
      "modal.gumroad.body":
        "Das werbefreie 7-Tage Reset-Kit öffnet in Kürze. Hol dir für heute Nacht oben das kostenlose 3-Uhr-Notfall-PDF und hör unseren 8-Std.-Tiefschlaf-Regen auf YouTube.",
      "modal.proGumroad.eyebrow": "DEEP SLEEP VAULT PRO",
      "modal.proGumroad.title": "PRO-Edition öffnet in Kürze",
      "modal.proGumroad.body":
        "Der komplette werbefreie 30-Tage Deep Sleep Vault PRO (19 $) öffnet in Kürze. Hol dir für heute Nacht oben das kostenlose 3-Uhr-Notfall-PDF und hör unseren 8-Std.-Tiefschlaf-Regen auf YouTube.",
      "modal.spotify.eyebrow": "SPOTIFY RUHEORT",
      "modal.spotify.title": "Spotify-Show startet in Kürze",
      "modal.spotify.body":
        "Unser Spotify-Schlafkanal geht bald live. Hör solange direkt oben in die 60-Sekunden-Hörprobe rein oder entspann mit dem 8-Std.-Dunkelbildschirm-Regen auf YouTube.",
      "modal.gear.eyebrow": "SCHLAF- & FOKUS-GEAR",
      "modal.gear.title": "Empfehlung wird aktualisiert",
      "modal.gear.body":
        "Dieser Link wird gerade aktualisiert. Nutze gerne unsere 4 aktiven Schlaf-Empfehlungen direkt darüber oder besuche Lumi & Kai auf YouTube.",
      "hero.pdfCta": "Gratis 3-Uhr-Notfall-PDF ↓",
      "preview.eyebrow": "STUDIO-HÖRPROBE · 60 SEKUNDEN",
      "preview.title": "Hör rein: Nachtzug-Stimme + 432Hz Regen",
      "preview.desc": "Ein echter 60-Sekunden-Ausschnitt unseres ruhigen Einschlaf-Talkdowns über sanftem 432Hz + 4.5Hz Theta-Regen.",
      "checkin.eyebrow": "30-SEKUNDEN NERVENSYSTEM-CHECK",
      "checkin.title": "Wie fühlt sich dein Kopf gerade an?",
      "checkin.mood.sleep": "🌙 3 Uhr wach / Schlaflos",
      "checkin.mood.adhd": "⚡ ADHS / Reizüberflutet",
      "checkin.mood.anxiety": "💜 Brustenge / Akute Unruhe",
      "checkin.mood.morning": "☀️ Müde / Morgen-Reset",
      "checkin.startBtn": "Empfohlene Atmung jetzt starten",
      "checkin.ytBtn": "Geführtes Video ansehen ↗",
      "checkin.kitLink": "Oder werbefrei offline (9 $ Reset-Kit) →"
    }
  };

  /* --------------------------------------------------------------------------
     2. BREATHWORK PROTOCOLS DEFINITION
     -------------------------------------------------------------------------- */
  const PROTOCOLS = {
    sleep: {
      id: "sleep",
      theme: "sleep",
      mode: "ring",
      defaultFreq: 432,
      binauralHz: 6, // Theta rain sleep state
      phases: [
        { type: "inhale", duration: 4, scaleFrom: 0.64, scaleTo: 1.0 },
        { type: "hold", duration: 7, scaleFrom: 1.0, scaleTo: 1.03 },
        { type: "exhale", duration: 8, scaleFrom: 1.03, scaleTo: 0.64 }
      ]
    },
    box: {
      id: "box",
      theme: "box",
      mode: "box",
      defaultFreq: 528,
      binauralHz: 10, // Alpha focus state
      phases: [
        { type: "inhale", duration: 4, scaleFrom: 0.66, scaleTo: 1.0 },
        { type: "hold", duration: 4, scaleFrom: 1.0, scaleTo: 1.0 },
        { type: "exhale", duration: 4, scaleFrom: 1.0, scaleTo: 0.66 },
        { type: "holdEmpty", duration: 4, scaleFrom: 0.66, scaleTo: 0.66 }
      ]
    },
    sigh: {
      id: "sigh",
      theme: "sigh",
      mode: "ring",
      defaultFreq: 432,
      binauralHz: 7.75, // Schumann grounding resonance
      phases: [
        { type: "inhale", duration: 3, scaleFrom: 0.64, scaleTo: 0.88 },
        { type: "topUp", duration: 1.5, scaleFrom: 0.88, scaleTo: 1.06 },
        { type: "exhale", duration: 7.5, scaleFrom: 1.06, scaleTo: 0.64 }
      ]
    },
    sunrise: {
      id: "sunrise",
      theme: "sunrise",
      mode: "ring",
      defaultFreq: 528,
      binauralHz: 12, // Crisp calm morning alpha
      phases: [
        { type: "inhale", duration: 4, scaleFrom: 0.65, scaleTo: 1.0 },
        { type: "hold", duration: 2, scaleFrom: 1.0, scaleTo: 1.02 },
        { type: "exhale", duration: 6, scaleFrom: 1.02, scaleTo: 0.65 },
        { type: "holdEmpty", duration: 2, scaleFrom: 0.65, scaleTo: 0.65 }
      ]
    }
  };

  /* --------------------------------------------------------------------------
     3. WEB AUDIO API CYBER-ZEN SYNTHESIZER (432 Hz / 528 Hz + RAIN + CHIME)
     -------------------------------------------------------------------------- */
  class SanctuaryAudio {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.baseFreq = 432;
      this.binauralHz = 6;
      this.volume = 0.42;
      this.nodes = {};
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      this.ctx = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      const warmFilter = ctx.createBiquadFilter();
      warmFilter.type = "lowpass";
      warmFilter.frequency.value = 920;
      warmFilter.Q.value = 0.7;

      warmFilter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Left / Right Binaural Solfeggio Oscillators
      const oscLeft = ctx.createOscillator();
      const oscRight = ctx.createOscillator();
      const oscSub = ctx.createOscillator();
      const oscFifth = ctx.createOscillator();

      oscLeft.type = "sine";
      oscRight.type = "sine";
      oscSub.type = "sine";
      oscFifth.type = "triangle";

      const gainMain = ctx.createGain();
      gainMain.gain.value = 0.14;
      const gainSub = ctx.createGain();
      gainSub.gain.value = 0.09;
      const gainFifth = ctx.createGain();
      gainFifth.gain.value = 0.032;

      if (typeof ctx.createStereoPanner === "function") {
        const panL = ctx.createStereoPanner();
        const panR = ctx.createStereoPanner();
        panL.pan.value = -0.65;
        panR.pan.value = 0.65;
        oscLeft.connect(panL);
        oscRight.connect(panR);
        panL.connect(gainMain);
        panR.connect(gainMain);
      } else {
        oscLeft.connect(gainMain);
        oscRight.connect(gainMain);
      }

      oscSub.connect(gainSub);
      oscFifth.connect(gainFifth);

      gainMain.connect(warmFilter);
      gainSub.connect(warmFilter);
      gainFifth.connect(warmFilter);

      // Procedural Soft Pink-Noise Rain Bed
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
        b6 = white * 0.115926;
      }

      const rainSource = ctx.createBufferSource();
      rainSource.buffer = noiseBuffer;
      rainSource.loop = true;

      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = "bandpass";
      rainFilter.frequency.value = 740;
      rainFilter.Q.value = 0.65;

      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.22;

      rainSource.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(masterGain);

      this.nodes = {
        masterGain,
        warmFilter,
        oscLeft,
        oscRight,
        oscSub,
        oscFifth,
        rainSource
      };

      this.applyFrequencies(true);

      oscLeft.start();
      oscRight.start();
      oscSub.start();
      oscFifth.start();
      rainSource.start();
    }

    applyFrequencies(immediate) {
      if (!this.ctx || !this.nodes.oscLeft) return;
      const now = this.ctx.currentTime;
      const tc = immediate ? 0.01 : 0.35;
      const halfBeat = this.binauralHz / 2;

      this.nodes.oscLeft.frequency.setTargetAtTime(this.baseFreq - halfBeat, now, tc);
      this.nodes.oscRight.frequency.setTargetAtTime(this.baseFreq + halfBeat, now, tc);
      this.nodes.oscSub.frequency.setTargetAtTime(this.baseFreq / 2, now, tc);
      this.nodes.oscFifth.frequency.setTargetAtTime(this.baseFreq * 1.498, now, tc);
    }

    setFrequency(hz) {
      this.baseFreq = hz;
      this.applyFrequencies(false);
    }

    setBinaural(hz) {
      this.binauralHz = hz;
      this.applyFrequencies(false);
    }

    setVolume(val01) {
      this.volume = Math.max(0, Math.min(1, val01));
      if (this.ctx && this.isPlaying && this.nodes.masterGain) {
        const now = this.ctx.currentTime;
        this.nodes.masterGain.gain.setTargetAtTime(Math.max(0.0001, this.volume * 0.72), now, 0.08);
      }
    }

    async toggle() {
      if (this.isPlaying) {
        this.stop();
        return false;
      }
      await this.start();
      return true;
    }

    async start() {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
      this.isPlaying = true;
      const now = this.ctx.currentTime;
      this.nodes.masterGain.gain.cancelScheduledValues(now);
      this.nodes.masterGain.gain.setValueAtTime(Math.max(0.0001, this.nodes.masterGain.gain.value), now);
      this.nodes.masterGain.gain.linearRampToValueAtTime(Math.max(0.001, this.volume * 0.72), now + 0.85);
    }

    stop(fadeSec) {
      if (!this.ctx || !this.nodes.masterGain) {
        this.isPlaying = false;
        return;
      }
      this.isPlaying = false;
      const duration = typeof fadeSec === "number" && fadeSec > 0 ? fadeSec : 0.55;
      const now = this.ctx.currentTime;
      this.nodes.masterGain.gain.cancelScheduledValues(now);
      this.nodes.masterGain.gain.setValueAtTime(Math.max(0.0001, this.nodes.masterGain.gain.value), now);
      this.nodes.masterGain.gain.linearRampToValueAtTime(0.0001, now + duration);
    }

    // Gentle singing-bowl cue on every breath phase transition
    playPhaseChime(phaseType) {
      if (!this.isPlaying || !this.ctx || this.ctx.state !== "running") return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      let mult = 1;
      if (phaseType === "inhale") mult = 1.25;
      else if (phaseType === "topUp") mult = 1.5;
      else if (phaseType === "hold") mult = 1.333;
      else if (phaseType === "exhale") mult = 1.0;
      else if (phaseType === "holdEmpty") mult = 0.75;

      osc.type = "sine";
      osc.frequency.setValueAtTime(this.baseFreq * mult, now);

      const peak = Math.max(0.005, this.volume * 0.14);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.55);
    }
  }

  /* --------------------------------------------------------------------------
     4. APPLICATION STATE & DOM REFERENCES
     -------------------------------------------------------------------------- */
  const state = {
    lang: "en",
    protocolId: "sleep",
    running: false,
    phaseIndex: 0,
    phaseElapsed: 0,
    sessionElapsed: 0,
    cycles: 0,
    rafId: null,
    lastFrameTs: 0,
    manualFreqOverride: false,
    sleepTimerDurationSec: 0,
    sleepTimerRemainingSec: 0,
    sleepTimerCompleted: false,
    shareToastTimer: null
  };

  const audio = new SanctuaryAudio();

  const dom = {
    html: document.documentElement,
    langBtns: document.querySelectorAll(".lang-btn"),
    youtubeSubscribeBtn: document.getElementById("youtubeSubscribeBtn"),
    youtubeAllLink: document.getElementById("youtubeAllLink"),
    youtubeVideoGrid: document.getElementById("youtubeVideoGrid"),

    protocolTabs: document.querySelectorAll(".protocol-tab"),
    protocolDescription: document.getElementById("protocolDescription"),
    pacerStage: document.getElementById("pacerStage"),
    pacerAura: document.getElementById("pacerAura"),
    pacerOrb: document.getElementById("pacerOrb"),
    ringProgress: document.getElementById("ringProgress"),
    ringSpark: document.getElementById("ringSpark"),
    boxProgress: document.getElementById("boxProgress"),
    boxSpark: document.getElementById("boxSpark"),
    phaseLabel: document.getElementById("phaseLabel"),
    phaseCountdown: document.getElementById("phaseCountdown"),
    phaseSub: document.getElementById("phaseSub"),
    phaseSteps: document.getElementById("phaseSteps"),
    cycleCount: document.getElementById("cycleCount"),
    sessionTimer: document.getElementById("sessionTimer"),

    pacerToggleBtn: document.getElementById("pacerToggleBtn"),
    pacerToggleText: document.getElementById("pacerToggleText"),
    playIcon: document.getElementById("playIcon"),
    pauseIcon: document.getElementById("pauseIcon"),
    pacerResetBtn: document.getElementById("pacerResetBtn"),

    audioToggleBtn: document.getElementById("audioToggleBtn"),
    audioToggleLabel: document.getElementById("audioToggleLabel"),
    freqBtns: document.querySelectorAll(".freq-btn"),
    audioVolume: document.getElementById("audioVolume"),

    timerBtns: document.querySelectorAll(".timer-btn"),
    sleepTimerCountdown: document.getElementById("sleepTimerCountdown"),

    shareWhatsappBtn: document.getElementById("shareWhatsappBtn"),
    shareXBtn: document.getElementById("shareXBtn"),
    shareCopyBtn: document.getElementById("shareCopyBtn"),
    shareCopyLabel: document.getElementById("shareCopyLabel"),
    shareToast: document.getElementById("shareToast"),

    shopPrice: document.getElementById("shopPrice"),
    shopComparePrice: document.getElementById("shopComparePrice"),
    gumroadBuyBtn: document.getElementById("gumroadBuyBtn"),

    proShopPrice: document.getElementById("proShopPrice"),
    proShopComparePrice: document.getElementById("proShopComparePrice"),
    proGumroadBuyBtn: document.getElementById("proGumroadBuyBtn"),

    spotifyShowBtn: document.getElementById("spotifyShowBtn"),
    applePodcastsBtn: document.getElementById("applePodcastsBtn"),

    gearGrid: document.getElementById("gearGrid"),

    modal: document.getElementById("linkModal"),
    modalEyebrow: document.getElementById("modalEyebrow"),
    modalTitle: document.getElementById("modalTitle"),
    modalBody: document.getElementById("modalBody"),
    modalFallbackBtn: document.getElementById("modalFallbackBtn"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalDismissBtn: document.getElementById("modalDismissBtn"),

    moodBtns: document.querySelectorAll(".mood-btn"),
    checkinRxBadge: document.getElementById("checkinRxBadge"),
    checkinRxTitle: document.getElementById("checkinRxTitle"),
    checkinRxDesc: document.getElementById("checkinRxDesc"),
    checkinStartPacerBtn: document.getElementById("checkinStartPacerBtn"),
    checkinYoutubeLink: document.getElementById("checkinYoutubeLink"),
    checkinGearLink: document.getElementById("checkinGearLink")
  };

  /* --------------------------------------------------------------------------
     5. I18N HELPERS
     -------------------------------------------------------------------------- */
  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace("{" + k + "}", vars[k]);
      });
    }
    return str;
  }

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem("lumi_kai_lang");
      if (saved === "en" || saved === "de") return saved;
    } catch (_) {
      // ignore storage errors in private browsing
    }
    const cfgLang = CFG.brand && CFG.brand.defaultLanguage;
    if (cfgLang === "en" || cfgLang === "de") return cfgLang;
    const navLang = (navigator.language || "en").toLowerCase();
    return navLang.startsWith("de") ? "de" : "en";
  }

  function applyLanguage(lang) {
    state.lang = lang === "de" ? "de" : "en";
    dom.html.lang = state.lang;
    try {
      localStorage.setItem("lumi_kai_lang", state.lang);
    } catch (_) {
      // ignore
    }

    dom.langBtns.forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const price = state.lang === "de"
      ? (CFG.shop && CFG.shop.priceDe) || "9 $"
      : (CFG.shop && CFG.shop.priceEn) || "$9";
    const comparePrice = state.lang === "de"
      ? (CFG.shop && CFG.shop.comparePriceDe) || "19 $"
      : (CFG.shop && CFG.shop.comparePriceEn) || "$19";
    const proPrice = state.lang === "de"
      ? (CFG.shop && CFG.shop.proPriceDe) || "19 $"
      : (CFG.shop && CFG.shop.proPriceEn) || "$19";
    const proComparePrice = state.lang === "de"
      ? (CFG.shop && CFG.shop.proComparePriceDe) || "39 $"
      : (CFG.shop && CFG.shop.proComparePriceEn) || "$39";

    if (dom.shopPrice) dom.shopPrice.textContent = price;
    if (dom.shopComparePrice) dom.shopComparePrice.textContent = comparePrice;
    if (dom.proShopPrice) dom.proShopPrice.textContent = proPrice;
    if (dom.proShopComparePrice) dom.proShopComparePrice.textContent = proComparePrice;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = t(key, { price: key === "shop.proCta" ? proPrice : price });
      if (key.startsWith("shop.b") || key.startsWith("shop.proB")) {
        el.innerHTML = text;
      } else {
        el.textContent = text;
      }
    });

    updateAudioToggleLabel();
    updatePacerButtons();
    updateSleepTimerUI();
    updateShareLinks();
    renderProtocolMeta();
    renderPhaseSteps();
    renderPacerIdleOrActiveText();
    renderYoutubeCards();
    renderGearShelf();
    renderCheckinRecommendation();
  }

  /* --------------------------------------------------------------------------
     6. CONFIG LINK BINDING & DYNAMIC SECTIONS
     -------------------------------------------------------------------------- */
  function isValidUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  function bindStaticConfigLinks() {
    const ytUrl = (CFG.youtube && CFG.youtube.channelUrl) || "https://www.youtube.com/@lumiandthekai?sub_confirmation=1";
    if (dom.youtubeSubscribeBtn) dom.youtubeSubscribeBtn.href = ytUrl;
    if (dom.youtubeAllLink) dom.youtubeAllLink.href = ytUrl;
    if (dom.modalFallbackBtn) dom.modalFallbackBtn.href = ytUrl;

    // Gumroad Shop Button ($9 Reset Kit)
    const gumroadUrl = CFG.shop && CFG.shop.gumroadUrl;
    if (dom.gumroadBuyBtn) {
      if (isValidUrl(gumroadUrl)) {
        dom.gumroadBuyBtn.href = gumroadUrl.trim();
        dom.gumroadBuyBtn.target = "_blank";
        dom.gumroadBuyBtn.rel = "noopener noreferrer";
      } else {
        dom.gumroadBuyBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openLinkModal("gumroad");
        });
      }
    }

    // Gumroad PRO Upsell Button ($19 Deep Sleep Vault PRO)
    const proGumroadUrl = CFG.shop && CFG.shop.proGumroadUrl;
    if (dom.proGumroadBuyBtn) {
      if (isValidUrl(proGumroadUrl)) {
        dom.proGumroadBuyBtn.href = proGumroadUrl.trim();
        dom.proGumroadBuyBtn.target = "_blank";
        dom.proGumroadBuyBtn.rel = "noopener noreferrer";
      } else {
        dom.proGumroadBuyBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openLinkModal("proGumroad");
        });
      }
    }

    // Spotify Show Button
    const spotifyUrl = CFG.spotify && CFG.spotify.showUrl;
    if (dom.spotifyShowBtn) {
      if (isValidUrl(spotifyUrl)) {
        dom.spotifyShowBtn.href = spotifyUrl.trim();
        dom.spotifyShowBtn.target = "_blank";
        dom.spotifyShowBtn.rel = "noopener noreferrer";
      } else {
        dom.spotifyShowBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openLinkModal("spotify");
        });
      }
    }

    // Optional Apple Podcasts Button
    const appleUrl = CFG.spotify && CFG.spotify.applePodcastsUrl;
    if (dom.applePodcastsBtn && isValidUrl(appleUrl)) {
      dom.applePodcastsBtn.href = appleUrl.trim();
      dom.applePodcastsBtn.classList.remove("is-hidden");
    }
  }

  function renderYoutubeCards() {
    if (!dom.youtubeVideoGrid) return;
    const videos = (CFG.youtube && CFG.youtube.featuredVideos) || [];
    dom.youtubeVideoGrid.innerHTML = "";

    videos.forEach((v) => {
      const isDe = state.lang === "de";
      const card = document.createElement("a");
      card.className = "video-card";
      card.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      card.innerHTML = `
        <div class="video-thumb-wrap">
          <img
            src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg"
            alt="${escapeHtml(isDe ? v.titleDe : v.titleEn)}"
            class="video-thumb"
            loading="lazy"
          />
          <span class="video-tag">${escapeHtml(isDe ? v.tagDe : v.tagEn)}</span>
          <span class="video-play-badge" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.14v14l11-7-11-7z"/>
            </svg>
          </span>
        </div>
        <div class="video-body">
          <h3 class="video-title">${escapeHtml(isDe ? v.titleDe : v.titleEn)}</h3>
          <p class="video-desc">${escapeHtml(isDe ? v.descDe : v.descEn)}</p>
        </div>
      `;
      dom.youtubeVideoGrid.appendChild(card);
    });
  }

  function getGearIconSvg(iconName) {
    if (iconName === "mask") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 11.5C2 8.8 5.5 7 12 7s10 1.8 10 4.5c0 3.2-2.6 5.5-5.8 5.5-1.7 0-2.9-.8-4.2-1.8-1.3 1-2.5 1.8-4.2 1.8C4.6 17 2 14.7 2 11.5z"/>
        <path d="M6.5 12c.8.6 1.8.6 2.6 0M14.9 12c.8.6 1.8.6 2.6 0"/>
      </svg>`;
    }
    if (iconName === "lamp") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 18h6M10 21h4"/>
        <path d="M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.3 1.4 1.5 2.4h4.6c.2-1 .8-1.8 1.5-2.4A6 6 0 0 0 12 3z"/>
      </svg>`;
    }
    if (iconName === "blanket") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z"/>
        <path d="M4 10h16M4 14h16M9 4v16M15 4v16"/>
      </svg>`;
    }
    if (iconName === "mat") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <circle cx="8" cy="9.5" r="1"/><circle cx="12" cy="9.5" r="1"/><circle cx="16" cy="9.5" r="1"/>
        <circle cx="8" cy="14.5" r="1"/><circle cx="12" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>
      </svg>`;
    }
    if (iconName === "book") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        <path d="M8 7h8M8 11h6"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 14v-2a9 9 0 0 1 18 0v2"/>
      <path d="M21 15a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z"/>
      <path d="M3 15a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z"/>
    </svg>`;
  }

  function renderGearShelf() {
    if (!dom.gearGrid) return;
    const items = CFG.affiliateGear || [];
    dom.gearGrid.innerHTML = "";

    items.forEach((item) => {
      const isDe = state.lang === "de";
      const hasUrl = isValidUrl(item.url);
      const card = document.createElement("article");
      card.className = "gear-card";

      const href = hasUrl ? item.url.trim() : "#gear";
      const targetAttr = hasUrl ? 'target="_blank" rel="noopener noreferrer sponsored"' : "";

      card.innerHTML = `
        <div>
          <div class="gear-top">
            <div class="gear-icon-wrap" aria-hidden="true">${getGearIconSvg(item.icon)}</div>
            <span class="gear-badge">${escapeHtml(isDe ? item.badgeDe : item.badgeEn)}</span>
          </div>
          <h3 class="gear-title">${escapeHtml(isDe ? item.titleDe : item.titleEn)}</h3>
          <p class="gear-desc">${escapeHtml(isDe ? item.descDe : item.descEn)}</p>
        </div>
        <a href="${escapeHtml(href)}" ${targetAttr} class="btn gear-cta" data-gear-id="${escapeHtml(item.id)}">
          <span>${escapeHtml(isDe ? item.ctaDe : item.ctaEn)}</span>
          <span aria-hidden="true">↗</span>
        </a>
      `;

      if (!hasUrl) {
        const btn = card.querySelector(".gear-cta");
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          openLinkModal("gear");
        });
      }

      dom.gearGrid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* --------------------------------------------------------------------------
     7. INTERACTIVE BREATHWORK PACER ENGINE (RING + BOX + 60FPS ANIMATION)
     -------------------------------------------------------------------------- */
  const RING_RADIUS = 108;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  let boxPerimeter = 741; // Exact perimeter computed from SVG rect on init

  function initPacerGeometry() {
    if (dom.ringProgress) {
      dom.ringProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
      dom.ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    }
    if (dom.boxProgress && typeof dom.boxProgress.getTotalLength === "function") {
      try {
        boxPerimeter = dom.boxProgress.getTotalLength();
      } catch (_) {
        boxPerimeter = 741;
      }
      dom.boxProgress.style.strokeDasharray = String(boxPerimeter);
      dom.boxProgress.style.strokeDashoffset = String(boxPerimeter);
    }
  }

  function getActiveProtocol() {
    return PROTOCOLS[state.protocolId] || PROTOCOLS.sleep;
  }

  function selectProtocol(protocolId) {
    if (!PROTOCOLS[protocolId]) return;
    state.protocolId = protocolId;
    const proto = getActiveProtocol();

    // Update theme (triggers smooth night <-> sunrise backdrop cross-fade!)
    dom.html.setAttribute("data-theme", proto.theme);
    dom.pacerStage.setAttribute("data-mode", proto.mode);

    dom.protocolTabs.forEach((tab) => {
      const active = tab.dataset.protocol === protocolId;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    // Sync optimal binaural beat & Solfeggio tuning (unless user manually picked a frequency)
    audio.setBinaural(proto.binauralHz);
    if (!state.manualFreqOverride) {
      setFrequencyUI(proto.defaultFreq);
      audio.setFrequency(proto.defaultFreq);
    }

    resetPacer(false);
    renderProtocolMeta();
    renderPhaseSteps();
  }

  function renderProtocolMeta() {
    const id = state.protocolId;
    if (dom.protocolDescription) {
      dom.protocolDescription.textContent = t("protocols." + id + ".desc");
    }
  }

  function renderPhaseSteps() {
    if (!dom.phaseSteps) return;
    const proto = getActiveProtocol();
    dom.phaseSteps.innerHTML = "";
    proto.phases.forEach((ph, idx) => {
      const pill = document.createElement("span");
      pill.className = "phase-step-pill" + (state.running && idx === state.phaseIndex ? " is-active" : "");
      pill.dataset.stepIndex = String(idx);
      const secStr = Number.isInteger(ph.duration) ? ph.duration + "s" : ph.duration.toFixed(1) + "s";
      pill.innerHTML = `${escapeHtml(t("phase." + ph.type))} <strong>${secStr}</strong>`;
      dom.phaseSteps.appendChild(pill);
    });
  }

  function highlightActivePhaseStep() {
    const pills = dom.phaseSteps.querySelectorAll(".phase-step-pill");
    pills.forEach((pill, idx) => {
      pill.classList.toggle("is-active", state.running && idx === state.phaseIndex);
    });
  }

  function updatePacerButtons() {
    if (state.running) {
      dom.pacerToggleText.textContent = t("pacer.pause");
      dom.playIcon.classList.add("is-hidden");
      dom.pauseIcon.classList.remove("is-hidden");
    } else {
      dom.pacerToggleText.textContent =
        state.sessionElapsed > 0 && !state.sleepTimerCompleted
          ? t("pacer.resume")
          : t("pacer.start");
      dom.playIcon.classList.remove("is-hidden");
      dom.pauseIcon.classList.add("is-hidden");
    }
  }

  function renderPacerIdleOrActiveText() {
    if (state.sleepTimerCompleted) {
      dom.phaseLabel.textContent = t("timer.doneTitle");
      dom.phaseCountdown.textContent = "00:00";
      dom.phaseSub.textContent = t("timer.doneSub");
      return;
    }
    const proto = getActiveProtocol();
    if (!state.running && state.sessionElapsed === 0) {
      dom.phaseLabel.textContent = t("pacer.ready");
      dom.phaseCountdown.textContent = proto.phases[0].duration.toFixed(1);
      dom.phaseSub.textContent = t("pacer.tapStart");
      return;
    }
    const ph = proto.phases[state.phaseIndex];
    const remaining = Math.max(0, ph.duration - state.phaseElapsed);
    dom.phaseLabel.textContent = t("phase." + ph.type);
    dom.phaseCountdown.textContent = remaining.toFixed(1);
    dom.phaseSub.textContent = t("phase.cue." + ph.type);
  }

  function updatePacerVisuals(phaseProgress01, cycleProgress01, phase) {
    // Sinusoidal smooth easing for organic lung expansion
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, phaseProgress01)));
    const scale = phase.scaleFrom + (phase.scaleTo - phase.scaleFrom) * eased;
    dom.pacerOrb.style.transform = `scale(${scale.toFixed(4)})`;
    dom.pacerAura.style.transform = `scale(${(scale * 1.18).toFixed(4)})`;
    dom.pacerAura.style.opacity = String((0.45 + (scale - 0.64) * 1.1).toFixed(3));

    const proto = getActiveProtocol();

    if (proto.mode === "box") {
      // Box breathing: perimeter fills cleanly from 0% to 100% across all 4 sides
      const clamped = Math.max(0, Math.min(1, cycleProgress01));
      dom.boxProgress.style.strokeDashoffset = String(boxPerimeter * (1 - clamped));

      if (typeof dom.boxProgress.getPointAtLength === "function") {
        try {
          const pt = dom.boxProgress.getPointAtLength(boxPerimeter * clamped);
          dom.boxSpark.setAttribute("cx", pt.x.toFixed(2));
          dom.boxSpark.setAttribute("cy", pt.y.toFixed(2));
        } catch (_) {
          // ignore
        }
      }
    } else {
      // Circular ring: fills smoothly for the current breath phase
      const clamped = Math.max(0, Math.min(1, phaseProgress01));
      dom.ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - clamped));

      const angleRad = -Math.PI / 2 + clamped * Math.PI * 2;
      const sx = 130 + RING_RADIUS * Math.cos(angleRad);
      const sy = 130 + RING_RADIUS * Math.sin(angleRad);
      dom.ringSpark.setAttribute("cx", sx.toFixed(2));
      dom.ringSpark.setAttribute("cy", sy.toFixed(2));
    }
  }

  function formatTimer(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = Math.floor(totalSeconds % 60);
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  function pacerTick(ts) {
    if (!state.running) return;
    if (!state.lastFrameTs) state.lastFrameTs = ts;

    // Cap delta to prevent jumps if returning from a background tab
    const dt = Math.min(0.15, (ts - state.lastFrameTs) / 1000);
    state.lastFrameTs = ts;

    const proto = getActiveProtocol();
    state.sessionElapsed += dt;
    state.phaseElapsed += dt;

    let currentPhase = proto.phases[state.phaseIndex];
    if (state.phaseElapsed >= currentPhase.duration) {
      state.phaseElapsed -= currentPhase.duration;
      state.phaseIndex += 1;
      if (state.phaseIndex >= proto.phases.length) {
        state.phaseIndex = 0;
        state.cycles += 1;
        dom.cycleCount.textContent = String(state.cycles);
      }
      currentPhase = proto.phases[state.phaseIndex];
      highlightActivePhaseStep();
      audio.playPhaseChime(currentPhase.type);
    }

    // Compute overall cycle progress (for 4-sided Box Breathing tracer)
    const totalCycleSec = proto.phases.reduce((sum, p) => sum + p.duration, 0);
    let elapsedInCycle = state.phaseElapsed;
    for (let i = 0; i < state.phaseIndex; i++) {
      elapsedInCycle += proto.phases[i].duration;
    }

    const phaseProgress01 = state.phaseElapsed / currentPhase.duration;
    const cycleProgress01 = elapsedInCycle / totalCycleSec;

    updatePacerVisuals(phaseProgress01, cycleProgress01, currentPhase);
    renderPacerIdleOrActiveText();
    dom.sessionTimer.textContent = formatTimer(state.sessionElapsed);

    // Session Sleep Timer countdown
    if (state.sleepTimerDurationSec > 0) {
      state.sleepTimerRemainingSec = Math.max(0, state.sleepTimerRemainingSec - dt);
      updateSleepTimerUI();
      if (state.sleepTimerRemainingSec <= 0) {
        completeSleepTimer();
        return;
      }
    }

    state.rafId = requestAnimationFrame(pacerTick);
  }

  function startPacer() {
    if (state.running) return;
    if (state.sleepTimerCompleted) {
      state.sleepTimerCompleted = false;
      state.sleepTimerRemainingSec = state.sleepTimerDurationSec;
      state.phaseIndex = 0;
      state.phaseElapsed = 0;
      state.sessionElapsed = 0;
      state.cycles = 0;
      dom.cycleCount.textContent = "0";
      dom.sessionTimer.textContent = "00:00";
      updateSleepTimerUI();
    }
    state.running = true;
    state.lastFrameTs = 0;
    const proto = getActiveProtocol();
    if (state.sessionElapsed === 0) {
      audio.playPhaseChime(proto.phases[0].type);
    }
    updatePacerButtons();
    highlightActivePhaseStep();
    state.rafId = requestAnimationFrame(pacerTick);
  }

  function pausePacer() {
    state.running = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    updatePacerButtons();
  }

  function resetPacer(keepRunning) {
    pausePacer();
    state.phaseIndex = 0;
    state.phaseElapsed = 0;
    state.sessionElapsed = 0;
    state.cycles = 0;
    state.sleepTimerCompleted = false;
    state.sleepTimerRemainingSec = state.sleepTimerDurationSec;
    dom.cycleCount.textContent = "0";
    dom.sessionTimer.textContent = "00:00";

    const proto = getActiveProtocol();
    updatePacerVisuals(0, 0, {
      scaleFrom: proto.phases[0].scaleFrom,
      scaleTo: proto.phases[0].scaleFrom
    });
    renderPacerIdleOrActiveText();
    highlightActivePhaseStep();
    updatePacerButtons();
    updateSleepTimerUI();

    if (keepRunning) startPacer();
  }

  /* --------------------------------------------------------------------------
     7B. SESSION SLEEP TIMER & 1-CLICK SHARE BAR
     -------------------------------------------------------------------------- */
  const SHARE_URL = "https://patrikhantke2-blip.github.io/lumi-and-kai/";

  function setSleepTimerMinutes(minutes) {
    const mins = Number(minutes) || 0;
    state.sleepTimerDurationSec = mins > 0 ? mins * 60 : 0;
    state.sleepTimerRemainingSec = state.sleepTimerDurationSec;
    state.sleepTimerCompleted = false;

    dom.timerBtns.forEach((btn) => {
      const active = Number(btn.dataset.sleepTimer) === mins;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateSleepTimerUI();
    if (!state.running) renderPacerIdleOrActiveText();
  }

  function updateSleepTimerUI() {
    if (!dom.sleepTimerCountdown) return;
    if (state.sleepTimerDurationSec <= 0) {
      dom.sleepTimerCountdown.textContent = "∞";
      dom.sleepTimerCountdown.classList.add("is-infinite");
      dom.sleepTimerCountdown.classList.remove("is-active", "is-complete");
      return;
    }
    dom.sleepTimerCountdown.textContent = formatTimer(Math.ceil(state.sleepTimerRemainingSec));
    dom.sleepTimerCountdown.classList.remove("is-infinite");
    dom.sleepTimerCountdown.classList.toggle("is-complete", state.sleepTimerCompleted);
    dom.sleepTimerCountdown.classList.toggle("is-active", state.running && !state.sleepTimerCompleted);
  }

  function completeSleepTimer() {
    state.sleepTimerRemainingSec = 0;
    state.sleepTimerCompleted = true;
    pausePacer();
    audio.stop(2.2);
    updateAudioToggleLabel();
    updateSleepTimerUI();
    highlightActivePhaseStep();
    renderPacerIdleOrActiveText();
    if (dom.pacerToggleText) {
      dom.pacerToggleText.textContent = t("pacer.start");
    }
  }

  function updateShareLinks() {
    const text = t("share.text");
    if (dom.shareWhatsappBtn) {
      dom.shareWhatsappBtn.href =
        "https://wa.me/?text=" + encodeURIComponent(text + " " + SHARE_URL);
    }
    if (dom.shareXBtn) {
      dom.shareXBtn.href =
        "https://x.com/intent/tweet?text=" +
        encodeURIComponent(text) +
        "&url=" +
        encodeURIComponent(SHARE_URL);
    }
  }

  function showShareToast() {
    if (dom.shareCopyBtn) dom.shareCopyBtn.classList.add("is-copied");
    if (dom.shareCopyLabel) dom.shareCopyLabel.textContent = t("share.copied");
    if (dom.shareToast) {
      dom.shareToast.textContent = t("share.toast");
      dom.shareToast.classList.add("is-visible");
    }
    if (state.shareToastTimer) clearTimeout(state.shareToastTimer);
    state.shareToastTimer = setTimeout(() => {
      if (dom.shareCopyBtn) dom.shareCopyBtn.classList.remove("is-copied");
      if (dom.shareCopyLabel) dom.shareCopyLabel.textContent = t("share.copy");
      if (dom.shareToast) dom.shareToast.classList.remove("is-visible");
      state.shareToastTimer = null;
    }, 2800);
  }

  async function handleShareCopy() {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(SHARE_URL);
        showShareToast();
        return;
      }
    } catch (_) {
      // fall through to textarea fallback
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = SHARE_URL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showShareToast();
    } catch (_) {
      // ignore
    }
  }

  /* --------------------------------------------------------------------------
     8. AUDIO CONTROLS UI BINDING
     -------------------------------------------------------------------------- */
  function updateAudioToggleLabel() {
    if (!dom.audioToggleBtn) return;
    dom.audioToggleBtn.classList.toggle("is-on", audio.isPlaying);
    dom.audioToggleBtn.setAttribute("aria-pressed", String(audio.isPlaying));
    dom.audioToggleLabel.textContent = audio.isPlaying ? t("audio.on") : t("audio.off");
  }

  function setFrequencyUI(hz) {
    dom.freqBtns.forEach((btn) => {
      const active = Number(btn.dataset.freq) === Number(hz);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  /* --------------------------------------------------------------------------
     9. MODAL HANDLING
     -------------------------------------------------------------------------- */
  function openLinkModal(type) {
    if (!dom.modal) return;
    dom.modalEyebrow.textContent = t("modal." + type + ".eyebrow");
    dom.modalTitle.textContent = t("modal." + type + ".title");
    dom.modalBody.textContent = t("modal." + type + ".body");
    dom.modal.classList.remove("is-hidden");
    dom.modalCloseBtn.focus();
  }

  function closeLinkModal() {
    if (!dom.modal) return;
    dom.modal.classList.add("is-hidden");
  }

  /* --------------------------------------------------------------------------
     10. SUBTLE AMBIENT BIOLUMINESCENT PARTICLES CANVAS
     -------------------------------------------------------------------------- */
  function initAmbientParticles() {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = 34;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.12 - Math.random() * 0.25,
        alpha: 0.18 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      });
    }

    function draw() {
      if (document.hidden) {
        requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isSunrise = dom.html.getAttribute("data-theme") === "sunrise";
      const rgb = isSunrise ? "255, 184, 108" : "77, 243, 255";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.015;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* --------------------------------------------------------------------------
     11. EVENT LISTENERS & BOOTSTRAP
     -------------------------------------------------------------------------- */
  function bindEvents() {
    dom.langBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    dom.protocolTabs.forEach((tab) => {
      tab.addEventListener("click", () => selectProtocol(tab.dataset.protocol));
    });

    dom.pacerToggleBtn.addEventListener("click", () => {
      if (state.running) pausePacer();
      else startPacer();
    });

    dom.pacerResetBtn.addEventListener("click", () => resetPacer(false));

    dom.audioToggleBtn.addEventListener("click", async () => {
      await audio.toggle();
      updateAudioToggleLabel();
    });

    dom.freqBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const hz = Number(btn.dataset.freq);
        state.manualFreqOverride = true;
        setFrequencyUI(hz);
        audio.setFrequency(hz);
      });
    });

    dom.audioVolume.addEventListener("input", (e) => {
      audio.setVolume(Number(e.target.value) / 100);
    });

    dom.timerBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        setSleepTimerMinutes(btn.dataset.sleepTimer);
      });
    });

    if (dom.shareCopyBtn) {
      dom.shareCopyBtn.addEventListener("click", handleShareCopy);
    }

    if (dom.modalCloseBtn) dom.modalCloseBtn.addEventListener("click", closeLinkModal);
    if (dom.modalDismissBtn) dom.modalDismissBtn.addEventListener("click", closeLinkModal);
    if (dom.modal) {
      dom.modal.addEventListener("click", (e) => {
        if (e.target === dom.modal) closeLinkModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLinkModal();
    });

    dom.moodBtns.forEach((btn) => {
      btn.addEventListener("click", () => selectCheckinMood(btn.dataset.mood));
    });

    if (dom.checkinStartPacerBtn) {
      dom.checkinStartPacerBtn.addEventListener("click", () => {
        const rec = CHECKIN_RECOMMENDATIONS[state.checkinMood || "sleep"] || CHECKIN_RECOMMENDATIONS.sleep;
        selectProtocol(rec.protocol);
        const pacerEl = document.getElementById("pacer");
        if (pacerEl && typeof pacerEl.scrollIntoView === "function") {
          pacerEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        startPacer();
      });
    }

    document.querySelectorAll("[data-quick-mood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const moodId = btn.dataset.quickMood;
        const rec = CHECKIN_RECOMMENDATIONS[moodId];
        if (!rec) return;
        selectCheckinMood(moodId);
        selectProtocol(rec.protocol);
        const pacerEl = document.getElementById("pacer");
        if (pacerEl && typeof pacerEl.scrollIntoView === "function") {
          pacerEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  const CHECKIN_RECOMMENDATIONS = {
    sleep: {
      protocol: "sleep",
      videoId: "lvd3Oa1x6Kw",
      gearId: "sleep-mask",
      badgeEn: "RX: 4-7-8 DEEP SLEEP PROTOCOL",
      badgeDe: "EMPFEHLUNG: 4-7-8 TIEFSCHLAF",
      titleEn: "Drop Heart Rate & Switch Into 6 Hz Theta Sleep",
      titleDe: "Puls senken & in 6 Hz Theta-Tiefschlaf gleiten",
      descEn: "2 minutes of 4-7-8 activates your vagus nerve, followed by our 8-Hour Dark-Screen Rain Sanctuary for uninterrupted all-night sleep.",
      descDe: "2 Minuten 4-7-8 beruhigen den Vagusnerv — perfekt kombiniert mit dem 8-Stunden Ganznacht-Regen auf dunklem Bildschirm.",
      gearCtaEn: "Side-Sleeper Sleep Mask (*Affiliate) ↗",
      gearCtaDe: "Seitenschläfer-Schlafmaske (*Affiliate) ↗"
    },
    adhd: {
      protocol: "box",
      videoId: "jQSuJezaLy0",
      gearId: "loop-quiet",
      badgeEn: "RX: 4-4-4-4 SEAL FOCUS RESET",
      badgeDe: "EMPFEHLUNG: 4-4-4-4 FOKUS-RESET",
      titleEn: "Quiet 100 Mental Tabs With 528 Hz Alpha Clarity",
      titleDe: "100 Tabs im Kopf beruhigen mit 528 Hz Alpha-Fokus",
      descEn: "Structured 4-second Box Breathing stabilizes prefrontal focus without overstimulation — ideal for study, work & ADHD overwhelm.",
      descDe: "Strukturierte 4-Sekunden Box-Atmung bringt ruhige Klarheit ohne Druck — ideal bei ADHS, Deep Work & Reizüberflutung.",
      gearCtaEn: "Loop Quiet 2 Earplugs (*Affiliate) ↗",
      gearCtaDe: "Loop Quiet 2 Ohrstöpsel (*Affiliate) ↗"
    },
    anxiety: {
      protocol: "sigh",
      videoId: "udGgmCWaTdA",
      gearId: "weighted-blanket",
      badgeEn: "RX: STANFORD PHYSIOLOGICAL SIGH",
      badgeDe: "EMPFEHLUNG: STANFORD SEUFZER",
      titleEn: "The Fastest Biological Off-Switch for Tight Chest & Panic",
      titleDe: "Die schnellste biologische Bremse bei Brustenge & Angst",
      descEn: "Two quick nasal inhales pop open collapsed alveoli, then a 7-second mouth exhale offloads CO2 and loosens chest pressure immediately.",
      descDe: "Doppelte Nasen-Einatmung + langer 7-Sekunden-Seufzer lösen spürbar Engegefühl in Brust, Kiefer und Schultern.",
      gearCtaEn: "Weighted Blanket for Calm (*Affiliate) ↗",
      gearCtaDe: "Anti-Stress Therapiedecke (*Affiliate) ↗"
    },
    morning: {
      protocol: "sunrise",
      videoId: "W8yuzGVdDHQ",
      gearId: "amber-lamp",
      badgeEn: "RX: 4-2-6-2 GOLDEN SUNRISE CADENCE",
      badgeDe: "EMPFEHLUNG: 4-2-6-2 MORGENLICHT",
      titleEn: "Grounded Morning Energy Without Cortisol Spikes",
      titleDe: "Wache Energie ohne Morgen-Stress & Cortisol-Spitze",
      descEn: "Gentle 528 Hz morning breathing clears brain fog calmly while keeping your nervous system anchored for the whole day.",
      descDe: "Sanfte 528 Hz Morgen-Atmung macht den Kopf wach und hält dein Nervensystem den ganzen Tag stabil.",
      gearCtaEn: "Sunrise Wake-Up Light (*Affiliate) ↗",
      gearCtaDe: "Tageslichtwecker & Lampe (*Affiliate) ↗"
    }
  };

  function selectCheckinMood(moodId) {
    if (!CHECKIN_RECOMMENDATIONS[moodId]) return;
    state.checkinMood = moodId;
    dom.moodBtns.forEach((btn) => {
      const active = btn.dataset.mood === moodId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderCheckinRecommendation();
  }

  function renderCheckinRecommendation() {
    if (!dom.checkinRxBadge) return;
    const moodId = state.checkinMood || "sleep";
    const rec = CHECKIN_RECOMMENDATIONS[moodId] || CHECKIN_RECOMMENDATIONS.sleep;
    const isDe = state.lang === "de";

    dom.checkinRxBadge.textContent = isDe ? rec.badgeDe : rec.badgeEn;
    dom.checkinRxTitle.textContent = isDe ? rec.titleDe : rec.titleEn;
    dom.checkinRxDesc.textContent = isDe ? rec.descDe : rec.descEn;

    if (dom.checkinYoutubeLink) {
      dom.checkinYoutubeLink.href = "https://youtu.be/" + encodeURIComponent(rec.videoId);
    }

    if (dom.checkinGearLink) {
      const gearItem = (CFG.affiliateGear || []).find((g) => g.id === rec.gearId);
      const gearUrl = gearItem && gearItem.url;
      dom.checkinGearLink.textContent = isDe ? rec.gearCtaDe : rec.gearCtaEn;
      if (isValidUrl(gearUrl)) {
        dom.checkinGearLink.href = gearUrl.trim();
        dom.checkinGearLink.target = "_blank";
        dom.checkinGearLink.rel = "noopener noreferrer sponsored";
      } else {
        dom.checkinGearLink.href = "#gear";
        dom.checkinGearLink.removeAttribute("target");
      }
    }
  }

  function bootstrap() {
    state.checkinMood = "sleep";
    initPacerGeometry();
    bindStaticConfigLinks();
    bindEvents();
    applyLanguage(detectInitialLanguage());
    selectProtocol("sleep");
    selectCheckinMood("sleep");
    initAmbientParticles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
