import { useState } from "react";
import api from "../services/api";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import L from "leaflet";
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const cities = [
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Curitiba",
  "Porto Alegre",
  "Brasília",
  "Salvador",
  "Fortaleza",
  "Recife",
  "Manaus",
];

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await api.get(`/weather/${city}`);
      setData(res.data);
    } catch (err) {
      console.error("Erro ao buscar clima:", err);
      alert("Não foi possível carregar os dados do clima");
    }
  };

  return (
    <div>
      <h1>Clima da Cidade</h1>

      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="">Selecione uma cidade</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <button onClick={fetchWeather}>Buscar</button>

      {data && (
        <div>
          <h2>
            {data.location.name} - {data.location.region}
          </h2>
          <p>Temperatura atual: {data.current.temp_c}°C</p>
          <p>Umidade: {data.current.humidity}%</p>
          <p>Condição: {data.current.condition.text}</p>

          <h3>Previsão do dia</h3>
          <p>Mín: {data.forecast.forecastday[0].day.mintemp_c}°C</p>
          <p>Máx: {data.forecast.forecastday[0].day.maxtemp_c}°C</p>
          <p>
            Chance de chuva:{" "}
            {data.forecast.forecastday[0].day.daily_chance_of_rain}%
          </p>


          {data.alerts && data.alerts.alert?.length > 0 ? (
            <div>
              <h3>Alertas</h3>
              {data.alerts.alert.map((alert, i) => (
                <p key={i}>{alert.headline}</p>
              ))}
            </div>
          ) : (
            <p>Sem alertas meteorológicos</p>
          )}

          <h3>Variação de Temperatura (hora a hora)</h3>
          <Line
            data={{
              labels: data.forecast.forecastday[0].hour.map(
                (h) => h.time.split(" ")[1]
              ),
              datasets: [
                {
                  label: "Temperatura (°C)",
                  data: data.forecast.forecastday[0].hour.map((h) => h.temp_c),
                  borderColor: "blue",
                  backgroundColor: "lightblue",
                },
              ],
            }}
          />

          <h3>Localização</h3>
          <MapContainer
            center={[data.location.lat, data.location.lon]}
            zoom={10}
            style={{ height: "400px", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[data.location.lat, data.location.lon]}>
              <Popup>{data.location.name}</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}
    </div>
  );
}

export default Weather;