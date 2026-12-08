// =========================================================
// 1. HELPER FORMAT RUPIAH, HITUNG CICILAN & WHATSAPP
// =========================================================
const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
};

const hitungEstimasiCicilan = (harga, dpPercent = 25, tenorTahun = 4) => {
  const dpNominal = harga * (dpPercent / 100);
  const pokokHutang = harga - dpNominal;
  const bungaPerTahun = 0.085;
  const totalBunga = pokokHutang * bungaPerTahun * tenorTahun;
  const cicilanBulan = (pokokHutang + totalBunga) / (tenorTahun * 12);
  return {
    dpNominal,
    pokokHutang,
    cicilanBulan: Math.round(cicilanBulan / 1000) * 1000,
  };
};

function bukaWhatsApp(pesan) {
  const nomorBersih = SHOWROOM_CONFIG.nomorWA.replace(/[^0-9]/g, "");
  const url = `https://wa.me/${nomorBersih}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}

// =========================================================
// 2. INISIALISASI BRANDING DARI data.js & HANDLER GAMBAR
// =========================================================
document.title = `${SHOWROOM_CONFIG.namaShowroom} — Showroom Mobil Bekas Murah & Berkualitas ${SHOWROOM_CONFIG.subJudul}`;
document.getElementById("nav-brand-initial").textContent =
  SHOWROOM_CONFIG.inisialLogo;
document.getElementById("nav-brand-name").textContent =
  SHOWROOM_CONFIG.namaShowroom;
document.getElementById("nav-brand-sub").textContent = SHOWROOM_CONFIG.subJudul;
document.getElementById("footer-brand-name").textContent =
  `${SHOWROOM_CONFIG.namaShowroom} ${SHOWROOM_CONFIG.subJudul}`;
document.getElementById("copyright-name").textContent =
  `${SHOWROOM_CONFIG.namaShowroom} ${SHOWROOM_CONFIG.subJudul}`;
document.getElementById("footer-address").textContent = SHOWROOM_CONFIG.alamat;
document.getElementById("footer-hours").textContent = SHOWROOM_CONFIG.jamBuka;
document.getElementById("footer-phone").textContent =
  SHOWROOM_CONFIG.nomorTampil;
document.getElementById("year-now").textContent = new Date().getFullYear();

const heroImg = document.getElementById("hero-img");
heroImg.addEventListener("error", () => {
  heroImg.src = `https://placehold.co/800x500/1e293b/ffffff?text=${encodeURIComponent(SHOWROOM_CONFIG.namaShowroom)}`;
});

const modalImg = document.getElementById("modal-img");
modalImg.addEventListener("error", () => {
  modalImg.src = "https://placehold.co/800x500/0f172a/ffffff?text=Foto+Mobil";
});

document.getElementById("car-grid").addEventListener(
  "error",
  (e) => {
    if (e.target.tagName === "IMG") {
      e.target.src =
        "https://placehold.co/600x400/0f172a/ffffff?text=Foto+Mobil";
    }
  },
  true,
);

// =========================================================
// 3. NAVBAR MOBILE & TOMBOL WHATSAPP STATIS
// =========================================================
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

document.querySelectorAll("#mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mobile-menu").classList.add("hidden");
  });
});

document.querySelectorAll(".wa-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const msg =
      btn.dataset.waMessage ||
      `Halo Admin ${SHOWROOM_CONFIG.namaShowroom}, saya ingin bertanya info stok mobil.`;
    bukaWhatsApp(msg);
  });
});

// =========================================================
// 4. RENDER KATALOG, FILTER & SEARCH (EVENT DELEGATION)
// =========================================================
let activeCategory = "Semua";
let searchQuery = "";
const carGrid = document.getElementById("car-grid");

function renderKatalog() {
  const emptyState = document.getElementById("empty-state");

  const filtered = CARS_DATA.filter((car) => {
    const matchCat =
      activeCategory === "Semua" || car.kategori === activeCategory;
    const matchSearch = car.nama
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    carGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  carGrid.innerHTML = filtered
    .map((car) => {
      const estimasi = hitungEstimasiCicilan(car.harga, 25, 4);
      return `
      <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col">
        <div class="open-detail-trigger relative h-52 bg-slate-200 overflow-hidden group cursor-pointer" data-id="${car.id}">
          <img src="${car.gambar}" alt="${car.nama}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          <span class="absolute top-3 left-3 bg-primary/90 text-white text-[11px] font-bold px-3 py-1 rounded-full">${car.kategori}</span>
          <span class="absolute top-3 right-3 bg-accent text-white text-[11px] font-bold px-3 py-1 rounded-full">${car.status}</span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h3 class="open-detail-trigger font-extrabold text-lg text-primary hover:text-accent cursor-pointer transition line-clamp-2" data-id="${car.id}">${car.nama}</h3>
            <div class="flex items-center gap-3 text-xs text-slate-500 mt-2">
              <span>📅 ${car.tahun}</span>
              <span>•</span>
              <span>🛣️ ${car.km}</span>
              <span>•</span>
              <span>⚙️ ${car.transmisi}</span>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100">
            <p class="text-xs text-slate-400">Harga Cash</p>
            <p class="text-xl font-extrabold text-primary">${formatRupiah(car.harga)}</p>
            <p class="text-xs font-semibold text-accent mt-0.5">Cicilan mulai ${formatRupiah(estimasi.cicilanBulan)}/bln</p>
          </div>

          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button class="open-detail-trigger bg-slate-100 hover:bg-slate-200 text-primary font-bold py-2.5 rounded-xl text-xs transition" data-id="${car.id}">
              Lihat Detail
            </button>
            <button class="card-wa-trigger bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-xl text-xs transition" data-id="${car.id}">
              Tanya via WA
            </button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

carGrid.addEventListener("click", (e) => {
  const detailBtn = e.target.closest(".open-detail-trigger");
  const waBtn = e.target.closest(".card-wa-trigger");

  if (detailBtn) {
    bukaModal(parseInt(detailBtn.dataset.id));
  } else if (waBtn) {
    const car = CARS_DATA.find((c) => c.id === parseInt(waBtn.dataset.id));
    if (car) {
      bukaWhatsApp(
        `Halo Admin ${SHOWROOM_CONFIG.namaShowroom} Depok, saya tertarik dengan unit *${car.nama}* (${formatRupiah(car.harga)}). Apakah unit masih tersedia?`,
      );
    }
  }
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("bg-primary", "text-white");
      b.classList.add(
        "bg-white",
        "text-slate-600",
        "border",
        "border-slate-200",
      );
    });
    btn.classList.add("bg-primary", "text-white");
    btn.classList.remove(
      "bg-white",
      "text-slate-600",
      "border",
      "border-slate-200",
    );

    activeCategory = btn.dataset.category;
    renderKatalog();
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderKatalog();
});

document.getElementById("reset-filter-btn").addEventListener("click", () => {
  activeCategory = "Semua";
  searchQuery = "";
  document.getElementById("search-input").value = "";
  document.querySelector('.filter-btn[data-category="Semua"]').click();
});

// =========================================================
// 5. MODAL DETAIL UNIT & IMAGE SLIDER MULTI-FOTO
// =========================================================
const modal = document.getElementById("car-modal");
let currentGallery = [];
let currentSlideIndex = 0;

function renderModalSlide() {
  const sliderControls = document.getElementById("modal-slider-controls");
  const dotsContainer = document.getElementById("modal-dots");
  const counterEl = document.getElementById("modal-photo-counter");

  modalImg.src = currentGallery[currentSlideIndex];

  if (currentGallery.length <= 1) {
    sliderControls.classList.add("hidden");
    return;
  }

  sliderControls.classList.remove("hidden");
  counterEl.textContent = `${currentSlideIndex + 1} / ${currentGallery.length}`;

  dotsContainer.innerHTML = "";
  currentGallery.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.ariaLabel = `Lihat foto ${idx + 1}`;
    dot.className =
      idx === currentSlideIndex
        ? "w-4 h-2 rounded-full bg-white transition-all"
        : "w-2 h-2 rounded-full bg-white/50 hover:bg-white/80 transition-all";
    dot.addEventListener("click", () => {
      currentSlideIndex = idx;
      renderModalSlide();
    });
    dotsContainer.appendChild(dot);
  });
}

function geserSlide(arah) {
  if (currentGallery.length <= 1) return;
  currentSlideIndex =
    (currentSlideIndex + arah + currentGallery.length) % currentGallery.length;
  renderModalSlide();
}

document.getElementById("modal-prev-btn").addEventListener("click", (e) => {
  e.stopPropagation();
  geserSlide(-1);
});

document.getElementById("modal-next-btn").addEventListener("click", (e) => {
  e.stopPropagation();
  geserSlide(1);
});

// Dukungan swipe jari kiri/kanan di HP pada foto modal
let touchStartX = 0;
const imgWrapper = document.getElementById("modal-img-wrapper");
imgWrapper.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true },
);
imgWrapper.addEventListener(
  "touchend",
  (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 40) {
      geserSlide(diff < 0 ? 1 : -1);
    }
  },
  { passive: true },
);

function renderDeskripsiModal(rawDesc) {
  const container = document.getElementById("modal-desc");
  container.innerHTML = "";

  if (!rawDesc || !rawDesc.trim()) {
    container.classList.add("hidden");
    return;
  }
  container.classList.remove("hidden");

  let text = rawDesc.trim();
  let judul = "Kondisi & Kelengkapan Unit";

  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 45) {
    judul = text.slice(0, colonIdx).trim();
    text = text.slice(colonIdx + 1).trim();
  }

  const titleEl = document.createElement("p");
  titleEl.className =
    "text-[11px] font-bold text-primary uppercase tracking-wider mb-2.5";
  titleEl.textContent = judul;
  container.appendChild(titleEl);

  const items = text
    .split(/[\n;,]+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (items.length >= 3) {
    const grid = document.createElement("div");
    grid.className = "grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2";

    items.forEach((item) => {
      const row = document.createElement("div");
      row.className =
        "flex items-start gap-2 text-xs sm:text-sm text-slate-600";

      const check = document.createElement("span");
      check.className = "text-green-600 font-extrabold shrink-0";
      check.textContent = "✓";

      const label = document.createElement("span");
      label.className = "leading-snug";
      label.textContent = item;

      row.appendChild(check);
      row.appendChild(label);
      grid.appendChild(row);
    });

    container.appendChild(grid);
  } else {
    const p = document.createElement("p");
    p.className = "text-xs sm:text-sm text-slate-600 leading-relaxed";
    p.textContent = text;
    container.appendChild(p);
  }
}

function bukaModal(id) {
  const car = CARS_DATA.find((c) => c.id === id);
  if (!car) return;

  // Gunakan array 'galeri' jika ada, atau fallback ke 1 foto 'gambar'
  currentGallery =
    Array.isArray(car.galeri) && car.galeri.length > 0
      ? car.galeri
      : [car.gambar];
  currentSlideIndex = 0;
  renderModalSlide();

  document.getElementById("modal-badge").textContent = car.status;
  document.getElementById("modal-category").textContent = car.kategori;
  document.getElementById("modal-title").textContent = car.nama;
  document.getElementById("modal-price").textContent = formatRupiah(car.harga);
  document.getElementById("modal-year").textContent = car.tahun;
  document.getElementById("modal-km").textContent = car.km;
  document.getElementById("modal-trans").textContent = car.transmisi;
  document.getElementById("modal-tax").textContent = car.pajak;

  renderDeskripsiModal(car.deskripsi);

  document.getElementById("modal-wa-btn").onclick = () => {
    bukaWhatsApp(
      `Halo Admin ${SHOWROOM_CONFIG.namaShowroom} Depok, saya mau tanya detail dan jadwal cek unit *${car.nama}* (${formatRupiah(car.harga)}).`,
    );
  };

  document.getElementById("modal-calc-btn").onclick = () => {
    tutupModal();
    document.getElementById("calc-car-select").value = car.id;
    document.getElementById("calc-price").value = car.harga;
    updateKalkulator();
    document
      .getElementById("kalkulator")
      .scrollIntoView({ behavior: "smooth" });
  };

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function tutupModal() {
  modal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

document
  .getElementById("modal-close-btn")
  .addEventListener("click", tutupModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) tutupModal();
});

document.addEventListener("keydown", (e) => {
  if (modal.classList.contains("hidden")) return;
  if (e.key === "Escape") tutupModal();
  if (e.key === "ArrowLeft") geserSlide(-1);
  if (e.key === "ArrowRight") geserSlide(1);
});

// =========================================================
// 6. KALKULATOR SIMULASI KREDIT
// =========================================================
let selectedTenor = 4;
const calcSelect = document.getElementById("calc-car-select");
const calcPriceInput = document.getElementById("calc-price");
const calcDpSlider = document.getElementById("calc-dp-percent");

CARS_DATA.forEach((car) => {
  const opt = document.createElement("option");
  opt.value = car.id;
  opt.textContent = `${car.nama} — ${formatRupiah(car.harga)}`;
  calcSelect.appendChild(opt);
});

calcSelect.addEventListener("change", (e) => {
  const car = CARS_DATA.find((c) => c.id == e.target.value);
  if (car) {
    calcPriceInput.value = car.harga;
    updateKalkulator();
  }
});

calcPriceInput.addEventListener("input", () => {
  calcSelect.value = "";
  updateKalkulator();
});

calcDpSlider.addEventListener("input", updateKalkulator);

document.querySelectorAll(".tenor-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tenor-btn").forEach((b) => {
      b.classList.remove("bg-accent", "text-white", "border-accent");
      b.classList.add("bg-slate-900", "text-slate-300", "border-slate-600");
    });
    btn.classList.add("bg-accent", "text-white", "border-accent");
    btn.classList.remove("bg-slate-900", "text-slate-300", "border-slate-600");
    selectedTenor = parseInt(btn.dataset.tenor);
    updateKalkulator();
  });
});

function updateKalkulator() {
  const harga = Math.max(0, parseInt(calcPriceInput.value) || 0);
  const dpPercent = parseInt(calcDpSlider.value);
  const hasil = hitungEstimasiCicilan(harga, dpPercent, selectedTenor);

  document.getElementById("dp-percent-label").textContent = dpPercent;
  document.getElementById("dp-nominal-label").textContent = formatRupiah(
    hasil.dpNominal,
  );
  document.getElementById("calc-monthly-result").textContent = formatRupiah(
    hasil.cicilanBulan,
  );
  document.getElementById("res-tenor").textContent = selectedTenor * 12;
  document.getElementById("res-price").textContent = formatRupiah(harga);
  document.getElementById("res-dp").textContent = formatRupiah(hasil.dpNominal);
  document.getElementById("res-loan").textContent = formatRupiah(
    hasil.pokokHutang,
  );
}

document.getElementById("btn-kirim-simulasi").addEventListener("click", () => {
  const carId = calcSelect.value;
  const car = CARS_DATA.find((c) => c.id == carId);
  const namaUnit = car ? car.nama : "Unit Mobil Pilihan";
  const harga = parseInt(calcPriceInput.value) || 0;
  const dpPercent = parseInt(calcDpSlider.value);
  const hasil = hitungEstimasiCicilan(harga, dpPercent, selectedTenor);

  const pesan =
    `Halo Admin ${SHOWROOM_CONFIG.namaShowroom} Depok, saya ingin mengajukan simulasi kredit:\n` +
    `• Unit: ${namaUnit}\n` +
    `• Harga: ${formatRupiah(harga)}\n` +
    `• DP (${dpPercent}%): ${formatRupiah(hasil.dpNominal)}\n` +
    `• Tenor: ${selectedTenor} Tahun (${selectedTenor * 12} bln)\n` +
    `• Estimasi Cicilan: ${formatRupiah(hasil.cicilanBulan)}/bln\n\n` +
    `Mohon info rincian TDP dan angsuran resminya ya. Terima kasih.`;

  bukaWhatsApp(pesan);
});

// =========================================================
// 7. FAQ ACCORDION & RENDER AWAL
// =========================================================
document.querySelectorAll(".faq-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector(".faq-icon");
    content.classList.toggle("hidden");
    icon.textContent = content.classList.contains("hidden") ? "+" : "−";
  });
});

renderKatalog();
updateKalkulator();
