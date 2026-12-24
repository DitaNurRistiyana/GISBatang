// Tabel hasil klasifikasi kepadatan penduduk interaktif (halaman Data & Metode).
// Data dan perhitungan Equal Interval diambil dari js/kepadatan-data.js.
document.addEventListener("DOMContentLoaded", function () {
    const tabel = document.getElementById("tabelKepadatan");
    if (!tabel || typeof KEPADATAN_DATA === "undefined") return;

    const KUNCI_TAHUN = "sig-tahun-peta";
    const tahunTabs = document.getElementById("tahunTabs");
    const isiTabel = document.getElementById("isiTabel");
    const kakiTabel = document.getElementById("kakiTabel");
    const statRingkas = document.getElementById("statRingkas");
    const wadahKlasifikasi = document.getElementById("klasifikasiData");
    const inputCari = document.getElementById("cariKecamatan");
    const tombolUnduh = document.getElementById("unduhCsv");

    let tahunAktif = "2026";
    try {
        const tersimpan = localStorage.getItem(KUNCI_TAHUN);
        if (tersimpan && KEPADATAN_DATA[tersimpan]) tahunAktif = tersimpan;
    } catch (e) {
        // ignore storage error
    }

    let kunciUrut = "kepadatan";
    let arahUrut = -1; // default: kepadatan tertinggi ke terendah
    let kataCari = "";

    function fmt(angka, maksDesimal) {
        return formatAngkaId(angka, maksDesimal);
    }

    function barisTahun() {
        return KEPADATAN_DATA[tahunAktif] || [];
    }

    function dataTampil() {
        const klas = hitungKlasifikasiKepadatan(tahunAktif);
        const cari = kataCari.trim().toLowerCase();
        const baris = barisTahun()
            .filter(function (r) {
                return r.kecamatan.toLowerCase().indexOf(cari) !== -1;
            })
            .map(function (r) {
                const kat = klasifikasikanKepadatan(r.kepadatan, klas);
                return Object.assign({}, r, { kategori: kat ? kat.label : "-", katObj: kat });
            });

        return baris.sort(function (a, b) {
            const va = a[kunciUrut];
            const vb = b[kunciUrut];
            if (typeof va === "string") return va.localeCompare(vb) * arahUrut;
            if (va !== vb) return (va - vb) * arahUrut;
            return a.kecamatan.localeCompare(b.kecamatan);
        });
    }

    function tampilkanRingkasan() {
        if (!statRingkas) return;
        const baris = barisTahun();
        const klas = hitungKlasifikasiKepadatan(tahunAktif);
        if (!baris.length || !klas) return;

        const totalPenduduk = baris.reduce(function (s, r) { return s + r.penduduk; }, 0);
        const totalLuas = baris.reduce(function (s, r) { return s + r.luasKm2; }, 0);
        const rataKabupaten = Math.round(totalPenduduk / totalLuas);
        const terpadat = baris.reduce(function (a, b) {
            return b.kepadatan > a.kepadatan ? b : a;
        });

        const kartu = [
            ["Tahun data", tahunAktif === "2026" ? "2026*" : tahunAktif],
            ["Total penduduk", fmt(totalPenduduk, 0) + " jiwa"],
            ["Kepadatan kabupaten", fmt(rataKabupaten, 0) + " jiwa/km²"],
            ["Kecamatan terpadat", terpadat.kecamatan + " (" + fmt(terpadat.kepadatan, 0) + ")"]
        ];
        statRingkas.innerHTML = kartu.map(function (k) {
            return '<div class="sig-stat"><span>' + k[0] + "</span><strong>" + k[1] + "</strong></div>";
        }).join("");
    }

    function tampilkanKlasifikasi() {
        if (!wadahKlasifikasi) return;
        const klas = hitungKlasifikasiKepadatan(tahunAktif);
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
            const ei = hitungEqualInterval(tahunAktif);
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

        const sumber = (typeof KEPADATAN_SUMBER !== "undefined" && KEPADATAN_SUMBER[tahunAktif])
            ? KEPADATAN_SUMBER[tahunAktif]
            : "";

        wadahKlasifikasi.innerHTML =
            '<div class="sig-class-formula">'
            + '<strong>Klasifikasi Kuantil (' + (tahunAktif === "2026" ? "2026*" : tahunAktif) + '):</strong> '
            + '15 kecamatan dibagi merata ke 4 kategori (4 / 4 / 4 / 3) agar keempat warna terlihat jelas di peta.'
            + ' · Nilai Tengah = (Batas Bawah + Batas Atas) ÷ 2'
            + '</div>'
            + '<div class="sig-class-grid">' + kartuHtml + '</div>'
            + eiHtml
            + (sumber ? '<p class="small text-muted mt-2 mb-0"><i class="fas fa-book-open me-1 text-primary"></i>Sumber: ' + sumber + '</p>' : '');
    }

    function tampilkanTabel() {
        const baris = dataTampil();
        if (!baris.length) {
            isiTabel.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">'
                + 'Tidak ada kecamatan yang cocok dengan pencarian.</td></tr>';
            if (kakiTabel) kakiTabel.innerHTML = "";
            return;
        }

        isiTabel.innerHTML = baris.map(function (r, i) {
            const k = r.katObj;
            const badgeStyle = k ? 'background:' + k.hex + ';color:' + k.textColor + ';' : '';
            return "<tr>"
                + "<td>" + (i + 1) + "</td>"
                + "<td><strong>" + r.kecamatan + "</strong></td>"
                + '<td class="text-end">' + Number(r.luasKm2).toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "</td>"
                + '<td class="text-end">' + fmt(r.penduduk, 0) + "</td>"
                + '<td class="text-end"><strong>' + fmt(r.kepadatan, 0) + "</strong></td>"
                + '<td class="text-center"><span class="sig-cat-badge" style="' + badgeStyle + '">' + r.kategori + "</span></td>"
                + "</tr>";
        }).join("");

        if (kakiTabel) {
            const semua = barisTahun();
            const totalLuas = semua.reduce(function (s, r) { return s + r.luasKm2; }, 0);
            const totalPenduduk = semua.reduce(function (s, r) { return s + r.penduduk; }, 0);
            const rataKabupaten = Math.round(totalPenduduk / totalLuas);
            kakiTabel.innerHTML = '<tr class="sig-table-total">'
                + '<td colspan="2"><strong>Total / Rata-rata Kabupaten Batang</strong></td>'
                + '<td class="text-end"><strong>' + totalLuas.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "</strong></td>"
                + '<td class="text-end"><strong>' + fmt(totalPenduduk, 0) + "</strong></td>"
                + '<td class="text-end"><strong>' + fmt(rataKabupaten, 0) + "</strong></td>"
                + '<td class="text-center"><span class="text-muted small">15 kecamatan</span></td>'
                + "</tr>";
        }
    }

    function perbaruiJudulUrut() {
        tabel.querySelectorAll("thead th[data-kunci]").forEach(function (th) {
            th.classList.remove("asc", "desc");
            if (th.dataset.kunci === kunciUrut) {
                th.classList.add(arahUrut === 1 ? "asc" : "desc");
            }
        });
    }

    function pilihTahun(tahun) {
        tahunAktif = tahun;
        try {
            localStorage.setItem(KUNCI_TAHUN, tahun);
        } catch (e) {
            // ignore storage error
        }
        if (tahunTabs) {
            tahunTabs.querySelectorAll("button").forEach(function (b) {
                b.classList.toggle("active", b.dataset.tahun === tahun);
                b.setAttribute("aria-pressed", b.dataset.tahun === tahun ? "true" : "false");
            });
        }
        tampilkanRingkasan();
        tampilkanKlasifikasi();
        tampilkanTabel();
    }

    if (tahunTabs) {
        tahunTabs.addEventListener("click", function (e) {
            const tombol = e.target.closest("button[data-tahun]");
            if (tombol) pilihTahun(tombol.dataset.tahun);
        });
    }

    if (inputCari) {
        inputCari.addEventListener("input", function () {
            kataCari = inputCari.value;
            tampilkanTabel();
        });
    }

    tabel.querySelectorAll("thead th[data-kunci]").forEach(function (th) {
        th.addEventListener("click", function () {
            if (kunciUrut === th.dataset.kunci) {
                arahUrut = -arahUrut;
            } else {
                kunciUrut = th.dataset.kunci;
                arahUrut = kunciUrut === "kepadatan" ? -1 : 1;
            }
            perbaruiJudulUrut();
            tampilkanTabel();
        });
    });

    if (tombolUnduh) {
        tombolUnduh.addEventListener("click", function () {
            const klas = hitungKlasifikasiKepadatan(tahunAktif);
            const judul = ["No", "Tahun", "Nama Kecamatan", "Luas Wilayah (km2)", "Jumlah Penduduk (jiwa)", "Kepadatan (jiwa/km2)", "Kategori Kepadatan"];
            const terurut = barisTahun().slice().sort(function (a, b) {
                return b.kepadatan - a.kepadatan || a.kecamatan.localeCompare(b.kecamatan);
            });
            const isi = terurut.map(function (r, idx) {
                const kat = klasifikasikanKepadatan(r.kepadatan, klas);
                return [idx + 1, tahunAktif, r.kecamatan, r.luasKm2, r.penduduk, r.kepadatan, kat ? kat.label : ""].join(";");
            });
            const csv = "\uFEFF" + judul.join(";") + "\r\n" + isi.join("\r\n");
            const tautan = document.createElement("a");
            tautan.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
            tautan.download = "klasifikasi-kepadatan-batang-" + tahunAktif + ".csv";
            document.body.appendChild(tautan);
            tautan.click();
            document.body.removeChild(tautan);
            setTimeout(function () { URL.revokeObjectURL(tautan.href); }, 1000);
        });
    }

    perbaruiJudulUrut();
    pilihTahun(tahunAktif);
});
