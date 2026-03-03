import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react";

export default function WeatherApp(){

    const [weatherInfo, setWeatherInfo]=useState({
        city: "London",
        feelslike:"cloudy",
        temp:23,
        tempMin:89,
        weather: "clouds",
        humidity:24,
        tempMax:40,
        tempMin:16,
    });

    let updateInfo=(newInfo)=>{
      setWeatherInfo(newInfo);
    }

    return(
    <div style={{textAlign:"center"}}> 
     <h2>Weather App by Vidhya</h2>
     <SearchBox updateInfo={updateInfo}></SearchBox>
     <InfoBox info={weatherInfo}></InfoBox>
     </div>
    );
}