const CITY_PRICES = {
  Ahmedabad: 30, Surat: 40, Vadodara: 35, Rajkot: 50, Bhavnagar: 55,
  Gandhinagar: 35, Jamnagar: 60, Junagadh: 65, Anand: 45, Nadiad: 45,
  Bharuch: 50, Navsari: 55, Vapi: 60, Mumbai: 70, Pune: 75, Nashik: 80,
  Bengaluru: 120, Chennai: 130, Hyderabad: 110, Kolkata: 145, Delhi: 100,
  Jaipur: 95, Lucknow: 105, Indore: 90, Bhopal: 95, Kochi: 140,
  Chandigarh: 110, Nagpur: 85, Patna: 125, Ranchi: 115
};

function getCityRate(city) {
  if (!city) return 0;
  return CITY_PRICES[String(city).trim()] ?? 60;
}

function calculateCityCharge(originCity, destinationCity, weightKg, serviceType) {
  const base = 50 + 20 * weightKg;
  const normalizedOrigin = String(originCity || '').trim().toLowerCase();
  const normalizedDestination = String(destinationCity || '').trim().toLowerCase();
  const routeSurcharge = normalizedOrigin === normalizedDestination
    ? 0
    : getCityRate(originCity) + getCityRate(destinationCity);
  const total = base + routeSurcharge;
  return Math.round(serviceType === 'express' ? total * 1.5 : total);
}

module.exports = { CITY_PRICES, getCityRate, calculateCityCharge };
