var size = 0;
var placement = 'point';

// Klasifikasi Kuantil 4 kategori (4/4/4/3 kecamatan) dari data GeoJSON tahun 2026
// agar seluruh 4 warna tampil merata di peta:
//   RENDAH (hijau sangat terang) -> SEDANG (kuning) -> PADAT (oranye) -> SANGAT PADAT (merah tua paling gelap)
// Nilai Tengah = (Batas Bawah + Batas Atas) / 2
var PALET_2026 = [
    { label: 'Rendah', upper: 'RENDAH', color: 'rgba(187, 247, 208, 0.90)', textColor: '#0f172a', halo: 'rgba(255, 255, 255, 0.95)', haloWidth: 3.5 },
    { label: 'Sedang', upper: 'SEDANG', color: 'rgba(253, 224, 71, 0.90)', textColor: '#0f172a', halo: 'rgba(255, 255, 255, 0.95)', haloWidth: 3.5 },
    { label: 'Padat', upper: 'PADAT', color: 'rgba(249, 115, 22, 0.92)', textColor: '#0f172a', halo: 'rgba(255, 255, 255, 0.92)', haloWidth: 3.2 },
    { label: 'Sangat Padat', upper: 'SANGAT PADAT', color: 'rgba(127, 29, 29, 0.95)', textColor: '#ffffff', halo: 'rgba(69, 10, 10, 0.95)', haloWidth: 3 }
];

function fmtId2026(num) {
    return Number(num).toLocaleString('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

var KLASIFIKASI_2026 = (function hitungKlasifikasi2026() {
    var vals = [];
    if (typeof json_2026_0 !== 'undefined' && json_2026_0.features) {
        vals = json_2026_0.features.map(function(f) {
            return Number((f.properties || {})['jiwa/km2']);
        }).filter(function(v) { return !isNaN(v); });
    }
    vals.sort(function(a, b) { return a - b; });
    var ukuran = [4, 4, 4, 3];
    var idx = 0;
    var kelas = PALET_2026.map(function(p, i) {
        var n = i === 3 ? (vals.length - idx) : ukuran[i];
        var anggota = vals.slice(idx, idx + n);
        idx += n;
        var lo = anggota.length ? anggota[0] : 0;
        var hi = anggota.length ? anggota[anggota.length - 1] : 0;
        return {
            label: p.label,
            upper: p.upper,
            color: p.color,
            textColor: p.textColor,
            halo: p.halo,
            haloWidth: p.haloWidth,
            min: lo,
            max: hi,
            midpoint: (lo + hi) / 2,
            count: anggota.length
        };
    });
    return {
        tahun: '2026',
        metode: 'Kuantil',
        min: vals.length ? vals[0] : 0,
        max: vals.length ? vals[vals.length - 1] : 0,
        kelas: kelas
    };
})();

function getCategory2026(value) {
    if (value === null || value === undefined || isNaN(value)) {
        return { label: '-', upper: '-', color: 'rgba(226, 232, 240, 0.92)', textColor: '#0f172a', halo: 'rgba(255,255,255,0.95)', haloWidth: 3.5 };
    }
    var list = KLASIFIKASI_2026.kelas;
    for (var i = 0; i < list.length; i++) {
        if (i === list.length - 1) {
            if (value >= list[i].min) return list[i];
        } else if (value <= list[i].max) {
            return list[i];
        }
    }
    return list[list.length - 1];
}

function getFillColor2026(value) {
    return getCategory2026(value).color;
}

function buildLegend2026() {
    var k = KLASIFIKASI_2026;
    var html = '<div class="map-legend-title">LEGENDA KEPADATAN PENDUDUK</div>'
        + '<div class="map-legend-meta">Tahun <b>' + k.tahun + '*</b> · Metode Kuantil (jiwa/km²)</div>'
        + '<ul class="map-legend-list">';
    for (var i = 0; i < k.kelas.length; i++) {
        var c = k.kelas[i];
        var rentang = fmtId2026(c.min) + ' – ' + fmtId2026(c.max);
        html += '<li class="map-legend-item">'
            + '<span class="map-legend-swatch" style="background:' + c.color + '"></span>'
            + '<div class="map-legend-text">'
            + '<div class="map-legend-row"><strong>' + c.upper + '</strong><span class="map-legend-count">' + c.count + ' kec.</span></div>'
            + '<div class="map-legend-range">Rentang: ' + rentang + '</div>'
            + '<div class="map-legend-mid">Nilai tengah: <b>' + fmtId2026(c.midpoint) + '</b></div>'
            + '</div>'
            + '</li>';
    }
    html += '</ul>';
    return html;
}

function getLabelFont2026(resolution) {
    if (resolution <= 45) {
        return '700 13px "Roboto", "Segoe UI", Arial, sans-serif';
    }
    if (resolution <= 95) {
        return '700 11.5px "Roboto", "Segoe UI", Arial, sans-serif';
    }
    if (resolution <= 160) {
        return '700 10.5px "Roboto", "Segoe UI", Arial, sans-serif';
    }
    return '700 9.5px "Roboto", "Segoe UI", Arial, sans-serif';
}

var style_2026_0 = function(feature, resolution) {
    var value = Number(feature.get("jiwa/km2"));
    var labelText = "";
    if (feature.get("WADMKC") !== null && feature.get("WADMKC") !== undefined) {
        labelText = String(feature.get("WADMKC"));
    }

    var cat = getCategory2026(value);
    var labelFont = getLabelFont2026(resolution);

    var polygonStyle = new ol.style.Style({
        zIndex: 1,
        stroke: new ol.style.Stroke({
            color: 'rgba(15, 23, 42, 0.85)',
            lineDash: null,
            lineCap: 'butt',
            lineJoin: 'miter',
            width: 1.2
        }),
        fill: new ol.style.Fill({
            color: cat.color
        })
    });

    var labelStyle = new ol.style.Style({
        zIndex: 100,
        text: createTextStyle(feature, resolution, labelText, labelFont, cat.textColor, 'point', cat.halo, cat.haloWidth)
    });

    return [polygonStyle, labelStyle];
};
