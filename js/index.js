
var country ;
var Count
var countFlag = 0;
// Select the form by id attribute
const messageForm = document.getElementById("ubications");

const enterCountry = document.getElementById('enterCountry');
const submitButton = document.getElementById('submit');
const resetBotton = document.getElementById('resetBotton');
const options = document.getElementById("choose");


const messageForm2 = document.getElementById("countryNumber");
const numberC = document.getElementById("numberC");
const enterNumber = document.getElementById('enterNumber');
const submitNumber = document.getElementById('submitNumber');


var display = document.getElementById("weatherResult");


  display.style.display = "none";
  options.style.display = "none";
  enterCountry.style.display = "none";
  submitButton.style.display = "none";
  resetBotton.style.display = "none";



messageForm2.addEventListener("submit", async function(event){
   event.preventDefault();
  

 // Get the number of country
  var count = Number(event.target.howMany.value);
  Count = count;

  
  options.style.display = "block";
  enterCountry.style.display = "block";
  submitButton.style.display = "block";



   numberC.style.display = "none";
   enterNumber.style.display = "none";
   submitNumber.style.display = "none";

  console.log(count);
  event.target.reset();

});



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

    //var display = document.getElementById("weatherResult");

    var dataDisplay = document.createElement("weatherResult");
    display.style.display = "block";
    display.innerHTML = `
      <p>Current climate in ${name}:</p>
      <p>Temperature: ${current.temperature}°C</p>
      <p>Wind speed: ${current.windspeed} km/h</p>
      <p>Wind direction: ${current.winddirection}°</p>
    `;
     display.appendChild(dataDisplay);



     options.textContent = "Choose other Place"
      countFlag= countFlag+1;
     if(countFlag>=Count){
      console.log(Count);
      options.textContent = "You are insert all countries";
      enterCountry.disabled = true;
      submitButton.disabled = true;

      resetBotton.style.display = "block"
    
      resetBotton.addEventListener("click", () => {
          console.log("Se canceló la acción");
          options.textContent = "Choose country";
          enterCountry.disabled = false;
          submitButton.disabled = false;

          options.style.display = "none"
          enterCountry.style.display = "none";
          submitButton.style.display = "none";
          resetBotton.style.display = "none";

          display.style.display = "none";

          numberC.style.display = "block";
          enterNumber.style.display = "block";
          submitNumber.style.display = "block";

          countFlag = 0 ;

          display.innerHTML ="";

       });
     } 





}

 catch(error)  {
    console.error('Check connection an error occurred :', error);
  }

  event.target.reset();







//options.textContent = "You are insert all countries"

});



