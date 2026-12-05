/* ==========================================================================
   المحطة 03: تحدّي المعرفة المطور — المؤقت، بطاقات المساعدة، لوحة الشرف، والحفظ المقاوم للانقطاع
   ========================================================================== */

(function () {
  const letters = ["أ", "ب", "ج", "د"];
  const BOARD_KEY = "tahrer_quiz_leaderboard_v2";
  const BOARD_BACKUP_KEY = "tahrer_quiz_leaderboard_backup_v2";
  const SESSION_KEY = "tahrer_quiz_session_v1";
  const NAME_DRAFT_KEY = "tahrer_quiz_name_draft_v1";
  const IDB_NAME = "TahrerExhibitionDB";
  const IDB_STORE = "kvStore";
  const QUESTION_TIME_LIMIT = 20;

  const questions = [
    {
      question: "في أي يوم أُعلن اليوم الوطني السوري (عيد التحرير) في دمشق؟",
      options: ["٢٧ تشرين الثاني ٢٠٢٤", "٨ كانون الأول ٢٠٢٤", "١٥ آذار ٢٠٢٤", "٥ كانون الأول ٢٠٢٤"],
      correctIndex: 1,
      hint: "يوافق هذا اليوم الثامن من الشهر الثاني عشر في عام ٢٠٢٤، ويمثّل ختام الأيام الوطنية الأربعة.",
      image: "images/gallery-9.jpg",
      caption: "رحاب الجامع الأموي بدمشق في احتفالات النصر",
      fact: "في الثامن من كانون الأول ٢٠٢٤ أشرق فجر التحرير في دمشق، ليصبح هذا اليوم هو اليوم الوطني السوري وعيد التحرير."
    },
    {
      question: "ما الشعار الرسمي المعتمد لليوم الوطني السوري في الهوية البصرية؟",
      options: ["استعدناها.. ونبنيها معاً", "ذاكرة الماضي فقط", "الاحتفال ليوم واحد", "نحو العزلة والاكتفاء"],
      correctIndex: 0,
      hint: "يجمع الشعار بين فعل الاستعادة في الماضي والمسؤولية المشتركة في البناء للمستقبل.",
      image: "images/gallery-12.jpg",
      caption: "الجيل الشاب يرفع علم الاستقلال ويزرع شتلات الأمل",
      fact: "يرفع اليوم الوطني السوري شعار «استعدناها.. ونبنيها معاً» تعبيراً عن الانتقال من التحرير إلى البناء وإرساء دولة القانون."
    },
    {
      question: "أي يوم من الأيام الوطنية الأربعة (٥ – ٨ كانون الأول) سُمّي بـ «يوم الوفاء»؟",
      options: ["٥ كانون الأول", "٦ كانون الأول", "٧ كانون الأول", "٨ كانون الأول"],
      correctIndex: 0,
      hint: "هو اليوم الأول من برنامج الأيام الوطنية الأربعة، ويسبق يوم الذكرى مباشرة.",
      image: "images/gallery-7.jpg",
      caption: "يوم الوفاء: تحية إجلال لأمهات الشهداء وصبر الأجيال",
      fact: "يستذكر السوريون في ٥ كانون الأول (يوم الوفاء) الشهداء والمعتقلين والجرحى وأمهات الصبر والاحتساب."
    },
    {
      question: "ما مضمون «يوم الذكرى» الموافق للسادس من كانون الأول في قصة التحرير؟",
      options: [
        "استحضار محطات الثورة وقيم الحرية والعدالة وتوثيق التجارب الإنسانية",
        "توقّف الأنشطة التعليمية",
        "إغلاق المتاحف الوطنية",
        "الاحتفال بالرياضة فقط"
      ],
      correctIndex: 0,
      hint: "يركّز هذا اليوم على حفظ القصص والتجارب الإنسانية والقيم الوطنية للأجيال القادمة.",
      image: "images/timeline-1.jpg",
      caption: "يوم الذكرى: توثيق حكايات الصمود والأمل للأجيال",
      fact: "في ٦ كانون الأول يستحضر السوريون قصص الصمود والأمل كي تبقى حيّة في وجدان الأجيال لا مجرد تواريخ عابرة."
    },
    {
      question: "ما الحدث الإنساني المؤثر الذي رافق فجر التحرير وجمع الأمهات بأبنائهن؟",
      options: [
        "فتح أبواب المعتقلات وتحرير المسجونين من صيدنايا وغيرها",
        "توقّف المواصلات بين المدن",
        "إغلاق المكتبات العامة",
        "إلغاء الاحتفالات الشعبية"
      ],
      correctIndex: 0,
      hint: "شهد ريف دمشق توافد العائلات نحو أحد أشهر السجون لاحتضان المفرج عنهم.",
      image: "images/gallery-4.jpg",
      caption: "سجن صيدنايا لحظة البحث ولقاء العائلات",
      fact: "شكّل تحرير المعتقلين من السجون ولقاء العائلات بأبنائها بعد سنوات الإخفاء القسري أحد أصدق مشاهد النصر والإنسانية."
    },
    {
      question: "أي مدينة سورية تُعرف تاريخياً بلقب «الشهباء» وتضم قلعة أثرية عريقة وسطها؟",
      options: ["حمص", "حماة", "حلب", "درعا"],
      correctIndex: 2,
      hint: "هي كبرى مدن الشمال السوري وتشتهر بأسواقها القديمة وقلعتها الشامخة.",
      image: "images/gallery-2.jpg",
      caption: "قلعة حلب التاريخية — رمز الصمود السوري",
      fact: "تُلقب حلب بالشهباء نسبةً إلى لون حجارتها الكلسية، وتعد قلعتها من أقدم وأكبر القلاع في العالم."
    },
    {
      question: "ما المعلم التاريخي الأشهر في مدينة حماة والذي يُعد رمزاً تراثياً على نهر العاصي؟",
      options: ["النواعير", "الجامع النوري", "ساحة الساعة", "جسر الرستن"],
      correctIndex: 0,
      hint: "تعمل بقوة جريان مياه نهر العاصي وتدور بعجلات خشبية ضخمة.",
      image: "images/gallery-8.jpg",
      caption: "نواعير حماة التراثية على نهر العاصي",
      fact: "تشتهر مدينة حماة بنواعيرها الخشبية التاريخية التي ترفع المياه من نهر العاصي إلى البساتين منذ قرون طويلة."
    },
    {
      question: "ما المعلم الدمشقي العريق الذي احتضن حشود السوريين في صلاة الشكر واحتفالات النصر؟",
      options: ["الجامع الأموي الكبير", "قلعة المضيق", "ميناء طرطوس", "مدرج بصرى"],
      correctIndex: 0,
      hint: "يقع في قلب دمشق القديمة ويُعد من أعرق المساجد التاريخية في العالم.",
      image: "images/gallery-10.jpg",
      caption: "صحن الجامع الأموي الكبير في دمشق",
      fact: "توافد السوريون من مختلف المحافظات إلى الجامع الأموي بدمشق في لحظة روحانية ووطنية جامعة."
    },
    {
      question: "ما الألوان الأربعة المعتمدة في الهوية البصرية لليوم الوطني السوري؟",
      options: [
        "الأخضر والأحمر والكريمي والفحمي",
        "الأزرق والبرتقالي فقط",
        "الأصفر والبنفسجي فقط",
        "الوردي والفضي"
      ],
      correctIndex: 0,
      hint: "هي نفس ألوان علم الاستقلال مع درجة الكريمي الدافئة واللون الفحمي.",
      image: "images/gallery-11.jpg",
      caption: "علم الاستقلال وألوان الهوية البصرية الوطنية",
      fact: "تعتمد الهوية الرسمية لليوم الوطني السوري الأخضر (#165C48) والأحمر (#C74848) والكريمي (#F7F6F2) والفحمي (#24282A)."
    },
    {
      question: "ما الدور الأهم لطلاب المدارس والشباب في مرحلة «استعدناها.. ونبنيها معاً»؟",
      options: [
        "التفوق العلمي، العمل التطوعي، وصون مؤسسات الوطن",
        "الابتعاد عن المشاركة المجتمعية",
        "إهمال التراث والتاريخ",
        "ترك مقاعد الدراسة"
      ],
      correctIndex: 0,
      hint: "النهضة المستدامة تبدأ من التعليم والعمل الجماعي وحماية المؤسسات.",
      image: "images/gallery-5.jpg",
      caption: "عودة الحياة والنشاط إلى أحياء دمشق",
      fact: "يبني الشباب سوريا المستقبل عبر العلم والابتكار والعمل الجماعي وفاءً لتضحيات الشهداء."
    }
  ];

  /* طبقة حفظ مزدوجة (localStorage + IndexedDB) مقاومة لإغلاق الجهاز المفاجئ */
  function idbSet(key, val) {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        const tx = req.result.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(val, key);
      };
    } catch (e) {}
  }

  function idbGet(key, cb) {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        const tx = req.result.transaction(IDB_STORE, "readonly");
        const getReq = tx.objectStore(IDB_STORE).get(key);
        getReq.onsuccess = () => cb(getReq.result);
        getReq.onerror = () => cb(null);
      };
      req.onerror = () => cb(null);
    } catch (e) {
      cb(null);
    }
  }

  let visitorName = "";
  let quizMode = "relaxed";
  let currentQuestionIndex = 0;
  let correctCount = 0;
  let totalPoints = 0;
  let streak = 0;
  let bestStreak = 0;
  let answeredCurrent = false;
  let lifeline5050Left = 2;
  let lifelineHintLeft = 2;
  let eliminatedIndices = [];
  let hintShownForCurrent = false;
  let timeLeft = QUESTION_TIME_LIMIT;
  let questionTimerId = null;

  let soundEnabled = true;
  let audioCtx = null;
  let confettiAnimId = null;

  const startScreen = document.getElementById("startScreen");
  const questionScreen = document.getElementById("questionScreen");
  const resultScreen = document.getElementById("resultScreen");

  const resumeBanner = document.getElementById("resumeBanner");
  const startForm = document.getElementById("startForm");
  const visitorNameInput = document.getElementById("visitorNameInput");
  const nameError = document.getElementById("nameError");

  const questionCounter = document.getElementById("questionCounter");
  const streakBadge = document.getElementById("streakBadge");
  const timerPill = document.getElementById("timerPill");
  const timerSeconds = document.getElementById("timerSeconds");
  const scoreCounter = document.getElementById("scoreCounter");
  const progressFill = document.getElementById("progressFill");
  const lifeline5050Btn = document.getElementById("lifeline5050Btn");
  const lifeline5050Count = document.getElementById("lifeline5050Count");
  const lifelineHintBtn = document.getElementById("lifelineHintBtn");
  const lifelineHintCount = document.getElementById("lifelineHintCount");
  const hintBox = document.getElementById("hintBox");
  const questionText = document.getElementById("questionText");
  const optionsContainer = document.getElementById("optionsContainer");
  const feedbackBox = document.getElementById("feedbackBox");
  const feedbackStatus = document.getElementById("feedbackStatus");
  const feedbackFact = document.getElementById("feedbackFact");
  const nextQuestionBtn = document.getElementById("nextQuestionBtn");
  const nextBtnLabel = document.getElementById("nextBtnLabel");
  const questionVisualImg = document.getElementById("questionVisualImg");
  const questionVisualCaption = document.getElementById("questionVisualCaption");

  const certVisitorName = document.getElementById("certVisitorName");
  const certHonorTitle = document.getElementById("certHonorTitle");
  const certScoreText = document.getElementById("certScoreText");
  const resultMetrics = document.getElementById("resultMetrics");
  const restartQuizBtn = document.getElementById("restartQuizBtn");
  const printCertBtn = document.getElementById("printCertBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const confettiCanvas = document.getElementById("confettiCanvas");

  const leaderboardList = document.getElementById("leaderboardList");
  const clearLeaderboardBtn = document.getElementById("clearLeaderboardBtn");
  const exportBoardBtn = document.getElementById("exportBoardBtn");
  const importBoardInput = document.getElementById("importBoardInput");

  function playTone(freq, duration) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (duration || 0.18));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (duration || 0.18) + 0.01);
    } catch (e) {}
  }

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle("muted", !soundEnabled);
    if (soundEnabled) playTone(640, 0.14);
  });

  function saveActiveSession() {
    if (!visitorName || resultScreen.classList.contains("active")) return;
    const payload = {
      visitorName,
      quizMode,
      currentQuestionIndex,
      correctCount,
      totalPoints,
      streak,
      bestStreak,
      answeredCurrent,
      lifeline5050Left,
      lifelineHintLeft,
      eliminatedIndices,
      hintShownForCurrent,
      timeLeft,
      savedAt: Date.now()
    };
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
    } catch (e) {}
    idbSet(SESSION_KEY, payload);
  }

  function clearActiveSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
    idbSet(SESSION_KEY, null);
  }

  function loadLeaderboard() {
    try {
      const raw = localStorage.getItem(BOARD_KEY) || localStorage.getItem(BOARD_BACKUP_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveLeaderboard(entries) {
    const json = JSON.stringify(entries);
    try {
      localStorage.setItem(BOARD_KEY, json);
      localStorage.setItem(BOARD_BACKUP_KEY, json);
    } catch (e) {}
    idbSet(BOARD_KEY, entries);
  }

  function renderLeaderboard() {
    const entries = loadLeaderboard();
    leaderboardList.innerHTML = "";
    if (entries.length === 0) {
      leaderboardList.innerHTML = `<p style="color: var(--cream-muted); font-size: 0.88rem;">لا توجد نتائج مسجلة بعد — كن أول المتصدرين اليوم.</p>`;
      return;
    }

    entries.slice(0, 6).forEach((entry, idx) => {
      const row = document.createElement("div");
      row.className = "leaderboard-row" + (idx === 0 ? " rank-1" : "");

      const leftWrap = document.createElement("div");
      leftWrap.style.display = "flex";
      leftWrap.style.alignItems = "center";
      leftWrap.style.gap = "10px";

      const rankEl = document.createElement("span");
      rankEl.className = "leaderboard-rank";
      rankEl.textContent = String(idx + 1);

      const infoWrap = document.createElement("div");
      const nameEl = document.createElement("div");
      nameEl.className = "leaderboard-name";
      nameEl.textContent = entry.name;

      const metaEl = document.createElement("div");
      metaEl.className = "leaderboard-meta";
      metaEl.textContent = `${entry.correct}/${entry.total} صحيح — ${entry.title}`;

      infoWrap.appendChild(nameEl);
      infoWrap.appendChild(metaEl);
      leftWrap.appendChild(rankEl);
      leftWrap.appendChild(infoWrap);

      const ptsEl = document.createElement("span");
      ptsEl.className = "leaderboard-pts";
      ptsEl.textContent = `${entry.points} نقطة`;

      row.appendChild(leftWrap);
      row.appendChild(ptsEl);
      leaderboardList.appendChild(row);
    });
  }

  function addLeaderboardEntry(name, correct, total, points, title) {
    const entries = loadLeaderboard();
    const entry = {
      id: "score-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
      name, correct, total, points, title, date: Date.now()
    };
    entries.push(entry);
    entries.sort((a, b) => b.points - a.points || b.correct - a.correct);
    saveLeaderboard(entries.slice(0, 20));
    renderLeaderboard();
    if (window.TahrerCloud && window.TahrerCloud.ready) {
      window.TahrerCloud.addScore(entry);
    }
  }

  /* ---------- المزامنة السحابية: لوحة الشرف تظهر عند جميع الزوار ---------- */
  let cloudActive = false;

  function applyCloudScores(list) {
    if (!Array.isArray(list)) return;
    if (list.length === 0 && loadLeaderboard().length > 0) return;
    saveLeaderboard(list.slice(0, 20));
    renderLeaderboard();
  }

  function connectCloud() {
    const cloud = window.TahrerCloud;
    if (!cloud || !cloud.ready || cloudActive) return;
    cloudActive = true;
    const localScores = loadLeaderboard();
    cloud.onScores(applyCloudScores);
    cloud.migrateScores(localScores);

    if (importBoardInput) {
      const importLabel = importBoardInput.closest("label");
      if (importLabel) importLabel.style.display = "none";
      importBoardInput.disabled = true;
    }
    if (clearLeaderboardBtn) {
      clearLeaderboardBtn.disabled = true;
      clearLeaderboardBtn.style.opacity = "0.5";
      clearLeaderboardBtn.title = "تُدار النتائج سحابياً وتظهر لجميع الزوار";
    }
  }

  document.addEventListener("tahrer-cloud-ready", connectCloud);
  if (window.TahrerCloud && window.TahrerCloud.ready) connectCloud();

  function launchConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext("2d");
    if (!ctx) return;

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ["#185D49", "#2F6D5B", "#DC4949", "#F7F6F2", "#24282A"];
    const particles = [];
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * -confettiCanvas.height,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 2.5,
        vy: 2.3 + Math.random() * 3.2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        color: colors[i % colors.length],
        alpha: 1
      });
    }

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      frame += 1;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (frame > 135) p.alpha = Math.max(0, p.alpha - 0.015);
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (frame < 220) confettiAnimId = requestAnimationFrame(step);
      else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    confettiAnimId = requestAnimationFrame(step);
  }

  function switchScreen(target) {
    [startScreen, questionScreen, resultScreen].forEach((el) => el.classList.remove("active"));
    target.classList.add("active");
  }

  function getHonoraryTitle(finalCorrect, total) {
    const ratio = finalCorrect / total;
    if (ratio >= 0.8) return "مؤرّخ النصر";
    if (ratio >= 0.5) return "حارس الذاكرة";
    return "سفير المستقبل";
  }

  function updateStreakBadge() {
    if (streak >= 2) {
      streakBadge.style.display = "inline-flex";
      streakBadge.textContent = `سلسلة صحيحة: ${streak}`;
    } else {
      streakBadge.style.display = "none";
    }
  }

  function stopQuestionTimer() {
    if (questionTimerId) {
      clearInterval(questionTimerId);
      questionTimerId = null;
    }
  }

  function startQuestionTimer() {
    stopQuestionTimer();
    if (quizMode !== "speed" || answeredCurrent) {
      timerPill.style.display = "none";
      return;
    }
    timerPill.style.display = "inline-flex";
    timerSeconds.textContent = String(timeLeft);
    timerPill.classList.toggle("urgent", timeLeft <= 6);

    questionTimerId = setInterval(() => {
      timeLeft -= 1;
      timerSeconds.textContent = String(Math.max(0, timeLeft));
      timerPill.classList.toggle("urgent", timeLeft <= 6);
      saveActiveSession();
      if (timeLeft <= 0) {
        stopQuestionTimer();
        handleAnswer(-1, true);
      }
    }, 1000);
  }

  function updateLifelineButtons() {
    lifeline5050Count.textContent = String(lifeline5050Left);
    lifelineHintCount.textContent = String(lifelineHintLeft);
    lifeline5050Btn.disabled = answeredCurrent || lifeline5050Left <= 0 || eliminatedIndices.length > 0;
    lifelineHintBtn.disabled = answeredCurrent || lifelineHintLeft <= 0 || hintShownForCurrent;
  }

  function renderQuestion(isRestored) {
    if (!isRestored) {
      answeredCurrent = false;
      eliminatedIndices = [];
      hintShownForCurrent = false;
      timeLeft = QUESTION_TIME_LIMIT;
    }

    const item = questions[currentQuestionIndex];
    const total = questions.length;

    questionCounter.textContent = `السؤال ${currentQuestionIndex + 1} من ${total}`;
    scoreCounter.textContent = `النقاط: ${totalPoints}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / total) * 100}%`;
    questionText.textContent = item.question;
    questionVisualImg.src = item.image;
    questionVisualImg.alt = item.caption;
    questionVisualCaption.textContent = item.caption;

    if (hintShownForCurrent) {
      hintBox.textContent = "تلميح تاريخي: " + item.hint;
      hintBox.classList.add("show");
    } else {
      hintBox.classList.remove("show");
    }

    updateStreakBadge();
    updateLifelineButtons();

    feedbackBox.classList.remove("show");
    nextQuestionBtn.style.display = "none";
    nextBtnLabel.textContent = currentQuestionIndex === total - 1 ? "عرض بطاقة التقدير" : "السؤال التالي";

    optionsContainer.innerHTML = "";
    item.options.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option" + (eliminatedIndices.includes(idx) ? " eliminated" : "");
      btn.disabled = eliminatedIndices.includes(idx);
      btn.innerHTML = `
        <span class="quiz-option-letter">${letters[idx]}</span>
        <span style="flex: 1;">${optionText}</span>
      `;
      btn.addEventListener("click", () => handleAnswer(idx, false));
      optionsContainer.appendChild(btn);
    });

    saveActiveSession();
    startQuestionTimer();
  }

  function handleAnswer(selectedIndex, timedOut) {
    if (answeredCurrent) return;
    answeredCurrent = true;
    stopQuestionTimer();
    updateLifelineButtons();

    const item = questions[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll(".quiz-option");
    const isCorrect = !timedOut && selectedIndex === item.correctIndex;

    allButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correctIndex) btn.classList.add("correct");
      else if (idx === selectedIndex && !isCorrect) btn.classList.add("wrong");
    });

    if (isCorrect) {
      correctCount += 1;
      streak += 1;
      if (streak > bestStreak) bestStreak = streak;
      const basePts = 100;
      const streakBonus = streak >= 2 ? (streak - 1) * 20 : 0;
      const speedBonus = quizMode === "speed" ? timeLeft * 4 : 0;
      const gained = basePts + streakBonus + speedBonus;
      totalPoints += gained;

      scoreCounter.textContent = `النقاط: ${totalPoints}`;
      feedbackStatus.textContent = `إجابة صحيحة (+${gained} نقطة) — أحسنت!`;
      feedbackStatus.style.color = "#6EE7B7";
      playTone(660, 0.16);
      setTimeout(() => playTone(880, 0.18), 90);
    } else {
      streak = 0;
      feedbackStatus.textContent = timedOut
        ? "انتهى وقت السؤال — تعرّف على الإجابة الصحيحة:"
        : "إجابة غير دقيقة — تعرّف على المعلومة الصحيحة:";
      feedbackStatus.style.color = "#E36D6D";
      playTone(260, 0.22);
    }

    updateStreakBadge();
    feedbackFact.textContent = item.fact;
    feedbackBox.classList.add("show");
    nextQuestionBtn.style.display = "inline-flex";
    saveActiveSession();
  }

  lifeline5050Btn.addEventListener("click", () => {
    if (answeredCurrent || lifeline5050Left <= 0 || eliminatedIndices.length > 0) return;
    const item = questions[currentQuestionIndex];
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== item.correctIndex);
    wrongIndices.sort(() => Math.random() - 0.5);
    eliminatedIndices = wrongIndices.slice(0, 2);

    const allButtons = optionsContainer.querySelectorAll(".quiz-option");
    eliminatedIndices.forEach((idx) => {
      if (allButtons[idx]) {
        allButtons[idx].classList.add("eliminated");
        allButtons[idx].disabled = true;
      }
    });

    lifeline5050Left -= 1;
    updateLifelineButtons();
    saveActiveSession();
    playTone(600, 0.12);
  });

  lifelineHintBtn.addEventListener("click", () => {
    if (answeredCurrent || lifelineHintLeft <= 0 || hintShownForCurrent) return;
    const item = questions[currentQuestionIndex];
    hintShownForCurrent = true;
    hintBox.textContent = "تلميح تاريخي: " + item.hint;
    hintBox.classList.add("show");
    lifelineHintLeft -= 1;
    updateLifelineButtons();
    saveActiveSession();
    playTone(680, 0.12);
  });

  function showResults() {
    stopQuestionTimer();
    clearActiveSession();
    const total = questions.length;
    const title = getHonoraryTitle(correctCount, total);
    const accuracy = Math.round((correctCount / total) * 100);

    certVisitorName.textContent = visitorName;
    certHonorTitle.textContent = "اللقب الفخري: " + title;
    certScoreText.innerHTML = `النتيجة: <strong>${correctCount}</strong> من <strong>${total}</strong> (${totalPoints} نقطة)`;

    resultMetrics.innerHTML = `
      <div class="result-metric-box">
        <span class="result-metric-val">${totalPoints}</span>
        <span class="result-metric-lbl">مجموع النقاط</span>
      </div>
      <div class="result-metric-box">
        <span class="result-metric-val">${accuracy}%</span>
        <span class="result-metric-lbl">نسبة الدقة</span>
      </div>
      <div class="result-metric-box">
        <span class="result-metric-val">${bestStreak}</span>
        <span class="result-metric-lbl">أطول سلسلة صحيحة</span>
      </div>
    `;

    addLeaderboardEntry(visitorName, correctCount, total, totalPoints, title);
    switchScreen(resultScreen);
    playTone(523, 0.15);
    setTimeout(() => playTone(659, 0.15), 110);
    setTimeout(() => playTone(784, 0.28), 220);
    launchConfetti();
  }

  function restoreSession(saved) {
    visitorName = saved.visitorName;
    quizMode = saved.quizMode || "relaxed";
    currentQuestionIndex = Math.min(saved.currentQuestionIndex || 0, questions.length - 1);
    correctCount = saved.correctCount || 0;
    totalPoints = saved.totalPoints || 0;
    streak = saved.streak || 0;
    bestStreak = saved.bestStreak || 0;
    answeredCurrent = Boolean(saved.answeredCurrent);
    lifeline5050Left = typeof saved.lifeline5050Left === "number" ? saved.lifeline5050Left : 2;
    lifelineHintLeft = typeof saved.lifelineHintLeft === "number" ? saved.lifelineHintLeft : 2;
    eliminatedIndices = Array.isArray(saved.eliminatedIndices) ? saved.eliminatedIndices : [];
    hintShownForCurrent = Boolean(saved.hintShownForCurrent);
    timeLeft = typeof saved.timeLeft === "number" && saved.timeLeft > 0 ? saved.timeLeft : QUESTION_TIME_LIMIT;

    switchScreen(questionScreen);
    renderQuestion(true);
    if (answeredCurrent) {
      const item = questions[currentQuestionIndex];
      const allButtons = optionsContainer.querySelectorAll(".quiz-option");
      allButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === item.correctIndex) btn.classList.add("correct");
      });
      feedbackStatus.textContent = "تم استعادة السؤال — يمكنك المتابعة:";
      feedbackStatus.style.color = "var(--cream)";
      feedbackFact.textContent = item.fact;
      feedbackBox.classList.add("show");
      nextQuestionBtn.style.display = "inline-flex";
    }
  }

  function checkSavedSession() {
    let saved = null;
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {}

    if (saved && saved.visitorName) {
      showResumePrompt(saved);
    } else {
      idbGet(SESSION_KEY, (idbSaved) => {
        if (idbSaved && idbSaved.visitorName) showResumePrompt(idbSaved);
      });
    }
  }

  function showResumePrompt(saved) {
    resumeBanner.innerHTML = "";
    const msg = document.createElement("div");
    msg.style.marginBottom = "10px";
    msg.textContent = `تم العثور على جلسة محفوظة تلقائياً لـ "${saved.visitorName}" (السؤال ${(saved.currentQuestionIndex || 0) + 1} من ${questions.length}).`;

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "8px";
    actions.style.flexWrap = "wrap";

    const resumeBtn = document.createElement("button");
    resumeBtn.type = "button";
    resumeBtn.className = "btn btn-primary";
    resumeBtn.style.padding = "7px 14px";
    resumeBtn.style.fontSize = "0.82rem";
    resumeBtn.textContent = "استكمال الجلسة المحفوظة";
    resumeBtn.addEventListener("click", () => restoreSession(saved));

    const discardBtn = document.createElement("button");
    discardBtn.type = "button";
    discardBtn.className = "btn btn-outline";
    discardBtn.style.padding = "7px 14px";
    discardBtn.style.fontSize = "0.82rem";
    discardBtn.textContent = "بدء جلسة جديدة";
    discardBtn.addEventListener("click", () => {
      clearActiveSession();
      resumeBanner.classList.remove("show");
    });

    actions.appendChild(resumeBtn);
    actions.appendChild(discardBtn);
    resumeBanner.appendChild(msg);
    resumeBanner.appendChild(actions);
    resumeBanner.classList.add("show");
  }

  visitorNameInput.addEventListener("input", () => {
    try {
      localStorage.setItem(NAME_DRAFT_KEY, visitorNameInput.value);
    } catch (e) {}
  });

  try {
    const savedNameDraft = localStorage.getItem(NAME_DRAFT_KEY);
    if (savedNameDraft) visitorNameInput.value = savedNameDraft;
  } catch (e) {}

  startForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleaned = visitorNameInput.value.trim();
    if (cleaned.length < 2) {
      nameError.textContent = "يرجى إدخال الاسم الكامل للمتابعة.";
      visitorNameInput.focus();
      return;
    }
    nameError.textContent = "";
    const modeRadio = document.querySelector('input[name="quizMode"]:checked');
    quizMode = modeRadio ? modeRadio.value : "relaxed";
    visitorName = cleaned;
    try { localStorage.removeItem(NAME_DRAFT_KEY); } catch (e2) {}
    currentQuestionIndex = 0;
    correctCount = 0;
    totalPoints = 0;
    streak = 0;
    bestStreak = 0;
    lifeline5050Left = 2;
    lifelineHintLeft = 2;

    playTone(580, 0.14);
    switchScreen(questionScreen);
    renderQuestion(false);
  });

  nextQuestionBtn.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex += 1;
      playTone(520, 0.12);
      renderQuestion(false);
    } else {
      showResults();
    }
  });

  printCertBtn.addEventListener("click", () => window.print());

  restartQuizBtn.addEventListener("click", () => {
    stopQuestionTimer();
    clearActiveSession();
    visitorName = "";
    currentQuestionIndex = 0;
    correctCount = 0;
    totalPoints = 0;
    streak = 0;
    bestStreak = 0;
    visitorNameInput.value = "";
    nameError.textContent = "";
    resumeBanner.classList.remove("show");
    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    const ctx = confettiCanvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    switchScreen(startScreen);
    visitorNameInput.focus();
  });

  clearLeaderboardBtn.addEventListener("click", () => {
    saveLeaderboard([]);
    renderLeaderboard();
  });

  exportBoardBtn.addEventListener("click", () => {
    const data = loadLeaderboard();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "لوحة-شرف-تحدي-المعرفة.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  importBoardInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          saveLeaderboard(parsed);
          renderLeaderboard();
        }
      } catch (err) {}
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  });

  window.addEventListener("beforeunload", saveActiveSession);
  window.addEventListener("pagehide", saveActiveSession);

  /* مزامنة لوحة الشرف من IndexedDB في حال فقدان localStorage */
  if (loadLeaderboard().length === 0) {
    idbGet(BOARD_KEY, (idbBoard) => {
      if (Array.isArray(idbBoard) && idbBoard.length > 0) {
        saveLeaderboard(idbBoard);
        renderLeaderboard();
      }
    });
  }

  renderLeaderboard();
  checkSavedSession();
})();
