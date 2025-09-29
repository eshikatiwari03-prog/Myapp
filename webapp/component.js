sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], function(UIComponent, JSONModel, Device) {
    "use strict";

    return UIComponent.extend("com.mycompany.project1.project1.Component", {
        metadata: { manifest: "json" },

        init: function() {
            UIComponent.prototype.init.apply(this, arguments);

            // Set content density at runtime
            var oView = this.getRootControl();
            if (!oView.hasStyleClass("sapUiSizeCozy") && !oView.hasStyleClass("sapUiSizeCompact")) {
                if (Device.system.desktop) {
                    oView.addStyleClass("sapUiSizeCompact");
                } else {
                    oView.addStyleClass("sapUiSizeCozy");
                }
            }

            // Initialize weather model
            var oWeatherModel = new JSONModel({
                name: "",
                main: { temp: "" },
                weather: [{ main: "" }]
            });
            this.setModel(oWeatherModel, "weather");
        }
    });
});
