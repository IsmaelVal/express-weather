import axios from 'axios';

const GEO_BASE = 'http://api.openweathermap.org/geo/1.0/direct';
const WEATHER_BASE = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = process.env.OWM_API_KEY;

export async function geocodeCity({ q, limit = 1 }) {
  if (!API_KEY) throw new Error('Missing OpenWeather API key.');
  const params = { q, limit, appid: API_KEY };
  const { data } = await axios.get(GEO_BASE, { params });
  return data;
}

export async function getCurrentWeather({
  lat,
  lon,
  units = process.env.DEFAULT_UNITS || 'metric',
  lang = process.env.DEFAULT_LANG || 'es'
}) {
  if (!API_KEY) throw new Error('Missing OpenWeather API key.');
  const params = { lat, lon, units, lang, appid: API_KEY };
  const { data } = await axios.get(WEATHER_BASE, { params });
  return data;
}
