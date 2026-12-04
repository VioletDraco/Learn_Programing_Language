import { useState } from 'react'
import './App.css'
import SearchBar from './Komponents/SearchBar'
import WeatherCard from './Komponents/WeatherCard'


function App() {
  const handleSearch = async (e) => {
    e.preventDefault();

    if(!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try{
      const apikey = import.meta.env.VITE_WEATHER_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=pl&appid=${apikey}`

      const respons = await fetch(url);
      if(!respons.ok){
        throw new Error("Not found city or API dont work");
      }
      const data = await respons.json();
      setWeather(data);
    }catch(err){
      setError(err.message);
    }finally{
      setLoading(false);
    }

  }
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  return (
    <section className="weather-app">
      <h1>Pogoda(Weather)</h1>
      <SearchBar city={city} onSearch={handleSearch} setCity={setCity}/>
      {loading && <p className='status-info'>Loading weather...</p>}
      {error && <p className='status-error'>{error}</p>}
      {weather && <WeatherCard weather={weather}/>}
    </section>
  )
}

export default App
