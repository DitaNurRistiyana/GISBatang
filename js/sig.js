// Pergantian peta WebGIS, ringkasan, klasifikasi Equal Interval, dan tabel berdasarkan tahun.
// Struktur folder: peta/2024, peta/2025, dan peta/2026.
document.addEventListener("DOMContentLoaded", function () {
    const KUNCI_TAHUN = "sig-tahun-peta";

    function fmt(angka, maksDesimal) {
        if (typeof formatAngkaId === "function") {
            return formatAngkaId(angka, maksDesimal);
        }
        return Number(angka).toLocaleString("id-ID", {
            minimumFractionDigits: 0,
            maximumFractionDigits: typeof maksDesimal === "number" ? maksDesimal : 2
        });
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

    function isiRingkasan(elemen, tahun) {
        if (!elemen || typeof KEPADATAN_DATA === "undefined") return;
        const baris = KEPADATAN_DATA[tahun] || [];
        if (!baris.length) return;
        const klas = typeof hitungKlasifikasiKepadatan === "function"
            ? hitungKlasifikasiKepadatan(tahun)
            : null;

        const totalPenduduk = baris.reduce(function (s, r) { return s + r.penduduk; }, 0);
        const totalLuas = baris.reduce(function (s, r) { return s + r.luasKm2; }, 0);
        const terpadat = baris.reduce(function (a, b) {
            return b.kepadatan > a.kepadatan ? b : a;
        });
        const terendah = baris.reduce(function (a, b) {
            return b.kepadatan < a.kepadatan ? b : a;
        });

        const kartu = [
            ["Tahun data", tahun === "2026" ? "2026*" : tahun],
            ["Total penduduk", fmt(totalPenduduk, 0) + " jiwa"],
            ["Kepadatan tertinggi", terpadat.kecamatan + " (" + fmt(terpadat.kepadatan, 0) + ")"],
            ["Kepadatan terendah", terendah.kecamatan + " (" + fmt(terendah.kepadatan, 0) + ")"],
            ["Total luas", fmt(totalLuas, 2) + " km²"]
        ];

        elemen.innerHTML = kartu.map(function (k) {
            return '<div class="sig-stat"><span>' + k[0] + "</span><strong>" + k[1] + "</strong></div>";
        }).join("");
    }

    function isiKlasifikasi(elemen, tahun) {
        if (!elemen || typeof hitungKlasifikasiKepadatan !== "function") return;
        const klas = hitungKlasifikasiKepadatan(tahun);
        if (!klas) return;

        const kartuHtml = klas.kelas.map(function (k) {
            return '<div class="sig-class-card" style="border-top-color:' + k.hex + '">'
                + '<div class="sig-class-head">'
                + '<span class="sig-class-swatch" style="background:' + k.fill + '"></span>'
                + '<strong>' + k.label.toUpperCase() + '</strong>'
                + '<span class="sig-class-count">' + k.jumlah + ' kecamatan</span>'
                + '</div>'
                + '<div class="sig-class-range">Rentang: <b>' + fmt(k.batasBawah, 2) + ' – ' + fmt(k.batasAtas, 2) + '</b> jiwa/km²</div>'
                + '<div class="sig-class-mid">Nilai tengah: <b>' + fmt(k.nilaiTengah, 2) + '</b> jiwa/km²</div>'
                + '</div>';
        }).join("");

        let eiHtml = "";
        if (typeof hitungEqualInterval === "function") {
            const ei = hitungEqualInterval(tahun);
            if (ei) {
                const barisEi = ei.kelas.map(function (k) {
                    return '<span><b>' + k.label + '</b>: ' + fmt(k.batasBawah, 2) + '–' + fmt(k.batasAtas, 2)
                        + ' (Nt: ' + fmt(k.nilaiTengah, 2) + ', ' + k.jumlah + ' kec.)</span>';
                }).join(" · ");
                eiHtml = '<div class="small text-muted mt-2 pt-2 border-top">'
                    + '<b>Referensi Equal Interval:</b> I = (' + fmt(ei.max, 0) + ' − ' + fmt(ei.min, 0) + ') ÷ 4 = <b>'
                    + fmt(ei.interval, 2) + '</b> jiwa/km² → ' + barisEi
                    + '</div>';
            }
        }

        const sumber = (typeof KEPADATAN_SUMBER !== "undefined" && KEPADATAN_SUMBER[tahun])
            ? KEPADATAN_SUMBER[tahun]
            : "";

        elemen.innerHTML =
            '<div class="sig-class-formula">'
            + '<strong>Klasifikasi Kuantil Tahun ' + (tahun === "2026" ? "2026*" : tahun) + ':</strong> '
            + '15 kecamatan dibagi merata ke 4 kategori (4 / 4 / 4 / 3) agar keempat warna terlihat jelas di peta.'
            + ' · Nilai Tengah = (Batas Bawah + Batas Atas) ÷ 2'
            + '</div>'
            + '<div class="sig-class-grid">' + kartuHtml + '</div>'
            + eiHtml
            + (sumber ? '<p class="small text-muted mt-2 mb-0"><i class="fas fa-book-open me-1 text-primary"></i>Sumber: ' + sumber + '</p>' : '');
    }

    function isiTabelKlasifikasi(elemen, tahun) {
        if (!elemen || typeof KEPADATAN_DATA === "undefined" || typeof hitungKlasifikasiKepadatan !== "function") return;
        const baris = (KEPADATAN_DATA[tahun] || []).slice().sort(function (a, b) {
            if (b.kepadatan !== a.kepadatan) return b.kepadatan - a.kepadatan;
            return a.kecamatan.localeCompare(b.kecamatan);
        });
        const klas = hitungKlasifikasiKepadatan(tahun);
        if (!baris.length || !klas) return;

        const tbody = elemen.querySelector("tbody");
        const tfoot = elemen.querySelector("tfoot");
        if (!tbody) return;

        let totalLuas = 0;
        let totalPenduduk = 0;

        tbody.innerHTML = baris.map(function (r, idx) {
            totalLuas += r.luasKm2;
            totalPenduduk += r.penduduk;
            const k = klasifikasikanKepadatan(r.kepadatan, klas);
            const badgeStyle = 'background:' + k.hex + ';color:' + k.textColor + ';';
            return "<tr>"
                + "<td>" + (idx + 1) + "</td>"
                + "<td><strong>" + r.kecamatan + "</strong></td>"
                + '<td class="text-end">' + Number(r.luasKm2).toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "</td>"
                + '<td class="text-end">' + fmt(r.penduduk, 0) + "</td>"
                + '<td class="text-end"><strong>' + fmt(r.kepadatan, 0) + "</strong></td>"
                + '<td class="text-center"><span class="sig-cat-badge" style="' + badgeStyle + '">' + k.label + "</span></td>"
                + "</tr>";
        }).join("");

        if (tfoot) {
            const rataKabupaten = Math.round(totalPenduduk / totalLuas);
            tfoot.innerHTML = '<tr class="sig-table-total">'
                + '<td colspan="2"><strong>Total / Rata-rata Kabupaten Batang</strong></td>'
                + '<td class="text-end"><strong>' + totalLuas.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "</strong></td>"
                + '<td class="text-end"><strong>' + fmt(totalPenduduk, 0) + "</strong></td>"
                + '<td class="text-end"><strong>' + fmt(rataKabupaten, 0) + "</strong></td>"
                + '<td class="text-center"><span class="text-muted small">' + (tahun === "2026" ? "Tahun 2026*" : "Tahun " + tahun) + "</span></td>"
                + "</tr>";
        }
    }

    function hubungkanPeta(opsi) {
        const wadahTahun = document.getElementById(opsi.wadahTahun);
        const framePeta = document.getElementById(opsi.frame);
        if (!wadahTahun || !framePeta) return;

        const tombolTahun = Array.from(wadahTahun.querySelectorAll("[data-tahun]"));
        const pilihanTahun = wadahTahun.querySelector("select");
        const wadah = framePeta.closest(".sig-map-shell");
        const ringkasan = opsi.ringkasan ? document.getElementById(opsi.ringkasan) : null;
        const tautan = opsi.tautan ? document.getElementById(opsi.tautan) : null;
        const klasifikasiEl = opsi.klasifikasi ? document.getElementById(opsi.klasifikasi) : null;
        const tabelEl = opsi.tabel ? document.getElementById(opsi.tabel) : null;
        const labelTahunEl = opsi.labelTahun ? document.getElementById(opsi.labelTahun) : null;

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

            const alamat = "peta/" + tahun + "/index.html?v=4";
            framePeta.title = "Peta Kepadatan Penduduk Kabupaten Batang " + tahun;
            if (tautan) tautan.href = alamat;
            if (framePeta.getAttribute("src") !== alamat) {
                if (wadah) wadah.classList.add("is-loading");
                framePeta.src = alamat;
            }
            simpanTahun(tahun);
            isiRingkasan(ringkasan, tahun);
            isiKlasifikasi(klasifikasiEl, tahun);
            isiTabelKlasifikasi(tabelEl, tahun);
            if (labelTahunEl) {
                labelTahunEl.textContent = tahun === "2026" ? "2026*" : tahun;
            }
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

        const tersimpan = tahunTersimpan();
        pilihTahun(tersimpan && tahunTersedia().indexOf(tersimpan) !== -1 ? tersimpan : tahunAktif());
    }

    hubungkanPeta({
        wadahTahun: "tahunPetaHome",
        frame: "mapFrameHome",
        ringkasan: "ringkasHome",
        tautan: "tautanPetaHome",
        klasifikasi: "klasifikasiHome"
    });

    hubungkanPeta({
        wadahTahun: "tahunPeta",
        frame: "mapFrame",
        ringkasan: "ringkasPeta",
        tautan: "tautanPetaBaru",
        klasifikasi: "klasifikasiPeta",
        tabel: "tabelKlasifikasiPeta",
        labelTahun: "labelTahunTabel"
    });
});
