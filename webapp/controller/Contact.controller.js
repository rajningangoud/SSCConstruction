sap.ui.define(["sap/ui/core/mvc/Controller", "sap/m/MessageToast"], function (Controller, MessageToast) {
  "use strict";
  return Controller.extend("ssc.controller.Contact", {
    onSubmit: function () {
      MessageToast.show("Message submitted successfully!");
    }
  });
});