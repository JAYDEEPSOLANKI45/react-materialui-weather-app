import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function SearchBox({ updateData }) {
  let [city, setCity] = useState("");
  let GeoURL = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${import.meta.env.VITE_OPEN_METEO_API_KEY}`;

  let handleSearch = async () => {
    let response = await fetch(
      `https://geocode.maps.co/search?q=${city}&api_key=${import.meta.env.VITE_GEOCODE_API_KEY}`
    );
    let jsonResponse = await response.json();

    if (jsonResponse[0] === undefined) {
      alert("Enter a city name!");
    } else {
      let { lat, lon } = jsonResponse[0];
      response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`
      );
      jsonResponse = await response.json();
      console.log(jsonResponse);
      updateData({
        city: city,
        humidity: jsonResponse.hourly.relative_humidity_2m,
        temperature: jsonResponse.hourly.temperature_2m,
        time: jsonResponse.hourly.time,
        windSpeed: jsonResponse.hourly.wind_speed_10m,
        units: jsonResponse.hourly_units,
        lat: jsonResponse.latitude,
        lon: jsonResponse.longitude,
        timezone: jsonResponse.timezone,
      });
    }
  };

  let handleInput = (event) => {
    setCity(event.target.value);
  };

  return (
    <div id="search-box">
      <TextField
        id="outlined-basic"
        label="Search City"
        variant="outlined"
        color="primary"
        value={city}
        onChange={handleInput}
        required
      />

      <Button
        variant="outlined"
        size="large"
        id="search-btn"
        color="inherit"
        sx={{
          backgroundColor: "#e3f2fd",
          color: "#1976d2",
          borderColor: "#1976d2",
          "&:hover": {
            backgroundColor: "#bbdefb",
            borderColor: "#1976d2",
            color: "#1976d2",
          },
        }}
        onClick={handleSearch}
      >
        Search
      </Button>
    </div>
  );
}
