function getWeather() {
    let city = document.getElementById("cityInput").value;

    if (city === "") {
        document.getElementById("result").innerText = "Please enter a city name!";
        return;
    }

    // Step 1: Convert city to latitude & longitude (Geocoding API)
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(response => response.json())
        .then(geoData => {
            if (!geoData.results || geoData.results.length === 0) {
                document.getElementById("result").innerText = "City not found!";
                return;
            }

            let latitude = geoData.results[0].latitude;
            let longitude = geoData.results[0].longitude;

            // Step 2: Use those coordinates to get weather
            return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        })
        .then(response => response.json())
        .then(weatherData => {
            let temperature = weatherData.current_weather.temperature;
            document.getElementById("result").innerText =
                `Current temperature in ${city} is ${temperature}°C`;
        })
        .catch(error => {
            document.getElementById("result").innerText = "Unable to fetch weather!";
        });
}
