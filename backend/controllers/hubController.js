const NodeCache = require('node-cache');
const Hub = require('../models/Hub');
const { CITY_PRICES } = require('../utils/cityPricing');
const cache = new NodeCache({ stdTTL:60, checkperiod:60 });

exports.getHubs = async (req, res, next) => {
  try {
    const key='hubs:all';
    const cached=cache.get(key);
    if (cached) { res.set('X-Cache','HIT'); return res.json({ success:true, data:cached }); }
    const hubs=await Hub.find().sort({ name:1 });
    cache.set(key,hubs);
    res.set('X-Cache','MISS'); res.json({ success:true, data:hubs });
  } catch (error) { next(error); }
};

exports.toggleHub = async (req, res, next) => {
  try {
    const hub=await Hub.findById(req.params.id);
    if (!hub) return res.status(404).json({ success:false, message:'Hub not found' });
    hub.isOperational=!hub.isOperational;
    await hub.save();
    cache.del('hubs:all');
    res.json({ success:true, data:hub });
  } catch (error) { next(error); }
};

exports.getCities = async (req, res) => {
  res.json({ success:true, data:Object.keys(CITY_PRICES).map(city=>({ city, rate:CITY_PRICES[city] })) });
};
