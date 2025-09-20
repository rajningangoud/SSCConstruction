sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/m/Shell",
    "sap/m/App", 
    "sap/m/Page",
    "sap/m/Button",
    "sap/m/VBox",
    "sap/m/Text",
    "sap/m/MessageToast",
    "sap/m/Input",
    "sap/m/Panel"
], function (UIComponent, JSONModel, Shell, App, Page, Button, VBox, Text, MessageToast, Input, Panel) {
    "use strict";

    return UIComponent.extend("ssc.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
            console.log("SSC Component initialized");
            
            // Set up the device model
            this.setModel(new JSONModel({
                title: "SSC Component",
                description: "SAP UI5 Component in Hybrid App"
            }), "appModel");
            
            // Create the root view
            this.createRootView();
        },

        createContent: function () {
            console.log("Creating SSC component content");
            return this.createRootView();
        },

        createRootView: function () {
            var that = this;
            
            // Initialize counter
            this.clickCounter = 0;
            
            // Create message display input
            this.messageInput = new Input({
                value: "No messages from React yet...",
                editable: false,
                width: "100%"
            });

            // Create counter text
            this.counterText = new Text({
                text: "SSC Button clicked 0 times"
            });

            // Create buttons
            var sendToReactBtn = new Button({
                text: "Send to React",
                press: function () {
                    var message = "Hello from SSC Component! Time: " + new Date().toLocaleTimeString();
                    MessageToast.show("Sending message to React");
                    
                    // Try to communicate with React
                    if (window.updateReactFromUI5) {
                        window.updateReactFromUI5(message);
                    } else {
                        console.warn("React communication function not available");
                    }
                },
                type: "Emphasized"
            });

            var counterBtn = new Button({
                text: "Click Counter",
                press: function () {
                    that.clickCounter++;
                    that.counterText.setText("SSC Button clicked " + that.clickCounter + " times");
                    MessageToast.show("Counter updated!");
                },
                type: "Accept"
            });

            // Create panels
            var reactPanel = new Panel({
                headerText: "React Communication",
                content: [
                    new Text({ text: "Messages from React:" }),
                    this.messageInput
                ]
            });

            var controlsPanel = new Panel({
                headerText: "SSC Controls", 
                content: [
                    this.counterText,
                    counterBtn,
                    sendToReactBtn
                ]
            });

            var infoPanel = new Panel({
                headerText: "SSC Component Info",
                content: [
                    new Text({ text: "✓ SAP UI5 Framework" }),
                    new Text({ text: "✓ Component-based Architecture" }),
                    new Text({ text: "✓ Cross-framework Communication" }),
                    new Text({ text: "✓ Enterprise UI Controls" })
                ]
            });

            // Create main content
            var mainContent = new VBox({
                items: [
                    new Text({
                        text: "SSC Component (SAP UI5)",
                        class: "sapUiLargeMarginBottom"
                    }).addStyleClass("sscTitle"),
                    
                    new Text({
                        text: "This is the SSC component part of the hybrid application"
                    }),
                    
                    reactPanel,
                    controlsPanel, 
                    infoPanel
                ],
                class: "sapUiMediumMargin"
            });

            // Create page
            var page = new Page({
                title: "SSC Component",
                content: [mainContent],
                showNavButton: false
            });

            // Create app
            var app = new App({
                pages: [page]
            });

            // Create shell
            var shell = new Shell({
                app: app,
                appWidthLimited: false
            });

            // Make component globally accessible
            window.sscComponent = this;
            
            // Add method to receive messages from React
            this.updateFromReact = function (message) {
                if (that.messageInput) {
                    that.messageInput.setValue(message);
                    MessageToast.show("Received from React!");
                }
            };

            return shell;
        },

        // Public method for React communication
        updateFromReact: function (message) {
            if (this.messageInput) {
                this.messageInput.setValue(message);
                MessageToast.show("Message received from React!");
            }
        }
    });
});