# NeoDrive — Car Rental Discovery & Booking

NeoDrive is a dark, neon-lime car rental discovery prototype inspired by the supplied three-phone automotive app reference.

## Built with

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js
- Express.js

No React, frontend framework, bundler or database is required.

## Features

- Three-phone inspired welcome, car discovery and car details screens.
- Casablanca, Rabat, Marrakech, Tangier and Agadir location selector.
- Car catalogue with search and filters for Electric, City Car and Sports.
- Optional book-with-a-driver filter.
- Weekly offers and featured car cards.
- Car details with overview, price, rating, range, seats and energy/fuel information.
- Favourite cars stored in browser localStorage and Express demo API.
- Booking form with name, email, pickup and return date validation.
- Booking request list.
- Responsive mobile, tablet and desktop layouts.

## Run locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/jayDevCodes/NeoDrive-.git
cd NeoDrive-
npm install
npm start
```

Open **http://localhost:3000**.

For development with automatic server restart:

```bash
npm run dev
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Service health |
| GET | `/api/cities` | Supported demo cities |
| GET | `/api/cars` | List/filter cars; supports city, search, driver and type |
| GET | `/api/cars/:id` | Car details |
| GET | `/api/offers` | Weekly offers |
| GET | `/api/favorites` | Demo favourite IDs |
| POST | `/api/favorites/:carId` | Save or remove a favourite |
| POST | `/api/bookings` | Validate and record a rental request |
| GET | `/api/bookings` | List demo booking requests |

### Example booking request

```json
{
  "carId": "peugeot-e208",
  "name": "Nicky M.",
  "email": "nicky@example.com",
  "pickupDate": "2027-01-16",
  "returnDate": "2027-01-19",
  "city": "Casablanca",
  "withDriver": false
}
```

## Project structure

```
.
├── package.json
├── server.js
├── public
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── README.md
└── .gitignore
```

## Demo limitations

Vehicle profiles, prices, availability and offers are sample content and are not live rental inventory or quotations. Booking requests and favourites stored by Express are in server memory and reset when the server restarts; browser favourites are also mirrored in localStorage. No payment, vehicle reservation, identity check, insurance, or fleet-provider integration is connected. A production rental service requires persistent storage, verified inventory, customer authentication, rental contracts, insurance workflows and payment integration.

## License

No license has been specified yet.
