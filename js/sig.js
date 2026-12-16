// Pergantian peta WebGIS berdasarkan tahun yang dipilih.
// Struktur folder: peta/2024, peta/2025, dan peta/2026.
document.addEventListener("DOMContentLoaded", function () {
    const KUNCI_TAHUN = "sig-tahun-peta";

    function formatAngka(angka) {
        return angka.toLocaleString("id-ID");
    }

    function simpanTahun(tahun) {
        try {
            localStorage.setItem(KUNCI_TAHUN, tahun);
        } catch (e) {
            // localStorage tidak tersedia: pilihan tahun cukup berlaku di halaman ini.
        }
    }

    function tahunTersimpan() {
        try {
            return localStorage.getItem(KUNCI_TAHUN);
        } catch (e) {
            return null;
        }
    }

    // Ringkasan angka untuk tahun yang sedang ditampilkan di peta.
    function isiRingkasan(elemen, tahun) {
        if (!elemen || typeof KEPADATAN_DATA === "undefined") return;
        const baris = KEPADATAN_DATA[tahun] || [];
        if (!baris.length) return;

        const rataKepadatan = Math.round(
            baris.reduce(function (s, r) { return s + r.kepadatan; }, 0) / baris.length
        );
        const terpadat = baris.reduce(function (a, b) {
            return b.kepadatan > a.kepadatan ? b : a;
        });
        const totalPenduduk = baris.reduce(function (s, r) { return s + r.penduduk; }, 0);

        const kartu = [
            ["Tahun peta", tahun],
            ["Rata-rata kepadatan", formatAngka(rataKepadatan) + " jiwa/km²"],
            ["Terpadat", terpadat.kecamatan + " (" + formatAngka(terpadat.kepadatan) + ")"],
            ["Estimasi penduduk", formatAngka(totalPenduduk) + " jiwa"]
        ];
        elemen.innerHTML = kartu.map(function (k) {
            return '<div class="sig-stat"><span>' + k[0] + "</span><strong>" + k[1] + "</strong></div>";
        }).join("");
    }

    function hubungkanPeta(idWadahTahun, idFrame, idRingkas, idTautan) {
        const wadahTahun = document.getElementById(idWadahTahun);
        const framePeta = document.getElementById(idFrame);

        if (!wadahTahun || !framePeta) return;

        const tombolTahun = Array.from(wadahTahun.querySelectorAll("[data-tahun]"));
        const pilihanTahun = wadahTahun.querySelector("select");
        const wadah = framePeta.closest(".sig-map-shell");
        const ringkasan = idRingkas ? document.getElementById(idRingkas) : null;
        const tautan = idTautan ? document.getElementById(idTautan) : null;

        function tahunAktif() {
            if (pilihanTahun) return pilihanTahun.value;
            const aktif = tombolTahun.find(function (t) { return t.classList.contains("active"); });
            return aktif ? aktif.dataset.tahun : "2026";
        }

        function tahunTersedia() {
            const daftar = tombolTahun.map(function (t) { return t.dataset.tahun; });
            if (pilihanTahun) {
                Array.from(pilihanTahun.options).forEach(function (o) { daftar.push(o.value); });
            }
            return daftar;
        }

        function pilihTahun(tahun) {
            tombolTahun.forEach(function (t) {
                const aktif = t.dataset.tahun === tahun;
                t.classList.toggle("active", aktif);
                t.setAttribute("aria-pressed", aktif ? "true" : "false");
            });
            if (pilihanTahun) pilihanTahun.value = tahun;

            const alamat = "peta/" + tahun + "/index.html";
            framePeta.title = "Peta Kepadatan Penduduk Kabupaten Batang " + tahun;
            if (tautan) tautan.href = alamat;
            if (framePeta.getAttribute("src") !== alamat) {
                if (wadah) wadah.classList.add("is-loading");
                framePeta.src = alamat;
            }
            simpanTahun(tahun);
            isiRingkasan(ringkasan, tahun);
        }

        framePeta.addEventListener("load", function () {
            if (wadah) wadah.classList.remove("is-loading");
        });

        tombolTahun.forEach(function (t) {
            t.addEventListener("click", function () { pilihTahun(t.dataset.tahun); });
        });
        if (pilihanTahun) {
            pilihanTahun.addEventListener("change", function () { pilihTahun(pilihanTahun.value); });
        }

        // Pulihkan tahun terakhir yang dipilih di halaman lain.
        const tersimpan = tahunTersimpan();
        pilihTahun(tersimpan && tahunTersedia().indexOf(tersimpan) !== -1 ? tersimpan : tahunAktif());
    }

    hubungkanPeta("tahunPetaHome", "mapFrameHome", "ringkasHome", "tautanPetaHome");
    hubungkanPeta("tahunPeta", "mapFrame", "ringkasPeta", "tautanPetaBaru");
});
