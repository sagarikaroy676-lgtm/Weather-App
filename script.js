const input = document.querySelector(".search-box input");
const button = document.querySelector(".search-box button");

const cityName = document.querySelector(".weather-info h2");
const temperature = document.querySelector(".weather-info h3");
const weatherDescription = document.querySelector(".weather-info > p");
const weatherIcon = document.querySelector(".weather-icon");

const details = document.querySelectorAll(".weather-details .detail strong");
const humidity = details[0];
const windSpeed = details[1];


// Search button
button.addEventListener("click", function () {

    const city = input.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);
});


// Enter key
input.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        const city = input.value.trim();

        if (city === "") {
            alert("Please enter a city name.");
            return;
        }

        getWeather(city);
    }
});


// Get weather
async function getWeather(city) {

    try {

        // Find city
        const locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const locationData = await locationResponse.json();

        if (!locationData.results || locationData.results.length === 0) {
            alert("City not found!");
            return;
        }

        const location = locationData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;


        // Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
        );

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;


        // Update city
        cityName.textContent = location.name;


        // Update temperature
        temperature.textContent =
            Math.round(current.temperature_2m) + "°C";


        // Update humidity
        humidity.textContent =
            current.relative_humidity_2m + "%";


        // Update wind
        windSpeed.textContent =
            Math.round(current.wind_speed_10m) + " km/h";


        // Weather condition
        const weather = getWeatherDescription(
            current.weather_code
        );

        weatherDescription.textContent =
            weather.description;

        weatherIcon.textContent =
            weather.icon;


    } catch (error) {

        console.log(error);

        alert("Something went wrong. Please check your internet connection.");
    }
}


// Weather description
function getWeatherDescription(code) {

    if (code === 0) {

        return {
            description: "Clear Sky",
            icon: "☀️"
        };

    } else if (code === 1 || code === 2) {

        return {
            description: "Partly Cloudy",
            icon: "🌤️"
        };

    } else if (code === 3) {

        return {
            description: "Cloudy",
            icon: "☁️"
        };

    } else if (code >= 45 && code <= 48) {

        return {
            description: "Foggy",
            icon: "🌫️"
        };

    } else if (code >= 51 && code <= 67) {

        return {
            description: "Rain",
            icon: "🌧️"
        };

    } else if (code >= 71 && code <= 77) {

        return {
            description: "Snow",
            icon: "❄️"
        };

    } else if (code >= 80 && code <= 82) {

        return {
            description: "Rain Showers",
            icon: "🌦️"
        };

    } else if (code >= 95 && code <= 99) {

        return {
            description: "Thunderstorm",
            icon: "⛈️"
        };

    } else {

        return {
            description: "Unknown Weather",
            icon: "🌤️"
        };
    }
}