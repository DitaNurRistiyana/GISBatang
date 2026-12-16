// Tabel data kepadatan penduduk interaktif (halaman Data & Metode).
// Data diambil dari js/kepadatan-data.js.
document.addEventListener("DOMContentLoaded", function () {
    const tabel = document.getElementById("tabelKepadatan");
    if (!tabel || typeof KEPADATAN_DATA === "undefined") return;

    const tahunTabs = document.getElementById("tahunTabs");
    const isiTabel = document.getElementById("isiTabel");
    const statRingkas = document.getElementById("statRingkas");
    const inputCari = document.getElementById("cariKecamatan");
    const tombolUnduh = document.getElementById("unduhCsv");

    let tahunAktif = "2026";
    let kunciUrut = "kecamatan";
    let arahUrut = 1;
    let kataCari = "";

    function formatAngka(angka) {
        return angka.toLocaleString("id-ID");
    }

    function barisTahun() {
        return KEPADATAN_DATA[tahunAktif] || [];
    }

    function dataTampil() {
        const cari = kataCari.trim().toLowerCase();
        const baris = barisTahun().filter(function (r) {
            return r.kecamatan.toLowerCase().indexOf(cari) !== -1;
        });
        return baris.sort(function (a, b) {
            const va = a[kunciUrut];
            const vb = b[kunciUrut];
            if (typeof va === "string") return va.localeCompare(vb) * arahUrut;
            return (va - vb) * arahUrut;
        });
    }

    function tampilkanRingkasan() {
        if (!statRingkas) return;
        const baris = barisTahun();
        if (!baris.length) return;
        const totalPenduduk = baris.reduce(function (s, r) { return s + r.penduduk; }, 0);
        const rataKepadatan = Math.round(
            baris.reduce(function (s, r) { return s + r.kepadatan; }, 0) / baris.length
        );
        const terpadat = baris.reduce(function (a, b) {
            return b.kepadatan > a.kepadatan ? b : a;
        });
        const terluas = baris.reduce(function (a, b) {
            return b.luasKm2 > a.luasKm2 ? b : a;
        });

        const kartu = [
            ["Tahun data", tahunAktif],
            ["Rata-rata kepadatan", formatAngka(rataKepadatan) + " jiwa/km²"],
            ["Kecamatan terpadat", terpadat.kecamatan + " (" + formatAngka(terpadat.kepadatan) + ")"],
            ["Estimasi penduduk", formatAngka(totalPenduduk) + " jiwa"]
        ];
        statRingkas.innerHTML = kartu.map(function (k) {
            return '<div class="sig-stat"><span>' + k[0] + "</span><strong>" + k[1] + "</strong></div>";
        }).join("");
    }

    function tampilkanTabel() {
        const baris = dataTampil();
        const maksKepadatan = Math.max.apply(null, barisTahun().map(function (r) { return r.kepadatan; }));

        if (!baris.length) {
            isiTabel.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">' +
                'Tidak ada kecamatan yang cocok dengan pencarian.</td></tr>';
            return;
        }

        isiTabel.innerHTML = baris.map(function (r, i) {
            const persen = Math.round((r.kepadatan / maksKepadatan) * 100);
            return "<tr>" +
                "<td>" + (i + 1) + "</td>" +
                "<td><b>" + r.kecamatan + "</b></td>" +
                '<td class="text-end">' + r.luasKm2.toLocaleString("id-ID") + "</td>" +
                '<td class="text-end">' + formatAngka(r.kepadatan) + "</td>" +
                '<td class="text-end">' + formatAngka(r.penduduk) + "</td>" +
                '<td><div class="sig-bar"><span style="width:' + persen + '%"></span></div></td>' +
                "</tr>";
        }).join("");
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
        if (tahunTabs) {
            tahunTabs.querySelectorAll("button").forEach(function (b) {
                b.classList.toggle("active", b.dataset.tahun === tahun);
                b.setAttribute("aria-pressed", b.dataset.tahun === tahun ? "true" : "false");
            });
        }
        tampilkanRingkasan();
        tampilkanTabel();
    }

    // Tab tahun
    if (tahunTabs) {
        tahunTabs.addEventListener("click", function (e) {
            const tombol = e.target.closest("button[data-tahun]");
            if (tombol) pilihTahun(tombol.dataset.tahun);
        });
    }

    // Pencarian
    if (inputCari) {
        inputCari.addEventListener("input", function () {
            kataCari = inputCari.value;
            tampilkanTabel();
        });
    }

    // Urutkan kolom
    tabel.querySelectorAll("thead th[data-kunci]").forEach(function (th) {
        th.addEventListener("click", function () {
            if (kunciUrut === th.dataset.kunci) {
                arahUrut = -arahUrut;
            } else {
                kunciUrut = th.dataset.kunci;
                arahUrut = 1;
            }
            perbaruiJudulUrut();
            tampilkanTabel();
        });
    });

    // Unduh CSV tahun aktif
    if (tombolUnduh) {
        tombolUnduh.addEventListener("click", function () {
            const judul = ["Tahun", "Kecamatan", "Luas (km2)", "Kepadatan (jiwa/km2)", "Penduduk (estimasi)"];
            const isi = barisTahun().map(function (r) {
                return [tahunAktif, r.kecamatan, r.luasKm2, r.kepadatan, r.penduduk].join(";");
            });
            const csv = "\uFEFF" + judul.join(";") + "\r\n" + isi.join("\r\n");
            const tautan = document.createElement("a");
            tautan.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
            tautan.download = "kepadatan-penduduk-batang-" + tahunAktif + ".csv";
            document.body.appendChild(tautan);
            tautan.click();
            document.body.removeChild(tautan);
            setTimeout(function () { URL.revokeObjectURL(tautan.href); }, 1000);
        });
    }

    perbaruiJudulUrut();
    pilihTahun(tahunAktif);
});
