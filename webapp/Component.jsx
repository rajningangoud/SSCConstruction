sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/core/ComponentContainer"
], function (UIComponent, ComponentContainer) {
    "use strict";

    return UIComponent.extend("webapp.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
            console.log("WebApp Component initialized - bootstrapping SSC component");
            
            // Initialize the SSC component
            this.initializeSSCComponent();
        },

        initializeSSCComponent: function () {
            var that = this;
            
            // Wait a bit for the DOM to be ready
            setTimeout(function () {
                var ui5Root = document.getElementById("ui5-root");
                if (ui5Root) {
                    // Create the SSC component container
                    new ComponentContainer({
                        name: "ssc",
                        settings: {
                            id: "ssc-app"
                        },
                        async: true
                    }).placeAt("ui5-root");
                    
                    console.log("SSC Component container created and placed");
                } else {
                    console.error("UI5 root element not found");
                }
            }, 100);
        }
    });
});