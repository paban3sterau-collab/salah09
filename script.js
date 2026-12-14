/* ============================================================================
 * DASHBOARD KETAHANAN PANGAN TNI ANGKATAN UDARA — MARKAS BESAR TNI ANGKATAN UDARA
 * File: script.js (STERAU = Admin, KOOPSUDNAS & KODAU = Monitoring, Lanud = Satuan)
 * ============================================================================ */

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
const SESSION_STORAGE_KEY = "tniau_auth_session_v2";

const RUNNING_TEXT_SLOGAN = "STAF TERITORIAL TNI ANGKATAN UDARA";
const LEGACY_SLOGAN_TEXT =
    "Wujud Nyata Bakti TNI Angkatan Udara dalam Mendukung Swasembada Pangan Nasional dan Pengendalian Inflasi Daerah";

const DATA_WILAYAH_LANUD = {
    "KODAU I": {
        "Lanud Halim Perdanakusuma (Jakarta)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Pertanian", komoditas: "Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Atang Sendjaja (Bogor)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Husein Sastranegara (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Roesmin Nurjadin (Pekanbaru)": [
            { sektor: "Pertanian", komoditas: "Jagung Hibrida", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Supadio (Pontianak)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Suryadarma (Kalijati)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Soewondo (Medan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raden Sadjad (Ranai)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sulaiman (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Iskandar Muda (Aceh)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sri Mulyono Herlambang (Palembang)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sutan Sjahrir (Padang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raja Haji Fisabilillah (Tanjung Pinang)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Wiriadinata (Tasikmalaya)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Maimun Saleh (Sabang)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud H.A.S. Hanandjoeddin (Tanjung Pandan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Hang Nadim (Batam)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pangeran M. Bun Yamin (Lampung)": [
            { sektor: "Pertanian", komoditas: "Singkong & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Harry Hadisoemantri (Singkawang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sugiri Sukani (Majalengka)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Iskandar (Pangkalan Bun)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Ageng Tirtayasa (Serang)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Saleh Basarah (Rumpin Bogor)": [
            { sektor: "Pertanian", komoditas: "Jagung & Singkong", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU II": {
        "Lanud Iswahjudi (Madiun)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Abdulrachman Saleh (Malang)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Hasanuddin (Makassar)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sam Ratulangi (Manado)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud El Tari (Kupang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kacang Tanah", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adisutjipto (Yogyakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adi Soemarmo (Surakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Anang Busra (Tarakan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Muljono (Surabaya)": [
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dhomber (Balikpapan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud I Gusti Ngurah Rai (Bali)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud TGKH. M. Zainuddin Abdul Madjid (Mataram)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sjamsudin Noor (Banjarmasin)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Haluoleo (Kendari)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Jenderal Besar Soedirman (Purbalingga)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU III": {
        "Lanud Manuhua (Biak)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Umbi-umbian", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Silas Papare (Jayapura)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pattimura (Ambon)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Johannes Abraham Dimara (Merauke)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Leo Wattimena (Morotai)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kelapa", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Yohanis Kapiyau (Timika)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Perikanan", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dumatubun (Langgur)": [
            { sektor: "Pertanian", komoditas: "Umbi-umbian & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud IG. Dewanto (Saumlaki)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    }
};

/* ============================================================================
 * DAFTAR AKUN SISTEM:
 * - role: "admin"              -> STERAU (Admin penuh seluruh data & update)
 * - role: "monitor_koopsudnas" -> KOOPSUDNAS (Monitoring seluruh KODAU & Lanud)
 * - role: "monitor_kodau"      -> KODAU I / II / III (Monitoring wilayah KODAU saja)
 * - role: "lanud"              -> Akun masing-masing Lanud (Update Lanud sendiri)
 * ============================================================================ */
const AKUN_SISTEM = {
    sterau: {
        username: "sterau",
        password: "Sterau@2026",
        role: "admin",
        label: "ADMIN STERAU (MABES AU)",
        kodau: null,
        lanud: null
    },
    koopsudnas: {
        username: "koopsudnas",
        password: "Koopsudnas@2026",
        role: "monitor_koopsudnas",
        label: "MONITORING KOOPSUDNAS",
        kodau: null,
        lanud: null
    },
    kodau1: {
        username: "kodau1",
        password: "Kodau1@2026",
        role: "monitor_kodau",
        label: "MONITORING KODAU I",
        kodau: "KODAU I",
        lanud: null
    },
    kodau2: {
        username: "kodau2",
        password: "Kodau2@2026",
        role: "monitor_kodau",
        label: "MONITORING KODAU II",
        kodau: "KODAU II",
        lanud: null
    },
    kodau3: {
        username: "kodau3",
        password: "Kodau3@2026",
        role: "monitor_kodau",
        label: "MONITORING KODAU III",
        kodau: "KODAU III",
        lanud: null
    },
    halim: {
        username: "halim",
        password: "Halim@2026",
        role: "lanud",
        label: "Lanud Halim Perdanakusuma (Jakarta)",
        kodau: "KODAU I",
        lanud: "Lanud Halim Perdanakusuma (Jakarta)"
    },
    atang: {
        username: "atang",
        password: "Atang@2026",
        role: "lanud",
        label: "Lanud Atang Sendjaja (Bogor)",
        kodau: "KODAU I",
        lanud: "Lanud Atang Sendjaja (Bogor)"
    },
    husein: {
        username: "husein",
        password: "Husein@2026",
        role: "lanud",
        label: "Lanud Husein Sastranegara (Bandung)",
        kodau: "KODAU I",
        lanud: "Lanud Husein Sastranegara (Bandung)"
    },
    roesmin: {
        username: "roesmin",
        password: "Roesmin@2026",
        role: "lanud",
        label: "Lanud Roesmin Nurjadin (Pekanbaru)",
        kodau: "KODAU I",
        lanud: "Lanud Roesmin Nurjadin (Pekanbaru)"
    },
    supadio: {
        username: "supadio",
        password: "Supadio@2026",
        role: "lanud",
        label: "Lanud Supadio (Pontianak)",
        kodau: "KODAU I",
        lanud: "Lanud Supadio (Pontianak)"
    },
    suryadarma: {
        username: "suryadarma",
        password: "Suryadarma@2026",
        role: "lanud",
        label: "Lanud Suryadarma (Kalijati)",
        kodau: "KODAU I",
        lanud: "Lanud Suryadarma (Kalijati)"
    },
    soewondo: {
        username: "soewondo",
        password: "Soewondo@2026",
        role: "lanud",
        label: "Lanud Soewondo (Medan)",
        kodau: "KODAU I",
        lanud: "Lanud Soewondo (Medan)"
    },
    radensadjad: {
        username: "radensadjad",
        password: "Ranai@2026",
        role: "lanud",
        label: "Lanud Raden Sadjad (Ranai)",
        kodau: "KODAU I",
        lanud: "Lanud Raden Sadjad (Ranai)"
    },
    sulaiman: {
        username: "sulaiman",
        password: "Sulaiman@2026",
        role: "lanud",
        label: "Lanud Sulaiman (Bandung)",
        kodau: "KODAU I",
        lanud: "Lanud Sulaiman (Bandung)"
    },
    sultaniskandarmuda: {
        username: "sim",
        password: "Sim@2026",
        role: "lanud",
        label: "Lanud Sultan Iskandar Muda (Aceh)",
        kodau: "KODAU I",
        lanud: "Lanud Sultan Iskandar Muda (Aceh)"
    },
    srimulyono: {
        username: "srimulyono",
        password: "Palembang@2026",
        role: "lanud",
        label: "Lanud Sri Mulyono Herlambang (Palembang)",
        kodau: "KODAU I",
        lanud: "Lanud Sri Mulyono Herlambang (Palembang)"
    },
    sutansjahrir: {
        username: "sutan",
        password: "Padang@2026",
        role: "lanud",
        label: "Lanud Sutan Sjahrir (Padang)",
        kodau: "KODAU I",
        lanud: "Lanud Sutan Sjahrir (Padang)"
    },
    raja: {
        username: "rhf",
        password: "Pinang@2026",
        role: "lanud",
        label: "Lanud Raja Haji Fisabilillah (Tanjung Pinang)",
        kodau: "KODAU I",
        lanud: "Lanud Raja Haji Fisabilillah (Tanjung Pinang)"
    },
    wiriadinata: {
        username: "wiriadinata",
        password: "Tasik@2026",
        role: "lanud",
        label: "Lanud Wiriadinata (Tasikmalaya)",
        kodau: "KODAU I",
        lanud: "Lanud Wiriadinata (Tasikmalaya)"
    },
    maimunsaleh: {
        username: "sabang",
        password: "Sabang@2026",
        role: "lanud",
        label: "Lanud Maimun Saleh (Sabang)",
        kodau: "KODAU I",
        lanud: "Lanud Maimun Saleh (Sabang)"
    },
    hanandjoeddin: {
        username: "belitung",
        password: "Belitung@2026",
        role: "lanud",
        label: "Lanud H.A.S. Hanandjoeddin (Tanjung Pandan)",
        kodau: "KODAU I",
        lanud: "Lanud H.A.S. Hanandjoeddin (Tanjung Pandan)"
    },
    hangnadim: {
        username: "batam",
        password: "Batam@2026",
        role: "lanud",
        label: "Lanud Hang Nadim (Batam)",
        kodau: "KODAU I",
        lanud: "Lanud Hang Nadim (Batam)"
    },
    bunyamin: {
        username: "lampung",
        password: "Lampung@2026",
        role: "lanud",
        label: "Lanud Pangeran M. Bun Yamin (Lampung)",
        kodau: "KODAU I",
        lanud: "Lanud Pangeran M. Bun Yamin (Lampung)"
    },
    singkawang: {
        username: "singkawang",
        password: "Singkawang@2026",
        role: "lanud",
        label: "Lanud Harry Hadisoemantri (Singkawang)",
        kodau: "KODAU I",
        lanud: "Lanud Harry Hadisoemantri (Singkawang)"
    },
    sugirisukani: {
        username: "majalengka",
        password: "Majalengka@2026",
        role: "lanud",
        label: "Lanud Sugiri Sukani (Majalengka)",
        kodau: "KODAU I",
        lanud: "Lanud Sugiri Sukani (Majalengka)"
    },
    iskandar: {
        username: "iskandar",
        password: "Pangkalanbun@2026",
        role: "lanud",
        label: "Lanud Iskandar (Pangkalan Bun)",
        kodau: "KODAU I",
        lanud: "Lanud Iskandar (Pangkalan Bun)"
    },
    serang: {
        username: "serang",
        password: "Serang@2026",
        role: "lanud",
        label: "Lanud Sultan Ageng Tirtayasa (Serang)",
        kodau: "KODAU I",
        lanud: "Lanud Sultan Ageng Tirtayasa (Serang)"
    },
    rumpin: {
        username: "rumpin",
        password: "Rumpin@2026",
        role: "lanud",
        label: "Lanud Saleh Basarah (Rumpin Bogor)",
        kodau: "KODAU I",
        lanud: "Lanud Saleh Basarah (Rumpin Bogor)"
    },
    iswahjudi: {
        username: "iswahjudi",
        password: "Iswahjudi@2026",
        role: "lanud",
        label: "Lanud Iswahjudi (Madiun)",
        kodau: "KODAU II",
        lanud: "Lanud Iswahjudi (Madiun)"
    },
    abdulrachmansaleh: {
        username: "abdulrachman",
        password: "Malang@2026",
        role: "lanud",
        label: "Lanud Abdulrachman Saleh (Malang)",
        kodau: "KODAU II",
        lanud: "Lanud Abdulrachman Saleh (Malang)"
    },
    hasanuddin: {
        username: "hasanuddin",
        password: "Hasanuddin@2026",
        role: "lanud",
        label: "Lanud Sultan Hasanuddin (Makassar)",
        kodau: "KODAU II",
        lanud: "Lanud Sultan Hasanuddin (Makassar)"
    },
    samratulangi: {
        username: "manado",
        password: "Manado@2026",
        role: "lanud",
        label: "Lanud Sam Ratulangi (Manado)",
        kodau: "KODAU II",
        lanud: "Lanud Sam Ratulangi (Manado)"
    },
    eltari: {
        username: "kupang",
        password: "Kupang@2026",
        role: "lanud",
        label: "Lanud El Tari (Kupang)",
        kodau: "KODAU II",
        lanud: "Lanud El Tari (Kupang)"
    },
    adisutjipto: {
        username: "adisutjipto",
        password: "Yogya@2026",
        role: "lanud",
        label: "Lanud Adisutjipto (Yogyakarta)",
        kodau: "KODAU II",
        lanud: "Lanud Adisutjipto (Yogyakarta)"
    },
    adisoemarmo: {
        username: "solo",
        password: "Solo@2026",
        role: "lanud",
        label: "Lanud Adi Soemarmo (Surakarta)",
        kodau: "KODAU II",
        lanud: "Lanud Adi Soemarmo (Surakarta)"
    },
    tarakan: {
        username: "tarakan",
        password: "Tarakan@2026",
        role: "lanud",
        label: "Lanud Anang Busra (Tarakan)",
        kodau: "KODAU II",
        lanud: "Lanud Anang Busra (Tarakan)"
    },
    muljono: {
        username: "muljono",
        password: "Surabaya@2026",
        role: "lanud",
        label: "Lanud Muljono (Surabaya)",
        kodau: "KODAU II",
        lanud: "Lanud Muljono (Surabaya)"
    },
    balikpapan: {
        username: "balikpapan",
        password: "Balikpapan@2026",
        role: "lanud",
        label: "Lanud Dhomber (Balikpapan)",
        kodau: "KODAU II",
        lanud: "Lanud Dhomber (Balikpapan)"
    },
    ngurahrai: {
        username: "bali",
        password: "Bali@2026",
        role: "lanud",
        label: "Lanud I Gusti Ngurah Rai (Bali)",
        kodau: "KODAU II",
        lanud: "Lanud I Gusti Ngurah Rai (Bali)"
    },
    mataram: {
        username: "mataram",
        password: "Mataram@2026",
        role: "lanud",
        label: "Lanud TGKH. M. Zainuddin Abdul Madjid (Mataram)",
        kodau: "KODAU II",
        lanud: "Lanud TGKH. M. Zainuddin Abdul Madjid (Mataram)"
    },
    banjarmasin: {
        username: "banjarmasin",
        password: "Banjarmasin@2026",
        role: "lanud",
        label: "Lanud Sjamsudin Noor (Banjarmasin)",
        kodau: "KODAU II",
        lanud: "Lanud Sjamsudin Noor (Banjarmasin)"
    },
    kendari: {
        username: "kendari",
        password: "Kendari@2026",
        role: "lanud",
        label: "Lanud Haluoleo (Kendari)",
        kodau: "KODAU II",
        lanud: "Lanud Haluoleo (Kendari)"
    },
    purbalingga: {
        username: "purbalingga",
        password: "Purbalingga@2026",
        role: "lanud",
        label: "Lanud Jenderal Besar Soedirman (Purbalingga)",
        kodau: "KODAU II",
        lanud: "Lanud Jenderal Besar Soedirman (Purbalingga)"
    },
    manuhua: {
        username: "manuhua",
        password: "Manuhua@2026",
        role: "lanud",
        label: "Lanud Manuhua (Biak)",
        kodau: "KODAU III",
        lanud: "Lanud Manuhua (Biak)"
    },
    jayapura: {
        username: "jayapura",
        password: "Jayapura@2026",
        role: "lanud",
        label: "Lanud Silas Papare (Jayapura)",
        kodau: "KODAU III",
        lanud: "Lanud Silas Papare (Jayapura)"
    },
    ambon: {
        username: "ambon",
        password: "Ambon@2026",
        role: "lanud",
        label: "Lanud Pattimura (Ambon)",
        kodau: "KODAU III",
        lanud: "Lanud Pattimura (Ambon)"
    },
    merauke: {
        username: "merauke",
        password: "Merauke@2026",
        role: "lanud",
        label: "Lanud Johannes Abraham Dimara (Merauke)",
        kodau: "KODAU III",
        lanud: "Lanud Johannes Abraham Dimara (Merauke)"
    },
    morotai: {
        username: "morotai",
        password: "Morotai@2026",
        role: "lanud",
        label: "Lanud Leo Wattimena (Morotai)",
        kodau: "KODAU III",
        lanud: "Lanud Leo Wattimena (Morotai)"
    },
    timika: {
        username: "timika",
        password: "Timika@2026",
        role: "lanud",
        label: "Lanud Yohanis Kapiyau (Timika)",
        kodau: "KODAU III",
        lanud: "Lanud Yohanis Kapiyau (Timika)"
    },
    langgur: {
        username: "langgur",
        password: "Langgur@2026",
        role: "lanud",
        label: "Lanud Dumatubun (Langgur)",
        kodau: "KODAU III",
        lanud: "Lanud Dumatubun (Langgur)"
    },
    saumlaki: {
        username: "saumlaki",
        password: "Saumlaki@2026",
        role: "lanud",
        label: "Lanud IG. Dewanto (Saumlaki)",
        kodau: "KODAU III",
        lanud: "Lanud IG. Dewanto (Saumlaki)"
    }
};

const OPSI_SEKTOR = ["Pertanian", "Perkebunan", "Peternakan", "Perikanan"];
const SEKTOR_BER_EKOR = new Set(["Peternakan", "Perikanan"]);
const SEKTOR_TANPA_EKOR = new Set(["Pertanian", "Perkebunan"]);

const PHRASES_TO_REMOVE = [
    "TABEL KOMODITAS TERPISAH",
    "Setiap Lanud memegang 1 nomor urut utama dengan cabang komoditas yang mengiringi di sisinya agar nomor tidak mencar.",
    "Setiap Lanud memegang 1 nomor urut utama dengan cabang komoditas yang mengiringi di sisinya agar nomor tidak mencar"
];

const WORDS_TO_STRIP = [];

const el = {
    loginOverlay: document.getElementById("login-overlay"),
    formLogin: document.getElementById("form-login"),
    loginUsername: document.getElementById("login-username"),
    loginPassword: document.getElementById("login-password"),
    btnTogglePassword: document.getElementById("btn-toggle-password"),
    loginRolePreview: document.getElementById("login-role-preview"),
    loginError: document.getElementById("login-error"),
    badgeAkunAktif: document.getElementById("badge-akun-aktif"),
    btnLogout: document.getElementById("btn-logout"),
    navItemInput: document.getElementById("nav-item-input"),
    bagianInput: document.getElementById("bagian-input"),
    runningTextWrap: document.getElementById("running-text-wrap"),
    runningTextTrack: document.getElementById("running-text-track"),
    jamWib: document.getElementById("jam-wib"),
    jamWita: document.getElementById("jam-wita"),
    jamWit: document.getElementById("jam-wit"),
    cardJamWib: document.getElementById("card-jam-wib"),
    cardJamWita: document.getElementById("card-jam-wita"),
    cardJamWit: document.getElementById("card-jam-wit"),
    tanggalOperasiHeader: document.getElementById("tanggal-operasi-header"),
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
    totalEkor: document.getElementById("total-ekor"),
    outputTbody: document.getElementById("output-tbody"),
    btnDownloadExcel: document.getElementById("btn-download-excel")
};

let dbRef = null;
let stateRecords = [];
let editingLanudKey = null;
let recentHighlightKey = null;
let isSaving = false;
let isRunningTextInitialized = false;
let currentSession = null;
const processedLogoUrls = new Map();

/* ============================================================================
 * MANAJEMEN AKUN LOGIN:
 * - STERAU = Admin (role: "admin")
 * - KOOPSUDNAS = Monitoring nasional (role: "monitor_koopsudnas")
 * - KODAU I/II/III = Monitoring wilayah KODAU (role: "monitor_kodau")
 * - Lanud = Kelola data Lanud sendiri (role: "lanud")
 * ============================================================================ */
function findAccountByUsername(usernameInput) {
    const u = String(usernameInput || "").trim().toLowerCase();
    if (!u) return null;
    return Object.values(AKUN_SISTEM).find((acc) => acc.username.toLowerCase() === u) || null;
}

function findAccountByCredentials(usernameInput, passwordInput) {
    const u = String(usernameInput || "").trim().toLowerCase();
    const p = String(passwordInput || "");
    if (!u || !p) return null;

    const matched = Object.values(AKUN_SISTEM).find(
        (acc) => acc.username.toLowerCase() === u && acc.password === p
    );
    return matched || null;
}

function updateLoginRolePreview() {
    if (!el.loginRolePreview || !el.loginUsername) return;
    const rawU = String(el.loginUsername.value || "").trim();
    if (!rawU) {
        el.loginRolePreview.className = "login-role-preview";
        el.loginRolePreview.innerHTML = `<span class="role-preview-dot"></span><span>Cakupan Akses: <strong>Menunggu Identitas Akun</strong></span>`;
        return;
    }

    const acc = findAccountByUsername(rawU);
    if (!acc) {
        el.loginRolePreview.className = "login-role-preview is-unknown";
        el.loginRolePreview.innerHTML = `<span class="role-preview-dot"></span><span>Identitas: <strong>${escapeHtml(rawU)}</strong> (Diverifikasi saat masuk)</span>`;
        return;
    }

    if (acc.role === "admin") {
        el.loginRolePreview.className = "login-role-preview is-admin";
        el.loginRolePreview.innerHTML = `<span class="role-preview-dot"></span><span>Otoritas: <strong>ADMIN STERAU</strong> &bull; Akses Penuh Nasional</span>`;
    } else if (acc.role === "monitor_koopsudnas") {
        el.loginRolePreview.className = "login-role-preview is-monitor";
        el.loginRolePreview.innerHTML = `<span class="role-preview-dot"></span><span>Otoritas: <strong>MONITORING KOOPSUDNAS</strong> &bull; Baca &amp; Rekap Nasional</span>`;
    } else if (acc.role === "monitor_kodau") {
        el.loginRolePreview.className = "login-role-preview is-monitor";
        el.loginRolePreview.innerHTML = `<span class="role-preview-dot"></span><span>Otoritas: <strong>MONITORING ${escapeHtml(acc.kodau)}</strong> &bull; Baca &amp; Rekap Wilayah</span>`;
    } else {
        el.loginRolePreview.className = "login-role-preview is-lanud";
        el.loginRolePreview.innerHTML = `<span class="role-preview-dot"></span><span>Satuan: <strong>${escapeHtml(acc.lanud)}</strong> &bull; Kelola Data Satuan</span>`;
    }
}

function saveSession(account) {
    const payload = {
        username: account.username,
        role: account.role,
        label: account.label,
        kodau: account.kodau || null,
        lanud: account.lanud || null
    };
    try {
        sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
    currentSession = payload;
}

function loadSession() {
    try {
        const rawSession = sessionStorage.getItem(SESSION_STORAGE_KEY) || localStorage.getItem(SESSION_STORAGE_KEY);
        if (!rawSession) return null;
        const parsed = JSON.parse(rawSession);
        if (!parsed || !parsed.username || !parsed.role) return null;
        const validAcc = Object.values(AKUN_SISTEM).find(
            (acc) => acc.username.toLowerCase() === String(parsed.username).toLowerCase()
        );
        if (!validAcc) return null;
        return {
            username: validAcc.username,
            role: validAcc.role,
            label: validAcc.label,
            kodau: validAcc.kodau || null,
            lanud: validAcc.lanud || null
        };
    } catch (_) {
        return null;
    }
}

function clearSession() {
    currentSession = null;
    try {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (_) {}
}

function isAdminUser() {
    return currentSession?.role === "admin";
}

function isMonitoringOnlyUser() {
    return currentSession?.role === "monitor_koopsudnas" || currentSession?.role === "monitor_kodau";
}

function canManageLanud(kodau, lanud) {
    if (!currentSession) return false;
    if (isAdminUser()) return true;
    if (currentSession.role === "lanud") {
        return normalizeLanudName(currentSession.lanud) === normalizeLanudName(lanud);
    }
    return false;
}

function applyAccountScopeToUI() {
    const isLoggedIn = Boolean(currentSession);
    document.body.classList.toggle("is-locked", !isLoggedIn);

    if (el.loginOverlay) {
        el.loginOverlay.hidden = isLoggedIn;
    }

    if (el.badgeAkunAktif) {
        el.badgeAkunAktif.hidden = !isLoggedIn;
        if (isLoggedIn) {
            el.badgeAkunAktif.textContent = `AKUN RESMI: ${currentSession.label}`;
        }
    }

    if (el.btnLogout) {
        el.btnLogout.hidden = !isLoggedIn;
    }

    if (!isLoggedIn) {
        updateLoginRolePreview();
        return;
    }

    const monitoringOnly = isMonitoringOnlyUser();
    document.body.classList.toggle("is-monitoring-only", monitoringOnly);

    if (el.bagianInput) {
        el.bagianInput.hidden = monitoringOnly;
    }
    if (el.navItemInput) {
        el.navItemInput.hidden = monitoringOnly;
    }
    if (el.btnToggleLebar && el.layoutUtama) {
        el.btnToggleLebar.hidden = monitoringOnly;
        if (monitoringOnly) {
            el.layoutUtama.classList.remove("is-expanded");
            el.btnToggleLebar.setAttribute("aria-pressed", "false");
            el.btnToggleLebar.textContent = "Perlebar Tabel";
        }
    }

    if (isAdminUser()) {
        el.kodau.disabled = false;
        el.lanud.disabled = !el.kodau.value;
        el.filterKodau.disabled = false;
        el.filterLanud.disabled = false;
        resetFormToDefault();
    } else if (currentSession.role === "monitor_koopsudnas") {
        el.filterKodau.value = "ALL";
        el.filterKodau.disabled = false;
        populateFilterLanudSelect("ALL");
        el.filterLanud.disabled = false;
    } else if (currentSession.role === "monitor_kodau") {
        const assignedKodau = currentSession.kodau || "ALL";
        el.filterKodau.value = assignedKodau;
        el.filterKodau.disabled = true;
        populateFilterLanudSelect(assignedKodau);
        el.filterLanud.disabled = false;
    } else if (currentSession.role === "lanud") {
        const assignedKodau = currentSession.kodau || "";
        const assignedLanud = currentSession.lanud || "";

        el.kodau.value = assignedKodau;
        el.kodau.disabled = true;
        populateLanudSelect(assignedKodau, assignedLanud);
        el.lanud.value = assignedLanud;
        el.lanud.disabled = true;

        el.filterKodau.value = assignedKodau || "ALL";
        el.filterKodau.disabled = true;
        populateFilterLanudSelect(assignedKodau || "ALL");
        el.filterLanud.value = assignedLanud || "ALL";
        el.filterLanud.disabled = true;

        if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
        editingLanudKey = makeLanudKey(assignedKodau, assignedLanud);
        if (el.judulForm) el.judulForm.textContent = `Update Komoditas — ${assignedLanud}`;
        if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";

        const matching = stateRecords.filter((r) => normalizeLanudName(r.lanud) === normalizeLanudName(assignedLanud));
        loadBulkCommoditiesForLanud(assignedKodau, assignedLanud, matching);
    }

    renderAll();
}

/* ============================================================================
 * PENYERAGAMAN BACKGROUND LOGO & ANTI-PECAH (CANVAS FEATHERED WHITE MATTE)
 * ============================================================================ */
function processLogoForUniformBackground(img) {
    if (!img || img.dataset.logoProcessed === "1") return;
    if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return;

    const src = img.currentSrc || img.getAttribute("src") || "";
    if (!src) return;

    if (processedLogoUrls.has(src)) {
        const cached = processedLogoUrls.get(src);
        if (cached) {
            img.dataset.logoProcessed = "1";
            img.src = cached;
        }
        img.classList.add("is-loaded");
        return;
    }

    try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const targetSize = Math.max(256, Math.min(1024, Math.max(w, h)));

        const canvas = document.createElement("canvas");
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
            img.classList.add("is-loaded");
            return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        const scale = Math.min(targetSize / w, targetSize / h);
        const drawW = Math.round(w * scale);
        const drawH = Math.round(h * scale);
        const offsetX = Math.round((targetSize - drawW) / 2);
        const offsetY = Math.round((targetSize - drawH) / 2);

        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

        const imgData = ctx.getImageData(0, 0, targetSize, targetSize);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const a = data[i + 3];

            if (a === 0) {
                data[i] = 255;
                data[i + 1] = 255;
                data[i + 2] = 255;
                data[i + 3] = 255;
                continue;
            }

            const minC = Math.min(r, g, b);
            const maxC = Math.max(r, g, b);
            const isNearWhite = minC >= 232 && maxC - minC <= 22;

            if (isNearWhite) {
                const t = Math.min(1, Math.max(0, (255 - minC) / 23));
                data[i] = Math.round(255 * (1 - t) + r * t);
                data[i + 1] = Math.round(255 * (1 - t) + g * t);
                data[i + 2] = Math.round(255 * (1 - t) + b * t);
                data[i + 3] = 255;
            } else if (a < 255) {
                const alphaNorm = a / 255;
                data[i] = Math.round(r * alphaNorm + 255 * (1 - alphaNorm));
                data[i + 1] = Math.round(g * alphaNorm + 255 * (1 - alphaNorm));
                data[i + 2] = Math.round(b * alphaNorm + 255 * (1 - alphaNorm));
                data[i + 3] = 255;
            }
        }

        ctx.putImageData(imgData, 0, 0);

        const cleanDataUrl = canvas.toDataURL("image/png");
        processedLogoUrls.set(src, cleanDataUrl);
        img.dataset.logoProcessed = "1";
        img.src = cleanDataUrl;
        img.classList.add("is-loaded");
    } catch (_) {
        processedLogoUrls.set(src, null);
        img.classList.add("is-loaded");
    }
}

function initUniformLogos() {
    const logoImgs = Array.from(
        document.querySelectorAll(
            ".topbar-tniau-icon, .emblem-img, .mini-emblem-box img, .emblem-card-media img, .footer-sterau-logo, .login-emblem-circle img"
        )
    );

    logoImgs.forEach((img) => {
        if (!img.getAttribute("decoding")) {
            img.setAttribute("decoding", "async");
        }
        img.removeAttribute("loading");

        if (img.complete && img.naturalWidth > 0) {
            processLogoForUniformBackground(img);
        } else {
            img.addEventListener("load", () => processLogoForUniformBackground(img), { once: true });
            img.addEventListener("error", () => {
                img.classList.remove("is-loaded");
            }, { once: true });
        }
    });
}

function isSektorEkor(sektor) {
    return SEKTOR_BER_EKOR.has(String(sektor || "").trim());
}

function isSektorTanpaEkor(sektor) {
    return SEKTOR_TANPA_EKOR.has(String(sektor || "").trim());
}

function parseNumber(val) {
    const num = parseFloat(String(val ?? "").replace(",", "."));
    return Number.isFinite(num) && num >= 0 ? num : 0;
}

function sanitizeEkorBySektor(sektor, ekorVal) {
    if (isSektorTanpaEkor(sektor)) return 0;
    return Math.round(parseNumber(ekorVal));
}

function sanitizeRecordsList(records) {
    if (!Array.isArray(records)) return [];
    return records.map((rec) => {
        const sektor = String(rec.sektor || "Pertanian").trim();
        return {
            ...rec,
            sektor,
            luas: parseNumber(rec.luas),
            hasil: parseNumber(rec.hasil),
            ekor: sanitizeEkorBySektor(sektor, rec.ekor)
        };
    });
}

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function stripKetahananPanganText(input) {
    let out = String(input ?? "");
    if (out.includes(LEGACY_SLOGAN_TEXT)) {
        out = out.split(LEGACY_SLOGAN_TEXT).join(RUNNING_TEXT_SLOGAN);
    }
    PHRASES_TO_REMOVE.forEach((phrase) => {
        if (out.includes(phrase)) {
            out = out.split(phrase).join("");
        }
    });
    WORDS_TO_STRIP.forEach((word) => {
        const re = new RegExp(`\\b${word.replace(/\s+/g, "\\s+")}\\b`, "gi");
        out = out.replace(re, "");
    });
    return out
        .replace(/\s*[•·|]\s*(?=[•·|]|$)/g, " ")
        .replace(/^\s*[•·|]\s*/g, "")
        .replace(/\s{2,}/g, " ")
        .trim();
}

function cleanDomTextsOnce() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
        textNodes.push(current);
    }

    textNodes.forEach((node) => {
        const parentTag = node.parentElement ? node.parentElement.tagName : "";
        if (parentTag === "SCRIPT" || parentTag === "STYLE") return;
        const orig = node.nodeValue;
        if (!orig || !orig.trim()) return;
        const cleaned = stripKetahananPanganText(orig);
        if (cleaned !== orig.trim()) {
            node.nodeValue = cleaned;
        }
    });
}

function lockTableInlineEditing() {
    if (!el.outputTbody) return;
    el.outputTbody.setAttribute("contenteditable", "false");
    el.outputTbody.querySelectorAll("[contenteditable]").forEach((node) => {
        node.removeAttribute("contenteditable");
    });
}

function removeHiddenBadgesOnce() {
    document
        .querySelectorAll(
            "#kv-status-badge, .kv-badge, .badge-kv-worker, [data-kv-worker], [id*='kv-worker'], [class*='kv-worker'], .badge-sterau-highlight"
        )
        .forEach((node) => node.remove());
    cleanDomTextsOnce();
}

function initRunningText() {
    const wrap = el.runningTextWrap;
    const track = el.runningTextTrack;
    if (!wrap || !track || isRunningTextInitialized) return;
    isRunningTextInitialized = true;

    while (wrap.children.length > 1) {
        wrap.removeChild(wrap.lastElementChild);
    }

    track.textContent = RUNNING_TEXT_SLOGAN;
    track.style.display = "inline-block";
    track.style.whiteSpace = "nowrap";
    track.style.willChange = "transform";

    let x = wrap.clientWidth || window.innerWidth || 800;
    let paused = false;
    let lastTime = performance.now();
    const speedPxPerSec = 70;

    wrap.addEventListener("mouseenter", () => { paused = true; });
    wrap.addEventListener("mouseleave", () => {
        paused = false;
        lastTime = performance.now();
    });

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            lastTime = performance.now();
        }
    });

    window.addEventListener("resize", () => {
        const containerW = wrap.clientWidth || window.innerWidth || 800;
        if (x > containerW) {
            x = containerW;
        }
    });

    function step(now) {
        if (document.hidden) {
            lastTime = now;
            requestAnimationFrame(step);
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        if (!paused) {
            const containerW = wrap.clientWidth || window.innerWidth || 800;
            const textW = track.scrollWidth || 300;
            x -= speedPxPerSec * dt;
            if (x < -textW) {
                x = containerW;
            }
            track.style.transform = `translate3d(${x}px, 0, 0)`;
        }

        requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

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

function getInitialStampWIB() {
    return `Data awal (${getTodayDateWIB()})`;
}

function getUpdateStampWIB() {
    return `${getTodayDateWIB()} ${formatClockForTimeZone(new Date(), "Asia/Jakarta")} WIB`;
}

function normalizeDateInput(val) {
    const raw = String(val ?? "").trim();
    if (!raw || raw === "-") return "";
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
        el.tanggalOperasiHeader.textContent = new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta",
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        })
            .format(now)
            .toUpperCase();
    }
}

function normalizeLanudName(lanud) {
    return String(lanud || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function makeLanudKey(_kodau, lanud) {
    return normalizeLanudName(lanud);
}

function formatNumber(val) {
    const num = parseNumber(val);
    return Number.isInteger(num) ? String(num) : num.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

function buildInitialRecords() {
    const today = getTodayDateWIB();
    const records = [];
    Object.entries(DATA_WILAYAH_LANUD).forEach(([kodau, lanudMap]) => {
        Object.entries(lanudMap).forEach(([lanud, komoditasArr]) => {
            komoditasArr.forEach((item, idx) => {
                const sektor = item.sektor || "Pertanian";
                records.push({
                    id: `${kodau}__${lanud}__${idx}`,
                    tanggal: today,
                    kodau,
                    lanud,
                    sektor,
                    komoditas: item.komoditas || "",
                    masaTanam: normalizeDateInput(item.masaTanam),
                    masaPanen: normalizeDateInput(item.masaPanen),
                    luas: parseNumber(item.luas),
                    hasil: parseNumber(item.hasil),
                    ekor: sanitizeEkorBySektor(sektor, item.ekor),
                    kondisi: item.kondisi || "Sesuai",
                    keterangan: item.keterangan || "",
                    pelapor: "Tim Satgas Satuan",
                    updateTerakhir: getInitialStampWIB(),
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
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sanitizeRecordsList(stateRecords)));
    } catch (_) {}
}

function loadLocal() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? sanitizeRecordsList(parsed) : null;
    } catch (_) {
        return null;
    }
}

function initFirebaseIfConfigured() {
    const hasFirebase =
        typeof firebase !== "undefined" &&
        FIREBASE_CONFIG &&
        FIREBASE_CONFIG.apiKey &&
        FIREBASE_CONFIG.databaseURL;

    if (!hasFirebase) return false;

    try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        dbRef = firebase.database().ref(FIREBASE_DB_PATH);
        dbRef.on("value", (snap) => {
            if (isSaving) return;
            const val = snap.val();
            if (val) {
                const rawList = Array.isArray(val) ? val : Object.values(val);
                const sanitized = sanitizeRecordsList(rawList);
                if (sanitized.length) {
                    stateRecords = sanitized;
                    saveLocal();
                    renderAll();
                }
            }
        });
        return true;
    } catch (_) {
        return false;
    }
}

async function initStorage() {
    stateRecords = loadLocal() || buildInitialRecords();
    saveLocal();
    renderAll();

    if (initFirebaseIfConfigured()) return;
    if (!WORKER_API_URL) return;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
        const res = await fetch(WORKER_API_URL, {
            method: "GET",
            signal: controller.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const remoteRecords = Array.isArray(data) ? data : data?.records;
        if (Array.isArray(remoteRecords) && remoteRecords.length > 0 && !isSaving) {
            stateRecords = sanitizeRecordsList(remoteRecords);
            saveLocal();
            renderAll();
        }
    } catch (_) {
    } finally {
        clearTimeout(timeoutId);
    }
}

async function persistRecords(patchPayload = null) {
    stateRecords = sanitizeRecordsList(stateRecords);
    saveLocal();
    if (dbRef) {
        dbRef.set(stateRecords).catch(() => {});
    }
    if (!WORKER_API_URL) return;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
        const method = patchPayload ? "PATCH" : "POST";
        const body = patchPayload ? JSON.stringify(patchPayload) : JSON.stringify({ records: stateRecords });
        await fetch(WORKER_API_URL, {
            method,
            headers: { "Content-Type": "application/json" },
            body,
            signal: controller.signal
        });
    } catch (_) {
    } finally {
        clearTimeout(timeoutId);
    }
}

function populateLanudSelect(kodauValue, selectedLanud = "") {
    el.lanud.innerHTML = "";
    if (!kodauValue || !DATA_WILAYAH_LANUD[kodauValue]) {
        el.lanud.disabled = true;
        el.lanud.innerHTML = `<option value="">-- Pilih KODAU Terlebih Dahulu --</option>`;
        return;
    }
    el.lanud.disabled = !isAdminUser();
    el.lanud.innerHTML = `<option value="">-- Pilih Satuan / Lanud --</option>`;
    Object.keys(DATA_WILAYAH_LANUD[kodauValue]).forEach((lanudName) => {
        const opt = document.createElement("option");
        opt.value = lanudName;
        opt.textContent = lanudName;
        if (lanudName === selectedLanud) opt.selected = true;
        el.lanud.appendChild(opt);
    });
}

function populateFilterLanudSelect(kodauValue = "ALL") {
    if (!el.filterLanud) return;
    const prev = el.filterLanud.value;
    el.filterLanud.innerHTML = `<option value="ALL">Semua Lanud</option>`;

    const lanudMapSeen = new Map();
    if (kodauValue && kodauValue !== "ALL" && DATA_WILAYAH_LANUD[kodauValue]) {
        Object.keys(DATA_WILAYAH_LANUD[kodauValue]).forEach((l) => {
            const k = normalizeLanudName(l);
            if (!lanudMapSeen.has(k)) lanudMapSeen.set(k, l);
        });
    } else {
        Object.values(DATA_WILAYAH_LANUD).forEach((mapPerKodau) => {
            Object.keys(mapPerKodau).forEach((l) => {
                const k = normalizeLanudName(l);
                if (!lanudMapSeen.has(k)) lanudMapSeen.set(k, l);
            });
        });
    }

    Array.from(lanudMapSeen.values()).forEach((lanudName) => {
        const opt = document.createElement("option");
        opt.value = lanudName;
        opt.textContent = lanudName;
        el.filterLanud.appendChild(opt);
    });

    if (prev && Array.from(el.filterLanud.options).some((o) => o.value === prev)) {
        el.filterLanud.value = prev;
    } else {
        el.filterLanud.value = "ALL";
    }
}

function syncCardSektorUI(card) {
    if (!card) return;
    const sektorSelect = card.querySelector(".bulk-sektor");
    const sektorVal = sektorSelect ? sektorSelect.value : "Pertanian";
    const isEkor = isSektorEkor(sektorVal);
    const isLocked = isSektorTanpaEkor(sektorVal);

    const ekorWrap = card.querySelector(".bulk-ekor-wrap");
    const ekorInput = card.querySelector(".bulk-ekor");
    const ekorHint = card.querySelector(".bulk-ekor-hint");
    const hasilLabel = card.querySelector(".bulk-hasil-label");

    card.classList.toggle("is-ekor-locked", isLocked);

    if (ekorWrap) {
        ekorWrap.classList.toggle("is-highlighted", isEkor);
        ekorWrap.classList.toggle("is-ekor-disabled", isLocked);
    }

    if (ekorInput) {
        ekorInput.dataset.activeSektor = isEkor ? sektorVal : "";
        if (isLocked) {
            ekorInput.value = "0";
            ekorInput.disabled = true;
            ekorInput.readOnly = true;
            ekorInput.setAttribute("disabled", "disabled");
            ekorInput.setAttribute("aria-disabled", "true");
        } else {
            ekorInput.disabled = false;
            ekorInput.readOnly = false;
            ekorInput.removeAttribute("disabled");
            ekorInput.removeAttribute("aria-disabled");
        }
    }

    if (ekorHint) {
        ekorHint.textContent = isEkor ? `Satuan populasi aktif untuk ${sektorVal}` : "";
    }

    if (hasilLabel) {
        hasilLabel.textContent = isEkor
            ? `Hasil Panen / Produksi (Ton) • ${sektorVal}`
            : "Hasil Panen (Ton)";
    }
}

function createBulkCard(item = {}) {
    const card = document.createElement("div");
    const isTidakSesuai = item.kondisi === "Tidak Sesuai";
    const sektorAwal = item.sektor || "Pertanian";
    const isLockedAwal = isSektorTanpaEkor(sektorAwal);
    const ekorAwal = sanitizeEkorBySektor(sektorAwal, item.ekor);

    card.className = `bulk-item-card${isTidakSesuai ? " is-tidak-sesuai" : ""}${isLockedAwal ? " is-ekor-locked" : ""}`;

    const sektorOptions = OPSI_SEKTOR.map(
        (s) => `<option value="${s}" ${sektorAwal === s ? "selected" : ""}>${s}</option>`
    ).join("");

    card.innerHTML = `
        <div class="bulk-item-top">
            <input type="text" class="bulk-komoditas-nama" placeholder="Nama Komoditas (mis. Kuda, Lele Jumbo, Padi)" value="${escapeHtml(item.komoditas || "")}" required>
            <select class="bulk-sektor" aria-label="Sektor">${sektorOptions}</select>
            <button type="button" class="btn-hapus-baris-bulk" title="Hapus komoditas">&times;</button>
        </div>
        <div class="bulk-kondisi-row">
            <select class="bulk-kondisi-lapangan" aria-label="Kondisi Lapangan">
                <option value="Sesuai" ${!isTidakSesuai ? "selected" : ""}>Sesuai</option>
                <option value="Tidak Sesuai" ${isTidakSesuai ? "selected" : ""}>Tidak Sesuai</option>
            </select>
            <input type="text" class="bulk-keterangan-lapangan" placeholder="Keterangan (opsional)" value="${escapeHtml(item.keterangan || "")}">
        </div>
        <div class="bulk-item-grid">
            <div class="bulk-mini-field">
                <label>Masa Tanam</label>
                <input type="date" class="bulk-masa-tanam" value="${escapeHtml(normalizeDateInput(item.masaTanam))}">
            </div>
            <div class="bulk-mini-field">
                <label>Masa Panen</label>
                <input type="date" class="bulk-masa-panen" value="${escapeHtml(normalizeDateInput(item.masaPanen))}">
            </div>
            <div class="bulk-mini-field">
                <label>Luas Lahan / Kolam (M)</label>
                <input type="number" step="any" min="0" class="bulk-luas" value="${parseNumber(item.luas)}">
            </div>
            <div class="bulk-mini-field">
                <label class="bulk-hasil-label">Hasil Panen (Ton)</label>
                <input type="number" step="any" min="0" class="bulk-hasil" value="${parseNumber(item.hasil)}">
            </div>
            <div class="bulk-mini-field bulk-ekor-wrap">
                <label>Jumlah Populasi (Ekor)</label>
                <input type="number" step="1" min="0" class="bulk-ekor" placeholder="0 Ekor" value="${ekorAwal}">
                <small class="bulk-ekor-hint"></small>
            </div>
        </div>
    `;

    const sektorSelect = card.querySelector(".bulk-sektor");
    const ekorInput = card.querySelector(".bulk-ekor");

    sektorSelect.addEventListener("change", () => {
        syncCardSektorUI(card);
        refreshBulkTotalsBar();
    });

    if (ekorInput) {
        ekorInput.addEventListener("input", () => {
            if (isSektorTanpaEkor(sektorSelect.value)) {
                ekorInput.value = "0";
            }
            refreshBulkTotalsBar();
        });
    }

    card.querySelector(".bulk-kondisi-lapangan").addEventListener("change", (ev) => {
        card.classList.toggle("is-tidak-sesuai", ev.target.value === "Tidak Sesuai");
    });

    card.querySelector(".btn-hapus-baris-bulk").addEventListener("click", () => {
        card.remove();
        refreshBulkTotalsBar();
    });

    card.querySelectorAll(".bulk-luas, .bulk-hasil").forEach((inp) => {
        inp.addEventListener("input", refreshBulkTotalsBar);
    });

    syncCardSektorUI(card);
    return card;
}

function refreshBulkTotalsBar() {
    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    const existingBar = el.bulkList.querySelector(".bulk-totals-bar");

    if (!cards.length) {
        if (existingBar) existingBar.remove();
        if (!el.bulkList.querySelector(".bulk-empty")) {
            el.bulkList.innerHTML = `<p class="bulk-empty">Belum ada komoditas. Klik <strong>+ Komoditas</strong>.</p>`;
        }
        return;
    }

    let totalLuas = 0;
    let totalHasil = 0;
    let totalEkor = 0;

    cards.forEach((card) => {
        const sektor = card.querySelector(".bulk-sektor")?.value || "Pertanian";
        const luas = parseNumber(card.querySelector(".bulk-luas")?.value);
        const hasil = parseNumber(card.querySelector(".bulk-hasil")?.value);
        const ekorRaw = card.querySelector(".bulk-ekor")?.value;

        totalLuas += luas;
        totalHasil += hasil;
        totalEkor += sanitizeEkorBySektor(sektor, ekorRaw);
    });

    const barHtml = `
        <div class="bulk-totals-bar">
            <span><strong>${cards.length}</strong> Komoditas</span>
            <span>Luas: <strong>${formatNumber(totalLuas)} M</strong></span>
            <span>Hasil: <strong>${formatNumber(totalHasil)} Ton</strong></span>
            <span>Populasi: <strong>${formatNumber(totalEkor)} Ekor</strong></span>
        </div>
    `;

    if (existingBar) {
        existingBar.outerHTML = barHtml;
    } else {
        el.bulkList.insertAdjacentHTML("beforeend", barHtml);
    }
}

function loadBulkCommoditiesForLanud(kodau, lanud, existingRecords = []) {
    el.bulkList.innerHTML = "";
    if (!kodau || !lanud) {
        el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
        return;
    }

    const sourceList =
        existingRecords.length > 0
            ? existingRecords
            : (DATA_WILAYAH_LANUD[kodau]?.[lanud] || [{ sektor: "Pertanian", komoditas: "", kondisi: "Sesuai" }]);

    sourceList.forEach((item) => {
        el.bulkList.appendChild(createBulkCard(item));
    });

    if (existingRecords.length > 0) {
        if (existingRecords[0].tanggal) el.tanggal.value = normalizeDateInput(existingRecords[0].tanggal) || getTodayDateWIB();
        if (existingRecords[0].pelapor && existingRecords[0].isUpdated) {
            el.pelapor.value = existingRecords[0].pelapor;
        }
    }

    refreshBulkTotalsBar();
}

function resetFormToDefault() {
    if (isMonitoringOnlyUser()) {
        editingLanudKey = null;
        renderAll();
        return;
    }

    if (!isAdminUser() && currentSession?.role === "lanud") {
        const assignedKodau = currentSession.kodau || "";
        const assignedLanud = currentSession.lanud || "";
        editingLanudKey = makeLanudKey(assignedKodau, assignedLanud);
        if (el.judulForm) el.judulForm.textContent = `Update Komoditas — ${assignedLanud}`;
        if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";
        if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
        el.pelapor.value = "";
        el.tanggal.value = getTodayDateWIB();
        el.kodau.value = assignedKodau;
        el.kodau.disabled = true;
        populateLanudSelect(assignedKodau, assignedLanud);
        el.lanud.value = assignedLanud;
        el.lanud.disabled = true;
        const matching = stateRecords.filter((r) => normalizeLanudName(r.lanud) === normalizeLanudName(assignedLanud));
        loadBulkCommoditiesForLanud(assignedKodau, assignedLanud, matching);
        renderAll();
        return;
    }

    editingLanudKey = null;
    if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
    if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";
    if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
    el.form.reset();
    el.kodau.disabled = false;
    el.tanggal.value = getTodayDateWIB();
    populateLanudSelect("", "");
    el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
    renderAll();
}

function startEditLanud(kodau, lanud, scrollToForm = true) {
    if (!canManageLanud(kodau, lanud)) {
        if (isMonitoringOnlyUser()) {
            alert(`Akun ${currentSession?.label || "Monitoring"} hanya memiliki hak akses monitoring (baca-saja).`);
        } else {
            alert(`Akun Anda hanya memiliki akses untuk mengelola ${currentSession?.lanud || "Lanud terdaftar"}.`);
        }
        return;
    }

    const targetKey = makeLanudKey(kodau, lanud);
    editingLanudKey = targetKey;
    if (el.judulForm) el.judulForm.textContent = `Update Komoditas — ${lanud}`;
    if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";
    if (el.btnBatalEdit) el.btnBatalEdit.hidden = !isAdminUser();

    el.kodau.value = kodau;
    el.kodau.disabled = !isAdminUser();
    populateLanudSelect(kodau, lanud);
    el.lanud.value = lanud;
    el.lanud.disabled = !isAdminUser();

    const matching = stateRecords.filter((r) => normalizeLanudName(r.lanud) === targetKey);
    loadBulkCommoditiesForLanud(kodau, lanud, matching);

    renderAll();

    if (scrollToForm && el.form) {
        el.form.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function groupRecordsByLanudTree(records) {
    const groupsMap = new Map();

    records.forEach((rec) => {
        const key = makeLanudKey(rec.kodau, rec.lanud);
        if (!key) return;

        if (!groupsMap.has(key)) {
            groupsMap.set(key, {
                key,
                kodau: rec.kodau,
                lanud: rec.lanud,
                tanggal: rec.tanggal || "",
                pelapor: rec.pelapor || "-",
                updateTerakhir: rec.updateTerakhir || "",
                updatedAtMs: parseNumber(rec.updatedAtMs),
                isUpdated: Boolean(rec.isUpdated),
                items: []
            });
        }

        const group = groupsMap.get(key);
        group.items.push(rec);

        if (rec.tanggal && rec.tanggal > group.tanggal) {
            group.tanggal = rec.tanggal;
        }
        if (parseNumber(rec.updatedAtMs) >= group.updatedAtMs) {
            group.updatedAtMs = parseNumber(rec.updatedAtMs);
            if (rec.kodau) group.kodau = rec.kodau;
            if (rec.updateTerakhir) group.updateTerakhir = rec.updateTerakhir;
            if (rec.pelapor) group.pelapor = rec.pelapor;
        }
        if (rec.isUpdated) {
            group.isUpdated = true;
        }
    });

    return Array.from(groupsMap.values());
}

function getFilteredRecords() {
    let fKodau = el.filterKodau ? el.filterKodau.value : "ALL";
    if (currentSession?.role === "monitor_kodau" && currentSession.kodau) {
        fKodau = currentSession.kodau;
    }
    const fLanud = el.filterLanud ? el.filterLanud.value : "ALL";
    const fLanudNorm = normalizeLanudName(fLanud);
    const q = (el.filterCari ? el.filterCari.value : "").trim().toLowerCase();

    return stateRecords.filter((r) => {
        if (fKodau !== "ALL" && r.kodau !== fKodau) return false;
        if (fLanud !== "ALL" && normalizeLanudName(r.lanud) !== fLanudNorm) return false;
        if (q) {
            const haystack = [
                r.kodau,
                r.lanud,
                r.sektor,
                r.komoditas,
                r.kondisi,
                r.keterangan,
                r.pelapor,
                formatDateDMY(r.masaTanam),
                formatDateDMY(r.masaPanen)
            ]
                .join(" ")
                .toLowerCase();
            if (!haystack.includes(q)) return false;
        }
        return true;
    });
}

function renderKpiAndActivity(filteredRecords, groupedLanuds) {
    let sumLuas = 0;
    let sumHasil = 0;
    let sumEkor = 0;

    filteredRecords.forEach((r) => {
        sumLuas += parseNumber(r.luas);
        sumHasil += parseNumber(r.hasil);
        sumEkor += sanitizeEkorBySektor(r.sektor, r.ekor);
    });

    if (el.kpiJumlah) {
        el.kpiJumlah.textContent = `${groupedLanuds.length} Lanud (${filteredRecords.length} Komoditas)`;
    }
    if (el.totalLuas) el.totalLuas.textContent = `${formatNumber(sumLuas)} M`;
    if (el.totalHasil) el.totalHasil.textContent = `${formatNumber(sumHasil)} Ton`;
    if (el.totalEkor) el.totalEkor.textContent = `${formatNumber(sumEkor)} Ekor`;

    if (el.aktivitasTerbaru && !el.aktivitasTerbaru.dataset.customNotice) {
        el.aktivitasTerbaru.textContent = isMonitoringOnlyUser()
            ? `Mode Monitoring (${currentSession.label}) — rekapitulasi data komoditas bersifat baca-saja.`
            : "Rekapitulasi data komoditas per satuan / Lanud.";
    }
}

function renderTable() {
    if (!el.outputTbody) return;

    const filteredRecords = getFilteredRecords();
    const groupedLanuds = groupRecordsByLanudTree(filteredRecords);
    renderKpiAndActivity(filteredRecords, groupedLanuds);

    if (!groupedLanuds.length) {
        el.outputTbody.innerHTML = `
            <tr>
                <td colspan="11" style="text-align:center; padding:20px; background:#ffffff; color:#64748b;">
                    Tidak ada data Lanud / komoditas yang sesuai dengan filter aktif.
                </td>
            </tr>
        `;
        return;
    }

    const monitoringOnly = isMonitoringOnlyUser();

    const blocksHtml = groupedLanuds.map((grp, lanudIdx) => {
        const lanudNumber = lanudIdx + 1;
        const itemCount = grp.items.length;
        const allowedToEdit = canManageLanud(grp.kodau, grp.lanud);

        const branchRowsHtml = grp.items.map((it, branchIdx) => {
            const isFirst = branchIdx === 0;
            const isLast = branchIdx === itemCount - 1;
            const isSingle = itemCount === 1;
            const isTidakSesuai = it.kondisi === "Tidak Sesuai";
            const ekorVal = sanitizeEkorBySektor(it.sektor, it.ekor);
            const statusText = isTidakSesuai
                ? `Tidak Sesuai${it.keterangan ? ` • ${it.keterangan}` : ""}`
                : `Sesuai${it.keterangan ? ` • ${it.keterangan}` : ""}`;

            const branchPosClass = isSingle
                ? "is-branch-single"
                : isFirst
                    ? "is-branch-first"
                    : isLast
                        ? "is-branch-last"
                        : "is-branch-mid";

            const branchSymbol = isSingle ? "──" : isLast ? "└─" : "├─";

            const rowClasses = [
                "commodity-row",
                "lanud-branch-row",
                branchPosClass,
                recentHighlightKey === grp.key ? "row-recent" : "",
                editingLanudKey === grp.key ? "row-editing" : ""
            ]
                .filter(Boolean)
                .join(" ");

            const lanudAnchorCell = isFirst
                ? `
                    <td class="col-no lanud-anchor-cell" rowspan="${itemCount}">
                        <span class="lanud-main-no">${lanudNumber}</span>
                    </td>
                    <td class="col-tgl-update lanud-anchor-cell" rowspan="${itemCount}">
                        <span class="date-pill-val">${escapeHtml(formatDateDMY(grp.tanggal))}</span>
                    </td>
                    <td class="col-kodau lanud-anchor-cell" rowspan="${itemCount}">
                        <span class="kodau-pill">${escapeHtml(grp.kodau)}</span>
                    </td>
                    <td class="col-lanud lanud-anchor-cell" rowspan="${itemCount}">
                        <span class="lanud-title">${escapeHtml(grp.lanud)}</span>
                        <span class="lanud-komoditas-count">${itemCount} Komoditas</span>
                    </td>
                `
                : "";

            const actionControlHtml = allowedToEdit
                ? `
                    <button
                        type="button"
                        class="btn-edit-lanud"
                        data-kodau="${escapeHtml(grp.kodau)}"
                        data-lanud="${escapeHtml(grp.lanud)}"
                        aria-label="Update ${escapeHtml(grp.lanud)}"
                    >
                        Update Lanud
                    </button>
                `
                : `<span class="akses-terbatas-badge">${monitoringOnly ? "Monitoring" : "Terkunci"}</span>`;

            const metaTailCell = isFirst
                ? `
                    <td class="col-pelapor lanud-anchor-cell" rowspan="${itemCount}">
                        <span class="pelapor-teks-saja">${escapeHtml(grp.pelapor || "-")}</span>
                    </td>
                    <td class="col-update lanud-anchor-cell" rowspan="${itemCount}">
                        <span class="pelapor-teks-saja">${escapeHtml(grp.updateTerakhir || "-")}</span>
                    </td>
                    <td class="col-aksi lanud-anchor-cell" rowspan="${itemCount}">
                        ${actionControlHtml}
                    </td>
                `
                : "";

            return `
                <tr class="${rowClasses}" data-lanud-key="${escapeHtml(grp.key)}">
                    ${lanudAnchorCell}
                    <td class="col-sektor branch-child-cell">
                        <div class="branch-connector-wrap">
                            <span class="branch-tree-glyph" aria-hidden="true">${branchSymbol}</span>
                            <span class="sektor-badge-row">${escapeHtml(it.sektor || "Pertanian")}</span>
                        </div>
                    </td>
                    <td class="col-komoditas branch-child-cell">
                        <div class="branch-komoditas-card">
                            <div class="komoditas-head-row">
                                <div class="komoditas-name-wrap">
                                    <span class="komoditas-num">${branchIdx + 1}</span>
                                    <span class="komoditas-name">${escapeHtml(it.komoditas || "-")}</span>
                                </div>
                                <span class="komoditas-sektor-pill">${escapeHtml(it.sektor || "Pertanian")}</span>
                            </div>
                            <div class="komoditas-metrics-row">
                                <span class="metric-chip">Luas: <strong>${formatNumber(it.luas)} M</strong></span>
                                <span class="metric-chip">Hasil: <strong>${formatNumber(it.hasil)} Ton</strong></span>
                                ${
                                    isSektorEkor(it.sektor)
                                        ? `<span class="metric-chip">Populasi: <strong>${formatNumber(ekorVal)} Ekor</strong></span>`
                                        : ""
                                }
                                <span class="metric-chip ${isTidakSesuai ? "chip-status-alert" : "chip-status-ok"}">${escapeHtml(statusText)}</span>
                            </div>
                        </div>
                    </td>
                    <td class="col-tanggal-item branch-child-cell">
                        <span class="date-pill-val">${escapeHtml(formatDateDMY(it.masaTanam))}</span>
                    </td>
                    <td class="col-tanggal-item branch-child-cell">
                        <span class="date-pill-val">${escapeHtml(formatDateDMY(it.masaPanen))}</span>
                    </td>
                    ${metaTailCell}
                </tr>
            `;
        }).join("");

        return `
            <tbody class="lanud-tree-group" data-lanud-key="${escapeHtml(grp.key)}">
                ${branchRowsHtml}
            </tbody>
        `;
    }).join("");

    const parentTable = el.outputTbody.closest("table");
    if (parentTable) {
        parentTable.querySelectorAll("tbody.lanud-tree-group").forEach((tb) => tb.remove());
        el.outputTbody.innerHTML = "";
        el.outputTbody.insertAdjacentHTML("afterend", blocksHtml);
    }

    lockTableInlineEditing();
    cleanDomTextsOnce();
}

function renderAll() {
    removeHiddenBadgesOnce();
    renderTable();
}

async function handleFormSubmit(ev) {
    ev.preventDefault();
    if (isSaving) return;

    if (!currentSession || isMonitoringOnlyUser()) {
        alert("Akun monitoring tidak memiliki hak akses untuk mengubah atau menyimpan data.");
        return;
    }

    const kodau = (isAdminUser() ? el.kodau.value : currentSession.kodau || "").trim();
    const lanud = (isAdminUser() ? el.lanud.value : currentSession.lanud || "").trim();
    const tanggal = el.tanggal.value.trim() || getTodayDateWIB();
    const pelapor = el.pelapor.value.trim();

    if (!kodau || !lanud || !pelapor) {
        alert("Mohon lengkapi KODAU, Satuan / Lanud, dan Perwira / Petugas Pelapor.");
        return;
    }

    if (!canManageLanud(kodau, lanud)) {
        alert(`Akun Anda tidak berhak menyimpan data untuk ${lanud}.`);
        return;
    }

    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    if (!cards.length) {
        alert("Minimal harus ada 1 komoditas untuk disimpan.");
        return;
    }

    const stamp = getUpdateStampWIB();
    const nowMs = Date.now();
    const newLanudRecords = [];

    for (let i = 0; i < cards.length; i += 1) {
        const card = cards[i];
        const komoditas = (card.querySelector(".bulk-komoditas-nama")?.value || "").trim();
        if (!komoditas) {
            alert(`Nama komoditas pada item ke-${i + 1} belum diisi.`);
            card.querySelector(".bulk-komoditas-nama")?.focus();
            return;
        }

        const sektor = (card.querySelector(".bulk-sektor")?.value || "Pertanian").trim();
        const kondisi = (card.querySelector(".bulk-kondisi-lapangan")?.value || "Sesuai").trim();
        const keterangan = (card.querySelector(".bulk-keterangan-lapangan")?.value || "").trim();
        const masaTanam = normalizeDateInput(card.querySelector(".bulk-masa-tanam")?.value);
        const masaPanen = normalizeDateInput(card.querySelector(".bulk-masa-panen")?.value);
        const luas = parseNumber(card.querySelector(".bulk-luas")?.value);
        const hasil = parseNumber(card.querySelector(".bulk-hasil")?.value);
        const ekor = sanitizeEkorBySektor(sektor, card.querySelector(".bulk-ekor")?.value);

        newLanudRecords.push({
            id: `${kodau}__${lanud}__${i}__${nowMs}`,
            tanggal,
            kodau,
            lanud,
            sektor,
            komoditas,
            masaTanam,
            masaPanen,
            luas,
            hasil,
            ekor,
            kondisi,
            keterangan,
            pelapor,
            updateTerakhir: stamp,
            isUpdated: true,
            updatedAtMs: nowMs
        });
    }

    isSaving = true;
    if (el.btnSimpanForm) el.btnSimpanForm.disabled = true;

    try {
        const targetLanudNorm = normalizeLanudName(lanud);
        const remaining = stateRecords.filter((r) => normalizeLanudName(r.lanud) !== targetLanudNorm);
        stateRecords = [...remaining, ...newLanudRecords];

        const lanudKey = makeLanudKey(kodau, lanud);
        recentHighlightKey = lanudKey;

        if (el.aktivitasTerbaru) {
            el.aktivitasTerbaru.dataset.customNotice = "1";
            el.aktivitasTerbaru.textContent = `Data ${lanud} (${kodau}) diperbarui (${newLanudRecords.length} Komoditas) pada ${stamp} oleh ${pelapor} [Akun: ${currentSession.username}].`;
        }

        resetFormToDefault();
        await persistRecords({ kodau, lanud, records: newLanudRecords });
    } finally {
        isSaving = false;
        if (el.btnSimpanForm) el.btnSimpanForm.disabled = false;
    }
}

function handleDownloadExcel() {
    if (typeof XLSX === "undefined") {
        alert("Library Excel (SheetJS) belum termuat. Periksa koneksi internet.");
        return;
    }

    const filteredRecords = getFilteredRecords();
    const groupedLanuds = groupRecordsByLanudTree(filteredRecords);

    if (!groupedLanuds.length) {
        alert("Tidak ada data untuk diunduh.");
        return;
    }

    const exportRows = [];
    groupedLanuds.forEach((grp, lanudIdx) => {
        const noLanud = lanudIdx + 1;
        grp.items.forEach((it, branchIdx) => {
            const ekorVal = sanitizeEkorBySektor(it.sektor, it.ekor);
            exportRows.push({
                "No. Lanud": noLanud,
                "No. Komoditas": `${branchIdx + 1}/${grp.items.length}`,
                Tanggal: formatDateDMY(grp.tanggal),
                KODAU: grp.kodau,
                "Satuan / Lanud": grp.lanud,
                Sektor: it.sektor,
                Komoditas: it.komoditas,
                "Masa Tanam": formatDateDMY(it.masaTanam),
                "Masa Panen": formatDateDMY(it.masaPanen),
                "Luas (M)": parseNumber(it.luas),
                "Hasil (Ton)": parseNumber(it.hasil),
                "Populasi (Ekor)": isSektorEkor(it.sektor) ? ekorVal : 0,
                Kondisi: it.kondisi,
                Keterangan: it.keterangan || "-",
                Pelapor: grp.pelapor || "-",
                "Update Terakhir": grp.updateTerakhir || "-"
            });
        });
    });

    const ws = XLSX.utils.json_to_sheet(exportRows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Rekap Komoditas");
    XLSX.writeFile(wb, `Rekap_Komoditas_TNI_AU_${getTodayDateWIB()}.xlsx`);
}

function bindEvents() {
    if (el.loginUsername) {
        el.loginUsername.addEventListener("input", updateLoginRolePreview);
    }

    if (el.btnTogglePassword && el.loginPassword) {
        el.btnTogglePassword.addEventListener("click", () => {
            const isPass = el.loginPassword.type === "password";
            el.loginPassword.type = isPass ? "text" : "password";
            el.btnTogglePassword.textContent = isPass ? "Sembunyi" : "Lihat";
        });
    }

    if (el.formLogin) {
        el.formLogin.addEventListener("submit", (ev) => {
            ev.preventDefault();
            const acc = findAccountByCredentials(el.loginUsername?.value, el.loginPassword?.value);
            if (!acc) {
                if (el.loginError) el.loginError.hidden = false;
                return;
            }
            if (el.loginError) el.loginError.hidden = true;
            if (el.loginPassword) {
                el.loginPassword.type = "password";
                el.loginPassword.value = "";
            }
            if (el.btnTogglePassword) el.btnTogglePassword.textContent = "Lihat";
            saveSession(acc);
            applyAccountScopeToUI();
        });
    }

    if (el.btnLogout) {
        el.btnLogout.addEventListener("click", () => {
            clearSession();
            if (el.loginUsername) el.loginUsername.value = "";
            if (el.loginPassword) {
                el.loginPassword.type = "password";
                el.loginPassword.value = "";
            }
            if (el.btnTogglePassword) el.btnTogglePassword.textContent = "Lihat";
            if (el.loginError) el.loginError.hidden = true;
            applyAccountScopeToUI();
        });
    }

    if (el.btnUpdateWaktu) {
        el.btnUpdateWaktu.addEventListener("click", updateClocks);
    }

    if (el.btnToggleLebar && el.layoutUtama) {
        el.btnToggleLebar.addEventListener("click", () => {
            if (isMonitoringOnlyUser()) return;
            const expanded = el.layoutUtama.classList.toggle("is-expanded");
            el.btnToggleLebar.setAttribute("aria-pressed", String(expanded));
            el.btnToggleLebar.textContent = expanded ? "Tampilkan Form" : "Perlebar Tabel";
        });
    }

    if (el.kodau) {
        el.kodau.addEventListener("change", () => {
            if (!isAdminUser()) return;
            const kVal = el.kodau.value;
            populateLanudSelect(kVal, "");
            loadBulkCommoditiesForLanud(kVal, "");
        });
    }

    if (el.lanud) {
        el.lanud.addEventListener("change", () => {
            if (!isAdminUser()) return;
            const kVal = el.kodau.value;
            const lVal = el.lanud.value;
            if (!kVal || !lVal) {
                loadBulkCommoditiesForLanud(kVal, lVal);
                return;
            }
            const targetNorm = normalizeLanudName(lVal);
            const existing = stateRecords.filter((r) => normalizeLanudName(r.lanud) === targetNorm);
            loadBulkCommoditiesForLanud(kVal, lVal, existing);
        });
    }

    if (el.btnTambahKomoditasRow) {
        el.btnTambahKomoditasRow.addEventListener("click", () => {
            if (!el.kodau.value || !el.lanud.value) {
                alert("Pilih KODAU dan Satuan / Lanud terlebih dahulu sebelum menambah komoditas.");
                return;
            }
            const emptyState = el.bulkList.querySelector(".bulk-empty");
            if (emptyState) emptyState.remove();

            const newCard = createBulkCard({ sektor: "Pertanian", komoditas: "", kondisi: "Sesuai" });
            const totalsBar = el.bulkList.querySelector(".bulk-totals-bar");
            if (totalsBar) {
                el.bulkList.insertBefore(newCard, totalsBar);
            } else {
                el.bulkList.appendChild(newCard);
            }
            refreshBulkTotalsBar();
            newCard.querySelector(".bulk-komoditas-nama")?.focus();
        });
    }

    if (el.form) {
        el.form.addEventListener("submit", handleFormSubmit);
    }

    if (el.btnBatalEdit) {
        el.btnBatalEdit.addEventListener("click", resetFormToDefault);
    }

    if (el.filterKodau) {
        el.filterKodau.addEventListener("change", () => {
            if (currentSession?.role === "monitor_kodau" || currentSession?.role === "lanud") return;
            populateFilterLanudSelect(el.filterKodau.value);
            renderTable();
        });
    }

    if (el.filterLanud) {
        el.filterLanud.addEventListener("change", () => {
            if (currentSession?.role === "lanud") return;
            renderTable();
        });
    }

    if (el.filterCari) {
        el.filterCari.addEventListener("input", renderTable);
    }

    const tableEl = el.outputTbody?.closest("table");
    if (tableEl) {
        tableEl.addEventListener("click", (ev) => {
            const btn = ev.target.closest(".btn-edit-lanud");
            if (!btn) return;
            const kVal = btn.getAttribute("data-kodau");
            const lVal = btn.getAttribute("data-lanud");
            if (kVal && lVal) {
                startEditLanud(kVal, lVal, true);
            }
        });
    }

    if (el.btnDownloadExcel) {
        el.btnDownloadExcel.addEventListener("click", handleDownloadExcel);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (el.tanggal && !el.tanggal.value) {
        el.tanggal.value = getTodayDateWIB();
    }
    initUniformLogos();
    populateFilterLanudSelect("ALL");
    bindEvents();
    updateClocks();
    setInterval(updateClocks, 1000);
    initRunningText();
    currentSession = loadSession();
    applyAccountScopeToUI();
    initStorage();
});
