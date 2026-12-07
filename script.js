(function () {
  "use strict";

  const SPOTLIGHTS = [
    {
      photoIdx: 0,
      badge: "4,000+ Successful Transplants",
      title: "Kidney Transplantation",
      desc: "Dedicated modular transplant theatres and isolated post-transplant ICU delivering live-related, deceased-donor, ABO-incompatible, and steroid-free kidney protocols with lifelong follow-up.",
      bullets: ["Tissue typing & donor workup", "24/7 transplant intensivist cover", "17 cashless insurance partners"],
      cta: "Book Transplant Consult",
      dept: "Kidney Transplantation"
    },
    {
      photoIdx: 1,
      badge: "Ranked #2 National · Times of India",
      title: "Nephrology & 24/7 Dialysis",
      desc: "Coimbatore's pioneering nephrology department providing round-the-clock high-flux haemodialysis, peritoneal dialysis, paediatric nephrology, and preventive CKD management.",
      bullets: ["24/7 acute & routine dialysis", "Diabetic nephropathy clinics", "Plasmapheresis & critical renal care"],
      cta: "Book Nephrology OPD",
      dept: "Nephrology & Dialysis"
    },
    {
      photoIdx: 2,
      badge: "Minimally Invasive Endourology",
      title: "Urology & Laser Stone Surgery",
      desc: "High-precision holmium laser lithotripsy, RIRS/PCNL stone care, laparoscopic donor nephrectomy, reconstructive urology, and vascular AV fistula creation.",
      bullets: ["Laser stone removal (RIRS / PCNL)", "Laparoscopic donor surgery", "AV fistula vascular access"],
      cta: "Book Urology Consult",
      dept: "Urology & Stone Surgery"
    },
    {
      photoIdx: 3,
      badge: "NABL Accredited · ~1,250 Biopsies / Yr",
      title: "Medserve NABL Pathology & CMDL",
      desc: "Led by Chief Renal Pathologist Dr. Jansi Ramalingam — specialized renal histopathology alongside transparent preventive checkup panels starting at ₹290 across Puliyakulam Road & Avinashi Road.",
      bullets: ["Renal biopsy histopathology", "NABL certified accuracy", "Preventive panels from ₹290"],
      cta: "Book Lab Diagnostics",
      dept: "Medserve NABL Diagnostics"
    },
    {
      photoIdx: 4,
      badge: "18 Specialties · 80+ Inpatient Beds",
      title: "Cardiology, OBG & Critical Care",
      desc: "Integrated multi-specialty support under one roof — Cardiology, Diabetology, Obstetrics & Gynaecology, Fertility, Laparoscopic Surgery, General Medicine, and 24/7 ICU.",
      bullets: ["Cardiology & diabetic care", "High-risk obstetrics & laparoscopy", "24/7 ambulance & emergency"],
      cta: "Book Specialty OPD",
      dept: "Cardiology"
    }
  ];

  const PACKAGES = [
    { price: 290, cat: "Post-Transplant Essential", name: "Transplant Monitoring Panel", desc: "Essential routine renal function, creatinine, and electrolyte monitoring tailored for post-transplant follow-up visits." },
    { price: 295, cat: "Baseline Blood Workup", name: "Haemogram Profile", desc: "Complete blood count, haemoglobin, platelet, and anaemia screening for routine outpatient clinical review." },
    { price: 805, cat: "Hepatic Safety Screen", name: "Liver Function Test (LFT)", desc: "Comprehensive bilirubin, liver enzymes, and serum protein markers for metabolic and pre-surgical evaluation." },
    { price: 1190, cat: "Core Kidney Screening", name: "Renal Checkup II", desc: "Focused early-detection kidney evaluation covering serum creatinine, eGFR, electrolytes, and complete urine micro-analysis." },
    { price: 2115, cat: "Executive Renal Panel", name: "Renal Checkup I", desc: "Complete executive kidney, diabetes, lipid, and metabolic assessment recommended for annual preventive screening or high-risk patients." }
  ];

  const DOCTORS = [
    { name: "Dr. K. S. Ramalingam", initials: "KR", photo: "images/doc-ramalingam.jpg", role: "MBBS, MD · Chief Founder & Senior Nephrologist", dept: "Nephrology & Dialysis", cat: "nephrology" },
    { name: "Dr. Ganesha S", initials: "GS", photo: "images/doc-ganesha.jpg", role: "Consultant Nephrologist · Dialysis & Transplant Follow-up", dept: "Nephrology & Dialysis", cat: "nephrology" },
    { name: "Dr. Krishna Kumar", initials: "KK", photo: "images/doc-krishna.jpg", role: "Consultant Nephrologist · CKD & Renal Replacement Care", dept: "Nephrology & Dialysis", cat: "nephrology" },
    { name: "Dr. Jesvin", initials: "JV", photo: "images/doc-jesvin.jpg", role: "Junior Consultant Nephrologist · Acute & Inpatient Renal Care", dept: "Nephrology & Dialysis", cat: "nephrology" },
    { name: "Dr. T. R. Nandhakumar", initials: "TN", photo: "images/doc-nandakumar.jpg", role: "MD, DNB (Cardiology) · Senior Consultant Cardiologist", dept: "Cardiology", cat: "specialty" },
    { name: "Dr. Karpagam Murali", initials: "KM", photo: "images/doc-karpagam.jpg", role: "MD (OG) · Obstetrics, Gynaecology & Laparoscopic Surgery", dept: "Obstetrics & Gynaecology", cat: "specialty" },
    { name: "Dr. Kavitha Rajkumar", initials: "KR", photo: "images/doc-kavitha.jpg", role: "MS (OG), DNB (OG), DRM · Obstetrics, Gynaecology & Fertility", dept: "Obstetrics & Gynaecology", cat: "specialty" },
    { name: "Dr. M. Nehru Babu", initials: "NB", photo: "images/doc-nehru.jpg", role: "MBBS, MS, FRCS · Senior Consultant Urologist & Endourology", dept: "Urology & Stone Surgery", cat: "urology" },
    { name: "Dr. S. Jayamurugan", initials: "SJ", role: "MBBS, MS, MCh · Senior Consultant Urologist & Transplant Surgeon", dept: "Urology & Stone Surgery", cat: "urology" },
    { name: "Dr. Jansi Ramalingam", initials: "JR", role: "MBBS, MD · Chief Renal Pathologist & Lab Director (~1,250 biopsies/yr)", dept: "Medserve NABL Diagnostics", cat: "specialty" },
    { name: "Dr. Saravanan R", initials: "SR", photo: "images/doc-saravanan.jpg", role: "Consultant Anaesthesiologist · Transplant & Surgical ICU", dept: "Nephrology & Dialysis", cat: "specialty" },
    { name: "Dr. Vengo Jeyaprasad", initials: "VJ", photo: "images/doc-vengo.jpg", role: "Consultant Diabetologist · Diabetic Nephropathy & Metabolic Care", dept: "Diabetology", cat: "specialty" },
    { name: "Dr. Nanthini Senthilvel", initials: "NS", photo: "images/doc-nanthini.jpg", role: "Consultant General Physician & Family Medicine", dept: "General Medicine", cat: "specialty" },
    { name: "Dr. Balasenthil Kumaran", initials: "BK", photo: "images/doc-balasenthil.jpg", role: "Consultant Neurologist · Neuro-Renal & Stroke Care", dept: "General Medicine", cat: "specialty" },
    { name: "Dr. Karthic Annamalai", initials: "KA", photo: "images/doc-karthic.jpg", role: "Consultant Paediatrician · Child & Adolescent Care", dept: "General Medicine", cat: "specialty" },
    { name: "Dr. Anandhakumar", initials: "AK", photo: "images/doc-anandha.jpg", role: "Consultant Pulmonologist · Respiratory & Critical Care", dept: "General Medicine", cat: "specialty" },
    { name: "Dr. Kanniappan", initials: "KN", photo: "images/doc-kanniappan.jpg", role: "Consultant Orthopaedic Surgeon · Joint & Trauma Care", dept: "General Medicine", cat: "specialty" },
    { name: "Dr. Karthikeyan", initials: "KT", photo: "images/doc-karthikeyan.jpg", role: "Consultant ENT Specialist · Head & Neck Care", dept: "General Medicine", cat: "specialty" }
  ];

  const GALLERY_PHOTOS = [
    { src: "images/ckc-team-campus.jpg", title: "60+ Specialists & Nursing Teams", sub: "Clinical & support staff assembled before the Puliyakulam Road Main Clinical Tower" },
    { src: "images/ckc-campus-aerial-color.jpg", title: "Puliyakulam Road Main Campus", sub: "Full aerial view of the 3-storey Clinical Tower, Inpatient Wing & Three-Arched Courtyard" },
    { src: "images/ckc-dialysis-care.jpg", title: "24/7 High-Flux Haemodialysis", sub: "Compassionate round-the-clock bedside renal replacement nursing care" },
    { src: "images/ckc-dialysis-suite.jpg", title: "Multi-Bed Renal & Dialysis Ward", sub: "Bright, climate-controlled dialysis and inpatient recovery bays" },
    { src: "images/ckc-ct-scanner.jpg", title: "In-House CT Scanner Suite", sub: "Rapid diagnostic CT imaging for transplant workups, urology, and emergency care" },
    { src: "images/ckc-urology-suite.jpg", title: "Endourology & Laser Stone Suite", sub: "Minimally invasive endoscopic tower for RIRS, PCNL, and urological procedures" },
    { src: "images/ckc-medserve-pathology.jpg", title: "Renal Biopsy Histopathology", sub: "~1,250 renal biopsies evaluated annually by NABL-accredited Medserve pathologists" },
    { src: "images/ckc-medserve-lab.jpg", title: "Medserve Automated Biochemistry Lab", sub: "High-throughput NABL clinical chemistry & post-transplant monitoring panels" },
    { src: "images/ckc-xray-suite.jpg", title: "Digital Radiography & Fluoroscopy", sub: "Dedicated in-house X-ray and interventional imaging room" },
    { src: "images/ckc-ultrasound-suite.jpg", title: "GE Ultrasound & Vascular Doppler", sub: "Bedside renal graft doppler, AV fistula mapping, and obstetric imaging" },
    { src: "images/ckc-courtyard-color.jpg", title: "Three-Arched Garden Courtyard", sub: "Quiet landscaped lawn and sandstone pavilion connecting hospital blocks" },
    { src: "images/ckc-gate-color.jpg", title: "Main Entrance on Puliyakulam Road", sub: "738-B, Puliyakulam Road, Coimbatore — 24/7 ambulance and patient drop-off access" }
  ];

  const INSURANCE_PARTNERS = [
    { name: "Star Health Insurance Company", label: "Insurer" },
    { name: "Galaxy Health Insurance Company Limited", label: "Insurer" },
    { name: "SBI General Health Insurance", label: "Insurer" },
    { name: "Universal Sompo General Insurance Company", label: "Insurer" },
    { name: "Cholamandalam MS General Insurance Company", label: "Insurer" },
    { name: "Navi General Insurance Limited", label: "Insurer" },
    { name: "IFFCO Tokio General Insurance", label: "Insurer" },
    { name: "Manipal Cigna Health Insurance", label: "Insurer" },
    { name: "Medi Assist India TPA Pvt Ltd", label: "TPA" },
    { name: "Raksha TPA Pvt Ltd", label: "TPA" },
    { name: "Health Insurance TPA Pvt Ltd", label: "TPA" },
    { name: "United Health Care Parekh TPA Pvt Ltd", label: "TPA" },
    { name: "MD India TPA Pvt Ltd", label: "TPA" },
    { name: "East West Assist Insurance TPA (Volo TPA)", label: "TPA" },
    { name: "Vidal Health TPA Pvt Ltd", label: "TPA" },
    { name: "Good Health Plan TPA Pvt Ltd", label: "TPA" },
    { name: "Dedicated Healthcare Services TPA (India) Pvt. Ltd", label: "TPA" }
  ];

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* Complete White Header -> Detaches into Floating Rounded-Pill Sticky Navbar on Scroll */
  const header = document.getElementById("site-header");
  let headerDetached = null;
  function syncHeader() {
    if (!header) return;
    const next = window.scrollY > 28;
    if (next === headerDetached) return;
    headerDetached = next;
    header.classList.toggle("is-detached", next);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader, { passive: true });
  syncHeader();

  /* Mobile Drawer */
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    const setDrawer = (open) => {
      drawer.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    menuBtn.addEventListener("click", () => setDrawer(drawer.hidden));
    drawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setDrawer(false));
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) setDrawer(false);
    });
  }

  /* Specialties Interactive Spotlight */
  const spotRows = Array.from(document.querySelectorAll(".spot-row"));
  const spotPhotos = Array.from(document.querySelectorAll(".spot-photo"));
  const spotBadge = document.getElementById("spot-badge");
  const spotTitle = document.getElementById("spot-title");
  const spotDesc = document.getElementById("spot-desc");
  const spotBullets = document.getElementById("spot-bullets");
  const spotCta = document.getElementById("spot-cta");

  function setSpotlight(idx) {
    const data = SPOTLIGHTS[idx] || SPOTLIGHTS[0];
    spotRows.forEach((r, i) => {
      const on = i === idx;
      r.classList.toggle("is-active", on);
      r.setAttribute("aria-selected", String(on));
    });
    spotPhotos.forEach((im, i) => im.classList.toggle("is-active", i === data.photoIdx));
    if (spotBadge) spotBadge.textContent = data.badge;
    if (spotTitle) spotTitle.textContent = data.title;
    if (spotDesc) spotDesc.textContent = data.desc;
    if (spotBullets) spotBullets.innerHTML = data.bullets.map((b) => `<span>${escapeHtml(b)}</span>`).join("");
    if (spotCta) {
      spotCta.textContent = data.cta;
      spotCta.setAttribute("data-dept", data.dept);
    }
  }
  spotRows.forEach((row) => {
    const idx = Number(row.dataset.spot || 0);
    row.addEventListener("mouseenter", () => setSpotlight(idx));
    row.addEventListener("click", () => setSpotlight(idx));
  });

  /* Medserve Package Selector */
  const odoPriceEl = document.getElementById("odo-price");
  const odoCatEl = document.getElementById("odo-cat");
  const odoNameEl = document.getElementById("odo-name");
  const odoDescEl = document.getElementById("odo-desc");
  const pkgPills = Array.from(document.querySelectorAll("[data-pkg]"));
  let curPrice = 2115, priceAnim = null;

  function animatePrice(target) {
    if (!odoPriceEl) return;
    cancelAnimationFrame(priceAnim);
    const start = curPrice, t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / 320);
      const val = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
      curPrice = val;
      odoPriceEl.textContent = val.toLocaleString("en-IN");
      if (p < 1) priceAnim = requestAnimationFrame(step);
    }
    priceAnim = requestAnimationFrame(step);
  }

  pkgPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const pkg = PACKAGES[Number(pill.dataset.pkg || 0)];
      if (!pkg) return;
      pkgPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      animatePrice(pkg.price);
      if (odoCatEl) odoCatEl.textContent = pkg.cat;
      if (odoNameEl) odoNameEl.textContent = pkg.name;
      if (odoDescEl) odoDescEl.textContent = pkg.desc;
    });
  });

  /* Cashless Insurance Checker */
  const insInput = document.getElementById("ins-search");
  const insStatus = document.getElementById("ins-status");
  const insList = document.getElementById("ins-list");

  function renderCashless(q) {
    if (!insList) return;
    const query = (q || "").trim().toLowerCase();
    const matches = INSURANCE_PARTNERS.filter((p) => p.name.toLowerCase().includes(query));
    if (insStatus) {
      insStatus.classList.toggle("is-empty", matches.length === 0);
      const msgEl = insStatus.querySelector("span:last-child");
      if (msgEl) {
        if (!query) msgEl.innerHTML = `Showing all <strong>${INSURANCE_PARTNERS.length}</strong> empanelled cashless partners accepted at Puliyakulam Road.`;
        else if (matches.length > 0) msgEl.innerHTML = `<strong>Covered cashless</strong> &mdash; ${matches.length} matching partner${matches.length > 1 ? "s" : ""} accepted at our Insurance Desk.`;
        else msgEl.innerHTML = `Not listed directly? Call <strong class="tnum">+91 97871 45454</strong> for reimbursement support.`;
      }
    }
    insList.innerHTML = matches.map((p) => `<li class="ins-row"><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.label)}</span></li>`).join("");
  }
  if (insInput) insInput.addEventListener("input", () => renderCashless(insInput.value));
  renderCashless("");

  /* Doctors Editorial Portrait Filmstrip */
  const docStrip = document.getElementById("doctors-grid");
  const docPills = Array.from(document.querySelectorAll("[data-doc-filter]"));
  function renderDoctors(cat) {
    if (!docStrip) return;
    const list = cat === "all" ? DOCTORS : DOCTORS.filter((d) => d.cat === cat);
    docStrip.innerHTML = list
      .map((d) => {
        const media = d.photo
          ? `<div class="doc-portrait"><img src="${d.photo}" alt="${escapeHtml(d.name)}" loading="lazy" decoding="async" /></div>`
          : `<div class="doc-portrait doc-portrait--mono" aria-hidden="true">${escapeHtml(d.initials)}</div>`;
        return (
          `<article class="doc-slide">${media}<div class="doc-slide__body"><div>` +
          `<small>${escapeHtml(d.dept)}</small><h3>${escapeHtml(d.name)}</h3>` +
          `<p>${escapeHtml(d.role)}</p></div>` +
          `<button type="button" class="doc-book-link" data-doc-book="${escapeHtml(d.dept)}">Book OPD Slot &rarr;</button>` +
          `</div></article>`
        );
      })
      .join("");
    docStrip.querySelectorAll("[data-doc-book]").forEach((btn) => {
      btn.addEventListener("click", () => openBooking(btn.getAttribute("data-doc-book")));
    });
  }
  docPills.forEach((p) => {
    p.addEventListener("click", () => {
      docPills.forEach((b) => b.classList.toggle("is-active", b === p));
      renderDoctors(p.dataset.docFilter);
      if (docStrip) docStrip.scrollTo({ left: 0, behavior: "smooth" });
    });
  });
  renderDoctors("all");

  const filmPrev = document.getElementById("film-prev");
  const filmNext = document.getElementById("film-next");
  if (filmPrev && docStrip) filmPrev.addEventListener("click", () => docStrip.scrollBy({ left: -330, behavior: "smooth" }));
  if (filmNext && docStrip) filmNext.addEventListener("click", () => docStrip.scrollBy({ left: 330, behavior: "smooth" }));

  /* Luxury Concierge Appointment Modal (Interactive Chips, Quick Dates, Live Dept Preview) */
  const DEPT_META = {
    "Nephrology & Dialysis": {
      img: "images/ckc-dialysis-suite.jpg",
      kicker: "Ranked #2 National · TOI Survey",
      desc: "24/7 high-flux haemodialysis, CKD clinics, paediatric renal care & senior OPD."
    },
    "Kidney Transplantation": {
      img: "images/ckc-campus-clean-color.jpg",
      kicker: "4,000+ Successful Transplants",
      desc: "Modular transplant theatres, isolated ICU & ABO-incompatible protocols since 1978."
    },
    "Urology & Stone Surgery": {
      img: "images/ckc-urology-suite.jpg",
      kicker: "Minimally Invasive Endourology",
      desc: "Holmium laser RIRS/PCNL stone removal, laparoscopic donor & AV fistula surgery."
    },
    "Medserve NABL Diagnostics": {
      img: "images/ckc-medserve-lab.jpg",
      kicker: "NABL Accredited · ~1,250 Biopsies/yr",
      desc: "Specialized renal histopathology & preventive panels from ₹290 across 2 labs."
    },
    "Cardiology": {
      img: "images/ckc-ct-scanner.jpg",
      kicker: "Cardiac & Renal-Vascular Care",
      desc: "Senior cardiologist OPD, ECG/Echo workups, and pre-transplant cardiac clearance."
    },
    "Obstetrics & Gynaecology": {
      img: "images/ckc-ultrasound-suite.jpg",
      kicker: "OBG, Laparoscopy & Fertility",
      desc: "High-risk obstetrics, minimally invasive gynaecology, and fertility consultations."
    },
    "Diabetology": {
      img: "images/ckc-dialysis-care.jpg",
      kicker: "Diabetic Nephropathy Clinic",
      desc: "Integrated blood-sugar & early kidney protection protocols under one roof."
    },
    "General Medicine": {
      img: "images/ckc-courtyard-color.jpg",
      kicker: "18 Specialties · 80+ Beds",
      desc: "Comprehensive internal medicine, neurology, paediatrics, ENT & orthopaedics."
    }
  };

  const modal = document.getElementById("modal-booking");
  const bkForm = document.getElementById("booking-form");
  const bkDone = document.getElementById("booking-done");
  const bkDept = document.getElementById("bk-dept");
  const bkSlot = document.getElementById("bk-slot");
  const bkVisit = document.getElementById("bk-visit");
  const bkDate = document.getElementById("bk-date");
  const bkSummary = document.getElementById("booking-summary");
  const bkRef = document.getElementById("bk-ref");
  const bkPrevImg = document.getElementById("bk-preview-img");
  const bkPrevKicker = document.getElementById("bk-preview-kicker");
  const bkPrevTitle = document.getElementById("bk-preview-title");
  const bkPrevDesc = document.getElementById("bk-preview-desc");

  function isoOffset(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  }
  if (bkDate) {
    bkDate.min = isoOffset(0);
    bkDate.value = isoOffset(1);
  }

  function setDept(deptName) {
    const val = DEPT_META[deptName] ? deptName : "Nephrology & Dialysis";
    if (bkDept) bkDept.value = val;
    document.querySelectorAll("[data-dept-pick]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-dept-pick") === val);
    });
    const m = DEPT_META[val];
    if (m) {
      if (bkPrevImg) bkPrevImg.src = m.img;
      if (bkPrevKicker) bkPrevKicker.textContent = m.kicker;
      if (bkPrevTitle) bkPrevTitle.textContent = val;
      if (bkPrevDesc) bkPrevDesc.textContent = m.desc;
    }
  }

  document.querySelectorAll("[data-dept-pick]").forEach((btn) => {
    btn.addEventListener("click", () => setDept(btn.getAttribute("data-dept-pick")));
  });

  document.querySelectorAll("[data-day-offset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const off = Number(btn.getAttribute("data-day-offset") || 1);
      if (bkDate) bkDate.value = isoOffset(off);
      document.querySelectorAll("[data-day-offset]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });
  if (bkDate) {
    bkDate.addEventListener("change", () => {
      document.querySelectorAll("[data-day-offset]").forEach((b) => {
        b.classList.toggle("is-active", bkDate.value === isoOffset(Number(b.getAttribute("data-day-offset") || 1)));
      });
    });
  }

  document.querySelectorAll("[data-slot-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (bkSlot) bkSlot.value = btn.getAttribute("data-slot-pick");
      document.querySelectorAll("[data-slot-pick]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  document.querySelectorAll("[data-visit-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (bkVisit) bkVisit.value = btn.getAttribute("data-visit-pick");
      document.querySelectorAll("[data-visit-pick]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  function closeBooking() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.hidden = true;
  }
  function openBooking(dept) {
    if (!modal) return;
    if (bkForm) bkForm.hidden = false;
    if (bkDone) bkDone.hidden = true;
    setDept(dept || "Nephrology & Dialysis");
    modal.hidden = false;
    modal.classList.add("is-open");
  }

  document.querySelectorAll('[data-open-modal="booking"]').forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.tagName === "A") e.preventDefault();
      openBooking(el.getAttribute("data-dept"));
    });
  });
  document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeBooking));
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeBooking(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBooking(); });

  if (bkForm) {
    bkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = escapeHtml(document.getElementById("bk-name").value.trim());
      const rawPhone = document.getElementById("bk-phone").value.trim();
      const phone = escapeHtml(rawPhone.startsWith("+") ? rawPhone : `+91 ${rawPhone}`);
      const slot = escapeHtml(bkSlot ? bkSlot.value : "Morning OPD");
      const dept = escapeHtml(bkDept ? bkDept.value : "Nephrology & Dialysis");
      const visit = escapeHtml(bkVisit ? bkVisit.value : "New Consultation");
      const date = escapeHtml(bkDate ? bkDate.value : "");
      const code = "CKC-" + String(Math.floor(1000 + Math.random() * 9000));
      if (bkRef) bkRef.textContent = `Request #${code}`;
      if (bkSummary) {
        bkSummary.innerHTML =
          `<div><small>Department</small><strong>${dept}</strong></div>` +
          `<div><small>Visit Type</small><strong>${visit}</strong></div>` +
          `<div><small>Date &amp; Session</small><strong class="tnum">${date} &middot; ${slot}</strong></div>` +
          `<div><small>Patient &amp; Callback</small><strong class="tnum">${name} &middot; ${phone}</strong></div>`;
      }
      bkForm.hidden = true;
      if (bkDone) bkDone.hidden = false;
    });
  }
  /* Campus Photo Lightbox */
  const lb = document.getElementById("photo-lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbSub = document.getElementById("lb-sub");
  const lbCount = document.getElementById("lb-count");
  let lbIdx = 0;

  function showLightbox(idx) {
    if (!lb) return;
    lbIdx = (idx + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    const item = GALLERY_PHOTOS[lbIdx];
    if (lbImg) { lbImg.src = item.src; lbImg.alt = item.title; }
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbSub) lbSub.textContent = item.sub;
    if (lbCount) lbCount.textContent = `${lbIdx + 1} / ${GALLERY_PHOTOS.length}`;
    lb.hidden = false;
    lb.classList.add("is-open");
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.hidden = true;
  }
  document.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => showLightbox(Number(btn.getAttribute("data-open-lightbox") || 0)));
  });
  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => showLightbox(lbIdx - 1));
  document.getElementById("lb-next")?.addEventListener("click", () => showLightbox(lbIdx + 1));
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showLightbox(lbIdx + 1);
    if (e.key === "ArrowLeft") showLightbox(lbIdx - 1);
  });

  const bkReset = document.getElementById("booking-reset");
  if (bkReset && bkForm) {
    bkReset.addEventListener("click", () => {
      bkForm.reset();
      if (bkDate) bkDate.value = isoOffset(1);
      setDept(bkDept ? bkDept.value : "Nephrology & Dialysis");
      bkForm.hidden = false;
      if (bkDone) bkDone.hidden = true;
    });
  }
})();
