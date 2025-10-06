// Replace with your own OpenWeatherMap API key
const API_KEY = "YOUR_API_KEY_HERE";

// Grab elements from the HTML
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const errorMsg = document.getElementById("error");
const weatherDiv = document.getElementById("weather");

// Function that fetches weather data
async function getWeather(city) {
  // URL for API request
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);

    // If city not found, show error
    if (!response.ok) {
      throw new Error("City not found. Please try again.");
    }

    // Convert response into JSON
    const data = await response.json();

    // Display weather on the page
    displayWeather(data);

  } catch (error) {
    // Show error message
    errorMsg.textContent = error.message;
    errorMsg.classList.remove("hidden");
    weatherDiv.classList.add("hidden");
  }
}

// Function to show weather info
function displayWeather(data) {
  // Hide error if it was showing before
  errorMsg.classList.add("hidden");

  // Fill in data
  document.getElementById("city-name").textContent = data.name + ", " + data.sys.country;
  document.getElementById("temp").textContent = Math.round(data.main.temp);
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("humidity").textContent = data.main.humidity;
  document.getElementById("wind").textContent = data.wind.speed;

  // Show the weather div
  weatherDiv.classList.remove("hidden");
}

// When user clicks search button
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    errorMsg.textContent = "Please enter a city name";
    errorMsg.classList.remove("hidden");
    weatherDiv.classList.add("hidden");
  }
});

// Allow pressing Enter key instead of clicking
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// Load a default city when app starts
getWeather("London");
