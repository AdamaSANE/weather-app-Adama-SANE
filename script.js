const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

const weatherResult = document.getElementById("weather-result");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const details = document.getElementById("details");
const error = document.getElementById("error");

// 🔑 Replace with your API key
const API_KEY = "YOUR_API_KEY_HERE";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  weatherResult.classList.add("hidden");
  error.classList.add("hidden");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    cityName.textContent = data.name;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    condition.textContent = data.weather[0].description;
    details.textContent = `Humidity: ${data.main.humidity}% • Wind: ${data.wind.speed} m/s`;

    weatherResult.classList.remove("hidden");
  } catch (err) {
    error.textContent = err.message;
    error.classList.remove("hidden");
  }
});
