import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import weatherRouter from './routes/weather.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/weather', weatherRouter);

app.get('/', (req, res) => {
  res.json({
    ok: true,
    service: 'Weather API proxy',
    endpoints: ['/weather/coords', '/weather/city']
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
