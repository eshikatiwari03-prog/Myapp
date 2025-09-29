sap.ui.define([
    "sap/ui/model/json/JSONModel"
], function(JSONModel) {
    "use strict";

    return {
        createWeatherModel: function(city) {
            var oModel = new JSONModel();
            // Replace YOUR_KEY with your OpenWeather API key
            oModel.loadData(
                "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=YOUR_KEY&units=metric"
            );
            return oModel;
        }
    };
});
