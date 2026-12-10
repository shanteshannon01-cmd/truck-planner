const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast(){
    const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
    console.log(url);

try{

    results.textContent = "";
    statusText.textContent= "Loading the forecast...";
   
    const response = await fetch(url);
    if (!response.ok) {
        statusText.textContent = `Couldn't load forecast (status ${response.status}). Pick 1 to 16 days.`;
        return;
    }
    
    const data = await response.json();
    console.log(data);

    for (let i =0; i < data.daily.time.length; i++) {
    const item = document.createElement("li");
    item.textContent = `${data.daily.time[i]}: ${data.daily.temperature_2m_max[i]}°F ${data.daily.precipitation_probability_max[i]}% chance of rain`;
    results.appendChild(item);
    }

    statusText.textContent = `${data.daily.time.length}-day forecast`;
    
    } catch (error){
        statusText.textContent = "Can't reach the weather server. Check your internet and try again.";
    }
}
    

forecastBtn.addEventListener("click", getForecast);