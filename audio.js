/* ==========================================================
   《아기 수달 몽이의 괜찮아 숲》
   자연스러운 동화 오르골 · 효과음 엔진 (Web Audio API)
   + 한국어 TTS 내레이션 + 부모님 목소리 녹음(IndexedDB 로컬 저장)
   ========================================================== */
(function (global) {
  "use strict";

  var ctx = null;
  var masterGain = null;
  var bgmGain = null;
  var bgmTimer = null;
  var bgmStep = 0;
  var bgmEnabled = true;
  var sfxEnabled = true;
  var voiceEnabled = true;
  var currentAudioEl = null;

  // 따뜻한 C 메이저 펜타토닉 오르골 멜로디 (자장가/숲속 느낌)
  var MELODY = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 659.25, 783.99, 1046.5,
    880.00, 783.99, 659.25, 587.33,
    523.25, 587.33, 659.25, 523.25
  ];
  var BASS = [
    261.63, 0, 0, 0,
    220.00, 0, 0, 0,
    174.61, 0, 0, 0,
    196.00, 0, 0, 0
  ];

  function ensureCtx() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(ctx.destination);

      bgmGain = ctx.createGain();
      bgmGain.gain.value = bgmEnabled ? 0.14 : 0;
      bgmGain.connect(masterGain);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playMusicBoxNote(freq, time, dur, vol, dest) {
    if (!ctx || !freq) return;
    var osc = ctx.createOscillator();
    var over = ctx.createOscillator();
    var g = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);

    over.type = "triangle";
    over.frequency.setValueAtTime(freq * 2, time);

    var overG = ctx.createGain();
    overG.gain.value = 0.16;

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(g);
    over.connect(overG);
    overG.connect(g);
    g.connect(dest || masterGain);

    osc.start(time);
    over.start(time);
    osc.stop(time + dur + 0.05);
    over.stop(time + dur + 0.05);
  }

  function createNoiseBuffer(seconds) {
    var c = ensureCtx();
    if (!c) return null;
    var size = Math.floor(c.sampleRate * seconds);
    var buf = c.createBuffer(1, size, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < size; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function startBgm() {
    ensureCtx();
    if (!ctx || bgmTimer) return;
    bgmGain.gain.cancelScheduledValues(ctx.currentTime);
    bgmGain.gain.linearRampToValueAtTime(bgmEnabled ? 0.14 : 0, ctx.currentTime + 0.4);
    bgmTimer = setInterval(function () {
      if (!bgmEnabled || !ctx || ctx.state !== "running") return;
      var t = ctx.currentTime + 0.03;
      var m = MELODY[bgmStep % MELODY.length];
      var b = BASS[bgmStep % BASS.length];
      playMusicBoxNote(m, t, 1.45, 0.24, bgmGain);
      if (b) playMusicBoxNote(b, t, 2.2, 0.2, bgmGain);
      bgmStep++;
    }, 820);
  }

  function setBgmEnabled(on) {
    bgmEnabled = !!on;
    if (ctx && bgmGain) {
      bgmGain.gain.cancelScheduledValues(ctx.currentTime);
      bgmGain.gain.linearRampToValueAtTime(bgmEnabled ? 0.14 : 0, ctx.currentTime + 0.25);
    }
    if (bgmEnabled) startBgm();
  }

  function setSfxEnabled(on) {
    sfxEnabled = !!on;
  }

  function setVoiceEnabled(on) {
    voiceEnabled = !!on;
    if (!voiceEnabled) stopNarration();
  }

  function sfx(name) {
    if (!sfxEnabled) return;
    var c = ensureCtx();
    if (!c) return;
    var t = c.currentTime;

    if (name === "page") {
      // 사르륵 책장 넘기는 소리
      var buf = createNoiseBuffer(0.28);
      if (!buf) return;
      var src = c.createBufferSource();
      src.buffer = buf;
      var filt = c.createBiquadFilter();
      filt.type = "bandpass";
      filt.frequency.setValueAtTime(600, t);
      filt.frequency.exponentialRampToValueAtTime(1800, t + 0.22);
      filt.Q.value = 1.4;
      var g = c.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      src.connect(filt).connect(g).connect(masterGain);
      src.start(t);
    } else if (name === "pop") {
      // 통통 구름/버튼 터치
      var o = c.createOscillator();
      var g2 = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(340, t);
      o.frequency.exponentialRampToValueAtTime(720, t + 0.08);
      g2.gain.setValueAtTime(0.001, t);
      g2.gain.linearRampToValueAtTime(0.16, t + 0.015);
      g2.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      o.connect(g2).connect(masterGain);
      o.start(t);
      o.stop(t + 0.16);
    } else if (name === "bubble") {
      // 뽀글뽀글 물방울
      var ob = c.createOscillator();
      var gb = c.createGain();
      ob.type = "sine";
      var base = 420 + Math.random() * 180;
      ob.frequency.setValueAtTime(base, t);
      ob.frequency.exponentialRampToValueAtTime(base * 2.1, t + 0.13);
      gb.gain.setValueAtTime(0.001, t);
      gb.gain.linearRampToValueAtTime(0.15, t + 0.02);
      gb.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
      ob.connect(gb).connect(masterGain);
      ob.start(t);
      ob.stop(t + 0.19);
    } else if (name === "mud") {
      // 부드럽고 귀여운 톡! 진흙/발자국 소리
      var om = c.createOscillator();
      var gm = c.createGain();
      om.type = "triangle";
      om.frequency.setValueAtTime(220, t);
      om.frequency.exponentialRampToValueAtTime(95, t + 0.12);
      gm.gain.setValueAtTime(0.001, t);
      gm.gain.linearRampToValueAtTime(0.22, t + 0.01);
      gm.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      om.connect(gm).connect(masterGain);
      om.start(t);
      om.stop(t + 0.17);
    } else if (name === "stamp") {
      // 도장 쾅! + 반짝 차임
      var os = c.createOscillator();
      var gs = c.createGain();
      os.type = "sine";
      os.frequency.setValueAtTime(190, t);
      os.frequency.exponentialRampToValueAtTime(70, t + 0.11);
      gs.gain.setValueAtTime(0.001, t);
      gs.gain.linearRampToValueAtTime(0.28, t + 0.01);
      gs.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      os.connect(gs).connect(masterGain);
      os.start(t);
      os.stop(t + 0.18);
      playMusicBoxNote(880, t + 0.06, 0.55, 0.14);
      playMusicBoxNote(1174.66, t + 0.12, 0.65, 0.11);
    } else if (name === "sparkle") {
      // 딩동 반짝!
      var notes = [783.99, 1046.5, 1318.51, 1567.98];
      notes.forEach(function (n, idx) {
        playMusicBoxNote(n, t + idx * 0.06, 0.7, 0.13);
      });
    } else if (name === "scribble") {
      // 사각사각 크레파스
      var sb = createNoiseBuffer(0.11);
      if (!sb) return;
      var ssrc = c.createBufferSource();
      ssrc.buffer = sb;
      var sf = c.createBiquadFilter();
      sf.type = "highpass";
      sf.frequency.value = 1800;
      var sg = c.createGain();
      sg.gain.setValueAtTime(0.001, t);
      sg.gain.linearRampToValueAtTime(0.045, t + 0.02);
      sg.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      ssrc.connect(sf).connect(sg).connect(masterGain);
      ssrc.start(t);
    } else if (name === "breathIn") {
      // 포근한 들숨 화음
      playMusicBoxNote(392.0, t, 2.6, 0.1);
      playMusicBoxNote(523.25, t + 0.18, 2.4, 0.09);
    } else if (name === "breathOut") {
      // 편안한 날숨 화음
      playMusicBoxNote(659.25, t, 2.4, 0.09);
      playMusicBoxNote(392.0, t + 0.25, 2.6, 0.1);
    } else if (name === "fanfare") {
      // 황금 조개/스티커 획득 팡파르
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach(function (n, idx) {
        playMusicBoxNote(n, t + idx * 0.11, 1.3, 0.18);
      });
    } else if (name === "tick") {
      playMusicBoxNote(698.46, t, 0.22, 0.09);
    }
  }

  /* ---------- IndexedDB: 부모님 목소리 녹음 로컬 저장 ---------- */
  var DB_NAME = "mongi_voice_db_v1";
  var STORE_NAME = "recordings";
  var dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!global.indexedDB) return resolve(null);
      var req = global.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = function (e) { resolve(e.target.result); };
      req.onerror = function () { resolve(null); };
    });
    return dbPromise;
  }

  function saveRecording(key, blob) {
    return openDb().then(function (db) {
      if (!db) return false;
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(blob, key);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    });
  }

  function getRecording(key) {
    return openDb().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, "readonly");
        var req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      });
    });
  }

  function deleteRecording(key) {
    return openDb().then(function (db) {
      if (!db) return false;
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(key);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    });
  }

  function listRecordingKeys() {
    return openDb().then(function (db) {
      if (!db) return [];
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, "readonly");
        var req = tx.objectStore(STORE_NAME).getAllKeys();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { resolve([]); };
      });
    });
  }

  /* ---------- 내레이션 (부모님 녹음 우선 → 한국어 TTS 폴백) ---------- */
  function stopNarration() {
    if (currentAudioEl) {
      try {
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      } catch (e) {}
      currentAudioEl = null;
    }
    if (global.speechSynthesis) {
      try { global.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function speakText(text) {
    if (!voiceEnabled || !text || !global.speechSynthesis) return;
    stopNarration();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    u.rate = 0.88;
    u.pitch = 1.12;
    u.volume = 0.95;
    var voices = global.speechSynthesis.getVoices() || [];
    var ko = voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf("ko") === 0; });
    if (ko) u.voice = ko;
    global.speechSynthesis.speak(u);
  }

  function playStoryVoice(key, fallbackText, onSource) {
    stopNarration();
    if (!voiceEnabled) return Promise.resolve("muted");
    return getRecording(key).then(function (blob) {
      if (blob) {
        var url = URL.createObjectURL(blob);
        var a = new Audio(url);
        currentAudioEl = a;
        a.onended = function () { URL.revokeObjectURL(url); };
        a.play().catch(function () {});
        if (onSource) onSource("parent");
        return "parent";
      }
      speakText(fallbackText);
      if (onSource) onSource("tts");
      return "tts";
    });
  }

  /* ---------- 녹음기 헬퍼 ---------- */
  var mediaRecorder = null;
  var recordedChunks = [];

  function startRecord() {
    stopNarration();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !global.MediaRecorder) {
      return Promise.reject(new Error("이 브라우저에서는 마이크 녹음을 지원하지 않습니다."));
    }
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = function (e) {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.start();
      return true;
    });
  }

  function stopRecord(key) {
    return new Promise(function (resolve) {
      if (!mediaRecorder) return resolve(null);
      var mr = mediaRecorder;
      mediaRecorder = null;
      mr.onstop = function () {
        var blob = new Blob(recordedChunks, { type: mr.mimeType || "audio/webm" });
        mr.stream.getTracks().forEach(function (t) { t.stop(); });
        saveRecording(key, blob).then(function () {
          resolve(blob);
        });
      };
      mr.stop();
    });
  }

  global.MongiAudio = {
    startBgm: startBgm,
    setBgmEnabled: setBgmEnabled,
    setSfxEnabled: setSfxEnabled,
    setVoiceEnabled: setVoiceEnabled,
    isBgmEnabled: function () { return bgmEnabled; },
    isSfxEnabled: function () { return sfxEnabled; },
    isVoiceEnabled: function () { return voiceEnabled; },
    sfx: sfx,
    playStoryVoice: playStoryVoice,
    stopNarration: stopNarration,
    startRecord: startRecord,
    stopRecord: stopRecord,
    getRecording: getRecording,
    deleteRecording: deleteRecording,
    listRecordingKeys: listRecordingKeys
  };
})(window);
