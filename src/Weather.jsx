import React from "react";
import "./Weather.css";

export default function Weather() {
    return (
      <div className="Weather">
        
    let form = (
    <div className="SearchCity">
      <form onSubmit={searchCity}>
        <input
          type="search"
          className="inputbox"
          placeholder="Enter a city.."
          onChange={updateCity} />
        <button type="submit" className="search_button" value="search"> Search</button>
        <button type="button" className="current_button" value="current">Current</button>
   
      </form>
    </div>
    );
        <h2>New York</h2>
        <ul>
            <li>Wednesday 07:00</li>
            <li>Mostly cloudly</li>
        </ul>
        <div className="weather_info">
            <div className="weather_info_details">
                <img src="cloudysun.png" alt="cloudy sun">
                </img>
                <span className="temperature"><h1>6</h1><h3>℃/℉</h3></span>  
            </div>
           
                <ul>
                    <li>Humidity:72%</li>
                    <li>Wind:13 km/h</li>
                </ul>
            </div>
        </div> 
    );
    
}