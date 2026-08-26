// const express = require('express');
// const router = express.Router();

// const Car = require('../models/Car');


// const CONFIG = {
//   normCeilings: {
//     groundClearanceCm: 25.0,
//     seatingBonus: 4.0,     // seats above 4
//     cargoVolumeL: 1000.0,
//     horsepowerSedan: 400.0,
//     priceSuv: 80000.0,
//     priceSedan: 80000.0,
//     luxuryFeatureCount: 10.0,
//     priceLuxury: 150000.0,
//     horsepowerSport: 700.0,
//     zeroTo60: 10.0
//   },
//   weights: {
//     suv_gc: 0.35,
//     suv_seats: 0.25,
//     suv_cargo: 0.25,
//     suv_price: 0.15,

//     sedan_comfort: 0.5,
//     sedan_efficiency: 0.3,
//     sedan_price: 0.2,

//     lux_features: 0.6,
//     lux_price: 0.4,

//     sport_power: 0.6,
//     sport_time: 0.2,
//     sport_susp: 0.15,
//     sport_two_door: 0.05
//   },
//   defaults: {
//     ground_clearance_cm: 15.0,
//     seating_capacity: 5,
//     cargo_volume_l: 450.0,
//     horsepower: 150.0,
//     zero_to_60_s: 9.0,
//     luxury_features_count: 0,
//     has_sport_suspension: false,
//     price_usd: 30000.0,
//     is_two_door: false
//   },
//   tieThreshold: 0.12 // gap below which we report "A / B" instead of a single winner
// };

// // ---- Helpers --------------------------------------------------------------
// function clamp01(x) {
//   if (isNaN(x) || x === null || x === undefined) return 0;
//   return Math.max(0, Math.min(1, x));
// }
// function normalize(value, max) {
//   if (!max || max <= 0) return 0;
//   return clamp01(value / max);
// }


// function parseFeatures(source = {}) {
//   const d = CONFIG.defaults;
//   const toNumber = (v, fallback) => {
//     const n = Number(v);
//     return Number.isFinite(n) ? n : fallback;
//   };
//   const toBool = (v, fallback) => {
//     if (v === undefined || v === null || v === '') return fallback;
//     if (typeof v === 'boolean') return v;
//     return v === 'true' || v === '1' || v === 1;
//   };

//   return {
//     ground_clearance_cm: toNumber(source.ground_clearance_cm ?? source.groundClearanceCm ?? source.gc, d.ground_clearance_cm),
//     seating_capacity: toNumber(source.seating_capacity ?? source.seatingCapacity ?? source.seats, d.seating_capacity),
//     cargo_volume_l: toNumber(source.cargo_volume_l ?? source.cargoVolumeL ?? source.cargo, d.cargo_volume_l),
//     horsepower: toNumber(source.horsepower ?? source.hp, d.horsepower),
//     zero_to_60_s: toNumber(source.zero_to_60_s ?? source.zeroTo60 ?? source.zeroTo60_s, d.zero_to_60_s),
//     luxury_features_count: toNumber(source.luxury_features_count ?? source.luxuryFeaturesCount ?? source.lux, d.luxury_features_count),
//     has_sport_suspension: toBool(source.has_sport_suspension ?? source.hasSportSuspension, d.has_sport_suspension),
//     price_usd: toNumber(source.price_usd ?? source.priceUsd ?? source.price, d.price_usd),
//     is_two_door: toBool(source.is_two_door ?? source.isTwoDoor ?? source.twoDoor, d.is_two_door)
//   };
// }

// // Pull the same fields out of a Mongo car document (different key casing).
// function featuresFromCarDoc(car) {
//   return parseFeatures({
//     ground_clearance_cm: car.groundClearanceCm ?? car.ground_clearance_cm,
//     seating_capacity: car.seatingCapacity ?? car.seating_capacity,
//     cargo_volume_l: car.cargoVolumeL ?? car.cargo_volume_l,
//     horsepower: car.horsepower,
//     zero_to_60_s: car.zeroTo60 ?? car.zero_to_60,
//     luxury_features_count: car.luxuryFeaturesCount ?? car.luxury_features_count,
//     has_sport_suspension: car.hasSportSuspension ?? car.has_sport_suspension,
//     price_usd: car.priceUsd ?? car.price_usd,
//     is_two_door: car.isTwoDoor ?? car.is_two_door
//   });
// }

// function suggestCarType(rawFeatures = {}) {
//   const { ground_clearance_cm: gc, seating_capacity: seats, cargo_volume_l: cargo,
//     horsepower: hp, zero_to_60_s: z60, luxury_features_count: lux,
//     has_sport_suspension: sport_susp, price_usd: price, is_two_door: two_door
//   } = parseFeatures(rawFeatures);

//   const w = CONFIG.weights;
//   const c = CONFIG.normCeilings;

//   const suv_score = (
//     w.suv_gc * normalize(gc, c.groundClearanceCm) +
//     w.suv_seats * normalize(Math.max(seats - 4, 0), c.seatingBonus) +
//     w.suv_cargo * normalize(cargo, c.cargoVolumeL) +
//     w.suv_price * normalize(price, c.priceSuv)
//   );

//   const sedan_score = (
//     w.sedan_comfort * (1.0 - normalize(gc, c.groundClearanceCm)) +
//     w.sedan_efficiency * (1.0 - normalize(hp, c.horsepowerSedan)) +
//     w.sedan_price * (1.0 - normalize(price, c.priceSedan))
//   );

//   const luxury_score = (
//     w.lux_features * normalize(lux, c.luxuryFeatureCount) +
//     w.lux_price * normalize(price, c.priceLuxury)
//   );

//   const sport_score = (
//     w.sport_power * normalize(hp, c.horsepowerSport) +
//     w.sport_time * (1.0 - normalize(z60, c.zeroTo60)) +
//     w.sport_susp * (sport_susp ? 1.0 : 0.0) +
//     w.sport_two_door * (two_door ? 1.0 : 0.0)
//   );

//   const scores = {
//     SUV: Number(suv_score.toFixed(4)),
//     Sedan: Number(sedan_score.toFixed(4)),
//     Luxury: Number(luxury_score.toFixed(4)),
//     Sport: Number(sport_score.toFixed(4))
//   };

//   const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
//   const [primary, primaryVal] = sorted[0];
//   const [, secondVal] = sorted[1];

//   const primaryLabel = (primaryVal - secondVal < CONFIG.tieThreshold)
//     ? `${sorted[0][0]} / ${sorted[1][0]}`
//     : primary;

//   return { primary: primaryLabel, scores };
// }

// // ---- Routes ---------------------------------------------------------------

// // GET /api/suggestions
// // If no query params: returns usage info
// // If query params present: treat them as features and return suggestion
// router.get('/', (req, res) => {
//   try {
//     const q = req.query || {};
//     if (Object.keys(q).length === 0) {
//       return res.json({
//         message: 'POST JSON to this endpoint to get a suggestion. Example keys: ground_clearance_cm, seating_capacity, cargo_volume_l, horsepower, zero_to_60_s, luxury_features_count, has_sport_suspension, price_usd, is_two_door'
//       });
//     }
//     res.json(suggestCarType(q));
//   } catch (err) {
//     console.error('Suggestion GET error:', err);
//     res.status(500).json({ message: err.message });
//   }
// });

// // GET /api/suggestions/car/:id
// // Reads car from DB and returns suggestion computed from stored features
// router.get('/car/:id', async (req, res) => {
//   try {
//     const car = await Car.findById(req.params.id).lean();
//     if (!car) return res.status(404).json({ message: 'Car not found' });

//     const result = suggestCarType(featuresFromCarDoc(car));
//     res.json({ carId: car._id, suggestion: result });
//   } catch (err) {
//     // Invalid ObjectId format lands here too — surface as 400, not 500
//     if (err.name === 'CastError') {
//       return res.status(400).json({ message: 'Invalid car id' });
//     }
//     console.error('Suggestion by car id error:', err);
//     res.status(500).json({ message: err.message });
//   }
// });

// // POST /api/suggestions
// // Accepts features in request body and returns { primary, scores }
// router.post('/', (req, res) => {
//   try {
//     const body = req.body;
//     if (!body || typeof body !== 'object' || Array.isArray(body)) {
//       return res.status(400).json({ message: 'Request body must be a JSON object of car features.' });
//     }
//     res.json(suggestCarType(body));
//   } catch (err) {
//     console.error('Suggestion error:', err);
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;