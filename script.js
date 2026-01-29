const apiKey = "ca1b843a0128f45cfb010c5471602078";

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

function getWeather(cityName) {
    const city = cityName || document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => {
                    throw new Error(err.message || "City not found");
                });
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText = `🌡️ ${data.main.temp} °C`;
            document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
            document.getElementById("wind").innerText = `💨 Wind: ${data.wind.speed} m/s`;
            document.getElementById("condition").innerText = `☁️ ${data.weather[0].main}`;
        })
        .catch(error => {
            alert("Error: " + error.message);
        });
}

function getLocationWeather() {
    navigator.geolocation.getCurrentPosition(pos => {
        const { latitude, longitude } = pos.coords;
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
        fetch(url)
            .then(res => res.json())
            .then(data => {
                document.getElementById("cityName").innerText = data.name;
                document.getElementById("temperature").innerText = `🌡️ ${data.main.temp} °C`;
                document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
                document.getElementById("wind").innerText = `💨 Wind: ${data.wind.speed} m/s`;
                document.getElementById("condition").innerText = `☁️ ${data.weather[0].main}`;
            });
    });
}
