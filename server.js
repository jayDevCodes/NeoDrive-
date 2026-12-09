import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const cars = [
  {
    id: 'peugeot-e208',
    brand: 'PEUGEOT',
    model: 'E208',
    name: 'Peugeot E208',
    type: 'Electric',
    city: 'Casablanca',
    price: 25128,
    priceLabel: '$25,128',
    rating: 4.5,
    reviews: 128,
    seats: 5,
    range: '380 Km',
    battery: '50.0 kWh',
    transmission: 'Automatic',
    fuel: 'Electric',
    driverAvailable: true,
    weeklyOffer: false,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=90',
    cardImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=850&q=85',
    description: 'The engine power of 100 kW (136 hp) helps to ensure a wonderful driving experience on the road in a quiet and comfortable cocoon. Enjoy an agile electric drive, smart technology and a refined cabin.'
  },
  {
    id: 'renault-kwid',
    brand: 'RENAULT',
    model: 'KWID',
    name: 'Renault Kwid',
    type: 'City Car',
    city: 'Casablanca',
    price: 15500,
    priceLabel: '$15,500',
    rating: 4.5,
    reviews: 96,
    seats: 5,
    range: '520 Km',
    battery: 'Petrol',
    transmission: 'Manual',
    fuel: 'Petrol',
    driverAvailable: true,
    weeklyOffer: false,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=90',
    cardImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=850&q=85',
    description: 'Compact, easy to park and ready for the city. The Renault Kwid is a practical companion for everyday drives and weekend plans around Casablanca.'
  },
  {
    id: 'chevrolet-camaro',
    brand: 'CHEVROLET',
    model: 'CAMARO',
    name: 'Chevrolet Camaro',
    type: 'Sports',
    city: 'Casablanca',
    price: 32495,
    priceLabel: '$32,495',
    rating: 4.8,
    reviews: 214,
    seats: 4,
    range: '460 Km',
    battery: 'Petrol',
    transmission: 'Automatic',
    fuel: 'Petrol',
    driverAvailable: true,
    weeklyOffer: true,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=90',
    cardImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=90',
    description: 'A bold performance coupe with an unmistakable road presence. The Camaro brings responsive power, confident handling and a memorable drive.'
  },
  {
    id: 'bmw-3-series',
    brand: 'BMW',
    model: '3 SERIES',
    name: 'BMW 3 Series',
    type: 'Premium',
    city: 'Rabat',
    price: 28600,
    priceLabel: '$28,600',
    rating: 4.7,
    reviews: 173,
    seats: 5,
    range: '600 Km',
    battery: 'Petrol',
    transmission: 'Automatic',
    fuel: 'Petrol',
    driverAvailable: true,
    weeklyOffer: true,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=90',
    cardImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=850&q=85',
    description: 'A premium saloon that balances comfort, refined detailing and dynamic performance for longer journeys and city commutes.'
  },
  {
    id: 'mini-cooper',
    brand: 'MINI',
    model: 'COOPER',
    name: 'Mini Cooper',
    type: 'City Car',
    city: 'Marrakech',
    price: 19800,
    priceLabel: '$19,800',
    rating: 4.6,
    reviews: 88,
    seats: 4,
    range: '480 Km',
    battery: 'Petrol',
    transmission: 'Automatic',
    fuel: 'Petrol',
    driverAvailable: false,
    weeklyOffer: false,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=90',
    cardImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=850&q=85',
    description: 'Iconic proportions and lively city manners make the Mini Cooper a fun, nimble choice for exploring town.'
  },
  {
    id: 'tesla-model-3',
    brand: 'TESLA',
    model: 'MODEL 3',
    name: 'Tesla Model 3',
    type: 'Electric',
    city: 'Casablanca',
    price: 35900,
    priceLabel: '$35,900',
    rating: 4.9,
    reviews: 302,
    seats: 5,
    range: '550 Km',
    battery: '60.0 kWh',
    transmission: 'Automatic',
    fuel: 'Electric',
    driverAvailable: false,
    weeklyOffer: true,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=90',
    cardImage: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=850&q=85',
    description: 'A quiet, all-electric drive with a spacious interior, crisp technology and a long-distance range for your next trip.'
  }
];

const offers = [
  {
    id: 'weekly-camaro',
    carId: 'chevrolet-camaro',
    title: 'Weekly Offer',
    label: 'CHEVROLET CAMARO',
    price: 32495,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=90',
    discount: 'Save 15% this week'
  },
  {
    id: 'weekly-bmw',
    carId: 'bmw-3-series',
    title: 'Premium Weekend',
    label: 'BMW 3 SERIES',
    price: 28600,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=90',
    discount: 'A little more comfort'
  }
];

const cities = ['Casablanca', 'Rabat', 'Marrakech', 'Tangier', 'Agadir'];
const bookings = [];
const favorites = new Set();

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'NeoDrive API' });
});

app.get('/api/cities', (_req, res) => {
  res.json({ cities });
});

app.get('/api/cars', (req, res) => {
  const city = String(req.query.city || 'Casablanca');
  const search = String(req.query.search || '').trim().toLowerCase();
  const driver = req.query.driver === 'true';
  const type = String(req.query.type || 'All');

  const result = cars.filter((car) => {
    const cityMatch = city === 'All' || car.city === city;
    const searchMatch = !search || [car.name, car.brand, car.model, car.type].some((value) => value.toLowerCase().includes(search));
    const driverMatch = !driver || car.driverAvailable;
    const typeMatch = type === 'All' || car.type === type;
    return cityMatch && searchMatch && driverMatch && typeMatch;
  });
  res.json({ cars: result, total: result.length });
});

app.get('/api/cars/:id', (req, res) => {
  const car = cars.find((item) => item.id === req.params.id);
  if (!car) return res.status(404).json({ message: 'Car not found.' });
  res.json({ car });
});

app.get('/api/offers', (_req, res) => {
  res.json({ offers });
});

app.get('/api/favorites', (_req, res) => {
  res.json({ favorites: [...favorites] });
});

app.post('/api/favorites/:carId', (req, res) => {
  const car = cars.find((item) => item.id === req.params.carId);
  if (!car) return res.status(404).json({ message: 'Car not found.' });

  const requestedSaved = typeof req.body?.saved === 'boolean' ? req.body.saved : !favorites.has(car.id);
  if (requestedSaved) favorites.add(car.id);
  else favorites.delete(car.id);

  res.json({ saved: requestedSaved, favorites: [...favorites] });
});

app.post('/api/bookings', (req, res) => {
  const { carId, name, email, pickupDate, returnDate, city, withDriver } = req.body || {};
  const car = cars.find((item) => item.id === carId);

  if (!car) return res.status(400).json({ message: 'Please select a valid car.' });
  if (!name || String(name).trim().length < 2) return res.status(400).json({ message: 'Please enter your name.' });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (!pickupDate || !returnDate || !/^\d{4}-\d{2}-\d{2}$/.test(pickupDate) || !/^\d{4}-\d{2}-\d{2}$/.test(returnDate)) {
    return res.status(400).json({ message: 'Please choose valid pickup and return dates.' });
  }

  const pickup = new Date(pickupDate + 'T00:00:00Z');
  const returning = new Date(returnDate + 'T00:00:00Z');
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  if (Number.isNaN(pickup.getTime()) || Number.isNaN(returning.getTime()) || pickup.getTime() < today || returning <= pickup) {
    return res.status(400).json({ message: 'Return date must be after pickup date, and pickup cannot be in the past.' });
  }
  if (typeof withDriver !== 'boolean') return res.status(400).json({ message: 'Please choose whether you need a driver.' });
  if (withDriver && !car.driverAvailable) return res.status(400).json({ message: 'A driver is not available for this car.' });

  const booking = {
    id: 'ND-' + Date.now().toString(36).toUpperCase(),
    carId,
    carName: car.name,
    name: String(name).trim(),
    email: String(email).trim(),
    pickupDate,
    returnDate,
    city: String(city || car.city),
    withDriver,
    status: 'Request received',
    createdAt: new Date().toISOString()
  };
  bookings.push(booking);
  res.status(201).json({ message: 'Your booking request has been received.', booking });
});

app.get('/api/bookings', (_req, res) => {
  res.json({ bookings });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('NeoDrive is running at http://localhost:' + PORT);
});
