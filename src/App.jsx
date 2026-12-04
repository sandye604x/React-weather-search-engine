import { useState } from 'react'
import Weather from "./Weather";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.css";
import './App.css'

function App() {

  return (
    <div className="App">
       
      <div className = "container">
        <div className= "Weather">
        
        <Header />

        <Weather />
      </div>
    </div>


     <Footer />

    </div>
      
  );
}

export default App
