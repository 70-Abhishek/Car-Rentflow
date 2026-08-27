const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Classifier logic (simple scoring approach)
function clamp01(x) {
  if (isNaN(x) || x === null || x === undefined) return 0;
  return Math.max(0, Math.min(1, x));
}
function normalize(value, max) {
  if (!max || max <= 0) return 0;
  return clamp01(value / max);
}

function suggestCarType(features = {}) {
  const gc = Number(features.ground_clearance_cm ?? 15.0);
  const seats = Number(features.seating_capacity ?? 5);
  const cargo = Number(features.cargo_volume_l ?? 450.0);
  const hp = Number(features.horsepower ?? 150.0);
  const z60 = Number(features.zero_to_60_s ?? 9.0);
  const lux = Number(features.luxury_features_count ?? 0);
  const sport_susp = Boolean(features.has_sport_suspension);
  const price = Number(features.price_usd ?? 30000.0);
  const two_door = Boolean(features.is_two_door);

  const w = {
    suv_gc: 0.35,
    suv_seats: 0.25,
    suv_cargo: 0.25,
    suv_price: 0.15,

    sedan_comfort: 0.5,
    sedan_efficiency: 0.3,
    sedan_price: 0.2,

    lux_features: 0.6,
    lux_price: 0.4,

    sport_power: 0.6,
    sport_time: 0.2,
    sport_susp: 0.15,
    sport_two_door: 0.05
  };

  const suv_score = (
    w.suv_gc * normalize(gc, 25.0) +
    w.suv_seats * normalize(Math.max(seats - 4, 0), 4.0) +
    w.suv_cargo * normalize(cargo, 1000.0) +
    w.suv_price * normalize(price, 80000.0)
  );

  const sedan_score = (
    w.sedan_comfort * (1.0 - normalize(gc, 25.0)) +
    w.sedan_efficiency * (1.0 - normalize(hp, 400.0)) +
    w.sedan_price * (1.0 - normalize(price, 80000.0))
  );

  const luxury_score = (
    w.lux_features * normalize(lux, 10.0) +
    w.lux_price * normalize(price, 150000.0)
  );

  const sport_score = (
    w.sport_power * normalize(hp, 700.0) +
    w.sport_time * (1.0 - normalize(z60, 10.0)) +
    w.sport_susp * (sport_susp ? 1.0 : 0.0) +
    w.sport_two_door * (two_door ? 1.0 : 0.0)
  );

  const scores = {
    SUV: Number(suv_score.toFixed(4)),
    Sedan: Number(sedan_score.toFixed(4)),
    Luxury: Number(luxury_score.toFixed(4)),
    Sport: Number(sport_score.toFixed(4))
  };

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const primary = sorted[0][0];
  const primaryVal = sorted[0][1];
  const secondVal = sorted[1][1];

  let primaryLabel = primary;
  if (primaryVal - secondVal < 0.12) {
    primaryLabel = `${sorted[0][0]} / ${sorted[1][0]}`;
  }

  return { primary: primaryLabel, scores };
}

// GET /api/suggestions
// If no query params: returns usage info
// If query params present: treat them as features and return suggestion
router.get('/', (req, res) => {
  try {
    const q = req.query || {};
    if (Object.keys(q).length === 0) {
      return res.json({
        message: 'POST JSON to this endpoint to get a suggestion. Example keys: ground_clearance_cm, seating_capacity, cargo_volume_l, horsepower, zero_to_60_s, luxury_features_count, has_sport_suspension, price_usd, is_two_door'
      });
    }

    const features = {
      ground_clearance_cm: q.ground_clearance_cm ?? q.groundClearanceCm ?? q.gc,
      seating_capacity: q.seating_capacity ?? q.seatingCapacity ?? q.seats,
      cargo_volume_l: q.cargo_volume_l ?? q.cargoVolumeL ?? q.cargo,
      horsepower: q.horsepower ?? q.hp,
      zero_to_60_s: q.zero_to_60_s ?? q.zeroTo60 ?? q.zeroTo60_s,
      luxury_features_count: q.luxury_features_count ?? q.luxuryFeaturesCount ?? q.lux,
      has_sport_suspension: q.has_sport_suspension ?? q.hasSportSuspension,
      price_usd: q.price_usd ?? q.priceUsd ?? q.price,
      is_two_door: q.is_two_door ?? q.isTwoDoor ?? q.twoDoor
    };

    const result = suggestCarType(features);
    res.json(result);
  } catch (err) {
    console.error('Suggestion GET error:', err);
    res.status(500).json({ message: err.message });
  }
});

// GET /api/suggestions/car/:id
// Reads car from DB and returns suggestion computed from stored features
router.get('/car/:id', async (req, res) => {
  try {
    const Car = mongoose.model('Car');
    const car = await Car.findById(req.params.id).lean();
    if (!car) return res.status(404).json({ message: 'Car not found' });

    const features = {
      ground_clearance_cm: car.groundClearanceCm ?? car.ground_clearance_cm,
      seating_capacity: car.seatingCapacity ?? car.seating_capacity,
      cargo_volume_l: car.cargoVolumeL ?? car.cargo_volume_l,
      horsepower: car.horsepower,
      zero_to_60_s: car.zeroTo60 ?? car.zero_to_60,
      luxury_features_count: car.luxuryFeaturesCount ?? car.luxury_features_count,
      has_sport_suspension: car.hasSportSuspension ?? car.has_sport_suspension,
      price_usd: car.priceUsd ?? car.price_usd,
      is_two_door: car.isTwoDoor ?? car.is_two_door
    };

    const result = suggestCarType(features);
    res.json({ carId: car._id, suggestion: result });
  } catch (err) {
    console.error('Suggestion by car id error:', err);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/suggestions
// Accepts features in request body and returns { primary, scores }
router.post('/', (req, res) => {
  try {
    const features = req.body || {};
    const result = suggestCarType(features);
    res.json(result);
  } catch (err) {
    console.error('Suggestion error:', err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
