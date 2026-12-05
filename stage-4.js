/* ==========================================================================
   المحطة 04: جدار سوريا المستقبل — الحفظ المزدوج المقاوم للانقطاع + مسودة حية
   ========================================================================== */

(function () {
  const STORAGE_KEY = "tahrer_future_syria_wishes_v3";
  const BACKUP_KEY = "tahrer_future_syria_wishes_backup_v3";
  const DRAFT_KEY = "tahrer_wish_draft_v1";
  const IDB_NAME = "TahrerExhibitionDB";
  const IDB_STORE = "kvStore";
  const MAX_CHARS = 180;

  const inspirationPhrases = [
    "استعدناها.. ونبنيها معاً بالعلم والعمل",
    "الرحمة لشهدائنا والصبر لأمهاتهم",
    "الحرية للمعتقلين وعودة كل غائب",
    "معاً نبني دولة القانون والمؤسسات"
  ];

  const wallRoles = ["الكل", "طالب", "معلم", "ضيف"];

  const defaultWishes = [
    {
      id: "seed-1",
      author: "الأستاذ إسماعيل فرح",
      role: "معلم",
      message: "الرحمة لشهداء سوريا الأبرار والصبر لأمهاتهم، ونتمنى لسوريا مستقبلاً يزدهر بالعلم والمعرفة تحت شعار: استعدناها.. ونبنيها معاً.",
      timestamp: "افتتاح المعرض",
      likes: 7
    },
    {
      id: "seed-2",
      author: "طلاب قاعة المعلوماتية",
      role: "طالب",
      message: "سوريا الغد وطنٌ يجمعنا بالمحبة والعمل، وسنحمي منجزاته بالتفوق والاجتهاد وفاءً لتضحيات أهلنا والمعتقلين.",
      timestamp: "افتتاح المعرض",
      likes: 6
    },
    {
      id: "seed-3",
      author: "الأستاذ نادر عيد — إدارة المدرسة",
      role: "معلم",
      message: "كل التقدير لأبنائنا الطلبة على هذا المعرض التفاعلي المشرّف، ودمتم فخراً لثانوية الغزلانية ولوطنكم.",
      timestamp: "افتتاح المعرض",
      likes: 5
    },
    {
      id: "seed-4",
      author: "أولياء الأمور والضيوف",
      role: "ضيف",
      message: "بارك الله في جهودكم، وحفظ الله سوريا وأبناءها، وجعل مستقبلها مليئاً بالأمن والعدل والازدهار.",
      timestamp: "افتتاح المعرض",
      likes: 4
    }
  ];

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

  let activeRoleFilter = "الكل";
  let soundEnabled = true;
  let audioCtx = null;

  const wishForm = document.getElementById("wishForm");
  const authorInput = document.getElementById("wishAuthorInput");
  const messageInput = document.getElementById("wishMessageInput");
  const charCounter = document.getElementById("charCounter");
  const wishError = document.getElementById("wishError");
  const wishGrid = document.getElementById("wishGrid");
  const statTotal = document.getElementById("statTotal");
  const statStudents = document.getElementById("statStudents");
  const statLikes = document.getElementById("statLikes");
  const exportTxtBtn = document.getElementById("exportTxtBtn");
  const exportJsonBtn = document.getElementById("exportJsonBtn");
  const importJsonInput = document.getElementById("importJsonInput");
  const autoSaveBadge = document.getElementById("autoSaveBadge");
  const inspirationChipsEl = document.getElementById("inspirationChips");
  const wallFilterRow = document.getElementById("wallFilterRow");
  const soundToggleBtn = document.getElementById("soundToggleBtn");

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
      osc.frequency.setValueAtTime(freq || 560, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
  }

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle("muted", !soundEnabled);
    if (soundEnabled) playChime(640);
  });

  function showSaveStatus(label) {
    if (!autoSaveBadge) return;
    autoSaveBadge.textContent = label || "تم الحفظ التلقائي";
  }

  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(BACKUP_KEY);
      if (!raw) {
        saveWishes(defaultWishes);
        return defaultWishes.slice();
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaultWishes.slice();
    } catch (err) {
      return defaultWishes.slice();
    }
  }

  function saveWishes(list) {
    const json = JSON.stringify(list);
    try {
      localStorage.setItem(STORAGE_KEY, json);
      localStorage.setItem(BACKUP_KEY, json);
    } catch (err) {}
    idbSet(STORAGE_KEY, list);
    showSaveStatus("تم الحفظ تلقائياً");
  }

  function saveDraft() {
    const roleRadio = document.querySelector('input[name="visitorRole"]:checked');
    const draft = {
      author: authorInput.value,
      message: messageInput.value,
      role: roleRadio ? roleRadio.value : "طالب"
    };
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (e) {}
    idbSet(DRAFT_KEY, draft);
    showSaveStatus("حفظ المسودة تلقائياً...");
  }

  function restoreDraft() {
    let draft = null;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) draft = JSON.parse(raw);
    } catch (e) {}
    if (draft) applyDraft(draft);
    else {
      idbGet(DRAFT_KEY, (idbDraft) => {
        if (idbDraft) applyDraft(idbDraft);
      });
    }
  }

  function applyDraft(draft) {
    if (draft.author) authorInput.value = draft.author;
    if (draft.message) messageInput.value = draft.message;
    if (draft.role) {
      const radio = document.querySelector(`input[name="visitorRole"][value="${draft.role}"]`);
      if (radio) radio.checked = true;
    }
    updateCharCounter();
  }

  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
    idbSet(DRAFT_KEY, null);
  }

  let wishes = loadWishes();

  /* إذا فقد المتصفح localStorage نستعيد من IndexedDB */
  idbGet(STORAGE_KEY, (idbWishes) => {
    if (Array.isArray(idbWishes) && idbWishes.length > wishes.length) {
      wishes = idbWishes;
      saveWishes(wishes);
      renderWall(null);
    }
  });

  /* ---------- المزامنة السحابية: الرسائل تظهر عند جميع الزوار ---------- */
  let cloudActive = false;
  const pendingLocalWishes = [];

  function applyCloudWishes(list) {
    if (!Array.isArray(list)) return;
    if (list.length === 0 && wishes.length > 0) return;
    const cloudIds = new Set(list.map((item) => item.id));
    for (let i = pendingLocalWishes.length - 1; i >= 0; i -= 1) {
      if (cloudIds.has(pendingLocalWishes[i].id)) pendingLocalWishes.splice(i, 1);
    }
    wishes = pendingLocalWishes.concat(list);
    renderWall(null);
    updateStats();
    showSaveStatus("مزامنة سحابية مباشرة — تظهر للجميع");
  }

  function connectCloud() {
    const cloud = window.TahrerCloud;
    if (!cloud || !cloud.ready || cloudActive) return;
    cloudActive = true;

    const localWishes = loadWishes();
    cloud.seedWishes(defaultWishes);
    cloud.onWishes(applyCloudWishes);
    cloud.migrateWishes(localWishes, defaultWishes.map((wish) => wish.id));

    if (importJsonInput) {
      const importLabel = importJsonInput.closest("label");
      if (importLabel) importLabel.style.display = "none";
      importJsonInput.disabled = true;
    }
    if (autoSaveBadge) autoSaveBadge.textContent = "مزامنة سحابية مباشرة";
  }

  document.addEventListener("tahrer-cloud-ready", connectCloud);
  document.addEventListener("tahrer-cloud-status", (event) => {
    if (!autoSaveBadge) return;
    const status = event.detail && event.detail.status;
    if (status === "ready") autoSaveBadge.textContent = "مزامنة سحابية مباشرة";
    else if (status === "error") autoSaveBadge.textContent = "تعذّر الحفظ السحابي — تم الحفظ محلياً";
    else if (status === "offline") autoSaveBadge.textContent = "غير متصل — حفظ محلي مؤقت";
  });
  if (window.TahrerCloud && window.TahrerCloud.ready) connectCloud();

  function updateStats() {
    statTotal.textContent = String(wishes.length);
    statStudents.textContent = String(wishes.filter((w) => w.role === "طالب").length);
    statLikes.textContent = String(wishes.reduce((sum, w) => sum + (w.likes || 0), 0));
  }

  function formatCurrentTimestamp() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    return `${day}/${month}/${year} — ${hours}:${minutes}`;
  }

  function renderInspirationChips() {
    inspirationChipsEl.innerHTML = "";
    inspirationPhrases.forEach((phrase) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "inspiration-chip";
      btn.textContent = phrase;
      btn.addEventListener("click", () => {
        messageInput.value = phrase;
        updateCharCounter();
        saveDraft();
        messageInput.focus();
        playChime(540);
      });
      inspirationChipsEl.appendChild(btn);
    });
  }

  function renderWallFilters() {
    wallFilterRow.innerHTML = "";
    wallRoles.forEach((role) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tab" + (role === activeRoleFilter ? " active" : "");
      btn.style.padding = "6px 14px";
      btn.style.fontSize = "0.84rem";
      btn.textContent = role;
      btn.addEventListener("click", () => {
        activeRoleFilter = role;
        playChime(520);
        renderWallFilters();
        renderWall(null);
      });
      wallFilterRow.appendChild(btn);
    });
  }

  function createWishCard(wish, isNew) {
    const card = document.createElement("article");
    let roleClass = "role-student";
    if (wish.role === "معلم") roleClass = "role-teacher";
    else if (wish.role === "ضيف") roleClass = "role-guest";

    card.className = "official-card wish-card " + roleClass + (isNew ? " new-entry" : "");

    const top = document.createElement("div");
    top.className = "wish-card-top";

    const authorEl = document.createElement("span");
    authorEl.className = "wish-author";
    authorEl.textContent = wish.author;

    const roleEl = document.createElement("span");
    roleEl.className = "wish-role";
    roleEl.textContent = wish.role;

    top.appendChild(authorEl);
    top.appendChild(roleEl);

    const textEl = document.createElement("p");
    textEl.className = "wish-text";
    textEl.textContent = wish.message;

    const footer = document.createElement("div");
    footer.className = "wish-footer";

    const timeEl = document.createElement("span");
    timeEl.className = "wish-time";
    timeEl.textContent = wish.timestamp;

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = "wish-like-btn";
    likeBtn.setAttribute("aria-label", "تأييد الرسالة");
    likeBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
      <span>${wish.likes || 0}</span>
    `;
    likeBtn.addEventListener("click", () => {
      wish.likes = (wish.likes || 0) + 1;
      saveWishes(wishes);
      if (window.TahrerCloud && window.TahrerCloud.ready) {
        window.TahrerCloud.likeWish(wish);
      }
      likeBtn.classList.add("liked");
      const countSpan = likeBtn.querySelector("span");
      if (countSpan) countSpan.textContent = String(wish.likes);
      updateStats();
      playChime(680);
    });

    footer.appendChild(timeEl);
    footer.appendChild(likeBtn);

    card.appendChild(top);
    card.appendChild(textEl);
    card.appendChild(footer);

    return card;
  }

  function renderWall(newestId) {
    wishGrid.innerHTML = "";
    const filtered =
      activeRoleFilter === "الكل"
        ? wishes
        : wishes.filter((w) => w.role === activeRoleFilter);

    filtered.forEach((wish) => {
      const card = createWishCard(wish, wish.id === newestId);
      wishGrid.appendChild(card);
    });

    updateStats();
  }

  function updateCharCounter() {
    const len = messageInput.value.length;
    charCounter.textContent = `${len} / ${MAX_CHARS}`;
    if (len >= 150) charCounter.classList.add("near-limit");
    else charCounter.classList.remove("near-limit");
  }

  authorInput.addEventListener("input", saveDraft);
  messageInput.addEventListener("input", () => {
    updateCharCounter();
    saveDraft();
  });
  document.querySelectorAll('input[name="visitorRole"]').forEach((r) => {
    r.addEventListener("change", saveDraft);
  });

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const author = authorInput.value.trim();
    const message = messageInput.value.trim();
    const roleRadio = document.querySelector('input[name="visitorRole"]:checked');
    const role = roleRadio ? roleRadio.value : "طالب";

    if (author.length < 2) {
      wishError.textContent = "يرجى كتابة الاسم أولاً.";
      authorInput.focus();
      return;
    }

    if (message.length < 4) {
      wishError.textContent = "يرجى كتابة أمنية واضحة قبل التثبيت.";
      messageInput.focus();
      return;
    }

    wishError.textContent = "";

    const newWish = {
      id: "wish-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
      author: author,
      role: role,
      message: message.slice(0, MAX_CHARS),
      timestamp: formatCurrentTimestamp(),
      likes: 0
    };

    pendingLocalWishes.push(newWish);
    wishes.unshift(newWish);
    saveWishes(wishes);
    if (window.TahrerCloud && window.TahrerCloud.ready) {
      window.TahrerCloud.addWish(newWish);
    }
    clearDraft();
    activeRoleFilter = "الكل";
    renderWallFilters();
    renderWall(newWish.id);
    playChime(640);

    wishForm.reset();
    document.getElementById("roleStudent").checked = true;
    updateCharCounter();
    authorInput.focus();
  });

  exportTxtBtn.addEventListener("click", () => {
    const lines = [
      "معرض رحلة النصر والتحرير — جدار سوريا المستقبل (استعدناها.. ونبنيها معاً)",
      "المدرسة: ثانوية الغزلانية | مدير المدرسة: الأستاذ نادر عيد | الأستاذ المشرف: الأستاذ إسماعيل فرح",
      "تنفيذ: طلاب قاعة المعلوماتية — معرض يوم النصر والتحرير",
      "================================================================",
      ""
    ];

    wishes.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item.author} (${item.role}) — [${item.timestamp}] (تأييد: ${item.likes || 0})`);
      lines.push(`   "${item.message}"`);
      lines.push("");
    });

    const content = "\uFEFF" + lines.join("\r\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "جدار-سوريا-المستقبل.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    playChime(700);
  });

  exportJsonBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(wishes, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "نسخة-جدار-سوريا-المستقبل.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    playChime(700);
  });

  importJsonInput.addEventListener("change", (e) => {
    if (cloudActive) return;
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          wishes = parsed;
          saveWishes(wishes);
          renderWall(null);
          showSaveStatus("تمت استعادة النسخة بنجاح");
        }
      } catch (err) {}
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  });

  window.addEventListener("beforeunload", () => {
    saveWishes(wishes);
    saveDraft();
  });
  window.addEventListener("pagehide", () => {
    saveWishes(wishes);
    saveDraft();
  });

  renderInspirationChips();
  renderWallFilters();
  restoreDraft();
  updateCharCounter();
  renderWall(null);
})();
