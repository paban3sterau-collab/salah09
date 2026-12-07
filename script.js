/* ============================================================================
- DASHBOARD KETAHANAN PANGAN TNI AU — SWA BHUWANA PAKSA
- File: script.js
- ============================================================================ */

const WORKER_API_URL = "https://ketahananpangantniangkatanudara.paban3sterau.workers.dev";

const FIREBASE_CONFIG = {
    // apiKey: "YOUR_API_KEY",
    // authDomain: "YOUR_PROJECT.firebaseapp.com",
    // databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    // projectId: "YOUR_PROJECT_ID",
    // storageBucket: "YOUR_PROJECT.appspot.com",
    // messagingSenderId: "YOUR_SENDER_ID",
    // appId: "YOUR_APP_ID"
};
const FIREBASE_DB_PATH = "ketahanan_pangan_tniau_v2";
const LOCAL_STORAGE_KEY = "ketahanan_pangan_tniau_data_v2";

const DATA_WILAYAH_LANUD = {
    "KODAU I": {
        "Lanud Halim Perdanakusuma (Jakarta)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Pertanian", komoditas: "Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Atang Sendjaja (Bogor)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Husein Sastranegara (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Roesmin Nurjadin (Pekanbaru)": [
            { sektor: "Pertanian", komoditas: "Jagung Hibrida", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Supadio (Pontianak)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Suryadarma (Kalijati)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Soewondo (Medan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raden Sadjad (Ranai)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sulaiman (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Iskandar Muda (Aceh)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sri Mulyono Herlambang (Palembang)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sutan Sjahrir (Padang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raja Haji Fisabilillah (Tanjung Pinang)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Wiriadinata (Tasikmalaya)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Maimun Saleh (Sabang)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud H.A.S. Hanandjoeddin (Tanjung Pandan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Hang Nadim (Batam)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pangeran M. Bun Yamin (Lampung)": [
            { sektor: "Pertanian", komoditas: "Singkong & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Harry Hadisoemantri (Singkawang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sugiri Sukani (Majalengka)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Iskandar (Pangkalan Bun)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Ageng Tirtayasa (Serang)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Saleh Basarah (Rumpin Bogor)": [
            { sektor: "Pertanian", komoditas: "Jagung & Singkong", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU II": {
        "Lanud Iswahjudi (Madiun)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Abdulrachman Saleh (Malang)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Hasanuddin (Makassar)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sam Ratulangi (Manado)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud El Tari (Kupang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kacang Tanah", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adisutjipto (Yogyakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adi Soemarmo (Surakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Anang Busra (Tarakan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Muljono (Surabaya)": [
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dhomber (Balikpapan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud I Gusti Ngurah Rai (Bali)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud TGKH. M. Zainuddin Abdul Madjid (Mataram)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sjamsudin Noor (Banjarmasin)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Haluoleo (Kendari)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Jenderal Besar Soedirman (Purbalingga)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU III": {
        "Lanud Manuhua (Biak)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Umbi-umbian", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Silas Papare (Jayapura)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pattimura (Ambon)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Johannes Abraham Dimara (Merauke)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Leo Wattimena (Morotai)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kelapa", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Yohanis Kapiyau (Timika)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Perikanan", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dumatubun (Langgur)": [
            { sektor: "Pertanian", komoditas: "Umbi-umbian & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud IG. Dewanto (Saumlaki)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    }
};

const OPSI_SEKTOR = ["Pertanian", "Perkebunan", "Peternakan", "Perikanan"];

const el = {
    jamWib: document.getElementById("jam-wib"),
    jamWita: document.getElementById("jam-wita"),
    jamWit: document.getElementById("jam-wit"),
    cardJamWib: document.getElementById("card-jam-wib"),
    cardJamWita: document.getElementById("card-jam-wita"),
    cardJamWit: document.getElementById("card-jam-wit"),
    tanggalOperasiHeader: document.getElementById("tanggal-operasi-header"),
    statusSinkron: document.getElementById("status-sinkron"),
    btnUpdateWaktu: document.getElementById("btn-update-waktu"),
    layoutUtama: document.getElementById("layout-utama"),
    btnToggleLebar: document.getElementById("btn-toggle-lebar"),
    judulForm: document.getElementById("judul-form"),
    form: document.getElementById("form-pangan"),
    kodau: document.getElementById("kodau"),
    lanud: document.getElementById("lanud"),
    tanggal: document.getElementById("tanggal"),
    pelapor: document.getElementById("pelapor"),
    btnTambahKomoditasRow: document.getElementById("btn-tambah-komoditas-row"),
    bulkList: document.getElementById("bulk-komoditas-list"),
    btnSimpanForm: document.getElementById("btn-simpan-form"),
    btnBatalEdit: document.getElementById("btn-batal-edit"),
    aktivitasTerbaru: document.getElementById("aktivitas-terbaru"),
    filterKodau: document.getElementById("filter-kodau"),
    filterLanud: document.getElementById("filter-lanud"),
    filterCari: document.getElementById("filter-cari"),
    kpiJumlah: document.getElementById("kpi-jumlah"),
    totalLuas: document.getElementById("total-luas"),
    totalHasil: document.getElementById("total-hasil"),
    outputTbody: document.getElementById("output-tbody"),
    btnDownloadExcel: document.getElementById("btn-download-excel")
};

let dbRef = null;
let stateRecords = [];
let editingLanudKey = null;
let recentHighlightKey = null;

function formatClockForTimeZone(dateObj, timeZone) {
    return new Intl.DateTimeFormat("id-ID", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    })
        .format(dateObj)
        .replace(/\./g, ":");
}

function getTodayDateWIB() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    return `${map.year}-${map.month}-${map.day}`;
}

function getNowTimestampWIB() {
    const now = new Date();
    const tgl = getTodayDateWIB();
    const jam = formatClockForTimeZone(now, "Asia/Jakarta");
    return `${tgl} ${jam} WIB`;
}

function normalizeDateInput(val) {
    const raw = String(val ?? "").trim();
    if (!raw) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const dmy = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
    return "";
}

function formatDateDMY(val) {
    const raw = String(val ?? "").trim();
    if (!raw) return "-";
    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;
    return raw;
}

function updateClocks() {
    const now = new Date();
    const wib = formatClockForTimeZone(now, "Asia/Jakarta");
    const wita = formatClockForTimeZone(now, "Asia/Makassar");
    const wit = formatClockForTimeZone(now, "Asia/Jayapura");

    if (el.jamWib) el.jamWib.textContent = wib;
    if (el.jamWita) el.jamWita.textContent = wita;
    if (el.jamWit) el.jamWit.textContent = wit;

    if (el.cardJamWib) el.cardJamWib.textContent = `${wib} WIB`;
    if (el.cardJamWita) el.cardJamWita.textContent = `${wita} WITA`;
    if (el.cardJamWit) el.cardJamWit.textContent = `${wit} WIT`;

    if (el.tanggalOperasiHeader) {
        const tanggalIndo = new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta",
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        }).format(now).toUpperCase();
        el.tanggalOperasiHeader.textContent = tanggalIndo;
    }
}

function makeLanudKey(kodau, lanud) {
    return `${kodau || ""}__${lanud || ""}`;
}

function parseNumber(val) {
    const num = parseFloat(String(val ?? "").replace(",", "."));
    return Number.isFinite(num) && num >= 0 ? num : 0;
}

function formatNumber(val) {
    const num = parseNumber(val);
    return Number.isInteger(num) ? String(num) : num.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function buildInitialRecords() {
    const today = getTodayDateWIB();
    const records = [];
    Object.entries(DATA_WILAYAH_LANUD).forEach(([kodau, lanudMap]) => {
        Object.entries(lanudMap).forEach(([lanud, komoditasArr]) => {
            komoditasArr.forEach((item, idx) => {
                records.push({
                    id: `${kodau}__${lanud}__${idx}`,
                    tanggal: today,
                    kodau,
                    lanud,
                    sektor: item.sektor || "Pertanian",
                    komoditas: item.komoditas || "",
                    masaTanam: normalizeDateInput(item.masaTanam),
                    masaPanen: normalizeDateInput(item.masaPanen),
                    luas: parseNumber(item.luas),
                    hasil: parseNumber(item.hasil),
                    kondisi: item.kondisi || "Sesuai",
                    keterangan: item.keterangan || "",
                    pelapor: "Tim Satgas Hanpangan Satuan",
                    updateTerakhir: `Data awal (${today})`,
                    isUpdated: false,
                    updatedAtMs: 0
                });
            });
        });
    });
    return records;
}

function saveLocal() {
    try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateRecords));
    } catch (_) {}
}

function loadLocal() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : null;
    } catch (_) {
        return null;
    }
}

function setStatusBadge(text, isOnline = false) {
    if (!el.statusSinkron) return;
    el.statusSinkron.textContent = text;
    el.statusSinkron.className = isOnline ? "status-badge online" : "status-badge";
}

function initFirebaseIfConfigured() {
    const hasFirebase =
        typeof firebase !== "undefined" &&
        FIREBASE_CONFIG &&
        FIREBASE_CONFIG.apiKey &&
        FIREBASE_CONFIG.databaseURL;

    if (!hasFirebase) return false;

    try {
        if (!firebase.apps.length) {
            firebase.initializeApp(FIREBASE_CONFIG);
        }
        dbRef = firebase.database().ref(FIREBASE_DB_PATH);
        setStatusBadge("", true);
        dbRef.on("value", (snap) => {
            const val = snap.val();
            if (val) {
                stateRecords = Array.isArray(val) ? val : Object.values(val);
                saveLocal();
            } else {
                stateRecords = loadLocal() || buildInitialRecords();
                dbRef.set(stateRecords);
            }
            renderAll();
        });
        return true;
    } catch (_) {
        return false;
    }
}

async function initStorage() {
    stateRecords = loadLocal() || buildInitialRecords();
    saveLocal();
    setStatusBadge("", false);
    renderAll();

    if (initFirebaseIfConfigured()) return;

    if (!WORKER_API_URL) return;

    try {
        const res = await fetch(WORKER_API_URL, { method: "GET" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const remoteRecords = Array.isArray(data) ? data : data?.records;
        if (Array.isArray(remoteRecords) && remoteRecords.length > 0) {
            stateRecords = remoteRecords;
            saveLocal();
            renderAll();
        }
        setStatusBadge("", true);
    } catch (_) {
        setStatusBadge("", false);
    }
}

function persistRecords() {
    saveLocal();

    if (dbRef) {
        dbRef.set(stateRecords).catch(() => {});
    }

    if (WORKER_API_URL) {
        fetch(WORKER_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ records: stateRecords })
        })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                setStatusBadge("", true);
            })
            .catch(() => {});
    }
}

function populateLanudSelect(kodauValue, selectedLanud = "") {
    el.lanud.innerHTML = "";
    if (!kodauValue || !DATA_WILAYAH_LANUD[kodauValue]) {
        el.lanud.disabled = true;
        el.lanud.innerHTML = `<option value="">-- Pilih KODAU Terlebih Dahulu --</option>`;
        return;
    }
    el.lanud.disabled = false;
    el.lanud.innerHTML = `<option value="">-- Pilih Satuan / Lanud --</option>`;
    Object.keys(DATA_WILAYAH_LANUD[kodauValue]).forEach((lanudName) => {
        const opt = document.createElement("option");
        opt.value = lanudName;
        opt.textContent = lanudName;
        if (lanudName === selectedLanud) opt.selected = true;
        el.lanud.appendChild(opt);
    });
}

function createBulkCard(item = {}) {
    const card = document.createElement("div");
    const isTidakSesuai = item.kondisi === "Tidak Sesuai";
    card.className = `bulk-item-card${isTidakSesuai ? " is-tidak-sesuai" : ""}`;

    const sektorOptions = OPSI_SEKTOR.map(
        (s) => `<option value="${s}" ${item.sektor === s ? "selected" : ""}>${s}</option>`
    ).join("");

    const tanamIso = escapeHtml(normalizeDateInput(item.masaTanam));
    const panenIso = escapeHtml(normalizeDateInput(item.masaPanen));

    card.innerHTML = `
        <div class="bulk-item-top">
            <input
                type="text"
                class="bulk-komoditas-nama"
                placeholder="Nama Komoditas (mis. Padi, Jagung)"
                value="${escapeHtml(item.komoditas || "")}"
                required
            >
            <select class="bulk-sektor" aria-label="Sektor">${sektorOptions}</select>
            <button type="button" class="btn-hapus-baris-bulk" title="Hapus komoditas">&times;</button>
        </div>
        <div class="bulk-kondisi-row">
            <select class="bulk-kondisi-lapangan" aria-label="Kondisi Lapangan">
                <option value="Sesuai" ${item.kondisi !== "Tidak Sesuai" ? "selected" : ""}>Sesuai</option>
                <option value="Tidak Sesuai" ${isTidakSesuai ? "selected" : ""}>Tidak Sesuai</option>
            </select>
            <input
                type="text"
                class="bulk-keterangan-lapangan"
                placeholder="Keterangan / catatan lapangan (opsional)"
                value="${escapeHtml(item.keterangan || "")}"
            >
        </div>
        <div class="bulk-item-grid">
            <div class="bulk-mini-field">
                <label>Masa Tanam</label>
                <input type="date" class="bulk-masa-tanam" value="${tanamIso}">
            </div>
            <div class="bulk-mini-field">
                <label>Masa Panen</label>
                <input type="date" class="bulk-masa-panen" value="${panenIso}">
            </div>
            <div class="bulk-mini-field">
                <label>Luas Lahan (M)</label>
                <input type="number" step="any" min="0" class="bulk-luas" value="${parseNumber(item.luas)}">
            </div>
            <div class="bulk-mini-field">
                <label>Hasil Panen (Ton)</label>
                <input type="number" step="any" min="0" class="bulk-hasil" value="${parseNumber(item.hasil)}">
            </div>
        </div>
    `;

    const selKondisi = card.querySelector(".bulk-kondisi-lapangan");
    selKondisi.addEventListener("change", () => {
        card.classList.toggle("is-tidak-sesuai", selKondisi.value === "Tidak Sesuai");
    });

    card.querySelector(".btn-hapus-baris-bulk").addEventListener("click", () => {
        card.remove();
        refreshBulkTotalsBar();
    });

    card.querySelectorAll(".bulk-luas, .bulk-hasil").forEach((inp) => {
        inp.addEventListener("input", refreshBulkTotalsBar);
    });

    return card;
}

function refreshBulkTotalsBar() {
    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    let totalsBar = el.bulkList.querySelector(".bulk-totals-bar");

    if (!cards.length) {
        if (totalsBar) totalsBar.remove();
        if (!el.bulkList.querySelector(".bulk-empty")) {
            el.bulkList.innerHTML = `<p class="bulk-empty">Belum ada komoditas. Klik <strong>+ Komoditas</strong> untuk menambah.</p>`;
        }
        return;
    }

    let sumLuas = 0;
    let sumHasil = 0;
    cards.forEach((c) => {
        sumLuas += parseNumber(c.querySelector(".bulk-luas")?.value);
        sumHasil += parseNumber(c.querySelector(".bulk-hasil")?.value);
    });

    if (!totalsBar) {
        totalsBar = document.createElement("div");
        totalsBar.className = "bulk-totals-bar";
        el.bulkList.prepend(totalsBar);
    }
    totalsBar.innerHTML = `
        <span>Item: <strong>${cards.length}</strong></span>
        <span>Luas: <strong>${formatNumber(sumLuas)} M</strong></span>
        <span>Hasil: <strong>${formatNumber(sumHasil)} Ton</strong></span>
    `;
}

function loadBulkKomoditasForLanud(kodau, lanud) {
    el.bulkList.innerHTML = "";
    if (!kodau || !lanud) {
        el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
        return;
    }

    const existing = stateRecords.filter((r) => r.kodau === kodau && r.lanud === lanud);
    const sourceItems = existing.length
        ? existing
        : (DATA_WILAYAH_LANUD[kodau]?.[lanud] || []);

    if (existing.length) {
        if (!el.tanggal.value) el.tanggal.value = existing[0].tanggal || getTodayDateWIB();
        if (!el.pelapor.value && existing[0].pelapor && existing[0].pelapor !== "Tim Satgas Hanpangan Satuan") {
            el.pelapor.value = existing[0].pelapor;
        }
    } else if (!el.tanggal.value) {
        el.tanggal.value = getTodayDateWIB();
    }

    sourceItems.forEach((item) => {
        el.bulkList.appendChild(createBulkCard(item));
    });
    refreshBulkTotalsBar();
}

function resetForm() {
    editingLanudKey = null;
    el.judulForm.textContent = "Update Semua Komoditas Lanud";
    el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";
    el.btnBatalEdit.hidden = true;
    el.kodau.value = "";
    populateLanudSelect("");
    el.tanggal.value = getTodayDateWIB();
    el.pelapor.value = "";
    el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
    renderAll();
}

function groupRecordsByLanud(records) {
    const map = new Map();

    records.forEach((rec) => {
        const key = makeLanudKey(rec.kodau, rec.lanud);
        if (!map.has(key)) {
            map.set(key, {
                key,
                kodau: rec.kodau,
                lanud: rec.lanud,
                tanggal: rec.tanggal || getTodayDateWIB(),
                pelapor: rec.pelapor || "Tim Satgas Hanpangan Satuan",
                updateTerakhir: rec.updateTerakhir || `Data awal (${rec.tanggal || getTodayDateWIB()})`,
                isUpdated: Boolean(rec.isUpdated),
                updatedAtMs: Number(rec.updatedAtMs || 0),
                totalLuas: 0,
                totalHasil: 0,
                items: []
            });
        }
        const grp = map.get(key);
        grp.items.push(rec);
        grp.totalLuas += parseNumber(rec.luas);
        grp.totalHasil += parseNumber(rec.hasil);
        if (rec.tanggal && rec.tanggal > grp.tanggal) grp.tanggal = rec.tanggal;
        if (rec.pelapor) grp.pelapor = rec.pelapor;
        if (Number(rec.updatedAtMs || 0) >= grp.updatedAtMs && rec.updateTerakhir) {
            grp.updatedAtMs = Number(rec.updatedAtMs || 0);
            grp.updateTerakhir = rec.updateTerakhir;
            grp.isUpdated = Boolean(rec.isUpdated);
        }
    });

    const kodauOrder = { "KODAU I": 1, "KODAU II": 2, "KODAU III": 3 };
    return Array.from(map.values()).sort((a, b) => {
        const ka = kodauOrder[a.kodau] ?? 99;
        const kb = kodauOrder[b.kodau] ?? 99;
        if (ka !== kb) return ka - kb;
        return a.lanud.localeCompare(b.lanud, "id");
    });
}

function getFilteredRecords() {
    const fKodau = el.filterKodau.value;
    const fLanud = el.filterLanud.value;
    const q = (el.filterCari.value || "").trim().toLowerCase();

    return stateRecords.filter((r) => {
        if (fKodau !== "ALL" && r.kodau !== fKodau) return false;
        if (fLanud !== "ALL" && r.lanud !== fLanud) return false;
        if (q) {
            const hay = `${r.kodau} ${r.lanud} ${r.sektor} ${r.komoditas} ${r.pelapor} ${r.keterangan} ${r.kondisi}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
}

function populateFilterLanud() {
    const selectedKodau = el.filterKodau.value;
    const prevLanud = el.filterLanud.value;
    const lanudSet = new Set();

    Object.entries(DATA_WILAYAH_LANUD).forEach(([kodau, lanudMap]) => {
        if (selectedKodau === "ALL" || selectedKodau === kodau) {
            Object.keys(lanudMap).forEach((l) => lanudSet.add(l));
        }
    });
    stateRecords.forEach((r) => {
        if (selectedKodau === "ALL" || selectedKodau === r.kodau) {
            if (r.lanud) lanudSet.add(r.lanud);
        }
    });

    const sortedLanud = Array.from(lanudSet).sort((a, b) => a.localeCompare(b, "id"));
    el.filterLanud.innerHTML = `<option value="ALL">Semua Lanud (${sortedLanud.length})</option>`;
    sortedLanud.forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l;
        opt.textContent = l;
        if (l === prevLanud) opt.selected = true;
        el.filterLanud.appendChild(opt);
    });
}

function renderKPI(filteredRecords) {
    const sumLuas = filteredRecords.reduce((acc, r) => acc + parseNumber(r.luas), 0);
    const sumHasil = filteredRecords.reduce((acc, r) => acc + parseNumber(r.hasil), 0);

    el.kpiJumlah.textContent = `${filteredRecords.length} Data`;
    el.totalLuas.textContent = `${formatNumber(sumLuas)} M`;
    el.totalHasil.textContent = `${formatNumber(sumHasil)} Ton`;
}

function renderActivityBanner(groups) {
    if (!el.aktivitasTerbaru) return;

    const latestUpdated = [...stateRecords]
        .filter((r) => r.isUpdated && Number(r.updatedAtMs || 0) > 0)
        .sort((a, b) => Number(b.updatedAtMs) - Number(a.updatedAtMs))[0];

    if (latestUpdated) {
        el.aktivitasTerbaru.className = "aktivitas-bar terupdate";
        el.aktivitasTerbaru.innerHTML = `
            Update terbaru: <strong>${escapeHtml(latestUpdated.lanud)}</strong> (${escapeHtml(latestUpdated.kodau)}) &bull;
            Komoditas <strong>${escapeHtml(latestUpdated.komoditas)}</strong> &bull;
            Pelapor: <strong>${escapeHtml(latestUpdated.pelapor)}</strong> &bull;
            <span>${escapeHtml(latestUpdated.updateTerakhir)}</span>
        `;
        return;
    }

    el.aktivitasTerbaru.className = "aktivitas-bar";
    el.aktivitasTerbaru.innerHTML = `
        Menampilkan <strong>${groups.length}</strong> satuan/Lanud (${stateRecords.length} komoditas) per KODAU &amp; Lanud secara terkelompok (1 rumah).
    `;
}

function renderTable(groups) {
    el.outputTbody.innerHTML = "";

    if (!groups.length) {
        el.outputTbody.innerHTML = `
            <tr>
                <td colspan="11" style="text-align:center; padding:18px; color:#475569;">
                    Tidak ada data yang sesuai dengan filter saat ini.
                </td>
            </tr>
        `;
        return;
    }

    groups.forEach((grp, idx) => {
        const tr = document.createElement("tr");
        if (recentHighlightKey && grp.key === recentHighlightKey) {
            tr.classList.add("row-recent");
        }
        if (editingLanudKey && grp.key === editingLanudKey) {
            tr.classList.add("row-editing");
        }

        const sektorUnik = Array.from(new Set(grp.items.map((i) => i.sektor).filter(Boolean))).join(", ") || "-";

        const chipsHtml = grp.items
            .map((it) => {
                const tidakSesuai = it.kondisi === "Tidak Sesuai";
                const infoAngka = `${formatNumber(it.luas)} M &bull; ${formatNumber(it.hasil)} Ton`;
                const ket = it.keterangan ? ` (${escapeHtml(it.keterangan)})` : "";
                return `<span class="komoditas-chip ${tidakSesuai ? "komoditas-chip-tidak-sesuai" : ""}" data-rec-id="${escapeHtml(it.id)}">
                    <strong>${escapeHtml(it.komoditas)}</strong>: ${infoAngka}${ket}
                    ${tidakSesuai ? `<span class="badge-tidak-sesuai">Tidak Sesuai</span>` : ""}
                </span>`;
            })
            .join("");

        const jumlahBadge = `<span class="badge-jumlah-komoditas">${grp.items.length} Komoditas</span>`;

        const jadwalTanamHtml = grp.items
            .map((it) => `
                <div class="jadwal-item">
                    <strong>${escapeHtml(it.komoditas)}</strong>
                    <span>${escapeHtml(formatDateDMY(it.masaTanam))}</span>
                </div>
            `)
            .join("");

        const jadwalPanenHtml = grp.items
            .map((it) => `
                <div class="jadwal-item">
                    <strong>${escapeHtml(it.komoditas)}</strong>
                    <span>${escapeHtml(formatDateDMY(it.masaPanen))}</span>
                </div>
            `)
            .join("");

        const badgeClass = grp.isUpdated ? "badge-riwayat diedit" : "badge-riwayat";

        tr.innerHTML = `
            <td>${idx + 1}</td>
            <td class="cell-edit" data-lanud-key="${escapeHtml(grp.key)}" data-field="tanggal" title="Klik untuk edit tanggal">${escapeHtml(formatDateDMY(grp.tanggal))}</td>
            <td>${escapeHtml(grp.kodau)}</td>
            <td><strong>${escapeHtml(grp.lanud)}</strong></td>
            <td>${escapeHtml(sektorUnik)}</td>
            <td class="cell-komoditas-gabungan">
                <div class="komoditas-cell-wrap">
                    ${jumlahBadge}
                    <div class="komoditas-chip-list">${chipsHtml}</div>
                </div>
            </td>
            <td class="cell-jadwal-komoditas"><div class="jadwal-list">${jadwalTanamHtml}</div></td>
            <td class="cell-jadwal-komoditas"><div class="jadwal-list">${jadwalPanenHtml}</div></td>
            <td class="cell-edit" data-lanud-key="${escapeHtml(grp.key)}" data-field="pelapor" title="Klik untuk edit pelapor">${escapeHtml(grp.pelapor)}</td>
            <td class="cell-update-terakhir"><span class="${badgeClass}">${escapeHtml(grp.updateTerakhir)}</span></td>
            <td class="col-aksi">
                <div class="aksi-cell">
                    <button type="button" class="btn-edit" data-kodau="${escapeHtml(grp.kodau)}" data-lanud="${escapeHtml(grp.lanud)}">
                        Update Lanud
                    </button>
                </div>
            </td>
        `;

        const btnEdit = tr.querySelector(".btn-edit");
        if (btnEdit) {
            btnEdit.addEventListener("click", () => {
                startEditLanud(grp.kodau, grp.lanud);
            });
        }

        tr.querySelectorAll(".komoditas-chip").forEach((chipEl) => {
            chipEl.addEventListener("click", () => {
                const recId = chipEl.getAttribute("data-rec-id");
                const targetRec = stateRecords.find((r) => r.id === recId);
                if (targetRec) openInlineCommodityEditor(chipEl, targetRec);
            });
        });

        tr.querySelectorAll(".cell-edit").forEach((cellEl) => {
            cellEl.addEventListener("click", () => {
                const field = cellEl.getAttribute("data-field");
                const lanudKey = cellEl.getAttribute("data-lanud-key");
                if (field === "tanggal") openInlineLanudDateEditor(cellEl, lanudKey);
                if (field === "pelapor") openInlineLanudReporterEditor(cellEl, lanudKey);
            });
        });

        el.outputTbody.appendChild(tr);
    });
}

function openInlineLanudDateEditor(cellEl, lanudKey) {
    if (cellEl.querySelector("input")) return;
    const sample = stateRecords.find((r) => makeLanudKey(r.kodau, r.lanud) === lanudKey);
    const currentIso = normalizeDateInput(sample?.tanggal) || getTodayDateWIB();

    const input = document.createElement("input");
    input.type = "date";
    input.value = currentIso;
    input.className = "inline-edit-input";

    cellEl.innerHTML = "";
    cellEl.appendChild(input);
    input.focus();

    const commit = () => {
        const nextIso = normalizeDateInput(input.value);
        if (!nextIso) {
            renderAll();
            return;
        }
        const nowMs = Date.now();
        const stamp = getNowTimestampWIB();
        stateRecords = stateRecords.map((r) => {
            if (makeLanudKey(r.kodau, r.lanud) !== lanudKey) return r;
            return {
                ...r,
                tanggal: nextIso,
                updateTerakhir: `Diedit (${stamp})`,
                isUpdated: true,
                updatedAtMs: nowMs
            };
        });
        recentHighlightKey = lanudKey;
        persistRecords();
        renderAll();
    };

    input.addEventListener("change", commit);
    input.addEventListener("blur", commit);
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") renderAll();
    });
}

function openInlineLanudReporterEditor(cellEl, lanudKey) {
    if (cellEl.querySelector("input")) return;
    const sample = stateRecords.find((r) => makeLanudKey(r.kodau, r.lanud) === lanudKey);
    const currentVal = sample?.pelapor || "";

    const input = document.createElement("input");
    input.type = "text";
    input.value = currentVal;
    input.placeholder = "Pangkat, Nama, NRP";
    input.className = "inline-edit-input";

    cellEl.innerHTML = "";
    cellEl.appendChild(input);
    input.focus();
    input.select();

    let saved = false;
    const commit = () => {
        if (saved) return;
        saved = true;
        const trimmed = input.value.trim();
        if (!trimmed) {
            renderAll();
            return;
        }
        const nowMs = Date.now();
        const stamp = getNowTimestampWIB();
        stateRecords = stateRecords.map((r) => {
            if (makeLanudKey(r.kodau, r.lanud) !== lanudKey) return r;
            return {
                ...r,
                pelapor: trimmed,
                updateTerakhir: `Diedit (${stamp})`,
                isUpdated: true,
                updatedAtMs: nowMs
            };
        });
        recentHighlightKey = lanudKey;
        persistRecords();
        renderAll();
    };

    input.addEventListener("blur", commit);
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            commit();
        }
        if (e.key === "Escape") {
            saved = true;
            renderAll();
        }
    });
}

function openInlineCommodityEditor(chipEl, rec) {
    if (chipEl.dataset.editing === "true") return;
    chipEl.dataset.editing = "true";

    const sektorOpts = OPSI_SEKTOR.map(
        (s) => `<option value="${s}" ${rec.sektor === s ? "selected" : ""}>${s}</option>`
    ).join("");

    chipEl.innerHTML = `
        <div class="inline-chip-editor" onclick="event.stopPropagation()">
            <input type="text" class="inline-ed-komoditas" value="${escapeHtml(rec.komoditas)}" placeholder="Komoditas">
            <select class="inline-ed-sektor">${sektorOpts}</select>
            <input type="number" step="any" min="0" class="inline-ed-luas" value="${parseNumber(rec.luas)}" placeholder="Luas (M)">
            <input type="number" step="any" min="0" class="inline-ed-hasil" value="${parseNumber(rec.hasil)}" placeholder="Hasil (Ton)">
            <input type="date" class="inline-ed-tanam" value="${escapeHtml(normalizeDateInput(rec.masaTanam))}" title="Masa Tanam">
            <input type="date" class="inline-ed-panen" value="${escapeHtml(normalizeDateInput(rec.masaPanen))}" title="Masa Panen">
            <select class="inline-ed-kondisi">
                <option value="Sesuai" ${rec.kondisi !== "Tidak Sesuai" ? "selected" : ""}>Sesuai</option>
                <option value="Tidak Sesuai" ${rec.kondisi === "Tidak Sesuai" ? "selected" : ""}>Tidak Sesuai</option>
            </select>
            <input type="text" class="inline-ed-ket" value="${escapeHtml(rec.keterangan || "")}" placeholder="Keterangan">
            <div class="inline-chip-actions">
                <button type="button" class="inline-btn-save">Simpan</button>
                <button type="button" class="inline-btn-cancel">Batal</button>
            </div>
        </div>
    `;

    chipEl.querySelector(".inline-btn-cancel").addEventListener("click", (e) => {
        e.stopPropagation();
        renderAll();
    });

    chipEl.querySelector(".inline-btn-save").addEventListener("click", (e) => {
        e.stopPropagation();
        const nextKomoditas = chipEl.querySelector(".inline-ed-komoditas").value.trim();
        if (!nextKomoditas) {
            alert("Nama komoditas tidak boleh kosong.");
            return;
        }
        const nowMs = Date.now();
        const stamp = getNowTimestampWIB();
        const lanudKey = makeLanudKey(rec.kodau, rec.lanud);

        stateRecords = stateRecords.map((r) => {
            if (r.id !== rec.id) return r;
            return {
                ...r,
                komoditas: nextKomoditas,
                sektor: chipEl.querySelector(".inline-ed-sektor").value,
                luas: parseNumber(chipEl.querySelector(".inline-ed-luas").value),
                hasil: parseNumber(chipEl.querySelector(".inline-ed-hasil").value),
                masaTanam: normalizeDateInput(chipEl.querySelector(".inline-ed-tanam").value),
                masaPanen: normalizeDateInput(chipEl.querySelector(".inline-ed-panen").value),
                kondisi: chipEl.querySelector(".inline-ed-kondisi").value,
                keterangan: chipEl.querySelector(".inline-ed-ket").value.trim(),
                updateTerakhir: `Diedit (${stamp})`,
                isUpdated: true,
                updatedAtMs: nowMs
            };
        });

        recentHighlightKey = lanudKey;
        persistRecords();
        renderAll();
    });
}

function startEditLanud(kodau, lanud) {
    editingLanudKey = makeLanudKey(kodau, lanud);
    el.judulForm.textContent = `Update Komoditas: ${lanud}`;
    el.btnSimpanForm.textContent = "Simpan Perubahan Lanud";
    el.btnBatalEdit.hidden = false;

    el.kodau.value = kodau;
    populateLanudSelect(kodau, lanud);
    el.lanud.value = lanud;

    const existing = stateRecords.filter((r) => r.kodau === kodau && r.lanud === lanud);
    el.tanggal.value = normalizeDateInput(existing[0]?.tanggal) || getTodayDateWIB();
    el.pelapor.value = existing[0]?.pelapor && existing[0]?.pelapor !== "Tim Satgas Hanpangan Satuan"
        ? existing[0].pelapor
        : "";

    el.bulkList.innerHTML = "";
    const items = existing.length ? existing : (DATA_WILAYAH_LANUD[kodau]?.[lanud] || []);
    items.forEach((item) => {
        el.bulkList.appendChild(createBulkCard(item));
    });
    refreshBulkTotalsBar();

    renderAll();
    document.getElementById("bagian-input")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleFormSubmit(e) {
    e.preventDefault();

    const kodau = el.kodau.value.trim();
    const lanud = el.lanud.value.trim();
    const tanggal = normalizeDateInput(el.tanggal.value) || getTodayDateWIB();
    const pelapor = el.pelapor.value.trim();

    if (!kodau || !lanud) {
        alert("Silakan pilih KODAU dan Satuan / Lanud terlebih dahulu.");
        return;
    }
    if (!pelapor) {
        alert("Silakan isi Perwira / Petugas Pelapor.");
        el.pelapor.focus();
        return;
    }

    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    if (!cards.length) {
        alert("Minimal harus ada 1 komoditas untuk disimpan.");
        return;
    }

    const parsedItems = [];
    for (const card of cards) {
        const nama = card.querySelector(".bulk-komoditas-nama")?.value.trim() || "";
        if (!nama) {
            alert("Nama komoditas wajib diisi pada setiap baris.");
            card.querySelector(".bulk-komoditas-nama")?.focus();
            return;
        }
        parsedItems.push({
            sektor: card.querySelector(".bulk-sektor")?.value || "Pertanian",
            komoditas: nama,
            masaTanam: normalizeDateInput(card.querySelector(".bulk-masa-tanam")?.value),
            masaPanen: normalizeDateInput(card.querySelector(".bulk-masa-panen")?.value),
            luas: parseNumber(card.querySelector(".bulk-luas")?.value),
            hasil: parseNumber(card.querySelector(".bulk-hasil")?.value),
            kondisi: card.querySelector(".bulk-kondisi-lapangan")?.value || "Sesuai",
            keterangan: card.querySelector(".bulk-keterangan-lapangan")?.value.trim() || ""
        });
    }

    const nowMs = Date.now();
    const stamp = getNowTimestampWIB();
    const targetKey = makeLanudKey(kodau, lanud);

    const remainingRecords = stateRecords.filter((r) => makeLanudKey(r.kodau, r.lanud) !== targetKey);
    const updatedLanudRecords = parsedItems.map((item, idx) => ({
        id: `${kodau}__${lanud}__${nowMs}__${idx}`,
        tanggal,
        kodau,
        lanud,
        sektor: item.sektor,
        komoditas: item.komoditas,
        masaTanam: item.masaTanam,
        masaPanen: item.masaPanen,
        luas: item.luas,
        hasil: item.hasil,
        kondisi: item.kondisi,
        keterangan: item.keterangan,
        pelapor,
        updateTerakhir: `Update (${stamp})`,
        isUpdated: true,
        updatedAtMs: nowMs
    }));

    stateRecords = [...remainingRecords, ...updatedLanudRecords];
    recentHighlightKey = targetKey;
    persistRecords();
    resetForm();
}

function downloadExcel() {
    if (typeof XLSX === "undefined") {
        alert("Library Excel (SheetJS) belum termuat. Periksa koneksi internet Anda.");
        return;
    }

    const filtered = getFilteredRecords();
    const groups = groupRecordsByLanud(filtered);

    const rows = [];
    groups.forEach((grp, gIdx) => {
        grp.items.forEach((it) => {
            rows.push({
                "No Lanud": gIdx + 1,
                "Tanggal": formatDateDMY(grp.tanggal),
                "KODAU": grp.kodau,
                "Lanud": grp.lanud,
                "Sektor": it.sektor,
                "Komoditas": it.komoditas,
                "Masa Tanam": formatDateDMY(it.masaTanam),
                "Masa Panen": formatDateDMY(it.masaPanen),
                "Luas Lahan (M)": parseNumber(it.luas),
                "Hasil Panen (Ton)": parseNumber(it.hasil),
                "Kondisi": it.kondisi || "Sesuai",
                "Keterangan": it.keterangan || "",
                "Pelapor": grp.pelapor,
                "Update Terakhir": grp.updateTerakhir
            });
        });
    });

    const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ Keterangan: "Tidak ada data" }]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Ketahanan Pangan TNI AU");

    const fileName = `Ketahanan_Pangan_TNI_AU_${getTodayDateWIB()}.xlsx`;
    XLSX.writeFile(wb, fileName);
}

function renderAll() {
    populateFilterLanud();
    const filteredRecords = getFilteredRecords();
    const groups = groupRecordsByLanud(filteredRecords);
    renderKPI(filteredRecords);
    renderActivityBanner(groups);
    renderTable(groups);
}

function bindEvents() {
    if (el.btnUpdateWaktu) {
        el.btnUpdateWaktu.addEventListener("click", updateClocks);
    }

    if (el.btnToggleLebar && el.layoutUtama) {
        el.btnToggleLebar.addEventListener("click", () => {
            const expanded = el.layoutUtama.classList.toggle("is-wide");
            el.btnToggleLebar.setAttribute("aria-pressed", String(expanded));
            el.btnToggleLebar.textContent = expanded ? "Kecilkan Tabel" : "Perlebar Tabel";
        });
    }

    if (el.kodau) {
        el.kodau.addEventListener("change", () => {
            populateLanudSelect(el.kodau.value, "");
            loadBulkKomoditasForLanud(el.kodau.value, "");
        });
    }

    if (el.lanud) {
        el.lanud.addEventListener("change", () => {
            loadBulkKomoditasForLanud(el.kodau.value, el.lanud.value);
        });
    }

    if (el.btnTambahKomoditasRow) {
        el.btnTambahKomoditasRow.addEventListener("click", () => {
            if (!el.kodau.value || !el.lanud.value) {
                alert("Silakan pilih KODAU dan Satuan / Lanud terlebih dahulu.");
                return;
            }
            const emptyMsg = el.bulkList.querySelector(".bulk-empty");
            if (emptyMsg) emptyMsg.remove();
            el.bulkList.appendChild(createBulkCard({ kondisi: "Sesuai" }));
            refreshBulkTotalsBar();
        });
    }

    if (el.form) {
        el.form.addEventListener("submit", handleFormSubmit);
    }

    if (el.btnBatalEdit) {
        el.btnBatalEdit.addEventListener("click", resetForm);
    }

    if (el.filterKodau) {
        el.filterKodau.addEventListener("change", () => {
            el.filterLanud.value = "ALL";
            renderAll();
        });
    }

    if (el.filterLanud) {
        el.filterLanud.addEventListener("change", renderAll);
    }

    if (el.filterCari) {
        el.filterCari.addEventListener("input", renderAll);
    }

    if (el.btnDownloadExcel) {
        el.btnDownloadExcel.addEventListener("click", downloadExcel);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateClocks();
    setInterval(updateClocks, 1000);
    if (el.tanggal && !el.tanggal.value) {
        el.tanggal.value = getTodayDateWIB();
    }
    bindEvents();
    initStorage();
});
