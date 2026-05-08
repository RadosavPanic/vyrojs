"use strict";

let state = reactive({
  selectedCity: "London",
  weather: {
    temperature: "N/A",
    humidity: "N/A",
    description: "N/A",
  },
});

const mockWeatherData = {
  "New York": {
    temperature: "15°C",
    humidity: "55%",
    description: "Cloudy",
  },
  London: {
    temperature: "10°C",
    humidity: "75%",
    description: "Rainy",
  },
  Tokyo: {
    temperature: "22°C",
    humidity: "65%",
    description: "Sunny",
  },
  Sydney: {
    temperature: "25°C",
    humidity: "60%",
    description: "Sunny",
  },
};

function fetchWeather(city) {
  setTimeout(() => {
    const weather = mockWeatherData[city];
    state.weather = weather;
  }, 500);
}

createEffect(function () {
  fetchWeather(state.selectedCity);
});

function updateSelectedCity(city) {
  state.selectedCity = city;
  fetchWeather(city);
}

function renderApp() {
  render(
    "#container",
    `<select onChange=updateSelectedCity(this.value)>
      ${Object.keys(mockWeatherData)
        .map(
          (city) =>
            `<option value="${city}" ${city === state.selectedCity ? "selected" : ""}>${city}</option>`,
        )
        .join("")}
    </select>
    <div>
      <p>Temperature: ${state.weather.temperature}</p>
      <p>Humidity: ${state.weather.humidity}</p>
      <p>Description: ${state.weather.description}</p>
    </div>
    `,
  );
}

renderApp();
