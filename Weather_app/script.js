const apiKey = "09808eea61d449c5be5113555260706";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>

            <img src="https:${data.current.condition.icon}" alt="weather">

            <p><strong>${data.current.condition.text}</strong></p>

            <p>🌡 Temperature: ${data.current.temp_c} °C</p>

            <p>💧 Humidity: ${data.current.humidity}%</p>

            <p>💨 Wind Speed: ${data.current.wind_kph} km/h</p>

            <p>🕒 Local Time: ${data.location.localtime}</p>
        `;

        changeBackground(data.current.condition.text);

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
            "<h2>City not found!</h2>";

        console.log(error);
    }
}

function changeBackground(condition) {

    condition = condition.toLowerCase();

    if (condition.includes("sunny") || condition.includes("clear")) {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?w=1600')";
    }

    else if (condition.includes("cloud")) {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1600')";
    }

    else if (condition.includes("rain")) {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=1600')";
    }

    else if (condition.includes("snow")) {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=1600')";
    }

    else {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1600')";
    }
}

async function getLocationWeather() {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}&aqi=yes`;

        try {

            const response = await fetch(url);
            const data = await response.json();

            document.getElementById("weatherResult").innerHTML = `
                <h2>${data.location.name}, ${data.location.country}</h2>

                <img src="https:${data.current.condition.icon}" alt="weather">

                <p><strong>${data.current.condition.text}</strong></p>

                <p>🌡 Temperature: ${data.current.temp_c} °C</p>

                <p>💧 Humidity: ${data.current.humidity}%</p>

                <p>💨 Wind Speed: ${data.current.wind_kph} km/h</p>

                <p>🕒 Local Time: ${data.location.localtime}</p>
            `;

            changeBackground(data.current.condition.text);

        } catch (error) {
            console.log(error);
            alert("Unable to fetch weather data");
        }

    }, (error) => {
        alert("Location access denied. Please allow location permission.");
        console.log(error);
    });
}

// Auto load current location weather
window.onload = () => {
    getLocationWeather();
};