/* ==========================================================================
   المحطة 01: مسرح الذاكرة الممتد (8 فصول) وربط الأيام الوطنية الأربعة
   ========================================================================== */

(function () {
  const chapters = [
    {
      id: 1,
      shortTitle: "بداية الصمود والحلم",
      date: "بداية المسيرة — ثورة الكرامة",
      title: "صرخة الحرية الأولى في شوارع المدن السورية",
      quote: "«بدأت الحكاية بكلمة حقٍّ وحلمٍ بوطنٍ يحفظ كرامة الإنسان ويصون مستقبله».",
      mood: "solemn",
      image: "images/timeline-1.jpg",
      description:
        "شهدت المدن والبلدات السورية منذ البدايات حراكاً شعبياً ينشد الحرية والعدالة، وواجه السوريون سنواتٍ قاسية من التحدي والصبر دون أن ينطفئ أملهم في غدٍ مشرق."
    },
    {
      id: 2,
      shortTitle: "يوم الوفاء: أمهات الشهداء",
      date: "٥ كانون الأول — يوم الوفاء",
      title: "أمهات الشهداء: مدرسة الصبر والعطاء",
      quote: "«ودّعت الأمّ فلذة كبدها بالدعاء، وبقيت تحفظ ذكراه نوراً حتى أشرقت شمس التحرير».",
      mood: "solemn",
      image: "images/gallery-7.jpg",
      description:
        "في يوم الوفاء نقف إجلالاً أمام أمهات الشهداء وزوجاتهم وأطفالهم؛ اللواتي تحمّلن وجع الفقد والتهجير بصبرٍ عظيم، فكانت تضحياتهنّ الأساس المتين الذي قام عليه النصر."
    },
    {
      id: 3,
      shortTitle: "معاناة المعتقلين خلف الأسوار",
      date: "٥ كانون الأول — يوم الوفاء",
      title: "المعتقلون في الزنازين: سنوات من الغياب والأمل",
      quote: "«بين الجدران الصامتة والأبواب الحديدية، ظلّ القلب ينبض بيقين الحرية».",
      mood: "solemn",
      image: "images/timeline-4.jpg",
      description:
        "عاش آلاف المعتقلين والمخفيين قسراً سنواتٍ ثقيلة داخل السجون والمعتقلات، فيما انتظرت عائلاتهم على أبواب الرجاء، لتبقى قضيتهم حيّةً في الضمير الوطني السوري."
    },
    {
      id: 4,
      shortTitle: "يوم الذكرى: تحرير حلب",
      date: "٦ كانون الأول — يوم الذكرى",
      title: "حلب الشهباء تستعيد حريتها وقلعتها الشامخة",
      quote: "«ارتفعت رايات الاستقلال فوق قلعة حلب، لتعلن عودة الشهباء إلى أبنائها».",
      mood: "solemn",
      image: "images/timeline-2.jpg",
      description:
        "في يوم الذكرى نستحضر فرحة تحرير حلب وعودة الأهالي إلى أحيائها القديمة وأسواقها التراثية، وتوثيق التجارب الإنسانية لتبقى دروس الصمود حاضرةً لدى الأجيال."
    },
    {
      id: 5,
      shortTitle: "تكاتف المدن: حماة وحمص",
      date: "٦ كانون الأول — يوم الذكرى",
      title: "نواعير حماة ومدن الوسط تمهّد الطريق نحو دمشق",
      quote: "«توحّدت إرادة السوريين من الشمال إلى الوسط بحماية المؤسسات وصون الأرواح».",
      mood: "victory",
      image: "images/timeline-3.jpg",
      description:
        "سجّل تحرير حماة وحمص نموذجاً في العمل المنظّم والتلاحم الشعبي، حيث فتحت المدن أبوابها لأبنائها واتجهت الأنظار نحو العاصمة دمشق."
    },
    {
      id: 6,
      shortTitle: "يوم النصر: فتح سجن صيدنايا",
      date: "٧ كانون الأول — يوم النصر",
      title: "كسر أقفال السجون وخروج المعتقلين إلى النور",
      quote: "«انكسر القيد وتدفّقت الأمهات إلى الأروقة بحثاً عن أبنائهنّ في لحظة لن تُنسى».",
      mood: "solemn",
      image: "images/gallery-4.jpg",
      description:
        "من أصدق مشاهد يوم النصر لحظة فتح أبواب سجن صيدنايا وسائر المعتقلات، وخروج المظلومين إلى الحرية وسط عناق العائلات ودموع الفرح والشكر."
    },
    {
      id: 7,
      shortTitle: "٨ كانون الأول: فجر دمشق",
      date: "٨ كانون الأول — اليوم الوطني السوري",
      title: "ذروة التحرير في دمشق ورحاب الجامع الأموي",
      quote: "«في رحاب الجامع الأموي وساحات دمشق، استعاد السوريون وطنهم تحت راية علم واحد».",
      mood: "victory",
      image: "images/timeline-5.jpg",
      description:
        "أشرقت شمس الثامن من كانون الأول لتُعلن اليوم الوطني السوري وعيد التحرير؛ يومٌ اجتمع فيه السوريون من كل المحافظات ليطووا صفحة الظلم إلى الأبد."
    },
    {
      id: 8,
      shortTitle: "استعدناها.. ونبنيها معاً",
      date: "المستقبل — جيل البناء",
      title: "طلاب سوريا وشبابها يبدؤون مسيرة البناء والعلم",
      quote: "«استعدناها بالتضحية والصبر.. ونبنيها معاً بالعلم والعمل والقانون».",
      mood: "victory",
      image: "images/gallery-12.jpg",
      description:
        "تستمر الرحلة اليوم بأيدي طلاب المدارس والجامعات لبناء سوريا الحديثة؛ دولة القانون والمؤسسات والعدالة التي تليق بتضحيات الشهداء وآمال الأجيال."
    }
  ];

  const STAGE1_KEY = "tahrer_stage1_chapter_v1";
  let activeIndex = 0;
  try {
    const savedIdx = parseInt(localStorage.getItem(STAGE1_KEY), 10);
    if (!isNaN(savedIdx) && savedIdx >= 0 && savedIdx < chapters.length) {
      activeIndex = savedIdx;
    }
  } catch (e) {}
  let isPlaying = false;
  let tourTimer = null;
  let tourElapsed = 0;
  const TOUR_INTERVAL_MS = 6000;
  const TICK_MS = 100;

  let soundEnabled = true;
  let audioCtx = null;

  const theaterEl = document.getElementById("stageTheater");
  const backdropEl = document.getElementById("theaterBackdrop");
  const stepLabelEl = document.getElementById("theaterStepLabel");
  const contentEl = document.getElementById("theaterContent");
  const filmstripEl = document.getElementById("filmstripGrid");
  const autoTourBtn = document.getElementById("autoTourBtn");
  const autoTourLabel = document.getElementById("autoTourLabel");
  const tourProgressFill = document.getElementById("tourProgressFill");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const pillarButtons = document.querySelectorAll("[data-jump-chapter]");

  function playChime(freq) {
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
      osc.frequency.setValueAtTime(freq || 540, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.17);
    } catch (e) {}
  }

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle("muted", !soundEnabled);
    if (soundEnabled) playChime(660);
  });

  function renderTheater() {
    const item = chapters[activeIndex];
    const isFirst = activeIndex === 0;
    const isLast = activeIndex === chapters.length - 1;

    theaterEl.classList.remove("mood-solemn", "mood-victory");
    theaterEl.classList.add(item.mood === "solemn" ? "mood-solemn" : "mood-victory");

    stepLabelEl.textContent = `الفصل 0${activeIndex + 1} من 0${chapters.length}`;

    backdropEl.innerHTML = `<img src="${item.image}" alt="${item.title}">`;
    const bgImg = backdropEl.querySelector("img");
    if (bgImg) {
      bgImg.addEventListener("error", () => {
        bgImg.style.display = "none";
      });
    }

    contentEl.style.animation = "none";
    void contentEl.offsetWidth;
    contentEl.style.animation = "";

    contentEl.innerHTML = `
      <span class="chapter-day-pill">
        <span>${item.date}</span>
      </span>

      <h2 class="theater-title">${item.title}</h2>
      <blockquote class="theater-quote">${item.quote}</blockquote>
      <p class="theater-desc">${item.description}</p>

      <div class="theater-controls">
        <button id="prevChapterBtn" type="button" class="btn btn-outline" ${isFirst ? "disabled" : ""}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
          <span>الفصل السابق</span>
        </button>

        <button id="nextChapterBtn" type="button" class="btn btn-primary" ${isLast ? "disabled" : ""}>
          <span>الفصل التالي</span>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        ${
          isLast
            ? `<a href="stage-2.html" class="btn btn-cream">
                <span>انتقل إلى المحطة 02: الذاكرة البصرية</span>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </a>`
            : ""
        }
      </div>
    `;

    const prevBtn = document.getElementById("prevChapterBtn");
    const nextBtn = document.getElementById("nextChapterBtn");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (activeIndex > 0) {
          activeIndex -= 1;
          tourElapsed = 0;
          playChime(480);
          render();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (activeIndex < chapters.length - 1) {
          activeIndex += 1;
          tourElapsed = 0;
          playChime(580);
          render();
        }
      });
    }
  }

  function renderFilmstrip() {
    filmstripEl.innerHTML = "";
    chapters.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filmstrip-card" + (idx === activeIndex ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === activeIndex ? "true" : "false");
      btn.innerHTML = `
        <img src="${item.image}" alt="${item.shortTitle}">
        <div class="filmstrip-meta">
          <span class="filmstrip-num">0${idx + 1} | ${item.date.split("—")[0].trim()}</span>
          <span class="filmstrip-title">${item.shortTitle}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        if (activeIndex !== idx) {
          activeIndex = idx;
          tourElapsed = 0;
          playChime(550);
          render();
        }
      });
      filmstripEl.appendChild(btn);
    });
  }

  pillarButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetIdx = parseInt(btn.getAttribute("data-jump-chapter"), 10);
      if (!isNaN(targetIdx) && targetIdx >= 0 && targetIdx < chapters.length) {
        activeIndex = targetIdx;
        tourElapsed = 0;
        playChime(600);
        render();
        theaterEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  function stopAutoTour() {
    isPlaying = false;
    clearInterval(tourTimer);
    tourTimer = null;
    tourElapsed = 0;
    tourProgressFill.style.width = "0%";
    autoTourLabel.textContent = "تشغيل الجولة التلقائية";
  }

  function startAutoTour() {
    isPlaying = true;
    tourElapsed = 0;
    autoTourLabel.textContent = "إيقاف الجولة التلقائية";
    playChime(620);

    tourTimer = setInterval(() => {
      tourElapsed += TICK_MS;
      const pct = Math.min((tourElapsed / TOUR_INTERVAL_MS) * 100, 100);
      tourProgressFill.style.width = pct + "%";

      if (tourElapsed >= TOUR_INTERVAL_MS) {
        tourElapsed = 0;
        activeIndex = (activeIndex + 1) % chapters.length;
        playChime(560);
        render();
      }
    }, TICK_MS);
  }

  autoTourBtn.addEventListener("click", () => {
    if (isPlaying) stopAutoTour();
    else startAutoTour();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      if (activeIndex < chapters.length - 1) {
        activeIndex += 1;
        tourElapsed = 0;
        playChime(580);
        render();
      }
    } else if (e.key === "ArrowRight") {
      if (activeIndex > 0) {
        activeIndex -= 1;
        tourElapsed = 0;
        playChime(480);
        render();
      }
    }
  });

  function render() {
    try { localStorage.setItem(STAGE1_KEY, String(activeIndex)); } catch (e) {}
    renderTheater();
    renderFilmstrip();
  }

  /* ========================================================================
     خريطة سوريا التفاعلية
     ======================================================================== */
  const mapRegions = [
    {
      id: "damascus",
      name: "دمشق",
      date: "٨ كانون الأول ٢٠٢٤",
      x: 112,
      y: 282,
      image: "images/gallery-9.jpg",
      desc: "قلب سوريا النابض؛ احتضنت ساحة الأمويين والجامع الأموي الكبير فجر التحرير واليوم الوطني السوري تحت شعار: استعدناها.. ونبنيها معاً."
    },
    {
      id: "sednaya",
      name: "ريف دمشق وصيدنايا",
      date: "٧ – ٨ كانون الأول ٢٠٢٤",
      x: 125,
      y: 256,
      image: "images/gallery-4.jpg",
      desc: "شهدت ريف دمشق وصيدنايا اللحظة الإنسانية الأعظم بكسر أقفال السجون وخروج المعتقلين إلى الحرية بعد سنواتٍ من الألم."
    },
    {
      id: "daraa",
      name: "درعا",
      date: "مهد الكرامة",
      x: 92,
      y: 324,
      image: "images/gallery-7.jpg",
      desc: "حوران الكرامة التي انطلقت منها شرارة الحرية الأولى عام ٢٠١١، وقدّمت أبناءها وأمهاتها نموذجاً في الصبر والثبات."
    },
    {
      id: "homs",
      name: "حمص",
      date: "٧ كانون الأول ٢٠٢٤",
      x: 138,
      y: 212,
      image: "images/gallery-11.jpg",
      desc: "حمص العديّة؛ عاصمة الثورة وجسر الوسط الذي فتح الطريق مباشرة نحو دمشق وسط فرحة شعبية عارمة."
    },
    {
      id: "hama",
      name: "حماة",
      date: "٥ كانون الأول ٢٠٢٤",
      x: 146,
      y: 170,
      image: "images/timeline-3.jpg",
      desc: "مدينة النواعير على نهر العاصي؛ استقبلت أبناءها بالانضباط وحماية المرافق في يوم الوفاء."
    },
    {
      id: "aleppo",
      name: "حلب الشهباء",
      date: "٢٩ تشرين الثاني ٢٠٢٤",
      x: 158,
      y: 105,
      image: "images/timeline-2.jpg",
      desc: "كبرى مدن الشمال؛ ارتفعت فوق قلعتها التاريخية رايات التحرير وعادت الروح إلى أسواقها القديمة."
    },
    {
      id: "idlib",
      name: "إدلب",
      date: "نقطة الانطلاق",
      x: 112,
      y: 122,
      image: "images/gallery-12.jpg",
      desc: "إدلب الخضراء التي احتضنت المهجّرين لسنوات، وكانت نقطة الانطلاق المنظّم نحو تحرير المدن السورية."
    }
  ];

  let activeRegionIdx = 0;
  const mapPinsLayer = document.getElementById("mapPinsLayer");
  const mapDetailCard = document.getElementById("mapDetailCard");

  function renderSyriaMap() {
    if (!mapPinsLayer || !mapDetailCard) return;
    mapPinsLayer.innerHTML = "";
    const svgNS = "http://www.w3.org/2000/svg";

    mapRegions.forEach((reg, idx) => {
      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("class", "map-pin-group" + (idx === activeRegionIdx ? " active" : ""));
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", reg.name);

      const halo = document.createElementNS(svgNS, "circle");
      halo.setAttribute("class", "map-pin-halo");
      halo.setAttribute("cx", String(reg.x));
      halo.setAttribute("cy", String(reg.y));
      halo.setAttribute("r", idx === activeRegionIdx ? "18" : "11");

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("class", "map-pin-dot");
      dot.setAttribute("cx", String(reg.x));
      dot.setAttribute("cy", String(reg.y));
      dot.setAttribute("r", idx === activeRegionIdx ? "8" : "6");

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("class", "map-pin-label");
      label.setAttribute("x", String(reg.x + 14));
      label.setAttribute("y", String(reg.y + 4));
      label.textContent = reg.name;

      g.appendChild(halo);
      g.appendChild(dot);
      g.appendChild(label);

      g.addEventListener("click", () => {
        activeRegionIdx = idx;
        playChime(580);
        renderSyriaMap();
      });
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activeRegionIdx = idx;
          playChime(580);
          renderSyriaMap();
        }
      });

      mapPinsLayer.appendChild(g);
    });

    const cur = mapRegions[activeRegionIdx];
    mapDetailCard.innerHTML = `
      <div class="map-detail-media">
        <img src="${cur.image}" alt="${cur.name}">
      </div>
      <div class="map-detail-body">
        <span class="gallery-card-tag">${cur.date}</span>
        <h3 class="map-detail-title">${cur.name}</h3>
        <p class="map-detail-desc">${cur.desc}</p>
      </div>
    `;
  }

  /* ========================================================================
     لوحة تحكم المعلم المشرف ووضع العرض المستمر (Kiosk Mode)
     ======================================================================== */
  const KIOSK_KEY = "tahrer_kiosk_mode_v1";
  const SUPERVISOR_PIN = "2024";
  let supervisorUnlocked = false;
  let idleTimer = null;

  const supervisorOpenBtn = document.getElementById("supervisorOpenBtn");
  const supervisorModal = document.getElementById("supervisorModal");
  const supervisorCloseBtn = document.getElementById("supervisorCloseBtn");
  const supervisorBody = document.getElementById("supervisorBody");
  const kioskIdleToast = document.getElementById("kioskIdleToast");

  function isKioskEnabled() {
    try { return localStorage.getItem(KIOSK_KEY) === "1"; } catch (e) { return false; }
  }

  function resetIdleTimer() {
    if (idleTimer) clearTimeout(idleTimer);
    if (!isKioskEnabled()) return;
    idleTimer = setTimeout(() => {
      if (!isPlaying) {
        startAutoTour();
        if (kioskIdleToast) {
          kioskIdleToast.textContent = "وضع العرض المستمر: تم تفعيل الجولة التلقائية.";
          kioskIdleToast.classList.add("show");
          setTimeout(() => kioskIdleToast.classList.remove("show"), 3500);
        }
      }
    }, 60000);
  }

  ["mousemove", "keydown", "click", "touchstart"].forEach((evt) => {
    document.addEventListener(evt, resetIdleTimer, { passive: true });
  });

  function renderSupervisorBody() {
    if (!supervisorUnlocked) {
      supervisorBody.innerHTML = `
        <p style="color: var(--cream-soft); font-size: 0.9rem; margin-bottom: 14px;">
          أدخل رمز المعلم المشرف للوصول إلى إعدادات العرض المستمر وتصدير التقرير اليومي الموحد (الرمز الافتراضي: 2024).
        </p>
        <div class="form-group">
          <input id="supPinInput" type="password" class="form-input" placeholder="أدخل الرمز السري" maxlength="10">
          <div id="supPinErr" class="form-error"></div>
        </div>
        <button id="supUnlockBtn" type="button" class="btn btn-primary" style="width: 100%;">دخول المشرف</button>
      `;
      const unlockBtn = document.getElementById("supUnlockBtn");
      const pinInput = document.getElementById("supPinInput");
      const pinErr = document.getElementById("supPinErr");
      unlockBtn.addEventListener("click", () => {
        if (pinInput.value.trim() === SUPERVISOR_PIN) {
          supervisorUnlocked = true;
          renderSupervisorBody();
        } else {
          pinErr.textContent = "الرمز غير صحيح.";
        }
      });
      return;
    }

    let boardCount = 0;
    let wishCount = 0;
    try {
      const b = JSON.parse(localStorage.getItem("tahrer_quiz_leaderboard_v2") || "[]");
      const w = JSON.parse(localStorage.getItem("tahrer_future_syria_wishes_v3") || "[]");
      boardCount = Array.isArray(b) ? b.length : 0;
      wishCount = Array.isArray(w) ? w.length : 0;
    } catch (e) {}

    const kioskOn = isKioskEnabled();
    supervisorBody.innerHTML = `
      <div class="result-metrics-grid" style="margin-bottom: 18px;">
        <div class="result-metric-box">
          <span class="result-metric-val">${boardCount}</span>
          <span class="result-metric-lbl">متسابقون مسجلون</span>
        </div>
        <div class="result-metric-box">
          <span class="result-metric-val">${wishCount}</span>
          <span class="result-metric-lbl">أمنيات على الجدار</span>
        </div>
        <div class="result-metric-box">
          <span class="result-metric-val">${kioskOn ? "مفعّل" : "متوقف"}</span>
          <span class="result-metric-lbl">العرض المستمر</span>
        </div>
      </div>

      <div style="display: grid; gap: 10px;">
        <button id="supToggleKioskBtn" type="button" class="btn btn-outline">
          <span>${kioskOn ? "إيقاف وضع العرض المستمر (60 ث)" : "تفعيل وضع العرض المستمر (60 ث)"}</span>
        </button>
        <button id="supExportAllBtn" type="button" class="btn btn-primary">
          <span>تصدير التقرير اليومي الموحد (.txt)</span>
        </button>
      </div>
    `;

    document.getElementById("supToggleKioskBtn").addEventListener("click", () => {
      try { localStorage.setItem(KIOSK_KEY, kioskOn ? "0" : "1"); } catch (e) {}
      resetIdleTimer();
      renderSupervisorBody();
    });

    document.getElementById("supExportAllBtn").addEventListener("click", () => {
      let board = [];
      let wishes = [];
      try {
        board = JSON.parse(localStorage.getItem("tahrer_quiz_leaderboard_v2") || "[]");
        wishes = JSON.parse(localStorage.getItem("tahrer_future_syria_wishes_v3") || "[]");
      } catch (e) {}

      const lines = [
        "التقرير اليومي الموحد — معرض رحلة النصر والتحرير (ثانوية الغزلانية)",
        "مدير المدرسة: الأستاذ نادر عيد | الأستاذ المشرف: الأستاذ إسماعيل فرح",
        "================================================================",
        "",
        `[1] نتائج تحدّي المعرفة (${board.length} مشاركين):`
      ];
      board.forEach((b, i) => {
        lines.push(`  ${i + 1}. ${b.name} — ${b.correct}/${b.total} (${b.points} نقطة) — ${b.title}`);
      });
      lines.push("", `[2] رسائل جدار سوريا المستقبل (${wishes.length} رسالة):`);
      wishes.forEach((w, i) => {
        lines.push(`  ${i + 1}. ${w.author} (${w.role}): "${w.message}"`);
      });

      const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "التقرير-اليومي-الموحد-للمعرض.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  if (supervisorOpenBtn && supervisorModal && supervisorCloseBtn) {
    supervisorOpenBtn.addEventListener("click", () => {
      renderSupervisorBody();
      supervisorModal.classList.add("open");
    });
    supervisorCloseBtn.addEventListener("click", () => supervisorModal.classList.remove("open"));
    supervisorModal.addEventListener("click", (e) => {
      if (e.target === supervisorModal) supervisorModal.classList.remove("open");
    });
  }

  render();
  renderSyriaMap();
  resetIdleTimer();
})();
