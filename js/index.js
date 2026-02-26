

var country ;

// Select the form by id attribute
const messageForm = document.getElementById("ubications");

//  Add event listener for the submit
messageForm.addEventListener("submit", async function (event) {

  //  Prevent default behavior (that reloads the page)
  event.preventDefault();

  // Get the field value
  var usersCountry = event.target.usersCountry.value;
  country = usersCountry;
try{


    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(country)}&count=1`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();
    console.log("esre es geodata ",geoData);
    if (!geoData.results || geoData.results.length === 0) {
        // weatherResult.textContent = "No se encontró la ubicación.";
       throw new Error('Request failed');
    }
    ////// build objet with the data that I need ////////////
    const {longitude, latitude, name} = geoData.results[0]; 

     console.log("Coords:", latitude, longitude);

     /////// Get Weather and Climate ////////////////
     
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    console.log("son los datos del clima",weatherData);
    
    const current = weatherData.current_weather;
    
    weatherResult.innerHTML = `
      <p>Current climate in ${name}:</p>
      <p>Temperature: ${current.temperature}°C</p>
      <p>Wind speed: ${current.windspeed} km/h</p>
      <p>Wind direction: ${current.winddirection}°</p>
    `;


const weatherInfo = {
  name,
  temperature: current.temperature,
  windspeed: current.windspeed,
  winddirection: current.winddirection
};

// Save in localStorage
//localStorage.setItem("weatherData", JSON.stringify(weatherInfo));


}

 catch(error)  {
    console.error('Check connection an error occurred :', error);
  }

  event.target.reset();

});


/*
window.addEventListener("DOMContentLoaded", function() {
  const savedData = localStorage.getItem("weatherData");

  if (savedData) {
    const data = JSON.parse(savedData);

    weatherResult.innerHTML = `
      <p>Clima actual en ${data.name}:</p>
      <p>Temperatura: ${data.temperature}°C</p>
      <p>Viento: ${data.windspeed} km/h</p>
      <p>Dirección del viento: ${data.winddirection}°</p>
    `;
  }
});
*/