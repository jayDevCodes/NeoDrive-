'use strict';

const state = {
  cars: [],
  offers: [],
  cities: ['Casablanca', 'Rabat', 'Marrakech', 'Tangier', 'Agadir'],
  cityIndex: 0,
  city: 'Casablanca',
  withDriver: false,
  type: 'All',
  search: '',
  selectedCar: null,
  favorites: new Set(JSON.parse(localStorage.getItem('neodrive-favorites') || '[]')),
  bookings: []
};

const $ = (selector) => document.querySelector(selector);
const toast = $('#toast');

function money(value) {
  return '$' + Number(value).toLocaleString('en-US');
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function notify(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

async function api(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {})
    }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

function localDateOffset(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function renderCars() {
  const track = $('#availableTrack');
  if (!state.cars.length) {
    track.innerHTML = '<div class="empty-cars">No cars found for these filters. Try another city or car type.</div>';
    return;
  }

  track.innerHTML = state.cars.map((car) => {
    const saved = state.favorites.has(car.id);
    return `
      <article class="car-card" data-car="${escapeHTML(car.id)}" tabindex="0" role="button" aria-label="View ${escapeHTML(car.name)} details">
        <div class="car-card-top">
          <strong class="car-card-title">${escapeHTML(car.brand)}<br>${escapeHTML(car.model)}</strong>
          <span class="car-card-rating">★ ${car.rating.toFixed(1)} ${saved ? '♥' : ''}</span>
        </div>
        <img src="${escapeHTML(car.cardImage || car.image)}" alt="${escapeHTML(car.name)}" loading="lazy">
        <div class="car-card-bottom">${money(car.price)}</div>
      </article>`;
  }).join('');
}

function renderOffers() {
  const container = $('#offerList');
  if (!state.offers.length) {
    container.innerHTML = '<div class="empty-cars">No weekly offers at the moment.</div>';
    return;
  }
  container.innerHTML = state.offers.map((offer) => `
    <article class="offer-card" data-offer-car="${escapeHTML(offer.carId)}" tabindex="0" role="button" aria-label="View ${escapeHTML(offer.label)} offer">
      <img src="${escapeHTML(offer.image)}" alt="${escapeHTML(offer.label)}" loading="lazy">
      <div class="offer-copy"><strong>${escapeHTML(offer.label)}</strong><span>${money(offer.price)}</span><small>${escapeHTML(offer.discount)}</small></div>
    </article>`
  ).join('');
}

function renderDetails() {
  const car = state.selectedCar;
  if (!car) return;
  $('#detailImage').src = car.image;
  $('#detailImage').alt = car.name;
  $('#detailName').textContent = car.name;
  $('#detailPrice').textContent = money(car.price);
  $('#detailRange').textContent = car.range;
  $('#detailSeats').textContent = car.seats + ' Seats';
  $('#detailBattery').textContent = car.battery;
  $('#detailTransmission').textContent = car.transmission;
  $('#detailFuel').textContent = car.fuel;
  $('#detailRating').textContent = '★ ' + car.rating.toFixed(1) + ' · ' + car.reviews + ' reviews';
  $('#detailDescription').textContent = car.description;
  $('#favoriteDetail').classList.toggle('saved', state.favorites.has(car.id));
  $('#favoriteDetail').textContent = state.favorites.has(car.id) ? '♥' : '☆';
  $('#favoriteDetail').setAttribute('aria-label', state.favorites.has(car.id) ? 'Remove from favourites' : 'Add to favourites');
  $('#modalCarImage').src = car.cardImage || car.image;
  $('#modalCarName').textContent = car.name;
  $('#modalCarPrice').textContent = money(car.price) + ' · ' + state.city;
  $('#bookingCity').textContent = 'Pickup city: ' + state.city;
  renderCars();
}

function renderCity() {
  $('#currentCity').textContent = state.city;
  $('.header-city').innerHTML = '<i></i> ' + escapeHTML(state.city);
}

function renderFavoritesList() {
  const favoriteCars = [...state.favorites].map((id) => state.allCars.find((car) => car.id === id)).filter(Boolean);
  const container = $('#listContent');
  $('#listTitle').textContent = 'Favourite cars';
  if (!favoriteCars.length) {
    container.innerHTML = '<div class="list-empty">Your favourites list is empty.<br>Tap a star on a car to save it here.</div>';
    return;
  }
  container.innerHTML = favoriteCars.map((car) => `
    <div class="list-row"><img src="${escapeHTML(car.cardImage || car.image)}" alt=""><div><strong>${escapeHTML(car.name)}</strong><span>${money(car.price)} · ${escapeHTML(car.city)}</span></div><button data-list-car="${escapeHTML(car.id)}">Details</button></div>
  `).join('');
}

function renderBookingsList() {
  $('#listTitle').textContent = 'My bookings';
  const container = $('#listContent');
  if (!state.bookings.length) {
    container.innerHTML = '<div class="list-empty">No booking requests yet.<br>Choose a car and request your first drive.</div>';
    return;
  }
  container.innerHTML = state.bookings.map((booking) => `
    <div class="list-row"><div class="booking-list-icon">🚘</div><div><strong>${escapeHTML(booking.carName)}</strong><span>${escapeHTML(booking.pickupDate)} → ${escapeHTML(booking.returnDate)} · ${escapeHTML(booking.status)}</span></div><span class="booking-ref">${escapeHTML(booking.id)}</span></div>
  `).join('');
}

async function loadCars() {
  const query = new URLSearchParams({
    city: state.city,
    search: state.search,
    driver: String(state.withDriver),
    type: state.type
  });
  try {
    const data = await api('/api/cars?' + query.toString());
    state.cars = data.cars;
    renderCars();

    if (!state.selectedCar || !state.cars.some((car) => car.id === state.selectedCar.id)) {
      const defaultCar = state.cars[0] || state.allCars.find((car) => car.city === state.city) || state.allCars[0];
      if (defaultCar) {
        state.selectedCar = defaultCar;
        renderDetails();
      }
    }
  } catch (error) {
    $('#availableTrack').innerHTML = '<div class="empty-cars">Could not load cars. Please refresh.</div>';
    notify(error.message);
  }
}

function selectCar(id) {
  const car = state.allCars.find((item) => item.id === id);
  if (!car) return;
  state.selectedCar = car;
  if (car.city !== state.city) {
    state.city = car.city;
    state.cityIndex = Math.max(0, state.cities.indexOf(car.city));
    renderCity();
    loadCars();
  }
  renderDetails();
  if (window.matchMedia('(max-width: 720px)').matches) {
    $('#car-details').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

async function toggleFavorite() {
  const car = state.selectedCar;
  if (!car) return;
  const wasSaved = state.favorites.has(car.id);
  if (wasSaved) state.favorites.delete(car.id);
  else state.favorites.add(car.id);
  localStorage.setItem('neodrive-favorites', JSON.stringify([...state.favorites]));
  renderDetails();

  try {
    await api('/api/favorites/' + encodeURIComponent(car.id), {
      method: 'POST',
      body: JSON.stringify({ saved: !wasSaved })
    });
  } catch (error) {
    notify(error.message);
  }
  notify(wasSaved ? 'Removed from favourites.' : 'Added to your favourites.');
}

function updateType(type) {
  state.type = type;
  document.querySelectorAll('.type-chip').forEach((button) => button.classList.toggle('active', button.dataset.type === type));
  loadCars();
}

function cycleCity(direction) {
  state.cityIndex = (state.cityIndex + direction + state.cities.length) % state.cities.length;
  state.city = state.cities[state.cityIndex];
  renderCity();
  loadCars();
  notify('Showing cars in ' + state.city);
}

function openBooking() {
  if (!state.selectedCar) {
    notify('Choose a car first.');
    return;
  }
  const form = $('#bookingForm');
  form.reset();
  const pickup = form.elements.pickupDate;
  const returning = form.elements.returnDate;
  pickup.min = localDateOffset(0);
  pickup.value = localDateOffset(1);
  returning.min = localDateOffset(1);
  returning.value = localDateOffset(4);
  $('#bookingMessage').textContent = '';
  $('#bookingDriver').checked = state.withDriver;
  $('#modalCarPrice').textContent = money(state.selectedCar.price) + ' · ' + state.city;
  openModal('bookingModal');
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  const input = modal.querySelector('input:not([type="checkbox"])');
  if (input) setTimeout(() => input.focus(), 70);
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = true;
}

async function submitBooking(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  const payload = {
    carId: state.selectedCar.id,
    name: data.get('name'),
    email: data.get('email'),
    pickupDate: data.get('pickupDate'),
    returnDate: data.get('returnDate'),
    city: state.city,
    withDriver: data.get('withDriver') === 'on'
  };

  button.disabled = true;
  button.textContent = 'Sending request...';
  $('#bookingMessage').textContent = '';
  try {
    const result = await api('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    state.bookings.unshift(result.booking);
    $('#bookingMessage').textContent = result.message + ' Ref: ' + result.booking.id;
    notify('Booking request received!');
    setTimeout(() => closeModal('bookingModal'), 2300);
  } catch (error) {
    $('#bookingMessage').textContent = error.message;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Send Booking Request <span>↗</span>';
  }
}

function bindEvents() {
  $('#getStarted').addEventListener('click', () => {
    $('#available-cars').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (window.matchMedia('(max-width: 720px)').matches) $('.phone-dashboard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('#continueEmail').addEventListener('click', () => openModal('emailModal'));
  $('#emailForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    $('#emailMessage').textContent = 'Welcome! Email sign-in is a UI demo for ' + email + '.';
    notify('Email sign-in preview only.');
  });

  $('#previousCity').addEventListener('click', () => cycleCity(-1));
  $('#nextCity').addEventListener('click', () => cycleCity(1));
  $('#citySelect').addEventListener('click', () => cycleCity(1));

  $('#driverToggle').addEventListener('change', (event) => {
    state.withDriver = event.target.checked;
    loadCars();
    notify(state.withDriver ? 'Cars with a driver are shown.' : 'Showing all available cars.');
  });

  $('#carSearch').addEventListener('submit', (event) => event.preventDefault());
  $('#searchInput').addEventListener('input', (event) => {
    state.search = event.target.value;
    loadCars();
  });
  $('#clearSearch').addEventListener('click', () => {
    $('#searchInput').value = '';
    state.search = '';
    loadCars();
  });

  $('#carTypeTabs').addEventListener('click', (event) => {
    const button = event.target.closest('[data-type]');
    if (button) updateType(button.dataset.type);
  });
  $('#viewAllCars').addEventListener('click', () => {
    state.search = '';
    $('#searchInput').value = '';
    updateType('All');
  });

  $('#availableTrack').addEventListener('click', (event) => {
    const card = event.target.closest('[data-car]');
    if (card) selectCar(card.dataset.car);
  });
  $('#availableTrack').addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-car]')) {
      event.preventDefault();
      selectCar(event.target.dataset.car);
    }
  });

  $('#offerList').addEventListener('click', (event) => {
    const offer = event.target.closest('[data-offer-car]');
    if (offer) selectCar(offer.dataset.offerCar);
  });
  $('#offerList').addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-offer-car]')) selectCar(event.target.dataset.offerCar);
  });
  $('#viewOffers').addEventListener('click', () => {
    $('#weekly-offers').scrollIntoView({ behavior: 'smooth', block: 'center' });
    notify('Showing weekly offers.');
  });

  $('#favoriteDetail').addEventListener('click', toggleFavorite);
  $('#readMore').addEventListener('click', () => {
    const box = $('.overview-box');
    const expanded = box.classList.toggle('expanded');
    $('#readMore').textContent = expanded ? 'Read Less' : 'Read More';
  });
  $('#bookNow').addEventListener('click', openBooking);
  $('#bookingForm').addEventListener('submit', submitBooking);

  $('#backToCars').addEventListener('click', () => $('.phone-dashboard').scrollIntoView({ behavior: 'smooth', block: 'center' }));
  $('#nextCar').addEventListener('click', () => {
    const list = state.cars.length ? state.cars : state.allCars;
    if (!list.length) return;
    const index = list.findIndex((car) => car.id === state.selectedCar?.id);
    selectCar(list[(index + 1) % list.length].id);
  });

  $('#headerFavorites').addEventListener('click', () => {
    renderFavoritesList();
    openModal('listModal');
  });
  $('#headerBookings').addEventListener('click', () => {
    renderBookingsList();
    openModal('listModal');
  });
  $('#listContent').addEventListener('click', (event) => {
    const button = event.target.closest('[data-list-car]');
    if (button) {
      closeModal('listModal');
      selectCar(button.dataset.listCar);
    }
  });

  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => closeModal(button.dataset.close)));
  document.querySelectorAll('.modal-backdrop').forEach((modal) => {
    modal.addEventListener('click', (event) => { if (event.target === modal) modal.hidden = true; });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop').forEach((modal) => { modal.hidden = true; });
  });

  document.querySelectorAll('[data-nav]').forEach((button) => {
    button.addEventListener('click', () => {
      const nav = button.dataset.nav;
      document.querySelectorAll('[data-nav]').forEach((item) => item.classList.toggle('active', item.dataset.nav === nav));
      if (nav === 'favorites') {
        renderFavoritesList();
        openModal('listModal');
      } else if (nav === 'search') {
        $('#searchInput').focus();
        if (window.matchMedia('(max-width: 720px)').matches) $('.phone-dashboard').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (nav === 'bookings') {
        renderBookingsList();
        openModal('listModal');
      } else if (nav === 'profile') {
        notify('Welcome to NeoDrive. Profile sign-in is a demo.');
      } else {
        $('.phone-dashboard').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

async function initialize() {
  bindEvents();
  try {
    const [carData, offerData, cityData, favoriteData] = await Promise.all([
      api('/api/cars?city=All'),
      api('/api/offers'),
      api('/api/cities'),
      api('/api/favorites')
    ]);
    state.allCars = carData.cars;
    state.offers = offerData.offers;
    state.cities = cityData.cities;
    state.favorites = new Set([...state.favorites, ...favoriteData.favorites]);
    state.selectedCar = state.allCars.find((car) => car.id === 'peugeot-e208') || state.allCars[0];
    renderCity();
    renderOffers();
    renderDetails();
    await loadCars();
  } catch (error) {
    $('#availableTrack').innerHTML = '<div class="empty-cars">NeoDrive could not load the car list. Refresh to try again.</div>';
    notify(error.message);
  }
}

document.addEventListener('DOMContentLoaded', initialize);
