var container = document.getElementById('popup');
var content = document.getElementById('popup-content');
var closer = document.getElementById('popup-closer');
closer.onclick = function() {
    container.style.display = 'none';
    closer.blur();
    return false;
};
var overlayPopup = new ol.Overlay({
    element: container
});

var expandedAttribution = new ol.control.Attribution({
    collapsible: false
});

var map = new ol.Map({
    controls: ol.control.defaults({attribution: false}).extend([
        expandedAttribution
    ]),
    target: document.getElementById('map'),
    renderer: 'canvas',
    overlays: [overlayPopup],
    layers: layersList,
    view: new ol.View({
        maxZoom: 20,
        minZoom: 8
    })
});

var layerSwitcher = new ol.control.LayerSwitcher({tipLabel: 'Layer'});
map.addControl(layerSwitcher);

// Legenda informatif (Equal Interval + Nilai Tengah) di kiri bawah peta
if (typeof mapLegendHtml === 'string' && mapLegendHtml) {
    var legendEl = document.createElement('div');
    legendEl.className = 'map-legend ol-unselectable ol-control';
    legendEl.innerHTML = mapLegendHtml;
    map.addControl(new ol.control.Control({element: legendEl}));
}

function fitMapToData() {
    var size = map.getSize();
    if (!size || size[0] === 0 || size[1] === 0) return;
    var extent = (typeof mapVectorSource !== 'undefined' && mapVectorSource && mapVectorSource.getExtent)
        ? mapVectorSource.getExtent()
        : [12208775.34, -803143.39, 12251096.98, -766267.09];
    var isNarrow = size[0] < 640;
    var padding = isNarrow ? [28, 20, 185, 20] : [30, 52, 30, 272];
    map.getView().fit(extent, {
        size: size,
        padding: padding,
        constrainResolution: false
    });
}

fitMapToData();
window.addEventListener('resize', function() {
    map.updateSize();
    fitMapToData();
});

var NO_POPUP = 0;
var ALL_FIELDS = 1;

function formatPopupValue(key, val) {
    if (val === null || val === undefined) return '';
    if (key === 'luaskm2') {
        return Number(val).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' km²';
    }
    if (key === '2024' || key === '2025' || key === '2026') {
        return Number(val).toLocaleString('id-ID') + ' jiwa';
    }
    if (key === 'jiwa/km2') {
        return Number(val).toLocaleString('id-ID') + ' jiwa/km²';
    }
    return Autolinker.link(String(val));
}

function buildPopupTable(feature, layer) {
    var fieldAliases = layer.get('fieldAliases') || {};
    var fieldLabels = layer.get('fieldLabels') || {};
    var fieldImages = layer.get('fieldImages') || {};
    var orderedKeys = Object.keys(fieldAliases);
    if (!orderedKeys.length) {
        orderedKeys = feature.getKeys().filter(function(k) { return k !== 'geometry'; });
    }
    var html = '<table class="sig-popup-table">';
    for (var i = 0; i < orderedKeys.length; i++) {
        var key = orderedKeys[i];
        if (key === 'geometry') continue;
        var val = feature.get(key);
        if (fieldImages[key] === 'Hidden') continue;
        var label = fieldAliases[key] || key;
        if (fieldLabels[key] === 'inline label') {
            html += '<tr><th>' + label + ':</th><td>';
        } else if (fieldLabels[key] === 'header label') {
            html += '<tr><td colspan="2"><strong>' + label + ':</strong><br />';
        } else {
            html += '<tr><td colspan="2">';
        }
        if (fieldImages[key] !== 'Photo') {
            html += formatPopupValue(key, val) + '</td></tr>';
        } else {
            html += (val != null ? '<img src="images/' + String(val).replace(/[\\\/:]/g, '_').trim() + '" />' : '') + '</td></tr>';
        }
    }
    html += '</table>';
    return html;
}

function getPopupFields(layerList, layer) {
    var idx = layersList.indexOf(layer) - (layersList.length - popupLayers.length);
    return popupLayers[idx];
}

var collection = new ol.Collection();
var featureOverlay = new ol.layer.Vector({
    map: map,
    source: new ol.source.Vector({
        features: collection,
        useSpatialIndex: false
    }),
    style: [new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: '#0f172a',
            width: 2.5
        }),
        fill: new ol.style.Fill({
            color: 'rgba(255, 255, 255, 0.22)'
        })
    })],
    updateWhileAnimating: true,
    updateWhileInteracting: true
});

var doHighlight = true;
var doHover = true;

var highlight;
var onPointerMove = function(evt) {
    if (!doHover && !doHighlight) {
        return;
    }
    var pixel = map.getEventPixel(evt.originalEvent);
    var coord = evt.coordinate;
    var popupText = '';
    var currentFeature;
    var currentLayer;
    var count = 1;
    map.forEachFeatureAtPixel(pixel, function(feature, layer) {
        if (layersList.indexOf(layer) === -1) {
            return;
        }
        var doPopup = false;
        if (count == 1) {
            for (var k in layer.get('fieldImages')) {
                if (layer.get('fieldImages')[k] != 'Hidden') {
                    doPopup = true;
                }
            }
            currentFeature = feature;
            currentLayer = layer;
            var clusteredFeatures = feature.get('features');
            if (typeof clusteredFeatures !== 'undefined') {
                if (doPopup) {
                    popupText = '<ul>';
                    for (var n = 0; n < clusteredFeatures.length; n++) {
                        popupText += '<li>' + buildPopupTable(clusteredFeatures[n], layer) + '</li>';
                    }
                    popupText += '</ul>';
                }
            } else if (doPopup) {
                popupText = buildPopupTable(currentFeature, layer);
            }
        }
        count++;
    });

    if (doHighlight) {
        if (currentFeature !== highlight) {
            if (highlight) {
                featureOverlay.getSource().removeFeature(highlight);
            }
            if (currentFeature) {
                var highlightStyle = new ol.style.Style({
                    fill: new ol.style.Fill({
                        color: 'rgba(255, 255, 255, 0.22)'
                    }),
                    stroke: new ol.style.Stroke({
                        color: '#0f172a',
                        width: 2.5
                    })
                });
                featureOverlay.getSource().addFeature(currentFeature);
                featureOverlay.setStyle(highlightStyle);
            }
            highlight = currentFeature;
        }
    }

    if (doHover) {
        if (popupText) {
            overlayPopup.setPosition(coord);
            content.innerHTML = popupText;
            container.style.display = 'block';
        } else {
            container.style.display = 'none';
            closer.blur();
        }
    }
};

var onSingleClick = function(evt) {
    if (doHover) {
        return;
    }
    var pixel = map.getEventPixel(evt.originalEvent);
    var coord = evt.coordinate;
    var popupText = '';
    var count = 1;
    map.forEachFeatureAtPixel(pixel, function(feature, layer) {
        if (feature instanceof ol.Feature && layersList.indexOf(layer) !== -1) {
            var doPopup = false;
            if (count == 1) {
                for (var k in layer.get('fieldImages')) {
                    if (layer.get('fieldImages')[k] != 'Hidden') {
                        doPopup = true;
                    }
                }
                if (doPopup) {
                    popupText = buildPopupTable(feature, layer);
                }
            }
            count++;
        }
    });

    if (popupText) {
        overlayPopup.setPosition(coord);
        content.innerHTML = popupText;
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
        closer.blur();
    }
};

map.on('pointermove', function(evt) {
    onPointerMove(evt);
});
map.on('singleclick', function(evt) {
    onSingleClick(evt);
});

var attribution = document.getElementsByClassName('ol-attribution')[0];
var attributionList = attribution.getElementsByTagName('ul')[0];
var firstLayerAttribution = attributionList.getElementsByTagName('li')[0];
var qgis2webAttribution = document.createElement('li');
qgis2webAttribution.innerHTML = '<a href="https://github.com/tomchadwin/qgis2web">qgis2web</a>';
attributionList.insertBefore(qgis2webAttribution, firstLayerAttribution);
