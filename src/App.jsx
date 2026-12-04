import { useState } from 'react'
import Weather from "./Weather";
import "bootstrap/dist/css/bootstrap.css";
import './App.css'

function App() {

  return (
    <div className="App">
       
      <div className = "container">
       
        <Weather />
      </div>



    <footer className="weather-footer">
      This project was coded by <a href="https://www.shecodes.io/" target="_blank" rel="noreferrer">Sandhya Ellis</a>, while at SheCodes 💻✨ and is <a href="https://github.com/sandye604x/React-weather-app" target="_blank" rel="noreferrer">
        open-source on Github</a>
    </footer>

      </div>
      
  );
}

export default App
