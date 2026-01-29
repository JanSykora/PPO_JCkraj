var wms_layers = [];

var lyr_ZKLADNMAPAR_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://ags.cuzk.gov.cz/arcgis1/services/ZTM/ZTM25/MapServer/WMSServer",
                              attributions: ' ',
                              params: {
                                "LAYERS": "0",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'ZÁKLADNÍ MAPA ČR ',
                            opacity: 0.700000,
                            
                            
                          });
              wms_layers.push([lyr_ZKLADNMAPAR_0, 0]);
var format_PPOpolygony_1 = new ol.format.GeoJSON();
var features_PPOpolygony_1 = format_PPOpolygony_1.readFeatures(json_PPOpolygony_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPOpolygony_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPOpolygony_1.addFeatures(features_PPOpolygony_1);
var lyr_PPOpolygony_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPOpolygony_1, 
                style: style_PPOpolygony_1,
                popuplayertitle: 'PPO - polygony',
                interactive: true,
    title: 'PPO - polygony<br />\
    <img src="styles/legend/PPOpolygony_1_0.png" /> Blíže nespecifikovaná PPO (UAP)<br />\
    <img src="styles/legend/PPOpolygony_1_1.png" /> Inundace<br />\
    <img src="styles/legend/PPOpolygony_1_2.png" /> Mobilní hrazení<br />\
    <img src="styles/legend/PPOpolygony_1_3.png" /> Nádrž<br />\
    <img src="styles/legend/PPOpolygony_1_4.png" /> Odvodnění ploch s regulací odtoku<br />\
    <img src="styles/legend/PPOpolygony_1_5.png" /> Ohrázování<br />\
    <img src="styles/legend/PPOpolygony_1_6.png" /> Organizační<br />\
    <img src="styles/legend/PPOpolygony_1_7.png" /> Příčné překážky<br />\
    <img src="styles/legend/PPOpolygony_1_8.png" /> revitalizace<br />\
    <img src="styles/legend/PPOpolygony_1_9.png" /> Revitalizace<br />\
    <img src="styles/legend/PPOpolygony_1_10.png" /> Úprava koryta toku<br />\
    <img src="styles/legend/PPOpolygony_1_11.png" /> Zdi<br />\
    <img src="styles/legend/PPOpolygony_1_12.png" /> Zkapacitnění<br />\
    <img src="styles/legend/PPOpolygony_1_13.png" /> Zpomalení odtoku, retence<br />\
    <img src="styles/legend/PPOpolygony_1_14.png" /> <br />' });
var format_PPOlinie_2 = new ol.format.GeoJSON();
var features_PPOlinie_2 = format_PPOlinie_2.readFeatures(json_PPOlinie_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPOlinie_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPOlinie_2.addFeatures(features_PPOlinie_2);
var lyr_PPOlinie_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPOlinie_2, 
                style: style_PPOlinie_2,
                popuplayertitle: 'PPO - linie',
                interactive: true,
    title: 'PPO - linie<br />\
    <img src="styles/legend/PPOlinie_2_0.png" /> Inundace<br />\
    <img src="styles/legend/PPOlinie_2_1.png" /> Mobilní hrazení<br />\
    <img src="styles/legend/PPOlinie_2_2.png" /> Nádrž<br />\
    <img src="styles/legend/PPOlinie_2_3.png" /> Odvodnění ploch s regulací odtoku<br />\
    <img src="styles/legend/PPOlinie_2_4.png" /> Ohrázování<br />\
    <img src="styles/legend/PPOlinie_2_5.png" /> Organizační<br />\
    <img src="styles/legend/PPOlinie_2_6.png" /> Příčné překážky<br />\
    <img src="styles/legend/PPOlinie_2_7.png" /> Revitalizace<br />\
    <img src="styles/legend/PPOlinie_2_8.png" /> Úprava koryta toku<br />\
    <img src="styles/legend/PPOlinie_2_9.png" /> Zdi<br />\
    <img src="styles/legend/PPOlinie_2_10.png" /> Zkapacitnění<br />\
    <img src="styles/legend/PPOlinie_2_11.png" /> Zpomalení odtoku, retence<br />\
    <img src="styles/legend/PPOlinie_2_12.png" /> <br />' });
var format_PPObody_3 = new ol.format.GeoJSON();
var features_PPObody_3 = format_PPObody_3.readFeatures(json_PPObody_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PPObody_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PPObody_3.addFeatures(features_PPObody_3);
var lyr_PPObody_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PPObody_3, 
                style: style_PPObody_3,
                popuplayertitle: 'PPO - body',
                interactive: true,
    title: 'PPO - body<br />\
    <img src="styles/legend/PPObody_3_0.png" /> Mobilní hrazení<br />\
    <img src="styles/legend/PPObody_3_1.png" /> Nádrž<br />\
    <img src="styles/legend/PPObody_3_2.png" /> Odvodnění ploch s regulací odtoku<br />\
    <img src="styles/legend/PPObody_3_3.png" /> Ohrázování<br />\
    <img src="styles/legend/PPObody_3_4.png" /> Organizační<br />\
    <img src="styles/legend/PPObody_3_5.png" /> Příčné překážky<br />\
    <img src="styles/legend/PPObody_3_6.png" /> Revitalizace<br />\
    <img src="styles/legend/PPObody_3_7.png" /> Úprava koryta toku<br />\
    <img src="styles/legend/PPObody_3_8.png" /> Zkapacitnění<br />\
    <img src="styles/legend/PPObody_3_9.png" /> Zpomalení odtoku, retence<br />\
    <img src="styles/legend/PPObody_3_10.png" /> <br />' });
var format_obce_4 = new ol.format.GeoJSON();
var features_obce_4 = format_obce_4.readFeatures(json_obce_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_obce_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_obce_4.addFeatures(features_obce_4);
var lyr_obce_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_obce_4, 
                style: style_obce_4,
                popuplayertitle: 'obce',
                interactive: false,
                title: '<img src="styles/legend/obce_4.png" /> obce'
            });
var format_ORP_5 = new ol.format.GeoJSON();
var features_ORP_5 = format_ORP_5.readFeatures(json_ORP_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ORP_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ORP_5.addFeatures(features_ORP_5);
var lyr_ORP_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ORP_5, 
                style: style_ORP_5,
                popuplayertitle: 'ORP',
                interactive: false,
                title: '<img src="styles/legend/ORP_5.png" /> ORP'
            });
var format_kraj_6 = new ol.format.GeoJSON();
var features_kraj_6 = format_kraj_6.readFeatures(json_kraj_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kraj_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kraj_6.addFeatures(features_kraj_6);
var lyr_kraj_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kraj_6, 
                style: style_kraj_6,
                popuplayertitle: 'kraj',
                interactive: false,
                title: '<img src="styles/legend/kraj_6.png" /> kraj'
            });

lyr_ZKLADNMAPAR_0.setVisible(true);lyr_PPOpolygony_1.setVisible(true);lyr_PPOlinie_2.setVisible(true);lyr_PPObody_3.setVisible(true);lyr_obce_4.setVisible(true);lyr_ORP_5.setVisible(true);lyr_kraj_6.setVisible(true);
var layersList = [lyr_ZKLADNMAPAR_0,lyr_PPOpolygony_1,lyr_PPOlinie_2,lyr_PPObody_3,lyr_obce_4,lyr_ORP_5,lyr_kraj_6];
lyr_PPOpolygony_1.set('fieldAliases', {'ID_OP': 'ID_OP', 'NAZEV': 'NAZEV', 'TYP_PPO': 'TYP_PPO', 'GIS_ID_PPO': 'GIS_ID_PPO', 'GIS_ID_P_1': 'GIS_ID_P_1', 'GIS_ID_P_2': 'GIS_ID_P_2', 'GIS_ID_P_4': 'GIS_ID_P_4', 'GIS_ID_P_5': 'GIS_ID_P_5', 'GIS_ID_P_6': 'GIS_ID_P_6', });
lyr_PPOlinie_2.set('fieldAliases', {'ID_OP': 'ID_OP', 'NAZEV': 'NAZEV', 'TYP_PPO': 'TYP_PPO', 'GIS_ID_PPO': 'GIS_ID_PPO', 'GIS_ID_P_1': 'GIS_ID_P_1', 'GIS_ID_P_3': 'GIS_ID_P_3', 'GIS_ID_P_4': 'GIS_ID_P_4', 'GIS_ID_P_5': 'GIS_ID_P_5', });
lyr_PPObody_3.set('fieldAliases', {'ID_OP': 'ID_OP', 'NAZEV': 'NAZEV', 'TYP_PPO': 'TYP_PPO', 'GIS_ID_PPO': 'GIS_ID_PPO', 'GIS_ID_P_1': 'GIS_ID_P_1', 'GIS_ID_P_2': 'GIS_ID_P_2', 'GIS_ID_P_3': 'GIS_ID_P_3', 'GIS_ID_P_4': 'GIS_ID_P_4', 'GIS_ID_P_5': 'GIS_ID_P_5', });
lyr_obce_4.set('fieldAliases', {'ID': 'ID', 'KOD_LAU1': 'KOD_LAU1', 'KOD_ORP': 'KOD_ORP', 'KOD_OPU': 'KOD_OPU', 'KOD_LAU2': 'KOD_LAU2', 'NAZEV_LAU2': 'NAZEV_LAU2', });
lyr_ORP_5.set('fieldAliases', {'KOD': 'KOD', 'NAZEV': 'NAZEV', 'OKRES_KOD': 'OKRES_KOD', 'NUTS3_KOD': 'NUTS3_KOD', 'SPR_OB_KOD': 'SPR_OB_KOD', 'Plocha_ha': 'Plocha_ha', });
lyr_kraj_6.set('fieldAliases', {'ID': 'ID', 'KOD_NUTS3': 'KOD_NUTS3', 'NAZEV_NUTS': 'NAZEV_NUTS', });
lyr_PPOpolygony_1.set('fieldImages', {'ID_OP': 'TextEdit', 'NAZEV': 'TextEdit', 'TYP_PPO': 'TextEdit', 'GIS_ID_PPO': 'TextEdit', 'GIS_ID_P_1': 'TextEdit', 'GIS_ID_P_2': 'TextEdit', 'GIS_ID_P_4': 'TextEdit', 'GIS_ID_P_5': 'TextEdit', 'GIS_ID_P_6': 'TextEdit', });
lyr_PPOlinie_2.set('fieldImages', {'ID_OP': 'TextEdit', 'NAZEV': 'TextEdit', 'TYP_PPO': 'TextEdit', 'GIS_ID_PPO': 'TextEdit', 'GIS_ID_P_1': 'TextEdit', 'GIS_ID_P_3': 'TextEdit', 'GIS_ID_P_4': 'TextEdit', 'GIS_ID_P_5': 'TextEdit', });
lyr_PPObody_3.set('fieldImages', {'ID_OP': 'TextEdit', 'NAZEV': 'TextEdit', 'TYP_PPO': 'TextEdit', 'GIS_ID_PPO': 'TextEdit', 'GIS_ID_P_1': 'TextEdit', 'GIS_ID_P_2': 'TextEdit', 'GIS_ID_P_3': 'TextEdit', 'GIS_ID_P_4': 'TextEdit', 'GIS_ID_P_5': 'TextEdit', });
lyr_obce_4.set('fieldImages', {'ID': 'TextEdit', 'KOD_LAU1': 'TextEdit', 'KOD_ORP': 'TextEdit', 'KOD_OPU': 'TextEdit', 'KOD_LAU2': 'TextEdit', 'NAZEV_LAU2': 'TextEdit', });
lyr_ORP_5.set('fieldImages', {'KOD': 'TextEdit', 'NAZEV': 'TextEdit', 'OKRES_KOD': 'TextEdit', 'NUTS3_KOD': 'TextEdit', 'SPR_OB_KOD': 'TextEdit', 'Plocha_ha': 'TextEdit', });
lyr_kraj_6.set('fieldImages', {'ID': 'TextEdit', 'KOD_NUTS3': 'TextEdit', 'NAZEV_NUTS': 'TextEdit', });
lyr_PPOpolygony_1.set('fieldLabels', {'ID_OP': 'inline label - visible with data', 'NAZEV': 'inline label - visible with data', 'TYP_PPO': 'inline label - visible with data', 'GIS_ID_PPO': 'hidden field', 'GIS_ID_P_1': 'hidden field', 'GIS_ID_P_2': 'inline label - visible with data', 'GIS_ID_P_4': 'inline label - visible with data', 'GIS_ID_P_5': 'hidden field', 'GIS_ID_P_6': 'hidden field', });
lyr_PPOlinie_2.set('fieldLabels', {'ID_OP': 'inline label - visible with data', 'NAZEV': 'inline label - visible with data', 'TYP_PPO': 'inline label - visible with data', 'GIS_ID_PPO': 'hidden field', 'GIS_ID_P_1': 'hidden field', 'GIS_ID_P_3': 'inline label - visible with data', 'GIS_ID_P_4': 'inline label - visible with data', 'GIS_ID_P_5': 'hidden field', });
lyr_PPObody_3.set('fieldLabels', {'ID_OP': 'inline label - visible with data', 'NAZEV': 'inline label - visible with data', 'TYP_PPO': 'inline label - visible with data', 'GIS_ID_PPO': 'hidden field', 'GIS_ID_P_1': 'hidden field', 'GIS_ID_P_2': 'hidden field', 'GIS_ID_P_3': 'inline label - visible with data', 'GIS_ID_P_4': 'hidden field', 'GIS_ID_P_5': 'hidden field', });
lyr_obce_4.set('fieldLabels', {'ID': 'hidden field', 'KOD_LAU1': 'hidden field', 'KOD_ORP': 'hidden field', 'KOD_OPU': 'hidden field', 'KOD_LAU2': 'hidden field', 'NAZEV_LAU2': 'inline label - always visible', });
lyr_ORP_5.set('fieldLabels', {'KOD': 'hidden field', 'NAZEV': 'hidden field', 'OKRES_KOD': 'hidden field', 'NUTS3_KOD': 'hidden field', 'SPR_OB_KOD': 'no label', 'Plocha_ha': 'no label', });
lyr_kraj_6.set('fieldLabels', {'ID': 'hidden field', 'KOD_NUTS3': 'hidden field', 'NAZEV_NUTS': 'hidden field', });
lyr_kraj_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});