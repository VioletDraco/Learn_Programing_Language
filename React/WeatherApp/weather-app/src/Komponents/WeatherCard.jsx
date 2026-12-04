import './WeatherCard.css'

function WeatherCard({weather}){
    return(
        <section className="weather-card">
            <section className="weather-header">
                <h2>{weather.name}</h2>
                <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description} />
            </section>
            <section className="weather-main">
                <p className="temperature">{Math.round(weather.main.temp)}</p>
                <p className="description">{weather.weather[0].description}</p>
            </section>
            <section className="weather-details">
                <div className="detail-item"><span>Odczuwalna</span><strong>{Math.round(weather.main.feels_like)}°C</strong></div>
                <div className="detail-item"><span>Wilgotność</span><strong>{weather.main.humidity}%</strong></div>
                <div className="detail-item"><span>Wiatr</span><strong>{Math.round(weather.wind.speed * 3.6)} km/h</strong></div>
            </section>
        </section>
    )
}

export default WeatherCard