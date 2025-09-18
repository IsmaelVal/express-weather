import { Router } from 'express';
import { geocodeCity, getCurrentWeather } from '../services/openweather.js';

const router = Router();

router.get('/coords', async (req, res) => {
  try {
    const { lat, lon, units, lang } = req.query;
    if (!lat || !lon) {
      return res
        .status(400)
        .json({ error: 'lat and lon are required query params' });
    }
    const weather = await getCurrentWeather({ lat, lon, units, lang });
    res.status(200).json(weather);
  } catch (err) {
    console.error(err.message || err);
    const status = err.response?.status || 500;
    const msg = err.response?.data || { error: 'Failed to fetch weather' };
    res.status(status).json(msg);
  }
});

router.get('/city', async (req, res) => {
  try {
    let { q, city, state, country, units, lang } = req.query;

    if (!q) {
      if (!city) {
        return res.status(400).json({
          error: 'Provide q="city[,state,country]" or city=[&state=&country=]'
        });
      }
      q = city + (state ? `,${state}` : '') + (country ? `,${country}` : '');
    }

    const results = await geocodeCity({ q, limit: 1 });
    if (!Array.isArray(results) || results.length === 0) {
      return res.status(404).json({ error: `City not found for query: ${q}` });
    }
    const { lat, lon, name, state: s, country: c } = results[0];

    const weather = await getCurrentWeather({ lat, lon, units, lang });

    res.status(200).json({
      query: q,
      geocoded: { name, state: s, country: c, lat, lon },
      weather
    });
  } catch (err) {
    console.error(err.message || err);
    const status = err.response?.status || 500;
    const msg =
      err.response?.data || { error: 'Failed to fetch weather by city' };
    res.status(status).json(msg);
  }
});

export default router;
