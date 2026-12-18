var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM HOT',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://{a-c}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>,Tiles courtesy of <a href="http://hot.openstreetmap.org/" target="_blank">Humanitarian OpenStreetMap Team</a>'})]
    })
})
]
});
var format_2024_0 = new ol.format.GeoJSON();
var features_2024_0 = format_2024_0.readFeatures(json_2024_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2024_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_2024_0.addFeatures(features_2024_0);var lyr_2024_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2024_0, 
                style: style_2024_0,
    title: '2024<br />\
    <span class="sig-leg-item"><span class="sig-leg-box" style="background:rgba(74, 222, 128, 0.90)"></span>Rendah (250)</span><br />\
    <span class="sig-leg-item"><span class="sig-leg-box" style="background:rgba(250, 204, 21, 0.90)"></span>Sedang (553,5)</span><br />\
    <span class="sig-leg-item"><span class="sig-leg-box" style="background:rgba(249, 115, 22, 0.90)"></span>Padat (857)</span><br />\
    <span class="sig-leg-item"><span class="sig-leg-box" style="background:rgba(215, 38, 38, 0.92)"></span>Sangat Padat (1.160,5)</span>'
        });

lyr_2024_0.setVisible(true);
var layersList = [baseLayer,lyr_2024_0];
lyr_2024_0.set('fieldAliases', {'WADMKC': 'Kecamatan', 'WADMKK': 'Kabupaten', 'WADMPR': 'Provinsi', '2024': '2024', 'luaskm2': 'luaskm2', 'jiwa/km2': 'jiwa/km2', });
lyr_2024_0.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', '2024': 'TextEdit', 'luaskm2': 'TextEdit', 'jiwa/km2': 'TextEdit', });
lyr_2024_0.set('fieldLabels', {'WADMKC': 'inline label', 'WADMKK': 'inline label', 'WADMPR': 'inline label', '2024': 'inline label', 'luaskm2': 'inline label', 'jiwa/km2': 'inline label', });
lyr_2024_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});