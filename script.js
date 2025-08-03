async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "fc9c4780ad2222373ae86e249d8e8f4f"; // 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const res = await fetch(url);
  const data = await res.json();

  const resultDiv = document.getElementById("weatherResult");

  if (data.cod === 200) {
    resultDiv.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p><strong>${data.main.temp}°C</strong></p>
      <p>${data.weather[0].description}</p>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
    `;
  } else {
    resultDiv.innerHTML = `<p>City not found</p>`;
  }
}
