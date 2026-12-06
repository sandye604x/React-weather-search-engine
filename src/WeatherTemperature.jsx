import React, { useState } from "react";

export default function WeatherTemperature(props) {
  const [unit, setUnit] = useState("celsius");

   function showFarenheit (event) {
    event.preventDefault();
    setUnit("farenheit");
   }

   function showCelsius (event) {
    event.preventDefault();
    setUnit("celsius");
   }

    function Farenheit() {
      return (props.celsius * 9)/5 +32;
    } 

   if (unit === "celsius") {
     return (
       <div className ="WeatherTemperature">
        <span className="temperature"><h1>{Math.round(props.celsius)}</h1>
         <h3>℃ |<a href="/" onClick={showFarenheit}>℉</a>
         </h3></span>
        </div>  
        
     );

   } else {

      return (
        <div className ="WeatherTemperature">
         <span className="temperature"><h1>{Math.round(Farenheit())}</h1>
        <h3><a href="/" onClick={showCelsius}>℃ </a>| ℉</h3></span>
       </div> 
     );
   } 
}