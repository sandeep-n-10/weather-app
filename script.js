function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("result");

    if (city === "") {
        result.innerText = "Please enter a city name!";
        return;
    }

    result.innerText = "Loading current weather...";

    // 1) Get latitude & longitude from city name
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Geocoding request failed");
            }
            return response.json();
        })
        .then(geoData => {
            if (!geoData.results || geoData.results.length === 0) {
                result.innerText = "City not found!";
                return;
            }

            const latitude = geoData.results[0].latitude;
            const longitude = geoData.results[0].longitude;

            // 2) Get current weather for those coordinates
            return fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
            );
        })
        .then(response => {
            if (!response) return; // previous error handled
            if (!response.ok) {
                throw new Error("Weather request failed");
            }
            return response.json();
        })
        .then(weatherData => {
            if (!weatherData) return;
            const temperature = weatherData.current_weather.temperature;
            const windspeed = weatherData.current_weather.windspeed;

            result.innerText =
                `Current temperature in ${city} is ${temperature}°C with wind speed ${windspeed} km/h.`;
        })
        .catch(error => {
            console.error(error);
            result.innerText = "Unable to fetch weather right now.";
        });
}
