// =========================================================================
// DATA KEPADATAN PENDUDUK KABUPATEN BATANG TAHUN 2024, 2025, DAN 2026
// =========================================================================
//
// Sumber data:
// - Luas wilayah (km²): BPS Kabupaten Batang, tabel Total Area (Hectare)
//   2018; hektare dikonversi menjadi km² dengan membagi 100. Luas yang sama
//   digunakan untuk ketiga tahun agar perbandingan konsisten.
// - Penduduk 2024: BPS Kabupaten Batang, Penduduk per Kecamatan (2024).
// - Penduduk 2025: LPPD Kabupaten Batang Tahun Anggaran 2025, Tabel 1.2
//   (bersumber dari Kabupaten Batang Dalam Angka 2026).
// - Penduduk 2026*: Disdukcapil Kabupaten Batang, Profil Perkembangan
//   Kependudukan Semester I Tahun 2026 (data administrasi kependudukan).
//
// Rumus:
//   Kepadatan Penduduk (jiwa/km²) = Jumlah Penduduk (jiwa) ÷ Luas Wilayah (km²)
//
// Catatan pembulatan:
//   Nilai kepadatan mengikuti tabel hasil perhitungan sumber yang memakai
//   luas hektare/100 sebelum dibulatkan ke 2 desimal (contoh: Batang 2024 =
//   139.492 ÷ 34,3454 = 4.061 jiwa/km²).
// =========================================================================

const KEPADATAN_SUMBER = {
    "2024": "BPS Kabupaten Batang — Penduduk per Kecamatan (2024); Luas wilayah: BPS Total Area (2018).",
    "2025": "LPPD Kabupaten Batang TA 2025, Tabel 1.2 (Kabupaten Batang Dalam Angka 2026); Luas wilayah: BPS Total Area (2018).",
    "2026": "Disdukcapil Kabupaten Batang — Profil Perkembangan Kependudukan Semester I 2026* (data administrasi kependudukan); Luas wilayah: BPS Total Area (2018)."
};

const KEPADATAN_DATA = {
    "2024": [
        { kecamatan: "Batang", luasKm2: 34.35, penduduk: 139492, kepadatan: 4061 },
        { kecamatan: "Warungasem", luasKm2: 23.55, penduduk: 56595, kepadatan: 2403 },
        { kecamatan: "Kandeman", luasKm2: 41.76, penduduk: 58426, kepadatan: 1399 },
        { kecamatan: "Limpung", luasKm2: 33.42, penduduk: 45874, kepadatan: 1373 },
        { kecamatan: "Bandar", luasKm2: 73.33, penduduk: 74883, kepadatan: 1021 },
        { kecamatan: "Pecalungan", luasKm2: 36.19, penduduk: 33415, kepadatan: 923 },
        { kecamatan: "Reban", luasKm2: 46.33, penduduk: 42211, kepadatan: 911 },
        { kecamatan: "Tulis", luasKm2: 45.09, penduduk: 40896, kepadatan: 907 },
        { kecamatan: "Gringsing", luasKm2: 72.77, penduduk: 65730, kepadatan: 903 },
        { kecamatan: "Banyuputih", luasKm2: 44.42, penduduk: 38177, kepadatan: 859 },
        { kecamatan: "Tersono", luasKm2: 49.33, penduduk: 42360, kepadatan: 859 },
        { kecamatan: "Bawang", luasKm2: 73.85, penduduk: 57460, kepadatan: 778 },
        { kecamatan: "Wonotunggal", luasKm2: 52.35, penduduk: 40669, kepadatan: 777 },
        { kecamatan: "Subah", luasKm2: 83.52, penduduk: 54860, kepadatan: 657 },
        { kecamatan: "Blado", luasKm2: 78.39, penduduk: 47139, kepadatan: 601 }
    ],
    "2025": [
        { kecamatan: "Batang", luasKm2: 34.35, penduduk: 140904, kepadatan: 4103 },
        { kecamatan: "Warungasem", luasKm2: 23.55, penduduk: 57371, kepadatan: 2436 },
        { kecamatan: "Kandeman", luasKm2: 41.76, penduduk: 59394, kepadatan: 1422 },
        { kecamatan: "Limpung", luasKm2: 33.42, penduduk: 46363, kepadatan: 1387 },
        { kecamatan: "Bandar", luasKm2: 73.33, penduduk: 75666, kepadatan: 1032 },
        { kecamatan: "Pecalungan", luasKm2: 36.19, penduduk: 33626, kepadatan: 929 },
        { kecamatan: "Reban", luasKm2: 46.33, penduduk: 42681, kepadatan: 921 },
        { kecamatan: "Tulis", luasKm2: 45.09, penduduk: 41422, kepadatan: 919 },
        { kecamatan: "Gringsing", luasKm2: 72.77, penduduk: 66394, kepadatan: 912 },
        { kecamatan: "Tersono", luasKm2: 49.33, penduduk: 42822, kepadatan: 868 },
        { kecamatan: "Banyuputih", luasKm2: 44.42, penduduk: 38535, kepadatan: 867 },
        { kecamatan: "Wonotunggal", luasKm2: 52.35, penduduk: 41401, kepadatan: 791 },
        { kecamatan: "Bawang", luasKm2: 73.85, penduduk: 57888, kepadatan: 784 },
        { kecamatan: "Subah", luasKm2: 83.52, penduduk: 55260, kepadatan: 662 },
        { kecamatan: "Blado", luasKm2: 78.39, penduduk: 47448, kepadatan: 605 }
    ],
    "2026": [
        { kecamatan: "Batang", luasKm2: 34.35, penduduk: 140782, kepadatan: 4099 },
        { kecamatan: "Warungasem", luasKm2: 23.55, penduduk: 58115, kepadatan: 2467 },
        { kecamatan: "Kandeman", luasKm2: 41.76, penduduk: 60884, kepadatan: 1458 },
        { kecamatan: "Limpung", luasKm2: 33.42, penduduk: 46980, kepadatan: 1406 },
        { kecamatan: "Bandar", luasKm2: 73.33, penduduk: 79711, kepadatan: 1087 },
        { kecamatan: "Pecalungan", luasKm2: 36.19, penduduk: 35970, kepadatan: 994 },
        { kecamatan: "Gringsing", luasKm2: 72.77, penduduk: 68532, kepadatan: 942 },
        { kecamatan: "Tulis", luasKm2: 45.09, penduduk: 42250, kepadatan: 937 },
        { kecamatan: "Reban", luasKm2: 46.33, penduduk: 43342, kepadatan: 935 },
        { kecamatan: "Banyuputih", luasKm2: 44.42, penduduk: 39405, kepadatan: 887 },
        { kecamatan: "Tersono", luasKm2: 49.33, penduduk: 43392, kepadatan: 880 },
        { kecamatan: "Bawang", luasKm2: 73.85, penduduk: 60783, kepadatan: 823 },
        { kecamatan: "Wonotunggal", luasKm2: 52.35, penduduk: 41762, kepadatan: 798 },
        { kecamatan: "Subah", luasKm2: 83.52, penduduk: 56975, kepadatan: 682 },
        { kecamatan: "Blado", luasKm2: 78.39, penduduk: 50327, kepadatan: 642 }
    ]
};

// Warna 4 kelas kepadatan sesuai ketentuan (terang -> gelap):
// Rendah (hijau sangat terang) -> Sedang (kuning) -> Padat (oranye) -> Sangat Padat (merah tua paling gelap)
const KEPADATAN_PALET = [
    { label: "Rendah", slug: "rendah", fill: "rgba(187, 247, 208, 0.90)", hex: "#bbf7d0", textColor: "#14532d" },
    { label: "Sedang", slug: "sedang", fill: "rgba(253, 224, 71, 0.90)", hex: "#fde047", textColor: "#713f12" },
    { label: "Padat", slug: "padat", fill: "rgba(249, 115, 22, 0.92)", hex: "#f97316", textColor: "#0f172a" },
    { label: "Sangat Padat", slug: "sangat-padat", fill: "rgba(127, 29, 29, 0.95)", hex: "#7f1d1d", textColor: "#ffffff" }
];

function formatAngkaId(angka, maksDesimal) {
    var d = typeof maksDesimal === "number" ? maksDesimal : 2;
    return Number(angka).toLocaleString("id-ID", {
        minimumFractionDigits: 0,
        maximumFractionDigits: d
    });
}

// Menghitung 4 kelas Kuantil (4/4/4/3 untuk 15 kecamatan) dan Nilai Tengah (midpoint) tiap kelas.
// Dipilih sebagai metode utama agar keempat warna kategori tampil merata di peta.
//   Nilai Tengah = (Batas Bawah + Batas Atas) / 2
function hitungKlasifikasiKepadatan(tahun) {
    var baris = KEPADATAN_DATA[tahun] || [];
    if (!baris.length) return null;

    var urut = baris.slice().sort(function (a, b) {
        return a.kepadatan - b.kepadatan || a.kecamatan.localeCompare(b.kecamatan);
    });
    var min = urut[0].kepadatan;
    var max = urut[urut.length - 1].kepadatan;
    var ukuran = [4, 4, 4, 3];
    var indeks = 0;

    var kelas = KEPADATAN_PALET.map(function (p, i) {
        var jumlahAmbil = i === 3 ? (urut.length - indeks) : ukuran[i];
        var anggota = urut.slice(indeks, indeks + jumlahAmbil);
        indeks += jumlahAmbil;

        var batasBawah = anggota.length ? anggota[0].kepadatan : min;
        var batasAtas = anggota.length ? anggota[anggota.length - 1].kepadatan : max;
        var nilaiTengah = (batasBawah + batasAtas) / 2;

        return {
            index: i,
            label: p.label,
            slug: p.slug,
            fill: p.fill,
            hex: p.hex,
            textColor: p.textColor,
            batasBawah: batasBawah,
            batasAtas: batasAtas,
            nilaiTengah: nilaiTengah,
            jumlah: anggota.length
        };
    });

    return {
        tahun: String(tahun),
        metode: "Kuantil",
        min: min,
        max: max,
        interval: (max - min) / 4,
        kelas: kelas
    };
}

// Perhitungan alternatif Equal Interval sebagai referensi perbandingan:
//   Interval     = (Maks - Min) / 4
//   Nilai Tengah = (Batas Bawah + Batas Atas) / 2
function hitungEqualInterval(tahun) {
    var baris = KEPADATAN_DATA[tahun] || [];
    if (!baris.length) return null;

    var nilai = baris.map(function (r) { return r.kepadatan; });
    var min = Math.min.apply(null, nilai);
    var max = Math.max.apply(null, nilai);
    var interval = (max - min) / 4;

    var kelas = KEPADATAN_PALET.map(function (p, i) {
        var batasBawah = min + i * interval;
        var batasAtas = i === 3 ? max : min + (i + 1) * interval;
        var nilaiTengah = (batasBawah + batasAtas) / 2;
        var anggota = baris.filter(function (r) {
            return i === 3
                ? (r.kepadatan >= batasBawah && r.kepadatan <= batasAtas)
                : (r.kepadatan >= batasBawah && r.kepadatan < batasAtas);
        });
        return {
            index: i,
            label: p.label,
            slug: p.slug,
            fill: p.fill,
            hex: p.hex,
            textColor: p.textColor,
            batasBawah: batasBawah,
            batasAtas: batasAtas,
            nilaiTengah: nilaiTengah,
            jumlah: anggota.length
        };
    });

    return {
        tahun: String(tahun),
        metode: "Equal Interval",
        min: min,
        max: max,
        interval: interval,
        kelas: kelas
    };
}

function klasifikasikanKepadatan(nilai, klasifikasi) {
    if (!klasifikasi || !klasifikasi.kelas || isNaN(nilai)) return null;
    for (var i = 0; i < klasifikasi.kelas.length; i++) {
        var k = klasifikasi.kelas[i];
        if (i === klasifikasi.kelas.length - 1) {
            if (nilai >= k.batasBawah) return k;
        } else if (nilai <= k.batasAtas) {
            return k;
        }
    }
    return klasifikasi.kelas[klasifikasi.kelas.length - 1];
}
