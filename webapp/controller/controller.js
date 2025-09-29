sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
    "use strict";

    return Controller.extend("weather-app.controller.App", {
        onInit: function() {
            // Initialize empty model for binding
            var oWeatherModel = new JSONModel({
                name: "",
                main: { temp: "" },
                weather: [{ main: "" }]
            });
            this.getView().setModel(oWeatherModel, "weather");
        },

        onGetWeather: function() {
            // Get the city entered by the user
            var sCity = this.getView().byId("cityInput").getValue();
            if (!sCity) {
                sap.m.MessageToast.show("Please enter a city name");
                return;
            }

            // Call OpenWeather API
            var sUrl = "https://api.openweathermap.org/data/2.5/weather?q=" 
                       + encodeURIComponent(sCity) 
                       + "&appid=YOUR_KEY&units=metric";

            var oWeatherModel = this.getView().getModel("weather");

            // Load data into the model
            oWeatherModel.loadData(sUrl);
        }
    });
});
