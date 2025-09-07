import { useState } from "react";
import SearchBox from "./SearchBox";
import WeatherTable from "./WeatherTable";

export default function WeatherApp() {
  let [data, setData] = useState({
    city: "",
    humidity: [],
    temperature: [],
    time: [],
    windSpeed: [],
    units: [],
    lat: 0,
    lon: 0,
    timezone: "",
  });

  let updateData = (data) => {
    setData(data);
  };

  return (
    <>
      <SearchBox updateData={updateData} />
      <WeatherTable data={data} />
    </>
  );
}
