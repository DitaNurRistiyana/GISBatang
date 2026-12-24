var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': 'Peta Dasar',
    layers: [
        new ol.layer.Tile({
            'title': 'OSM HOT',
            'type': 'base',
            source: new ol.source.XYZ({
                url: 'https://{a-c}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png',
                attributions: [new ol.Attribution({html: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, CC-BY-SA, Tiles courtesy of <a href="https://hot.openstreetmap.org/" target="_blank">HOT</a>'})]
            })
        })
    ]
});
var format_2026_0 = new ol.format.GeoJSON();
var features_2026_0 = format_2026_0.readFeatures(json_2026_0,
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2026_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})]
});
jsonSource_2026_0.addFeatures(features_2026_0);
var lyr_2026_0 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_2026_0,
    style: style_2026_0,
    title: 'Kepadatan Penduduk 2026'
});

var mapLegendHtml = buildLegend2026();
var mapVectorSource = jsonSource_2026_0;

lyr_2026_0.setVisible(true);
var layersList = [baseLayer, lyr_2026_0];
lyr_2026_0.set('fieldAliases', {
    'WADMKC': 'Kecamatan',
    'WADMKK': 'Kabupaten',
    'WADMPR': 'Provinsi',
    'luaskm2': 'Luas Wilayah (km²)',
    '2026': 'Penduduk 2026* (jiwa)',
    'jiwa/km2': 'Kepadatan (jiwa/km²)',
    'kategori': 'Kategori Kepadatan'
});
lyr_2026_0.set('fieldImages', {
    'WADMKC': 'TextEdit',
    'WADMKK': 'TextEdit',
    'WADMPR': 'TextEdit',
    'luaskm2': 'TextEdit',
    '2026': 'TextEdit',
    'jiwa/km2': 'TextEdit',
    'kategori': 'TextEdit'
});
lyr_2026_0.set('fieldLabels', {
    'WADMKC': 'inline label',
    'WADMKK': 'inline label',
    'WADMPR': 'inline label',
    'luaskm2': 'inline label',
    '2026': 'inline label',
    'jiwa/km2': 'inline label',
    'kategori': 'inline label'
});
lyr_2026_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
