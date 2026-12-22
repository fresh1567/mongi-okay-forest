/* ==========================================================
   《아기 수달 몽이의 괜찮아 숲》
   메인 인터랙티브 동화 엔진 (SVG 캐릭터 + 11종 CBT 놀이 + 스티커)
   ========================================================== */
(function () {
  "use strict";

  var C = window.MongiCurriculum;
  var A = window.MongiAudio;
  var PROGRESS_KEY = "mongi_okay_forest_v1";

  var state = {
    completed: {}, // { w1s1: true, ... }
    childName: "",
    session: null,
    stepIdx: 0,
    activityDone: false,
    recording: false
  };

  function loadProgress() {
    try {
      var raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      if (raw.completed && typeof raw.completed === "object") state.completed = raw.completed;
      if (typeof raw.childName === "string") state.childName = raw.childName;
    } catch (e) {}
  }
  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({
        completed: state.completed,
        childName: state.childName
      }));
    } catch (e) {}
  }

  /* ---------- 살아 움직이는 아기 수달 '몽이' SVG ---------- */
  function buildOtterSvg(mood) {
    var eyesHtml = "";
    var mouthHtml = "";
    var blushOp = 0.6;
    var extraHtml = "";

    if (mood === "happy" || mood === "proud" || mood === "giggle") {
      eyesHtml = mood === "giggle"
        ? '<path d="M84 92c4-6 10-6 14 0M122 92c4-6 10-6 14 0" fill="none" stroke="#2d231d" stroke-width="4" stroke-linecap="round"/>'
        : '<circle cx="91" cy="92" r="6.5" fill="#2d231d"/><circle cx="129" cy="92" r="6.5" fill="#2d231d"/><circle cx="93" cy="89.5" r="2.2" fill="#fff"/><circle cx="131" cy="89.5" r="2.2" fill="#fff"/>';
      mouthHtml = '<path d="M98 112c6 8 18 8 24 0" fill="none" stroke="#4a372a" stroke-width="3.6" stroke-linecap="round"/>';
      blushOp = 0.85;
    } else if (mood === "worried") {
      eyesHtml = '<path d="M83 83l12-4M137 83l-12-4" stroke="#4a372a" stroke-width="3" stroke-linecap="round"/>' +
                 '<circle cx="91" cy="94" r="6" fill="#2d231d"/><circle cx="129" cy="94" r="6" fill="#2d231d"/><circle cx="92.5" cy="92" r="2" fill="#fff"/><circle cx="130.5" cy="92" r="2" fill="#fff"/>';
      mouthHtml = '<path d="M99 116c4-5 10 3 14-2 4-4 8 2 9 2" fill="none" stroke="#4a372a" stroke-width="3.2" stroke-linecap="round"/>';
      extraHtml = '<path d="M148 76c4 7 6 10 3 14-3 3-8 1-8-4 0-4 3-7 5-10z" fill="#85cde6" opacity=".9"/>';
    } else if (mood === "breathing") {
      eyesHtml = '<path d="M84 93c4 4 10 4 14 0M122 93c4 4 10 4 14 0" fill="none" stroke="#2d231d" stroke-width="3.6" stroke-linecap="round"/>';
      mouthHtml = '<ellipse cx="110" cy="113" rx="6" ry="5" fill="#d97b74"/>';
      blushOp = 0.78;
    } else if (mood === "curious") {
      eyesHtml = '<circle cx="91" cy="92" r="7" fill="#2d231d"/><circle cx="129" cy="91" r="7" fill="#2d231d"/><circle cx="93.5" cy="89" r="2.4" fill="#fff"/><circle cx="131.5" cy="88" r="2.4" fill="#fff"/>';
      mouthHtml = '<circle cx="110" cy="113" r="4" fill="#4a372a"/>';
    } else {
      // brave / muddy
      eyesHtml = '<circle cx="91" cy="92" r="6.5" fill="#2d231d"/><circle cx="129" cy="92" r="6.5" fill="#2d231d"/><circle cx="93" cy="89.5" r="2.2" fill="#fff"/><circle cx="131" cy="89.5" r="2.2" fill="#fff"/>';
      mouthHtml = '<path d="M99 112c5 6 17 6 22 0" fill="none" stroke="#4a372a" stroke-width="3.5" stroke-linecap="round"/>';
      if (mood === "muddy") {
        extraHtml = '<circle cx="136" cy="109" r="4.5" fill="#8f6340" opacity=".85"/><circle cx="144" cy="103" r="2.6" fill="#8f6340" opacity=".8"/>';
      }
    }

    var moodEmoji = {
      happy: "✨", worried: "☁️", curious: "❓", brave: "💪",
      proud: "🌟", breathing: "🎈", muddy: "🐾", giggle: "😆"
    }[mood] || "✨";

    return {
      emoji: moodEmoji,
      svg:
        '<svg class="otter-svg otter-mood-' + mood + '" viewBox="0 0 220 220" aria-hidden="true">' +
        '  <g class="otter-body">' +
        '    <!-- 꼬리 -->' +
        '    <path d="M148 168c28 12 42 0 46-12-8 2-20 4-36-4z" fill="#8d6548"/>' +
        '    <!-- 귀 -->' +
        '    <g class="otter-ear-l"><circle cx="66" cy="68" r="17" fill="#8d6548"/><circle cx="67" cy="69" r="9" fill="#d9b79c"/></g>' +
        '    <g class="otter-ear-r"><circle cx="154" cy="68" r="17" fill="#8d6548"/><circle cx="153" cy="69" r="9" fill="#d9b79c"/></g>' +
        '    <!-- 몸통 -->' +
        '    <ellipse cx="110" cy="158" rx="46" ry="44" fill="#a87c5b"/>' +
        '    <ellipse class="otter-belly" cx="110" cy="160" rx="30" ry="30" fill="#f7e8d6"/>' +
        '    <!-- 스카프 (민트) -->' +
        '    <path d="M72 132c20 12 56 12 76 0 4 8 0 16-10 18-16 4-40 4-56 0-10-2-14-10-10-18z" fill="#5aaea6"/>' +
        '    <path d="M124 146l12 22-14 4-8-22z" fill="#46978f"/>' +
        '    <!-- 앞발 -->' +
        '    <g class="otter-paw-l"><ellipse cx="64" cy="152" rx="13" ry="18" transform="rotate(24 64 152)" fill="#8d6548"/></g>' +
        '    <g class="otter-paw-r"><ellipse cx="156" cy="152" rx="13" ry="18" transform="rotate(-24 156 152)" fill="#8d6548"/></g>' +
        '    <!-- 발 -->' +
        '    <ellipse cx="86" cy="198" rx="15" ry="9" fill="#8d6548"/>' +
        '    <ellipse cx="134" cy="198" rx="15" ry="9" fill="#8d6548"/>' +
        '    <!-- 얼굴 -->' +
        '    <ellipse cx="110" cy="96" rx="52" ry="44" fill="#a87c5b"/>' +
        '    <ellipse cx="110" cy="106" rx="38" ry="27" fill="#f7e8d6"/>' +
        '    <!-- 볼터치 -->' +
        '    <circle cx="78" cy="108" r="9" fill="#f4aba0" opacity="' + blushOp + '"/>' +
        '    <circle cx="142" cy="108" r="9" fill="#f4aba0" opacity="' + blushOp + '"/>' +
        '    <!-- 눈 -->' +
        '    <g class="otter-eyes">' + eyesHtml + '</g>' +
        '    <!-- 코 & 수염 -->' +
        '    <ellipse cx="110" cy="103" rx="8.5" ry="6" fill="#4a372a"/>' +
        '    <path d="M84 104h-14M84 109l-14 3M136 104h14M136 109l14 3" stroke="#7d6452" stroke-width="2" stroke-linecap="round"/>' +
        '    <!-- 입 -->' +
        '    ' + mouthHtml +
        '    ' + extraHtml +
        '  </g>' +
        '</svg>'
    };
  }

  /* ---------- 떠다니는 반짝이/꽃잎/방울 ---------- */
  function spawnParticles(container, theme) {
    container.innerHTML = "";
    var colors = {
      cover: ["#fff8d6", "#d8f3ec", "#ffe3e0"],
      1: ["#ffffff", "#d9f3f8", "#f1e8ff"],
      2: ["#ffe9a8", "#f4d7ff", "#ffd4c2"],
      3: ["#dff6ff", "#fff0be", "#e3f7e8"],
      4: ["#ffe099", "#ffd0dc", "#fff9e0"]
    }[theme] || ["#fff8d6", "#d8f3ec"];

    for (var i = 0; i < 14; i++) {
      var p = document.createElement("span");
      p.className = "particle";
      var size = 8 + Math.random() * 14;
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.left = Math.random() * 98 + "%";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dur", (9 + Math.random() * 9) + "s");
      p.style.setProperty("--delay", (-Math.random() * 10) + "s");
      p.style.setProperty("--drift", (Math.random() * 44 - 22) + "px");
      container.appendChild(p);
    }
  }

  /* ---------- 홈 화면 렌더링 ---------- */
  function renderHome() {
    document.getElementById("hero-otter").innerHTML = buildOtterSvg("happy").svg;
    spawnParticles(document.getElementById("hero-particles"), "cover");

    var grid = document.getElementById("weeks-grid");
    grid.innerHTML = "";
    C.WEEKS.forEach(function (wk) {
      var card = document.createElement("div");
      card.className = "week-card";
      var weekSessions = C.SESSIONS.filter(function (s) { return s.week === wk.week; });
      card.innerHTML =
        '<div class="week-banner" style="background-image:url(\'' + wk.bg + '\')">' +
          '<span class="wk-goal">' + wk.goal + '</span>' +
          '<h3>' + wk.title + '</h3>' +
        '</div>' +
        '<div class="session-list">' +
          weekSessions.map(function (s) {
            var done = !!state.completed[s.id];
            return '<button type="button" class="session-btn ' + (done ? "done" : "") + '" data-open="' + s.id + '">' +
              '<span class="s-badge">' + s.sticker + '</span>' +
              '<span class="s-meta">' +
                '<span class="s-top"><span class="s-num">' + s.num + '</span><span class="s-tag">' + s.cbtTag + ' · ' + s.duration + '</span></span>' +
                '<div class="s-title">' + s.title + '</div>' +
              '</span>' +
              '<span class="s-status">' + (done ? "완료 ★" : "놀이 →") + '</span>' +
            '</button>';
          }).join("") +
        '</div>' +
        '<div class="wk-tip">💡 <b>부모님 팁:</b> ' + wk.homeTip + '</div>';
      grid.appendChild(card);
    });

    grid.querySelectorAll("[data-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        A.startBgm();
        A.sfx("page");
        openSession(btn.getAttribute("data-open"));
      });
    });

    // 스티커 보드
    var board = document.getElementById("sticker-board");
    var earnedCount = 0;
    board.innerHTML = C.SESSIONS.map(function (s) {
      var done = !!state.completed[s.id];
      if (done) earnedCount++;
      return '<div class="sticker-slot ' + (done ? "earned" : "") + '">' +
        '<div class="st-icon">' + s.sticker + '</div>' +
        '<div class="st-label">' + (done ? s.stickerName : s.num) + '</div>' +
      '</div>';
    }).join("");
    document.getElementById("sticker-count").textContent = earnedCount;
    document.getElementById("sticker-count-top").textContent = earnedCount;
  }

  function showView(id) {
    document.querySelectorAll(".view").forEach(function (v) { v.classList.remove("active"); });
    document.getElementById(id).classList.add("active");
    window.scrollTo(0, 0);
  }

  /* ---------- 세션 열기 & 단계 진행 ---------- */
  function openSession(sessionId) {
    var s = C.SESSIONS.find(function (x) { return x.id === sessionId; });
    if (!s) return;
    state.session = s;
    state.stepIdx = 0;
    document.getElementById("story-bg").style.backgroundImage = "url('" + s.bg + "')";
    document.getElementById("hud-tag").textContent = s.num;
    document.getElementById("hud-name").textContent = s.title;
    document.getElementById("parent-tip-inline").textContent = "💛 부모님 메모: " + s.parentNote;
    spawnParticles(document.getElementById("story-particles"), s.week);
    showView("story-view");
    renderStep();
  }

  function stepVoiceKey() {
    return state.session.id + "_step" + state.stepIdx;
  }

  function refreshVoiceUi() {
    var key = stepVoiceKey();
    A.getRecording(key).then(function (blob) {
      document.getElementById("voice-badge").hidden = !blob;
      document.getElementById("del-voice-btn").hidden = !blob;
      var recBtn = document.getElementById("record-voice-btn");
      recBtn.textContent = state.recording ? "⏹ 녹음 완료" : (blob ? "🎙️ 다시 녹음" : "🎙️ 부모 목소리 녹음");
      recBtn.classList.toggle("recording", state.recording);
    });
  }

  function renderStep() {
    var s = state.session;
    var step = s.steps[state.stepIdx];
    var total = s.steps.length;

    // 진행 점
    document.getElementById("hud-progress").innerHTML = s.steps.map(function (_, idx) {
      var cls = idx === state.stepIdx ? "active" : (idx < state.stepIdx ? "done" : "");
      return '<span class="prog-dot ' + cls + '"></span>';
    }).join("");

    // 캐릭터
    var otter = buildOtterSvg(step.mood);
    document.getElementById("stage-otter").innerHTML = otter.svg;
    document.getElementById("mood-bubble").textContent = otter.emoji;

    // 대사
    document.getElementById("dialogue-text").textContent = step.text;
    document.getElementById("step-indicator").textContent = (state.stepIdx + 1) + " / " + total;
    document.getElementById("prev-step-btn").disabled = state.stepIdx === 0;

    var nextBtn = document.getElementById("next-step-btn");
    nextBtn.textContent = (state.stepIdx === total - 1) ? "스티커 받기! ★" : "다음 →";

    // 인터랙티브 활동
    var stage = document.querySelector(".story-stage");
    var panel = document.getElementById("activity-panel");
    if (step.activity) {
      stage.classList.add("has-activity");
      panel.hidden = false;
      state.activityDone = false;
      nextBtn.disabled = false; // 5세 아이를 위해 언제든 부모가 넘길 수 있게 열어둠 (완료 시 강조)
      renderActivity(panel, step.activity);
    } else {
      stage.classList.remove("has-activity");
      panel.hidden = true;
      panel.innerHTML = "";
      state.activityDone = true;
      nextBtn.disabled = false;
    }

    refreshVoiceUi();
    A.playStoryVoice(stepVoiceKey(), step.text);
  }

  /* ---------- 11종 CBT 인터랙티브 놀이 렌더러 ---------- */
  function renderActivity(panel, act) {
    if (act.type === "gauge") {
      var levels = [
        { n: 1, em: "😊", tx: "아주 작아" },
        { n: 2, em: "🙂", tx: "조금 있어" },
        { n: 3, em: "😐", tx: "보통이야" },
        { n: 4, em: "😟", tx: "커졌어" },
        { n: 5, em: "😰", tx: "아주 커!" }
      ];
      panel.innerHTML = '<h3 class="act-title">' + act.prompt + '</h3>' +
        '<div class="gauge-row">' +
        levels.map(function (lv) {
          return '<button type="button" class="gauge-btn" data-lv="' + lv.n + '"><span class="g-em">' + lv.em + '</span><span class="g-tx">' + lv.n + '. ' + lv.tx + '</span></button>';
        }).join("") +
        '</div><div class="act-feedback" id="act-fb"></div>';
      panel.querySelectorAll(".gauge-btn").forEach(function (b) {
        b.addEventListener("click", function () {
          panel.querySelectorAll(".gauge-btn").forEach(function (x) { x.classList.remove("picked"); });
          b.classList.add("picked");
          A.sfx("sparkle");
          document.getElementById("act-fb").textContent = b.getAttribute("data-lv") + "번 구름을 찾아줬어! 알려 줘서 정말 고마워!";
          state.activityDone = true;
        });
      });
    } else if (act.type === "popClouds") {
      var count = 0;
      var phrases = ["으으!", "닦아!", "딱 맞춰!", "다시 해!", "묻었어!", "안돼!"];
      panel.innerHTML = '<h3 class="act-title">' + act.label + '</h3>' +
        '<p class="act-sub">구름을 눌러 멀리 날려 보내세요! (<span id="pop-cnt">0</span> / ' + act.target + ')</p>' +
        '<div class="cloud-arena" id="cloud-arena">' +
        phrases.map(function (t, i) {
          return '<button type="button" class="bug-cloud" style="animation-delay:' + (i * -0.45) + 's">☁️ ' + t + '</button>';
        }).join("") +
        '</div><div class="act-feedback" id="act-fb"></div>';
      panel.querySelectorAll(".bug-cloud").forEach(function (b) {
        b.addEventListener("click", function () {
          if (b.classList.contains("popped")) return;
          b.classList.add("popped");
          count++;
          A.sfx("bubble");
          document.getElementById("pop-cnt").textContent = count;
          if (count >= act.target) {
            A.sfx("sparkle");
            document.getElementById("act-fb").textContent = "야호! 으으 버그 구름이 모두 작아져 날아갔어!";
            state.activityDone = true;
          }
        });
      });
    } else if (act.type === "breath") {
      var done = 0;
      var busy = false;
      panel.innerHTML = '<h3 class="act-title">배 속 풍선 숨쉬기 (3번)</h3>' +
        '<p class="act-sub">시작 버튼을 누르고 풍선을 따라 코로 킁~ 입으로 후~</p>' +
        '<div class="breath-ring-wrap">' +
          '<div class="breath-balloon" id="balloon">준비!</div>' +
          '<button type="button" class="btn-primary" id="breath-go">풍선 숨 시작하기</button>' +
        '</div>' +
        '<div class="act-feedback" id="act-fb">완료: 0 / ' + act.cycles + '</div>';
      document.getElementById("breath-go").addEventListener("click", function () {
        if (busy) return;
        busy = true;
        done = 0;
        var btn = document.getElementById("breath-go");
        btn.disabled = true;
        var bal = document.getElementById("balloon");
        var otterEl = document.querySelector(".otter-svg");

        function runCycle() {
          if (done >= act.cycles) {
            bal.classList.remove("inhale", "exhale");
            bal.textContent = "최고야!";
            A.sfx("sparkle");
            document.getElementById("act-fb").textContent = "3번 모두 성공! 몸이 편안해졌어요 ✨";
            btn.textContent = "한 번 더 하기";
            btn.disabled = false;
            busy = false;
            state.activityDone = true;
            return;
          }
          bal.textContent = "킁~ 들숨";
          bal.classList.remove("exhale");
          bal.classList.add("inhale");
          if (otterEl) { otterEl.classList.remove("exhale"); otterEl.classList.add("inhale"); }
          A.sfx("breathIn");
          setTimeout(function () {
            bal.textContent = "후~ 날숨";
            bal.classList.remove("inhale");
            bal.classList.add("exhale");
            if (otterEl) { otterEl.classList.remove("inhale"); otterEl.classList.add("exhale"); }
            A.sfx("breathOut");
            setTimeout(function () {
              done++;
              document.getElementById("act-fb").textContent = "완료: " + done + " / " + act.cycles;
              runCycle();
            }, 3400);
          }, 2800);
        }
        runCycle();
      });
    } else if (act.type === "drawWobbly" || act.type === "gallery") {
      var isGallery = act.type === "gallery";
      var colors = ["#e07a6d", "#5aaea6", "#e5a94c", "#8c73bd", "#6c9fd8", "#8f6340"];
      var curColor = colors[0];
      panel.innerHTML = '<h3 class="act-title">' + (isGallery ? "나만의 실수 미술관" : "일부러 삐뚤삐뚤 그려 보기") + '</h3>' +
        '<p class="act-sub">선 밖으로 나가도, 삐뚤어도 반짝이가 뿅! 피어나요.</p>' +
        '<div class="palette">' +
          colors.map(function (c, i) {
            return '<button type="button" class="swatch ' + (i === 0 ? "active" : "") + '" data-col="' + c + '" style="background:' + c + '" aria-label="색상 선택"></button>';
          }).join("") +
        '</div>' +
        '<div class="canvas-box"><canvas class="draw-canvas" id="draw-cv" width="500" height="220"></canvas></div>' +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px">' +
          '<button type="button" class="mini-btn" id="splat-btn">✨ 마법 얼룩 톡!</button>' +
          '<button type="button" class="mini-btn" id="clear-cv-btn">새 종이</button>' +
          (isGallery ? '<button type="button" class="mini-btn" id="save-cv-btn">💾 그림 저장</button>' : '') +
        '</div>' +
        '<div class="act-feedback" id="act-fb"></div>';

      var cv = document.getElementById("draw-cv");
      var g = cv.getContext("2d");
      g.fillStyle = "#fffdf8";
      g.fillRect(0, 0, cv.width, cv.height);
      if (!isGallery) {
        g.strokeStyle = "#efe2cf";
        g.setLineDash([7, 7]);
        g.lineWidth = 3;
        g.beginPath();
        g.arc(250, 110, 74, 0, Math.PI * 2);
        g.stroke();
        g.setLineDash([]);
      }

      var drawing = false;
      var scribbleTick = 0;
      function pt(e) {
        var r = cv.getBoundingClientRect();
        var clientX = e.touches ? e.touches[0].clientX : e.clientX;
        var clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: (clientX - r.left) * (cv.width / r.width),
          y: (clientY - r.top) * (cv.height / r.height)
        };
      }
      function startD(e) {
        drawing = true;
        var p = pt(e);
        g.strokeStyle = curColor;
        g.lineWidth = 7;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(p.x, p.y);
      }
      function moveD(e) {
        if (!drawing) return;
        e.preventDefault();
        var p = pt(e);
        g.lineTo(p.x, p.y);
        g.stroke();
        scribbleTick++;
        if (scribbleTick % 12 === 0) A.sfx("scribble");
        if (scribbleTick % 24 === 0) {
          g.fillStyle = "#ffd76e";
          g.font = "20px sans-serif";
          g.fillText("✨", p.x + (Math.random() * 20 - 10), p.y + (Math.random() * 20 - 10));
        }
        document.getElementById("act-fb").textContent = "와! 삐뚤삐뚤해서 더 멋져요!";
        state.activityDone = true;
      }
      function endD() { drawing = false; }

      cv.addEventListener("mousedown", startD);
      cv.addEventListener("mousemove", moveD);
      window.addEventListener("mouseup", endD);
      cv.addEventListener("touchstart", startD, { passive: true });
      cv.addEventListener("touchmove", moveD, { passive: false });
      cv.addEventListener("touchend", endD);

      panel.querySelectorAll(".swatch").forEach(function (sw) {
        sw.addEventListener("click", function () {
          panel.querySelectorAll(".swatch").forEach(function (x) { x.classList.remove("active"); });
          sw.classList.add("active");
          curColor = sw.getAttribute("data-col");
          A.sfx("pop");
        });
      });
      document.getElementById("splat-btn").addEventListener("click", function () {
        var sx = 50 + Math.random() * 400;
        var sy = 40 + Math.random() * 140;
        g.fillStyle = curColor;
        g.globalAlpha = 0.72;
        g.beginPath();
        g.arc(sx, sy, 14 + Math.random() * 18, 0, Math.PI * 2);
        g.fill();
        g.globalAlpha = 1;
        g.font = "22px sans-serif";
        g.fillText("⭐", sx - 10, sy + 8);
        A.sfx("sparkle");
        document.getElementById("act-fb").textContent = "얼룩이 마법 별님으로 변신했어요!";
        state.activityDone = true;
      });
      document.getElementById("clear-cv-btn").addEventListener("click", function () {
        g.fillStyle = "#fffdf8";
        g.fillRect(0, 0, cv.width, cv.height);
        A.sfx("page");
      });
      if (isGallery) {
        document.getElementById("save-cv-btn").addEventListener("click", function () {
          var link = document.createElement("a");
          link.download = "mongi-okay-art.png";
          link.href = cv.toDataURL("image/png");
          link.click();
          A.sfx("sparkle");
        });
      }
    } else if (act.type === "blocks") {
      var bColors = ["#e07a6d", "#e5a94c", "#5aaea6", "#8c73bd", "#6c9fd8"];
      var bCount = 0;
      var rebuilt = false;
      panel.innerHTML = '<h3 class="act-title">무너져도 괜찮아 블록 탑</h3>' +
        '<p class="act-sub">블록을 4개 쌓고, 일부러 와르르! 무너뜨린 뒤 다시 지어 봐요.</p>' +
        '<div class="blocks-stage" id="blocks-stage"></div>' +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px">' +
          '<button type="button" class="btn-primary" id="add-block">블록 쌓기 +</button>' +
          '<button type="button" class="btn-soft" id="topple-block">와르르 무너뜨리기!</button>' +
        '</div><div class="act-feedback" id="act-fb"></div>';
      var st = document.getElementById("blocks-stage");
      document.getElementById("add-block").addEventListener("click", function () {
        if (bCount >= 5) return;
        st.classList.remove("toppled");
        var d = document.createElement("div");
        d.className = "block-piece";
        d.style.width = (140 - bCount * 16) + "px";
        d.style.background = bColors[bCount % bColors.length];
        d.textContent = bCount === 4 ? "😊 웃는 지붕!" : (bCount + 1) + "층";
        st.appendChild(d);
        bCount++;
        A.sfx("pop");
        if (rebuilt && bCount >= 3) {
          A.sfx("sparkle");
          document.getElementById("act-fb").textContent = "무너져도 다시 쌓으니까 더 멋진 집이 됐어!";
          state.activityDone = true;
        }
      });
      document.getElementById("topple-block").addEventListener("click", function () {
        if (bCount === 0) return;
        st.classList.add("toppled");
        A.sfx("mud");
        document.getElementById("act-fb").textContent = "와르르! 괜찮아~ 새 집을 지어 보자!";
        setTimeout(function () {
          st.innerHTML = "";
          st.classList.remove("toppled");
          bCount = 0;
          rebuilt = true;
        }, 700);
      });
    } else if (act.type === "stamp") {
      var stamped = 0;
      var items = [
        { em: "⭐", tx: "한쪽이 삐뚤한 별" },
        { em: "🍩", tx: "찌그러진 도넛" },
        { em: "🎨", tx: "물감이 번진 종이" },
        { em: "🏠", tx: "지붕이 기운 집" }
      ];
      panel.innerHTML = '<h3 class="act-title">괜찮아! 마법 도장 쾅쾅!</h3>' +
        '<p class="act-sub">삐뚤어진 그림 4곳을 눌러 도장을 찍어 주세요.</p>' +
        '<div class="stamp-grid">' +
        items.map(function (it) {
          return '<button type="button" class="stamp-card"><span class="sc-em">' + it.em + '</span><span class="sc-tx">' + it.tx + '</span><span class="stamp-mark">괜찮아!</span></button>';
        }).join("") +
        '</div><div class="act-feedback" id="act-fb"></div>';
      panel.querySelectorAll(".stamp-card").forEach(function (card) {
        card.addEventListener("click", function () {
          if (card.classList.contains("stamped")) return;
          card.classList.add("stamped");
          stamped++;
          A.sfx("stamp");
          if (stamped >= act.target) {
            A.sfx("sparkle");
            document.getElementById("act-fb").textContent = "틀려도, 번져도 다 괜찮아! 최고야!";
            state.activityDone = true;
          }
        });
      });
    } else if (act.type === "touchSpot") {
      var isMud = act.mode === "mud";
      var dots = 0;
      var waiting = false;
      panel.innerHTML = '<h3 class="act-title">' + (isMud ? "흙 방울 톡톡 + 10초 기다리기" : "물방울·모래 톡톡 + 10초 기다리기") + '</h3>' +
        '<p class="act-sub">먼저 몽이 손등을 톡톡 눌러 방울을 올려 보세요!</p>' +
        '<div class="paw-pad" id="paw-pad" aria-label="몽이 손등"><span style="font-size:13px;font-weight:800;color:#8c6343">손등 톡톡!</span></div>' +
        '<div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-top:6px">' +
          '<button type="button" class="btn-primary" id="wait-btn" disabled>⏳ 10초 기다리기 시작</button>' +
          '<span class="cloud-shrink" id="wait-cloud">☁️</span>' +
        '</div>' +
        '<div class="timer-bar-wrap"><div class="timer-bar" id="timer-bar"></div></div>' +
        '<div class="act-feedback" id="act-fb"></div>';

      var pad = document.getElementById("paw-pad");
      var waitBtn = document.getElementById("wait-btn");
      var spotColors = isMud ? ["#8f6340", "#7a5233", "#a2724d"] : ["#7ec9e6", "#d7b68a", "#8f6340"];
      pad.addEventListener("click", function (e) {
        if (waiting || dots >= 5) return;
        var r = pad.getBoundingClientRect();
        var x = e.clientX ? (e.clientX - r.left) : 60 + Math.random() * 70;
        var y = e.clientY ? (e.clientY - r.top) : 45 + Math.random() * 55;
        var sp = document.createElement("span");
        sp.className = "spot";
        var sz = 20 + Math.random() * 14;
        sp.style.width = sz + "px";
        sp.style.height = sz + "px";
        sp.style.left = Math.max(12, Math.min(155, x - sz / 2)) + "px";
        sp.style.top = Math.max(12, Math.min(115, y - sz / 2)) + "px";
        sp.style.background = spotColors[dots % spotColors.length];
        pad.appendChild(sp);
        dots++;
        A.sfx(isMud ? "mud" : "bubble");
        waitBtn.disabled = false;
        document.getElementById("act-fb").textContent = "방울 " + dots + "개 톡! 이제 10초만 같이 기다려 볼까?";
      });
      waitBtn.addEventListener("click", function () {
        if (waiting) return;
        waiting = true;
        waitBtn.disabled = true;
        var sec = 0;
        var bar = document.getElementById("timer-bar");
        var cloud = document.getElementById("wait-cloud");
        var iv = setInterval(function () {
          sec++;
          bar.style.width = (sec / act.waitSec * 100) + "%";
          cloud.style.transform = "scale(" + Math.max(0.32, 1 - sec * 0.068) + ")";
          A.sfx("tick");
          document.getElementById("act-fb").textContent = sec + "초... 배 풍선 숨 쉬며 기다리는 중! 구름이 작아져요";
          if (sec >= act.waitSec) {
            clearInterval(iv);
            A.sfx("sparkle");
            document.getElementById("act-fb").textContent = "10초 성공! 바로 안 닦아도 아무 일 없었지? 정말 용감해!";
            state.activityDone = true;
          }
        }, 1000);
      });
    } else if (act.type === "footprints") {
      var cnt = 0;
      panel.innerHTML = '<h3 class="act-title">신나는 진흙 발자국 댄스!</h3>' +
        '<p class="act-sub">흙길을 톡톡 눌러 발자국을 ' + act.target + '개 찍어 주세요. (<span id="fp-cnt">0</span>/' + act.target + ')</p>' +
        '<div class="foot-arena" id="foot-arena"></div>' +
        '<div class="act-feedback" id="act-fb"></div>';
      var fa = document.getElementById("foot-arena");
      fa.addEventListener("click", function (e) {
        var r = fa.getBoundingClientRect();
        var x = e.clientX - r.left;
        var y = e.clientY - r.top;
        var fp = document.createElement("span");
        fp.className = "footprint";
        fp.textContent = "🐾";
        fp.style.left = x + "px";
        fp.style.top = y + "px";
        fp.style.setProperty("--rot", (Math.random() * 50 - 25) + "deg");
        fa.appendChild(fp);
        cnt++;
        A.sfx("mud");
        document.getElementById("fp-cnt").textContent = cnt;
        if (cnt >= act.target) {
          A.sfx("sparkle");
          document.getElementById("act-fb").textContent = "우와! 세상에서 가장 즐거운 발자국 길 완성!";
          state.activityDone = true;
        }
      });
    } else if (act.type === "picnic") {
      var foods = ["🍙", "🍓", "🥚", "🥦", "🍇", "🍪", "🍅", "🧀"];
      var added = 0;
      panel.innerHTML = '<h3 class="act-title">뒤죽박죽 소풍 도시락 담기</h3>' +
        '<p class="act-sub">줄 안 맞아도 돼요! 맛있는 간식을 톡톡 담아 보세요.</p>' +
        '<div class="picnic-foods">' +
          foods.map(function (f) { return '<button type="button" class="food-btn">' + f + '</button>'; }).join("") +
        '</div>' +
        '<div class="lunchbox" id="lunchbox"></div>' +
        '<div class="act-feedback" id="act-fb"></div>';
      var box = document.getElementById("lunchbox");
      panel.querySelectorAll(".food-btn").forEach(function (fb) {
        fb.addEventListener("click", function () {
          var it = document.createElement("span");
          it.className = "lunch-item";
          it.textContent = fb.textContent;
          it.style.transform = "rotate(" + (Math.random() * 34 - 17) + "deg)";
          box.appendChild(it);
          added++;
          A.sfx("pop");
          if (added >= act.target) {
            A.sfx("sparkle");
            document.getElementById("act-fb").textContent = "알록달록 맛있는 소풍 도시락 완성!";
            state.activityDone = true;
          }
        });
      });
    } else if (act.type === "award") {
      var earned = Object.keys(state.completed).length;
      panel.innerHTML =
        '<div class="diploma">' +
          '<div style="font-size:48px">🐚🏆</div>' +
          '<h3>용감한 수달 상장</h3>' +
          '<input type="text" class="name-input" id="child-name-input" placeholder="아이 이름" value="' + (state.childName || "") + '" maxlength="12" />' +
          '<p>위 어린이는 4주 동안 <b>괜찮아 숲</b>을 여행하며<br>조금 삐뚤어도, 조금 묻어도 씩씩하게 기다려 본<br><b>멋진 마음의 용기</b>를 보여주었기에 이 상장을 드립니다!</p>' +
          '<p style="font-size:13px;color:#8c6b39">현재 모은 스티커: <b>' + Math.min(12, earned + 1) + ' / 12</b></p>' +
          '<div class="no-print" style="margin-top:12px">' +
            '<button type="button" class="btn-primary" id="print-award-btn">🖨️ 상장 인쇄하기</button>' +
          '</div>' +
        '</div>';
      document.getElementById("child-name-input").addEventListener("input", function (e) {
        state.childName = e.target.value;
        saveProgress();
      });
      document.getElementById("print-award-btn").addEventListener("click", function () {
        A.sfx("fanfare");
        window.print();
      });
      state.activityDone = true;
    }
  }

  /* ---------- 축하 모달 ---------- */
  function finishSession() {
    var s = state.session;
    state.completed[s.id] = true;
    saveProgress();
    A.stopNarration();
    A.sfx("fanfare");

    document.getElementById("reward-emoji").textContent = s.sticker;
    document.getElementById("reward-title").textContent = "‘" + s.stickerName + "’ 스티커 획득!";
    document.getElementById("reward-desc").textContent = s.title + " 모험을 멋지게 마쳤어요! 정말 용감해요!";

    // 꽃가루 컨페티
    var cf = document.getElementById("confetti-layer");
    cf.innerHTML = "";
    var cc = ["#e07a6d", "#5aaea6", "#e5a94c", "#8c73bd", "#f4aba0", "#ffd966"];
    for (var i = 0; i < 32; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background = cc[i % cc.length];
      piece.style.animationDelay = (Math.random() * 0.6) + "s";
      cf.appendChild(piece);
    }

    var idx = C.SESSIONS.findIndex(function (x) { return x.id === s.id; });
    var nextBtn = document.getElementById("reward-next-btn");
    nextBtn.hidden = idx >= C.SESSIONS.length - 1;
    nextBtn.onclick = function () {
      document.getElementById("reward-modal").classList.remove("open");
      if (idx + 1 < C.SESSIONS.length) openSession(C.SESSIONS[idx + 1].id);
    };

    document.getElementById("reward-modal").classList.add("open");
  }

  /* ---------- 부모님 가이드 ---------- */
  function renderParentGuide() {
    var g = C.PARENT_GUIDE;
    var body = document.getElementById("parent-body");
    body.innerHTML =
      '<h3 style="margin:4px 0 8px">핵심 코칭 원칙 3가지</h3>' +
      g.principles.map(function (p) {
        return '<div class="p-card"><h4>' + p.title + '</h4><p>' + p.body + '</p></div>';
      }).join("") +
      '<h3 style="margin:14px 0 6px">이렇게 말해보세요</h3>' +
      '<div class="p-card">' +
      g.scripts.map(function (sc) {
        return '<div class="script-row"><div class="sc-bad">❌ ' + sc.bad + '</div><div class="sc-good">✅ ' + sc.good + '</div></div>';
      }).join("") +
      '</div>' +
      '<div class="safety-box"><b>⚠️ 전문 도움 안내:</b> ' + g.safetyNotice + '</div>';
  }

  /* ---------- 이벤트 바인딩 ---------- */
  document.getElementById("home-btn").addEventListener("click", function () {
    A.stopNarration();
    renderHome();
    showView("home-view");
  });
  document.getElementById("back-home-btn").addEventListener("click", function () {
    A.stopNarration();
    A.sfx("page");
    renderHome();
    showView("home-view");
  });
  document.getElementById("reward-home-btn").addEventListener("click", function () {
    document.getElementById("reward-modal").classList.remove("open");
    renderHome();
    showView("home-view");
  });
  document.getElementById("start-next-btn").addEventListener("click", function () {
    A.startBgm();
    A.sfx("page");
    var next = C.SESSIONS.find(function (s) { return !state.completed[s.id]; }) || C.SESSIONS[0];
    openSession(next.id);
  });
  document.getElementById("open-stickers-btn").addEventListener("click", function () {
    document.getElementById("stickers-sec").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("prev-step-btn").addEventListener("click", function () {
    if (state.stepIdx > 0) {
      state.stepIdx--;
      A.sfx("page");
      renderStep();
    }
  });
  document.getElementById("next-step-btn").addEventListener("click", function () {
    if (!state.session) return;
    if (state.stepIdx < state.session.steps.length - 1) {
      state.stepIdx++;
      A.sfx("page");
      renderStep();
    } else {
      finishSession();
    }
  });

  document.getElementById("replay-voice-btn").addEventListener("click", function () {
    if (!state.session) return;
    var step = state.session.steps[state.stepIdx];
    A.playStoryVoice(stepVoiceKey(), step.text);
  });

  document.getElementById("record-voice-btn").addEventListener("click", function () {
    if (!state.session) return;
    var key = stepVoiceKey();
    if (!state.recording) {
      A.startRecord().then(function () {
        state.recording = true;
        refreshVoiceUi();
      }).catch(function (err) {
        alert("마이크를 사용할 수 없어요. 브라우저의 마이크 권한을 확인해 주세요.\n(" + err.message + ")");
      });
    } else {
      A.stopRecord(key).then(function () {
        state.recording = false;
        A.sfx("sparkle");
        refreshVoiceUi();
      });
    }
  });
  document.getElementById("del-voice-btn").addEventListener("click", function () {
    if (!state.session) return;
    A.deleteRecording(stepVoiceKey()).then(function () {
      refreshVoiceUi();
    });
  });

  // 오디오 토글
  document.getElementById("bgm-btn").addEventListener("click", function (e) {
    var on = !A.isBgmEnabled();
    A.setBgmEnabled(on);
    e.currentTarget.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.getElementById("sfx-btn").addEventListener("click", function (e) {
    var on = !A.isSfxEnabled();
    A.setSfxEnabled(on);
    e.currentTarget.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.getElementById("voice-btn").addEventListener("click", function (e) {
    var on = !A.isVoiceEnabled();
    A.setVoiceEnabled(on);
    e.currentTarget.setAttribute("aria-pressed", on ? "true" : "false");
  });

  // 부모님 가이드
  document.getElementById("parent-btn").addEventListener("click", function () {
    renderParentGuide();
    document.getElementById("parent-modal").classList.add("open");
  });
  document.getElementById("close-parent-btn").addEventListener("click", function () {
    document.getElementById("parent-modal").classList.remove("open");
  });
  document.getElementById("parent-modal").addEventListener("click", function (e) {
    if (e.target.id === "parent-modal") e.target.classList.remove("open");
  });
  document.getElementById("reset-progress-btn").addEventListener("click", function () {
    if (!confirm("모은 스티커 12개 진행 기록을 모두 초기화할까요? (부모님 목소리 녹음은 유지됩니다.)")) return;
    state.completed = {};
    state.childName = "";
    saveProgress();
    renderHome();
    document.getElementById("parent-modal").classList.remove("open");
  });

  loadProgress();
  renderHome();
})();
