import React, { useState } from "react";
import "./Weather.css";
import FormatDate from "./FormatDate";
import WeatherTemperature from "./WeatherTemperature";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loaded, setLoaded] = useState(false);

   function showWeather(response) {
    console.log(response.data.time);

    setLoaded(true);
    setWeatherData({
      city: response.data.city,
      date:new Date(response.data.time * 1000),
      temperature: response.data.temperature.current,
      humidity: response.data.temperature.humidity,
      wind: response.data.wind.speed,
      icon: response.data.condition.icon_url,
      description: response.data.condition.description,
    });
  }

    function searchCity(event) {
    event.preventDefault();

    let Key = "4932054o633942b306c5da4cf004ctf8";
    let units = "metric";
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${Key}&units=${units}`;

    axios.get(apiUrl).then(showWeather);
  }

    function updateCity(event) {
    setCity(event.target.value);
  }
        
    let form = (
    <div className="SearchCity">
      <form onSubmit={searchCity}>
        <input
          type="search"
          className="inputbox" autoFocus="true"
          placeholder="Enter a city.."
          onChange={updateCity} />
        <button type="submit" className="search_button" value="search"> Search</button>
        <button type="button" className="current_button" value="current">Current</button>
   
      </form>
    </div>
    );


    if (loaded && weatherData) {
        return (
      <div className="Weather">
      {form}

        <h2>{weatherData.city}</h2>
        <ul>
            <li><FormatDate date={weatherData.date} /></li>
            <li>{weatherData.description}</li>
        </ul>
        <div className="weather_info">
            <div className="weather_info_details">
              <img src={weatherData.icon} alt={weatherData.description} />
              <WeatherTemperature celsius= {weatherData.temperature} />
             
            </div>
                <ul>
                 <li>Humidity: {weatherData.humidity}%</li>
                 <li>Wind: {weatherData.wind}km/h</li>
                </ul>
            </div>
        </div> 
    );
    
} else {
    return form;
}

}