sap.ui.define([
    "sap/ui/core/ComponentContainer",
    "sap/ui/core/Core"
], function (ComponentContainer, Core) {
    "use strict";

    console.log("SSC index.js loaded");

    // Initialize React first if it hasn't been initialized
    function initializeReact() {
        if (!window.reactInitialized && window.React && window.ReactDOM) {
            const container = document.getElementById('react-root');
            if (container && window.App) {
                const root = window.ReactDOM.createRoot(container);
                root.render(window.React.createElement(window.App));
                window.reactInitialized = true;
                console.log("React application initialized from UI5");
            }
        }
    }

    // Wait for Core to be ready
    Core.ready(() => {
        console.log("UI5 Core ready, initializing components");
        
        // Try to initialize React
        initializeReact();
        
        // Create UI5 component
        if (document.getElementById("ui5-root")) {
            new ComponentContainer({
                name: "ssc",
                settings: {
                    id: "ssc-component"
                },
                async: true
            }).placeAt("ui5-root");
            
            console.log("UI5 Component container created");
        } else {
            console.error("UI5 root element not found");
        }
    });
});