/* ==========================================================================
   المزامنة السحابية — Firebase Firestore
   - تُحمّل تلقائياً عند وجود إعدادات Firebase.
   - تبقى النسخة المحلية (localStorage) تعمل كاحتياط عند انقطاع الإنترنت.
   ========================================================================== */
(function () {
  "use strict";

  const config = window.TAHRER_FIREBASE_CONFIG;
  if (!config || !config.projectId) return;

  const SDK = "https://www.gstatic.com/firebasejs/10.12.5/";
  const WISHES_COLLECTION = "tahrer_wishes";
  const SCORES_COLLECTION = "tahrer_scores";

  const WISH_KEY = "tahrer_future_syria_wishes_v3";
  const WISH_BACKUP_KEY = "tahrer_future_syria_wishes_backup_v3";
  const BOARD_KEY = "tahrer_quiz_leaderboard_v2";
  const BOARD_BACKUP_KEY = "tahrer_quiz_leaderboard_backup_v2";

  const PENDING_WISHES_KEY = "tahrer_cloud_pending_wishes_v1";
  const PENDING_SCORES_KEY = "tahrer_cloud_pending_scores_v1";
  const MIGRATION_KEY = "tahrer_cloud_migrated_wishes_v1";
  const MIGRATION_SCORES_KEY = "tahrer_cloud_migrated_scores_v1";

  const state = {
    ready: false,
    db: null,
    status: "connecting",
    wishCache: null,
    scoreCache: null,
    wishListeners: new Set(),
    scoreListeners: new Set(),
    flushing: false
  };

  /* ---------- أدوات مساعدة ---------- */

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = function () { reject(new Error("تعذّر تحميل " + src)); };
      document.head.appendChild(script);
    });
  }

  function notify(name, detail) {
    try {
      document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
    } catch (e) {}
  }

  function setStatus(status) {
    state.status = status;
    notify("tahrer-cloud-status", { status: status });
  }

  function writeJson(key, backupKey, value) {
    try {
      const json = JSON.stringify(value);
      localStorage.setItem(key, json);
      if (backupKey) localStorage.setItem(backupKey, json);
    } catch (e) {}
  }

  function readPending(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writePending(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
  }

  function randomId(prefix) {
    return prefix + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  function wishPayload(wish) {
    return {
      author: String(wish.author || "").slice(0, 60),
      role: wish.role || "طالب",
      message: String(wish.message || "").slice(0, 180),
      timestamp: String(wish.timestamp || "").slice(0, 40) || "الآن",
      likes: typeof wish.likes === "number" ? wish.likes : 0,
      createdAt: new Date()
    };
  }

  function scorePayload(entry) {
    return {
      name: String(entry.name || "").slice(0, 60),
      correct: Number(entry.correct) || 0,
      total: Number(entry.total) || 0,
      points: Number(entry.points) || 0,
      title: String(entry.title || "").slice(0, 120),
      date: Number(entry.date) || Date.now(),
      createdAt: new Date()
    };
  }

  /* ---------- إرسال الرسائل والنتائج ---------- */

  function saveWish(wish) {
    if (!state.db) return Promise.resolve(false);
    return state.db.collection(WISHES_COLLECTION).doc(wish.id).set(wishPayload(wish))
      .then(function () { return true; })
      .catch(function (err) {
        console.warn("[cloud] تعذّر حفظ الرسالة:", err && err.message);
        setStatus("error");
        return false;
      });
  }

  function saveScore(entry) {
    if (!state.db) return Promise.resolve(false);
    return state.db.collection(SCORES_COLLECTION).doc(entry.id).set(scorePayload(entry))
      .then(function () { return true; })
      .catch(function (err) {
        console.warn("[cloud] تعذّر حفظ النتيجة:", err && err.message);
        setStatus("error");
        return false;
      });
  }

  function queueWish(wish) {
    const list = readPending(PENDING_WISHES_KEY);
    if (!list.some(function (item) { return item.id === wish.id; })) {
      list.push(wish);
      writePending(PENDING_WISHES_KEY, list);
    }
  }

  function queueScore(entry) {
    const list = readPending(PENDING_SCORES_KEY);
    if (!list.some(function (item) { return item.id === entry.id; })) {
      list.push(entry);
      writePending(PENDING_SCORES_KEY, list);
    }
  }

  function flushPending() {
    if (!state.ready || state.flushing) return;
    state.flushing = true;

    const wishes = readPending(PENDING_WISHES_KEY);
    const scores = readPending(PENDING_SCORES_KEY);

    const wishJobs = wishes.map(function (wish) {
      return saveWish(wish).then(function (ok) {
        if (ok) {
          const left = readPending(PENDING_WISHES_KEY).filter(function (item) { return item.id !== wish.id; });
          writePending(PENDING_WISHES_KEY, left);
        }
      });
    });

    const scoreJobs = scores.map(function (entry) {
      return saveScore(entry).then(function (ok) {
        if (ok) {
          const left = readPending(PENDING_SCORES_KEY).filter(function (item) { return item.id !== entry.id; });
          writePending(PENDING_SCORES_KEY, left);
        }
      });
    });

    Promise.all(wishJobs.concat(scoreJobs)).catch(function () {}).then(function () {
      state.flushing = false;
    });
  }

  /* ---------- الاستماع المباشر ---------- */

  function emitWishes(list) {
    state.wishCache = list;
    if (list.length) writeJson(WISH_KEY, WISH_BACKUP_KEY, list);
    state.wishListeners.forEach(function (fn) {
      try { fn(list); } catch (e) {}
    });
    notify("tahrer-cloud-cache-updated", { wishes: list });
  }

  function emitScores(list) {
    state.scoreCache = list;
    if (list.length) writeJson(BOARD_KEY, BOARD_BACKUP_KEY, list);
    state.scoreListeners.forEach(function (fn) {
      try { fn(list); } catch (e) {}
    });
    notify("tahrer-cloud-cache-updated", { scores: list });
  }

  function startWishListener() {
    state.db.collection(WISHES_COLLECTION).orderBy("createdAt", "desc").limit(600)
      .onSnapshot(function (snapshot) {
        const list = snapshot.docs.map(function (doc) {
          const data = doc.data() || {};
          return {
            id: doc.id,
            author: data.author || "",
            role: data.role || "طالب",
            message: data.message || "",
            timestamp: data.timestamp || "",
            likes: typeof data.likes === "number" ? data.likes : 0
          };
        });
        emitWishes(list);
        setStatus("ready");
        flushPending();
      }, function (err) {
        console.warn("[cloud] تعذّر تحديث الرسائل:", err && err.message);
        setStatus("offline");
      });
  }

  function startScoreListener() {
    state.db.collection(SCORES_COLLECTION).orderBy("points", "desc").limit(600)
      .onSnapshot(function (snapshot) {
        const list = snapshot.docs.map(function (doc) {
          const data = doc.data() || {};
          return {
            id: doc.id,
            name: data.name || "",
            correct: Number(data.correct) || 0,
            total: Number(data.total) || 0,
            points: Number(data.points) || 0,
            title: data.title || "",
            date: Number(data.date) || 0
          };
        });
        list.sort(function (a, b) {
          return b.points - a.points || b.correct - a.correct || b.date - a.date;
        });
        emitScores(list);
        setStatus("ready");
      }, function (err) {
        console.warn("[cloud] تعذّر تحديث النتائج:", err && err.message);
        setStatus("offline");
      });
  }

  /* ---------- الواجهة العامة ---------- */

  const api = {
    get ready() { return state.ready; },
    get status() { return state.status; },

    onWishes: function (fn) {
      if (typeof fn !== "function") return function () {};
      state.wishListeners.add(fn);
      if (state.wishCache) {
        try { fn(state.wishCache); } catch (e) {}
      }
      return function () { state.wishListeners.delete(fn); };
    },

    onScores: function (fn) {
      if (typeof fn !== "function") return function () {};
      state.scoreListeners.add(fn);
      if (state.scoreCache) {
        try { fn(state.scoreCache); } catch (e) {}
      }
      return function () { state.scoreListeners.delete(fn); };
    },

    addWish: function (wish) {
      if (!wish || !wish.id) return Promise.resolve(false);
      if (!state.ready) {
        queueWish(wish);
        return Promise.resolve(false);
      }
      return saveWish(wish).then(function (ok) {
        if (!ok) queueWish(wish);
        return ok;
      });
    },

    likeWish: function (wish) {
      if (!wish || !wish.id || !state.ready) return Promise.resolve(false);
      const ref = state.db.collection(WISHES_COLLECTION).doc(wish.id);
      return ref.update({ likes: firebase.firestore.FieldValue.increment(1) })
        .then(function () { return true; })
        .catch(function (err) {
          const notFound = err && (err.code === "not-found" || /not.?found/i.test(err.message || ""));
          if (notFound) {
            return ref.set(wishPayload(Object.assign({}, wish, { likes: (wish.likes || 0) + 1 })))
              .then(function () { return true; })
              .catch(function () { return false; });
          }
          setStatus("error");
          return false;
        });
    },

    addScore: function (entry) {
      if (!entry) return Promise.resolve(false);
      const payload = Object.assign({}, entry);
      payload.id = payload.id || randomId("score-");
      if (!state.ready) {
        queueScore(payload);
        return Promise.resolve(false);
      }
      return saveScore(payload).then(function (ok) {
        if (!ok) queueScore(payload);
        return ok;
      });
    },

    seedWishes: function (seeds) {
      if (!state.ready || !Array.isArray(seeds) || seeds.length === 0) return Promise.resolve();
      return state.db.collection(WISHES_COLLECTION).limit(1).get()
        .then(function (snapshot) {
          if (!snapshot.empty) return;
          const batch = state.db.batch();
          seeds.forEach(function (seed) {
            batch.set(state.db.collection(WISHES_COLLECTION).doc(seed.id), {
              author: seed.author,
              role: seed.role,
              message: seed.message,
              timestamp: seed.timestamp || "افتتاح المعرض",
              likes: seed.likes || 0,
              createdAt: new Date("2026-12-05T06:00:00Z")
            });
          });
          return batch.commit();
        })
        .catch(function (err) {
          console.warn("[cloud] تعذّر تهيئة الرسائل الافتتاحية:", err && err.message);
        });
    },

    migrateWishes: function (localList, seedIds) {
      if (!state.ready || !Array.isArray(localList)) return Promise.resolve();
      try { if (localStorage.getItem(MIGRATION_KEY) === "1") return Promise.resolve(); } catch (e) {}

      const seeds = Array.isArray(seedIds) ? seedIds : [];
      const cloudIds = new Set((state.wishCache || []).map(function (w) { return w.id; }));
      const candidates = localList.filter(function (wish) {
        return wish && wish.id && seeds.indexOf(wish.id) === -1 && !cloudIds.has(wish.id);
      });

      if (candidates.length === 0) {
        try { localStorage.setItem(MIGRATION_KEY, "1"); } catch (e) {}
        return Promise.resolve();
      }

      return Promise.all(candidates.map(saveWish)).then(function (results) {
        if (results.every(Boolean)) {
          try { localStorage.setItem(MIGRATION_KEY, "1"); } catch (e) {}
        }
      });
    },

    migrateScores: function (localList) {
      if (!state.ready || !Array.isArray(localList)) return Promise.resolve();
      try { if (localStorage.getItem(MIGRATION_SCORES_KEY) === "1") return Promise.resolve(); } catch (e) {}

      const cloudIds = new Set((state.scoreCache || []).map(function (s) { return s.id; }));
      const candidates = localList
        .filter(function (entry, index) {
          if (!entry) return false;
          if (!entry.id) {
            entry.id = "score-local-" + (Number(entry.date) || 0) + "-" + index;
          }
          return !cloudIds.has(entry.id);
        });

      if (candidates.length === 0) {
        try { localStorage.setItem(MIGRATION_SCORES_KEY, "1"); } catch (e) {}
        return Promise.resolve();
      }

      return Promise.all(candidates.map(saveScore)).then(function (results) {
        if (results.every(Boolean)) {
          try { localStorage.setItem(MIGRATION_SCORES_KEY, "1"); } catch (e) {}
        }
      });
    }
  };

  window.TahrerCloud = api;

  /* ---------- التهيئة ---------- */

  function init() {
    if (!window.firebase) {
      setStatus("offline");
      return;
    }

    try {
      if (!window.firebase.apps.length) window.firebase.initializeApp(config);
      state.db = window.firebase.firestore();
    } catch (err) {
      console.warn("[cloud] تعذّرت تهيئة Firebase:", err && err.message);
      setStatus("error");
      return;
    }

    state.ready = true;
    setStatus("ready");
    notify("tahrer-cloud-ready", { provider: "firestore" });
    startWishListener();
    startScoreListener();
    flushPending();

    if (typeof window.addEventListener === "function") {
      window.addEventListener("online", flushPending);
    }
  }

  loadScript(SDK + "firebase-app-compat.js")
    .then(function () { return loadScript(SDK + "firebase-firestore-compat.js"); })
    .then(init)
    .catch(function (err) {
      console.warn("[cloud] تعذّر تحميل Firebase:", err && err.message);
      setStatus("offline");
    });
})();
