var size = 0;
var placement = 'point';

function getFillColor2025(value) {
    if (value === null || value === undefined || isNaN(value)) {
        return 'rgba(226, 232, 240, 0.92)';
    }
    // Klasifikasi 4 kategori berdasarkan nilai tengah interval (289,5; 660,5; 1.032; 1.403,5; 1.774,5)
    if (value <= 660.5) {
        return 'rgba(74, 222, 128, 0.90)';  // Rendah (Hijau)
    }
    if (value <= 1032) {
        return 'rgba(250, 204, 21, 0.90)';  // Sedang (Kuning)
    }
    if (value <= 1403.5) {
        return 'rgba(249, 115, 22, 0.90)';  // Padat (Oranye)
    }
    return 'rgba(215, 38, 38, 0.92)';       // Sangat Padat (Merah)
}

function getLabelFont2025(resolution) {
    if (resolution <= 45) {
        return '700 14px "Roboto", "Segoe UI", Arial, sans-serif';
    }
    if (resolution <= 120) {
        return '700 12px "Roboto", "Segoe UI", Arial, sans-serif';
    }
    return '700 10px "Roboto", "Segoe UI", Arial, sans-serif';
}

var style_2025_0 = function(feature, resolution) {
    var value = Number(feature.get("jiwa/km2"));
    var labelText = "";
    if (feature.get("WADMKC") !== null && feature.get("WADMKC") !== undefined) {
        labelText = String(feature.get("WADMKC"));
    }

    var fillColor = getFillColor2025(value);
    var labelFont = getLabelFont2025(resolution);
    var labelFill = 'rgba(15, 23, 42, 1)';

    var polygonStyle = new ol.style.Style({
        zIndex: 1,
        stroke: new ol.style.Stroke({
            color: 'rgba(15, 23, 42, 0.85)',
            lineDash: null,
            lineCap: 'butt',
            lineJoin: 'miter',
            width: 1.25
        }),
        fill: new ol.style.Fill({
            color: fillColor
        })
    });

    var labelStyle = new ol.style.Style({
        zIndex: 100,
        text: createTextStyle(feature, resolution, labelText, labelFont, labelFill, 'point')
    });

    return [polygonStyle, labelStyle];
};
