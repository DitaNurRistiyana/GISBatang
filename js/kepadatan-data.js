// =====================================================
// DATA KEPADATAN PENDUDUK KABUPATEN BATANG
// TAHUN 2024, 2025, DAN 2026
// =====================================================
//
// penduduk  = Jumlah penduduk (jiwa)
// luasKm2   = Luas wilayah (km²)
// kepadatan = Kepadatan penduduk (jiwa/km²)
//
// Rumus:
// luasKm2 = luas hektare / 100
// kepadatan = penduduk / luasKm2
//
// =====================================================

const KEPADATAN_DATA = {

    // =================================================
    // TAHUN 2024
    // =================================================

    "2024": [

        { kecamatan: "Bandar", penduduk: 10.10, luasKm2: 7937, kepadatan: 786 },
        { kecamatan: "Banyuputih", penduduk: 8.51, luasKm2: 4233, kepadatan: 497 },
        { kecamatan: "Batang", penduduk: 40.18, luasKm2: 3939, kepadatan: 98 },
        { kecamatan: "Bawang", penduduk: 7.72, luasKm2: 7697, kepadatan: 997 },
        { kecamatan: "Blado", penduduk: 5.97, luasKm2: 9645, kepadatan: 1616 },
        { kecamatan: "Gringsing", penduduk: 8.94, luasKm2: 7974, kepadatan: 892 },
        { kecamatan: "Kandeman", penduduk: 13.76, luasKm2: 4064, kepadatan: 295 },
        { kecamatan: "Limpung", penduduk: 13.58, luasKm2: 3272, kepadatan: 241 },
        { kecamatan: "Pecalungan", penduduk: 9.17, luasKm2: 4405, kepadatan: 480 },
        { kecamatan: "Reban", penduduk: 9, luasKm2: 6947, kepadatan: 772 },
        { kecamatan: "Subah", penduduk: 6.52, luasKm2: 9143, kepadatan: 1402 },
        { kecamatan: "Tersono", penduduk: 8.49, luasKm2: 5136, kepadatan: 605 },
        { kecamatan: "Tulis", penduduk: 8.95, luasKm2: 3342, kepadatan: 373 },
        { kecamatan: "Warungasem", penduduk: 23.69, luasKm2: 2445, kepadatan: 103 },
        { kecamatan: "Wonotunggal", penduduk: 7.63, luasKm2: 5543, kepadatan: 726 }

    ],


    // =================================================
    // TAHUN 2025
    // =================================================

    "2025": [

        { kecamatan: "Bandar", penduduk: 9.53, luasKm2: 7937, kepadatan: 833 },
        { kecamatan: "Banyuputih", penduduk: 9.10, luasKm2: 4233, kepadatan: 465 },
        { kecamatan: "Batang", penduduk: 36.77, luasKm2: 3939, kepadatan: 107 },
        { kecamatan: "Bawang", penduduk: 7.52, luasKm2: 7697, kepadatan: 1024 },
        { kecamatan: "Blado", penduduk: 4.92, luasKm2: 9645, kepadatan: 1960 },
        { kecamatan: "Gringsing", penduduk: 8.33, luasKm2: 7974, kepadatan: 957 },
        { kecamatan: "Kandeman", penduduk: 14.61, luasKm2: 4064, kepadatan: 278 },
        { kecamatan: "Limpung", penduduk: 14.17, luasKm2: 3272, kepadatan: 231 },
        { kecamatan: "Pecalungan", penduduk: 7.63, luasKm2: 4405, kepadatan: 577 },
        { kecamatan: "Reban", penduduk: 6.14, luasKm2: 6947, kepadatan: 1131 },
        { kecamatan: "Subah", penduduk: 6.04, luasKm2: 9143, kepadatan: 1514 },
        { kecamatan: "Tersono", penduduk: 8.34, luasKm2: 5136, kepadatan: 616 },
        { kecamatan: "Tulis", penduduk: 12.39, luasKm2: 3342, kepadatan: 270 },
        { kecamatan: "Warungasem", penduduk: 23.46, luasKm2: 2445, kepadatan: 104 },
        { kecamatan: "Wonotunggal", penduduk: 7.47, luasKm2: 5543, kepadatan: 742 }

    ],


    // =================================================
    // TAHUN 2026
    // =================================================

    "2026": [

        { kecamatan: "Bandar", penduduk: 9.64, luasKm2: 7937, kepadatan: 823 },
        { kecamatan: "Banyuputih", penduduk: 9.23, luasKm2: 4233, kepadatan: 459 },
        { kecamatan: "Batang", penduduk: 36.20, luasKm2: 3939, kepadatan: 109 },
        { kecamatan: "Bawang", penduduk: 7.67, luasKm2: 7697, kepadatan: 1004 },
        { kecamatan: "Blado", penduduk: 5.03, luasKm2: 9645, kepadatan: 1917 },
        { kecamatan: "Gringsing", penduduk: 8.43, luasKm2: 7974, kepadatan: 946 },
        { kecamatan: "Kandeman", penduduk: 14.51, luasKm2: 4046, kepadatan: 279 },
        { kecamatan: "Limpung", penduduk: 14.32, luasKm2: 3272, kepadatan: 228 },
        { kecamatan: "Pecalungan", penduduk: 7.81, luasKm2: 4405, kepadatan: 564 },
        { kecamatan: "Reban", penduduk: 6.20, luasKm2: 6947, kepadatan: 1120 },
        { kecamatan: "Subah", penduduk: 6.17, luasKm2: 9143, kepadatan: 1482 },
        { kecamatan: "Tersono", penduduk: 8.42, luasKm2: 5136, kepadatan: 610 },
        { kecamatan: "Tulis", penduduk: 12.44, luasKm2: 3342, kepadatan: 269 },
        { kecamatan: "Warungasem", penduduk: 23.49, luasKm2: 2445, kepadatan: 104 },
        { kecamatan: "Wonotunggal", penduduk: 7.38, luasKm2: 5543, kepadatan: 751 }

    ]

};