/* ==========================================================================
   المحطة 02: منصة العرض ثلاثية الأبعاد + المعرض التحريري (14 لقطة)
   ========================================================================== */

(function () {
  const categories = ["الكل", "احتفالات النصر", "المعتقلون والشهداء", "دمشق", "حلب وحماة"];

  const photos = [
    {
      id: 1,
      title: "احتفال السوريين بالنصر في رحاب الجامع الأموي بدمشق",
      category: "احتفالات النصر",
      location: "دمشق — الجامع الأموي",
      date: "٨ – ١٤ كانون الأول ٢٠٢٤",
      image: "images/gallery-9.jpg",
      story:
        "تجمع آلاف السوريين في رحاب الجامع الأموي بدمشق رافعين علم الاستقلال ذي النجمات الثلاث، في مشهد تاريخي مهيب امتزجت فيه صيحات النصر بدموع الفرح والدعاء للشهداء."
    },
    {
      id: 2,
      title: "جيل البناء: طلاب سوريا يرفعون العلم ويزرعون الأمل",
      category: "احتفالات النصر",
      location: "ساحات المدارس — سوريا",
      date: "اليوم الوطني السوري",
      image: "images/gallery-12.jpg",
      story:
        "يجسّد طلاب سوريا وشبابها شعار «استعدناها.. ونبنيها معاً» عبر العمل التطوعي وغرس أشجار الزيتون وصون المدارس، إيماناً بأن العلم والعمل هما طريق النهضة."
    },
    {
      id: 3,
      title: "يوم الوفاء: أمهات الشهداء وأطفال سوريا",
      category: "المعتقلون والشهداء",
      location: "ذاكرة التضحية السورية",
      date: "٥ كانون الأول — يوم الوفاء",
      image: "images/gallery-7.jpg",
      story:
        "تحية وفاء وإجلال لأمهات الشهداء اللواتي صبرن على الفقد والتهجير، وحفظن في قلوبهن ذكرى أبنائهن حتى بزوغ فجر الحرية."
    },
    {
      id: 4,
      title: "ساعات البحث والرجاء: عائلات المعتقلين داخل سجن صيدنايا",
      category: "المعتقلون والشهداء",
      location: "ريف دمشق — سجن صيدنايا",
      date: "٧ – ٨ كانون الأول ٢٠٢٤",
      image: "images/gallery-4.jpg",
      story:
        "لحظات إنسانية صادقة داخل أروقة سجن صيدنايا بعد كسر أقفاله، حيث اجتمعت العائلات والأمهات للبحث عن المفقودين ومعانقة المفرج عنهم."
    },
    {
      id: 5,
      title: "رايات الحرية ترفرف في احتفالات أبناء سوريا",
      category: "احتفالات النصر",
      location: "مسيرات التحرير الشعبية",
      date: "٨ كانون الأول ٢٠٢٤",
      image: "images/gallery-11.jpg",
      story:
        "خرج أبناء سوريا في الداخل والشتات رافعين علم الاستقلال عالياً احتفاءً بعودة الوطن وتوحّد السوريين تحت راية واحدة."
    },
    {
      id: 6,
      title: "أسوار سجن صيدنايا يوم التحرير: نهاية حقبة القهر",
      category: "المعتقلون والشهداء",
      location: "ريف دمشق — صيدنايا",
      date: "٨ كانون الأول ٢٠٢٤",
      image: "images/timeline-4.jpg",
      story:
        "المبنى الذي ظلّ لعقود رمزاً للألم والاعتقال تحوّل في صباح التحرير إلى شاهدٍ حيٍ على انكسار القيد وبداية العدالة."
    },
    {
      id: 7,
      title: "صحن الجامع الأموي الكبير: قلب دمشق النابض",
      category: "دمشق",
      location: "دمشق القديمة — الجامع الأموي",
      date: "٨ كانون الأول ٢٠٢٤",
      image: "images/gallery-10.jpg",
      story:
        "من أقدم معالم دمشق وأعرقها، احتضن الجامع الأموي صلاة الشكر واللقاء الجامع لأبناء المحافظات السورية كافة."
    },
    {
      id: 8,
      title: "نواعير حماة على نهر العاصي تشهد فرحة التحرير",
      category: "حلب وحماة",
      location: "حماة — نهر العاصي",
      date: "٥ كانون الأول ٢٠٢٤",
      image: "images/gallery-8.jpg",
      story:
        "دارت نواعير حماة على وقع هتافات الفرح والانضباط الشعبي، لتكون محطة رئيسية في مسار التحرير نحو الوسط والعاصمة."
    },
    {
      id: 9,
      title: "قلعة حلب الشامخة تستقبل أبناءها العائدين",
      category: "حلب وحماة",
      location: "حلب — القلعة التاريخية",
      date: "٢٩ تشرين الثاني ٢٠٢٤",
      image: "images/gallery-2.jpg",
      story:
        "فوق أسوار قلعة حلب العريقة ارتفعت رايات التحرير، لتعود الشهباء إلى أهلها وتنفض غبار سنوات الحرب والحصار."
    },
    {
      id: 10,
      title: "إطلالة على دمشق: عاصمة الياسمين والحرية",
      category: "دمشق",
      location: "دمشق — جبل قاسيون",
      date: "٨ كانون الأول ٢٠٢٤",
      image: "images/gallery-1.jpg",
      story:
        "من سفح قاسيون تطل دمشق على مستقبلها الجديد، مستعيدةً مكانتها الحضارية والتاريخية بين مدن العالم."
    },
    {
      id: 11,
      title: "بوابة قلعة حلب: حكاية مدينة لا تنكسر",
      category: "حلب وحماة",
      location: "حلب — المدخل الأثري",
      date: "٣٠ تشرين الثاني ٢٠٢٤",
      image: "images/gallery-3.jpg",
      story:
        "تروي حجارة حلب العريقة صمود أهلها وتضحيات شبابها الذين قدّموا أرواحهم من أجل كرامة المدينة."
    },
    {
      id: 12,
      title: "عودة الحياة والنشاط إلى أسواق دمشق العريقة",
      category: "دمشق",
      location: "دمشق — الأسواق التراثية",
      date: "١٠ كانون الأول ٢٠٢٤",
      image: "images/gallery-5.jpg",
      story:
        "مع بزوغ فجر الحرية، عادت الحركة والأمل إلى الأسواق الدمشقية بروح التضامن والعمل لإعادة إعمار البلاد."
    },
    {
      id: 13,
      title: "أحياء حلب القديمة تلتقط أنفاس الحرية والبناء",
      category: "حلب وحماة",
      location: "حلب — المدينة القديمة",
      date: "١ كانون الأول ٢٠٢٤",
      image: "images/gallery-6.jpg",
      story:
        "عاد الأهالي إلى أزقة حلب التراثية حاملين ذكريات الشهداء وعزيمة إعادة الحياة إلى كل حجر ودار."
    },
    {
      id: 14,
      title: "ساحة الأمويين في دمشق: مركز الاحتفال الوطني",
      category: "دمشق",
      location: "دمشق — ساحة الأمويين",
      date: "٨ كانون الأول ٢٠٢٤",
      image: "images/timeline-1.jpg",
      story:
        "الساحة التي شهدت توافد السوريين في صباح التحرير لرفع علمهم الواحد والاحتفاء ببداية عهد القانون والكرامة."
    }
  ];

  const STAGE2_KEY = "tahrer_stage2_state_v1";
  let activeCategory = "الكل";
  let filteredPhotos = photos.slice();
  let coverflowIndex = 0;
  try {
    const savedRaw = localStorage.getItem(STAGE2_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved && categories.includes(saved.activeCategory)) {
        activeCategory = saved.activeCategory;
        filteredPhotos = activeCategory === "الكل" ? photos.slice() : photos.filter((p) => p.category === activeCategory);
      }
      if (saved && typeof saved.coverflowIndex === "number" && saved.coverflowIndex >= 0 && saved.coverflowIndex < filteredPhotos.length) {
        coverflowIndex = saved.coverflowIndex;
      }
    }
  } catch (e) {}
  let currentModalIndex = 0;
  let slideshowTimer = null;
  let isZoomed = false;
  let soundEnabled = true;
  let audioCtx = null;

  const cfSlidesEl = document.getElementById("coverflowSlides");
  const cfCaptionEl = document.getElementById("coverflowCaption");
  const cfPrevBtn = document.getElementById("cfPrevBtn");
  const cfNextBtn = document.getElementById("cfNextBtn");

  const filterBar = document.getElementById("filterBar");
  const galleryGrid = document.getElementById("galleryGrid");
  const soundToggleBtn = document.getElementById("soundToggleBtn");

  const modal = document.getElementById("lightboxModal");
  const modalCounter = document.getElementById("lightboxCounter");
  const modalClose = document.getElementById("lightboxClose");
  const modalPrev = document.getElementById("lightboxPrev");
  const modalNext = document.getElementById("lightboxNext");
  const modalMediaWrap = document.getElementById("lightboxMediaWrap");
  const modalMediaFrame = document.getElementById("lightboxMediaFrame");
  const modalCategory = document.getElementById("lightboxCategory");
  const modalTitle = document.getElementById("lightboxTitle");
  const modalLocation = document.getElementById("lightboxLocation");
  const modalDate = document.getElementById("lightboxDate");
  const modalStory = document.getElementById("lightboxStory");
  const modalThumbs = document.getElementById("lightboxThumbs");
  const slideshowBtn = document.getElementById("lightboxSlideshowBtn");
  const slideshowLabel = document.getElementById("lightboxSlideshowLabel");
  const zoomBtn = document.getElementById("lightboxZoomBtn");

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

  function renderCoverflow() {
    if (!cfSlidesEl || filteredPhotos.length === 0) return;
    if (coverflowIndex >= filteredPhotos.length) coverflowIndex = 0;

    const total = filteredPhotos.length;
    const prevIdx = (coverflowIndex - 1 + total) % total;
    const nextIdx = (coverflowIndex + 1) % total;

    cfSlidesEl.innerHTML = "";
    filteredPhotos.forEach((item, idx) => {
      const slide = document.createElement("div");
      let posClass = "pos-hidden";
      if (idx === coverflowIndex) posClass = "pos-center";
      else if (idx === prevIdx) posClass = "pos-prev";
      else if (idx === nextIdx) posClass = "pos-next";

      slide.className = "coverflow-slide " + posClass;
      slide.innerHTML = `<img src="${item.image}" alt="${item.title}">`;
      slide.addEventListener("click", () => {
        if (idx === coverflowIndex) {
          openModal(idx);
        } else {
          coverflowIndex = idx;
          playChime(550);
          renderCoverflow();
        }
      });
      cfSlidesEl.appendChild(slide);
    });

    const activeItem = filteredPhotos[coverflowIndex];
    cfCaptionEl.innerHTML = `
      <div class="coverflow-caption-text">
        <span class="gallery-card-tag ${activeItem.category === "المعتقلون والشهداء" ? "tag-sacrifice" : ""}" style="margin-bottom: 8px; display: inline-block;">
          ${activeItem.category} — ${activeItem.location}
        </span>
        <h2>${activeItem.title}</h2>
        <p>${activeItem.story}</p>
      </div>
      <button id="cfOpenModalBtn" type="button" class="btn btn-cream" style="padding: 10px 18px; font-size: 0.86rem;">
        <span>عرض بملء الشاشة</span>
      </button>
    `;

    const openBtn = document.getElementById("cfOpenModalBtn");
    if (openBtn) {
      openBtn.addEventListener("click", () => openModal(coverflowIndex));
    }
  }

  cfPrevBtn.addEventListener("click", () => {
    if (filteredPhotos.length === 0) return;
    coverflowIndex = (coverflowIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    playChime(490);
    renderCoverflow();
  });

  cfNextBtn.addEventListener("click", () => {
    if (filteredPhotos.length === 0) return;
    coverflowIndex = (coverflowIndex + 1) % filteredPhotos.length;
    playChime(570);
    renderCoverflow();
  });

  function getCategoryCount(cat) {
    if (cat === "الكل") return photos.length;
    return photos.filter((p) => p.category === cat).length;
  }

  function renderFilters() {
    filterBar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tab" + (cat === activeCategory ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", cat === activeCategory ? "true" : "false");

      const labelSpan = document.createElement("span");
      labelSpan.textContent = cat;

      const countSpan = document.createElement("span");
      countSpan.className = "filter-tab-count";
      countSpan.textContent = String(getCategoryCount(cat));

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener("click", () => {
        activeCategory = cat;
        filteredPhotos =
          activeCategory === "الكل"
            ? photos.slice()
            : photos.filter((p) => p.category === activeCategory);
        coverflowIndex = 0;
        playChime(540);
        renderFilters();
        renderCoverflow();
        renderGallery();
      });
      filterBar.appendChild(btn);
    });
  }

  function renderGallery() {
    galleryGrid.innerHTML = "";
    filteredPhotos.forEach((item, idx) => {
      const card = document.createElement("article");
      const isFeatured = idx === 0 && filteredPhotos.length >= 3;
      card.className = "gallery-card" + (isFeatured ? " featured" : "");
      card.style.animationDelay = `${idx * 0.04}s`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "عرض قصة الصورة: " + item.title);

      const isSacrifice = item.category === "المعتقلون والشهداء";

      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <div class="gallery-card-overlay">
          <span class="gallery-card-tag ${isSacrifice ? "tag-sacrifice" : ""}">${item.category}</span>
          <div>
            <h3 class="gallery-card-title">${item.title}</h3>
            <div class="gallery-card-meta">
              <span>${item.location}</span>
              <span>${item.date}</span>
            </div>
          </div>
        </div>
      `;

      card.addEventListener("click", () => openModal(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(idx);
        }
      });

      galleryGrid.appendChild(card);
    });
  }

  function renderModalThumbs() {
    modalThumbs.innerHTML = "";
    filteredPhotos.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lightbox-thumb-btn" + (idx === currentModalIndex ? " active" : "");
      btn.setAttribute("aria-label", item.title);
      btn.innerHTML = `<img src="${item.image}" alt="${item.title}">`;
      btn.addEventListener("click", () => {
        currentModalIndex = idx;
        playChime(520);
        renderModalContent();
      });
      modalThumbs.appendChild(btn);
    });
  }

  function renderModalContent() {
    const item = filteredPhotos[currentModalIndex];
    if (!item) return;

    isZoomed = false;
    modalMediaWrap.classList.remove("zoomed");
    zoomBtn.classList.remove("active");

    modalCounter.textContent = `${currentModalIndex + 1} / ${filteredPhotos.length}`;
    modalCategory.textContent = item.category;
    modalTitle.textContent = item.title;
    modalLocation.textContent = item.location;
    modalDate.textContent = item.date;
    modalStory.textContent = item.story;

    modalMediaFrame.innerHTML = `<img src="${item.image}" alt="${item.title}">`;
    renderModalThumbs();
  }

  function stopSlideshow() {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    slideshowBtn.classList.remove("active");
    slideshowLabel.textContent = "عرض تلقائي";
  }

  function toggleSlideshow() {
    if (slideshowTimer) {
      stopSlideshow();
      return;
    }
    slideshowBtn.classList.add("active");
    slideshowLabel.textContent = "إيقاف العرض";
    playChime(620);
    slideshowTimer = setInterval(() => {
      showNextModal();
    }, 4500);
  }

  function openModal(index) {
    currentModalIndex = index;
    playChime(580);
    renderModalContent();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    stopSlideshow();
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function showPrevModal() {
    if (filteredPhotos.length === 0) return;
    currentModalIndex = (currentModalIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    playChime(480);
    renderModalContent();
  }

  function showNextModal() {
    if (filteredPhotos.length === 0) return;
    currentModalIndex = (currentModalIndex + 1) % filteredPhotos.length;
    playChime(560);
    renderModalContent();
  }

  zoomBtn.addEventListener("click", () => {
    isZoomed = !isZoomed;
    modalMediaWrap.classList.toggle("zoomed", isZoomed);
    zoomBtn.classList.toggle("active", isZoomed);
    playChime(isZoomed ? 640 : 480);
  });

  slideshowBtn.addEventListener("click", toggleSlideshow);
  modalClose.addEventListener("click", closeModal);
  modalPrev.addEventListener("click", showPrevModal);
  modalNext.addEventListener("click", showNextModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") showPrevModal();
    if (e.key === "ArrowLeft") showNextModal();
  });

  function saveStage2State() {
    try {
      localStorage.setItem(STAGE2_KEY, JSON.stringify({ activeCategory, coverflowIndex }));
    } catch (e) {}
  }

  window.addEventListener("beforeunload", saveStage2State);
  window.addEventListener("pagehide", saveStage2State);

  renderFilters();
  renderCoverflow();
  renderGallery();
})();
