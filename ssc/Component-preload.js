sap.ui.require.preload({
    "ssc/Component.js": function() {
        sap.ui.define([
            "sap/ui/core/UIComponent",
            "sap/ui/model/json/JSONModel"
        ], function(UIComponent, JSONModel) {
            "use strict";
            
            return UIComponent.extend("ssc.Component", {
                metadata: {
                    manifest: "json"
                },
                
                init: function() {
                    UIComponent.prototype.init.apply(this, arguments);
                    console.log("SSC Component preload initialized");
                    
                    // Set a default model
                    this.setModel(new JSONModel({
                        title: "SSC Component",
                        description: "This is the SSC component"
                    }));
                }
            });
        });
    },
    "ssc/manifest.json": JSON.stringify({
        "_version": "1.12.0",
        "sap.app": {
            "id": "ssc",
            "type": "application"
        },
        "sap.ui": {
            "technology": "UI5"
        },
        "sap.ui5": {
            "dependencies": {
                "minUI5Version": "1.60.0",
                "libs": {
                    "sap.ui.core": {},
                    "sap.m": {}
                }
            }
        }
    })
});