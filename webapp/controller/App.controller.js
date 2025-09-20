sap.ui.define(["sap/ui/core/mvc/Controller"], function(Controller) {
  "use strict";
  return Controller.extend("ss.controller.App", { onInit: function () {} , onNav: function(sRoute) { this.getOwnerComponent().getRouter().navTo(sRoute); } });
});
