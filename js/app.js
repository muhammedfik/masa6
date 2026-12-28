/* ==========================================================================
   Kale'm Ailem Projesi — 6. Masa Etkileşim Modülleri
   Çevrimdışı uyumlu, modüler ve sıfır bağımlılıklı JavaScript
   ========================================================================== */

const CONCEPTS = [
  {
    id: "mahremiyet",
    title: "Mahremiyet",
    tag: "İç Denge",
    image: "assets/kavram-mahremiyet.jpg",
    imageAlt: "Sakin ve düzenli bir ev köşesi",
    thesis: "Aileyi görünmez kılan bir duvar değil, saygıyla korunan bir nefes alanıdır.",
    living: "Sınırların zorla değil güvenle tanınması; çocuğun iç dünyasının, odasının ve dijital izinin teşhir edilmemesi.",
    hollow: "İletişimsizliğin, sırların ve duygusal yabancılaşmanın 'mahremiyet' perdesi altında meşrulaştırılması.",
    example: "Akşam sofrasında her bireyin anlatmak istemediği konuyu erteleyebilmesi."
  },
  {
    id: "fedakarlik",
    title: "Fedakârlık",
    tag: "İlişki",
    image: "assets/kavram-fedakarlik.jpg",
    imageAlt: "Birbirine destek olan aile bireyleri",
    thesis: "Kendini tamamen tüketmek değil, ortak iyilik için bilinçli bir pay bırakmaktır.",
    living: "Zor zamanlarda omuz vermek, bakım yükünü adil paylaşmak ve gönüllü bir şefkatle yan yana durmak.",
    hollow: "Sürekli sitem üretilen, suçluluk borcu yazan ve kimsenin nefes alamadığı bir kendini feda anlatısı.",
    example: "Ebeveynlerin kendi dinlenme saatlerini karşılıklı nöbetleşerek koruması."
  },
  {
    id: "tevazu",
    title: "Tevazu",
    tag: "İç Denge",
    image: "assets/kavram-tevazu.jpg",
    imageAlt: "Sıcak ve samimi bir dinleme anı",
    thesis: "Küçülmek ve değersizleşmek değil; hakikatin ve diğerinin önünde yer açmaktır.",
    living: "Yaş veya unvan fark etmeksizin özür dileyebilmek, çocuktan ve yaşlıdan yeni bir şey öğrenebilmek.",
    hollow: "Sahte alçakgönüllülük, özgüven erozyonu ya da 'ben her şeyi bilirim' kalıbının arkasına saklanmak.",
    example: "Bir anlaşmazlıkta ebeveynin 'Haklıymışsın, bunu gözden kaçırmışım' diyebilmesi."
  },
  {
    id: "sorumluluk",
    title: "Sorumluluk",
    tag: "Gelecek",
    image: "assets/kavram-sorumluluk.jpg",
    imageAlt: "Ev içinde ortak iş bölümü ve düzen",
    thesis: "Ağır bir angarya değil, birlikte kurulan hayatın taşıyıcı kolonudur.",
    living: "Yaşa ve imkâna göre bölüşülen ev emeği, verilen sözün arkasında durmak ve kırılanı onarmak.",
    hollow: "Tüm yükün tek bir omuza yığılması ya da 'bunu bana yaptırmadılar' diyerek öznellikten kaçmak.",
    example: "Haftalık ev düzeni ve bütçe kararlarının yaşa uygun ortak görevlere dönüşmesi."
  },
  {
    id: "ozgurluk",
    title: "Özgürlük",
    tag: "Gelecek",
    image: "assets/kavram-ozgurluk.jpg",
    imageAlt: "Açık pencereden geleceğe bakan aydınlık atmosfer",
    thesis: "Köklerden kopuş değil; güven veren bir limandan açılabilme cesaretidir.",
    living: "Kendi yolunu seçerken ailede hâlâ bir karşılığı, sofrada bir yeri olduğunu bilmek.",
    hollow: "Bağsızlığın, kayıtsızlığın ve 'kimse kimseye karışmasın' soğukluğunun özgürlük sanılması.",
    example: "Gençlerin meslek veya yaşam tercihlerinde dinlenip desteklenmesi."
  },
  {
    id: "aidiyet",
    title: "Aidiyet",
    tag: "Dijital Çağ",
    image: "assets/kavram-aidiyet.jpg",
    imageAlt: "Bir arada gülümseyen aile ve ortak bağ",
    thesis: "Tek tip bir kalıba sığmak değil; farklılıklarla birlikte 'biz' diyebilmektir.",
    living: "Hafızayı, mizahı ve ortak değerleri paylaşırken bireysel kimliği boğmayan güçlü bir bağlılık.",
    hollow: "Sorgulamayı yasaklayan kabileci baskı ya da algoritmik toplulukların evin yerini alması.",
    example: "Aile içi geleneklerin her kuşağın katkısıyla yeniden yorumlanması."
  }
];

const LIBRARY_NOTES = [
  {
    title: "Dijital Sınır ve Dijital Şefkat",
    tag: "Dijital Çağ",
    body: "Ekranı yasaklamak yerine ortak sessizlik saatleri ve açık sohbet kültürü kurmak, çocukta içsel denge geliştirir."
  },
  {
    title: "Yapay Zekâ ile Ortak Düşünme",
    tag: "Dijital Çağ",
    body: "Yapay zekâ yanıtlarının ailedeki merakın, empatinin ve yüz yüze tartışmanın yerini almasına izin vermemek."
  },
  {
    title: "Onarıcı Diyalog Alışkanlığı",
    tag: "İlişki",
    body: "Suçlayıcı etiketler yerine duygu ve ihtiyaç cümleleri kurmak, kuşaklar arası kırılmaları büyütmeden çözer."
  },
  {
    title: "Emeğin Görünürlüğü",
    tag: "İç Denge",
    body: "Görünmeyen ev ve bakım emeğini adlandırmak, hem fedakârlığı korur hem sorumluluğu dengeler."
  },
  {
    title: "Hafıza Mirası ve Kökler",
    tag: "Gelecek",
    body: "Büyüklerin göç, emek ve umut hikâyelerini kaydetmek, demografik sürekliliği kültürel bir bağa dönüştürür."
  },
  {
    title: "Güvenli Ayrışma ve Dönüş",
    tag: "Gelecek",
    body: "Gençlerin kendi hayatını kurarken utanmadan geri dönebileceği bir aile iklimi, gerçek özgürlüğün ölçüsüdür."
  }
];

const STORAGE_KEY = "kalem_ailem_6_masa_notes_v1";

// Durum değişkenleri
let conceptMode = "compare";
let activeConcept = "all";
let activeTag = "all";
let searchQuery = "";

// Yardımcılar
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Kavram kartlarını çiz
function renderConcepts() {
  const grid = document.getElementById("conceptsGrid");
  if (!grid) return;

  const filtered = activeConcept === "all"
    ? CONCEPTS
    : CONCEPTS.filter((item) => item.id === activeConcept);

  grid.innerHTML = filtered.map((c) => {
    let lanesHtml = "";
    if (conceptMode === "compare") {
      lanesHtml = `
        <div class="comparison-pair">
          <div class="lane lane-living">
            <span class="lane-label">Hayatta Karşılığı</span>
            <p>${escapeHtml(c.living)}</p>
          </div>
          <div class="lane lane-hollow">
            <span class="lane-label">İçi Boşalma Riski</span>
            <p>${escapeHtml(c.hollow)}</p>
          </div>
        </div>
      `;
    } else if (conceptMode === "living") {
      lanesHtml = `
        <div class="lane lane-living">
          <span class="lane-label">Hayatta Karşılığı</span>
          <p>${escapeHtml(c.living)}</p>
        </div>
      `;
    } else {
      lanesHtml = `
        <div class="lane lane-hollow">
          <span class="lane-label">İçi Boşalma Riski</span>
          <p>${escapeHtml(c.hollow)}</p>
        </div>
      `;
    }

    const imgHtml = c.image ? `
      <img
        src="${escapeHtml(c.image)}"
        alt="${escapeHtml(c.imageAlt || c.title)}"
        class="concept-photo"
        loading="lazy"
        onerror="this.remove();"
      />
    ` : "";

    return `
      <article class="concept-card">
        <div class="concept-top">
          <h3>${escapeHtml(c.title)}</h3>
          <span class="badge">${escapeHtml(c.tag)}</span>
        </div>
        ${imgHtml}
        <p class="concept-thesis">${escapeHtml(c.thesis)}</p>
        ${lanesHtml}
        <div class="concept-example"><strong>Yaşam Örneği:</strong> ${escapeHtml(c.example)}</div>
      </article>
    `;
  }).join("");
}

// Sözlük notlarını çiz
function renderLibrary() {
  const grid = document.getElementById("libraryGrid");
  if (!grid) return;

  const q = searchQuery.trim().toLocaleLowerCase("tr");
  const filtered = LIBRARY_NOTES.filter((note) => {
    const tagMatch = activeTag === "all" || note.tag === activeTag;
    const textMatch = !q ||
      note.title.toLocaleLowerCase("tr").includes(q) ||
      note.body.toLocaleLowerCase("tr").includes(q) ||
      note.tag.toLocaleLowerCase("tr").includes(q);
    return tagMatch && textMatch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="library-card"><p>Aradığınız ölçütlere uygun kavram notu bulunamadı.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map((n) => `
    <article class="library-card">
      <span class="tag">${escapeHtml(n.tag)}</span>
      <h3>${escapeHtml(n.title)}</h3>
      <p>${escapeHtml(n.body)}</p>
    </article>
  `).join("");
}

// Etki dengesi simülatörü
function updateSimulator() {
  const d = Number(document.getElementById("rangeDigital")?.value || 75);
  const g = Number(document.getElementById("rangeGenerations")?.value || 85);
  const b = Number(document.getElementById("rangeBelonging")?.value || 80);

  document.getElementById("valDigital").textContent = String(d);
  document.getElementById("valGenerations").textContent = String(g);
  document.getElementById("valBelonging").textContent = String(b);

  const avg = Math.round((d + g + b) / 3);
  document.getElementById("scoreValue").textContent = String(avg);

  const narrative = document.getElementById("scoreNarrative");
  if (avg >= 85) {
    narrative.textContent = "Güçlü gelecek dengesi: Teknoloji insan ilişkisine eşlik ediyor, kuşaklar arası hafıza gençlere güven veriyor.";
  } else if (avg >= 65) {
    narrative.textContent = "Gelişen denge: Temel bağlar canlı; ekran sınırları veya ortak sorumluluk alanlarında küçük dokunuşlar alanı genişletir.";
  } else {
    narrative.textContent = "Dikkat çağrısı: Bağların korunması için ev içi sohbet zamanını ve paylaşılan mahremiyet sınırlarını güçlendirmek gerekir.";
  }
}

// Kopyalama butonları
function initCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const el = document.getElementById(targetId);
      if (!el) return;
      const text = el.innerText.trim();

      try {
        await navigator.clipboard.writeText(text);
        showToast("Metin panoya kopyalandı.");
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "absolute";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
        showToast("Metin panoya kopyalandı.");
      }
    });
  });
}

// Yerel notlar
function loadSavedNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function renderSavedNotes() {
  const wrap = document.getElementById("savedNotesWrap");
  const list = document.getElementById("savedNotesList");
  if (!wrap || !list) return;

  const notes = loadSavedNotes();
  if (!notes.length) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;
  list.innerHTML = notes.slice(0, 5).map((item) => `
    <li><strong>${escapeHtml(item.name)}</strong> · <em>${escapeHtml(item.concept)}</em>: ${escapeHtml(item.note)}</li>
  `).join("");
}

function initFeedbackForm() {
  const form = document.getElementById("feedbackForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  renderSavedNotes();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.senderName.value.trim();
    const concept = form.focusConcept.value;
    const note = form.contributionNote.value.trim();

    if (name.length < 2) {
      status.textContent = "Lütfen en az 2 karakterlik bir ad veya rumuz girin.";
      form.senderName.focus();
      return;
    }
    if (note.length < 12) {
      status.textContent = "Lütfen en az 12 karakterlik bir görüş veya gelecek notu paylaşın.";
      form.contributionNote.focus();
      return;
    }

    const current = loadSavedNotes();
    current.unshift({ name, concept, note, date: new Date().toISOString() });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current.slice(0, 20)));
    } catch {
      // Depolama kısıtlıysa sessizce devam et
    }

    form.reset();
    status.textContent = "Notunuz yerel olarak kaydedildi ve listeye eklendi.";
    renderSavedNotes();
    showToast("Katkınız kaydedildi.");
  });
}

// Scroll Reveal
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach((el) => observer.observe(el));
}

// Mobil menü ve yazdırma
function initChromeControls() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.getElementById("printBtn")?.addEventListener("click", () => window.print());
  document.getElementById("printPledgeBtn")?.addEventListener("click", () => window.print());
}

document.addEventListener("DOMContentLoaded", () => {
  renderConcepts();
  renderLibrary();
  updateSimulator();
  initCopyButtons();
  initFeedbackForm();
  initScrollReveal();
  initChromeControls();

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      conceptMode = btn.dataset.mode || "compare";
      renderConcepts();
    });
  });

  document.querySelectorAll("#conceptFilters .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#conceptFilters .pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      activeConcept = pill.dataset.concept || "all";
      renderConcepts();
    });
  });

  document.querySelectorAll("#libraryTags .tag-btn").forEach((tagBtn) => {
    tagBtn.addEventListener("click", () => {
      document.querySelectorAll("#libraryTags .tag-btn").forEach((t) => t.classList.remove("is-active"));
      tagBtn.classList.add("is-active");
      activeTag = tagBtn.dataset.tag || "all";
      renderLibrary();
    });
  });

  document.getElementById("librarySearch")?.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderLibrary();
  });

  ["rangeDigital", "rangeGenerations", "rangeBelonging"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateSimulator);
  });
});
