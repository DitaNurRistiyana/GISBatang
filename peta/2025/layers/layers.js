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
var format_2025_0 = new ol.format.GeoJSON();
var features_2025_0 = format_2025_0.readFeatures(json_2025_0,
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2025_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})]
});
jsonSource_2025_0.addFeatures(features_2025_0);
var lyr_2025_0 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_2025_0,
    style: style_2025_0,
    title: 'Kepadatan Penduduk 2025'
});

var mapLegendHtml = buildLegend2025();
var mapVectorSource = jsonSource_2025_0;

lyr_2025_0.setVisible(true);
var layersList = [baseLayer, lyr_2025_0];
lyr_2025_0.set('fieldAliases', {
    'WADMKC': 'Kecamatan',
    'WADMKK': 'Kabupaten',
    'WADMPR': 'Provinsi',
    'luaskm2': 'Luas Wilayah (km²)',
    '2025': 'Penduduk 2025 (jiwa)',
    'jiwa/km2': 'Kepadatan (jiwa/km²)',
    'kategori': 'Kategori Kepadatan'
});
lyr_2025_0.set('fieldImages', {
    'WADMKC': 'TextEdit',
    'WADMKK': 'TextEdit',
    'WADMPR': 'TextEdit',
    'luaskm2': 'TextEdit',
    '2025': 'TextEdit',
    'jiwa/km2': 'TextEdit',
    'kategori': 'TextEdit'
});
lyr_2025_0.set('fieldLabels', {
    'WADMKC': 'inline label',
    'WADMKK': 'inline label',
    'WADMPR': 'inline label',
    'luaskm2': 'inline label',
    '2025': 'inline label',
    'jiwa/km2': 'inline label',
    'kategori': 'inline label'
});
lyr_2025_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
