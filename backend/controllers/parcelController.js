const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const parcelEvents = require('../events/parcelEvents');
const { calculateCityCharge } = require('../utils/cityPricing');

function calculateCharge(weight, serviceType, originCity, destinationCity) {
  if (originCity && destinationCity) return calculateCityCharge(originCity,destinationCity,weight,serviceType);
  const base=50+20*weight;
  return Math.round(serviceType==='express'?base*1.5:base);
}

exports.bookParcel = async (req,res,next) => {
  try {
    const { originHubId,destinationCity,weightKg,serviceType }=req.body;
    const hub=await Hub.findById(originHubId);
    if (!hub) return res.status(400).json({success:false,message:'Invalid origin hub'});
    if (!hub.isOperational) return res.status(400).json({success:false,message:'Origin hub is not operational'});
    if (hub.city.trim().toLowerCase()===String(destinationCity).trim().toLowerCase()) return res.status(400).json({success:false,message:'Destination city must be different from the collection city'});
    const trackingId='SP'+Date.now().toString(36).toUpperCase()+Math.random().toString(36).slice(2,7).toUpperCase();
    const parcel=await Parcel.create({ trackingId,customerId:req.user.id,originHubId,destinationCity,weightKg,serviceType,charge:calculateCharge(weightKg,serviceType,hub.city,destinationCity),status:'booked' });
    const customer=await Customer.findById(req.user.id).select('email');
    res.status(201).json({success:true,data:parcel});
    setImmediate(() => {
      parcelEvents.emit('parcel-booked',{trackingId,destinationCity,customerEmail:customer?.email||''});
    });
  } catch(error){next(error)}
};

exports.myParcels = async (req,res,next) => {
  try {
    const parcels=await Parcel.find({customerId:req.user.id}).populate('originHubId','name city').sort({createdAt:-1});
    res.json({success:true,data:parcels});
  } catch(error){next(error)}
};

exports.cancelParcel = async (req,res,next) => {
  try {
    const parcel=await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({success:false,message:'Parcel not found'});
    if (parcel.customerId.toString()!==req.user.id) return res.status(403).json({success:false,message:'You can only cancel your own parcel'});
    if (parcel.status!=='booked') return res.status(400).json({success:false,message:'Only booked parcels can be cancelled'});
    parcel.status='cancelled'; await parcel.save();
    res.json({success:true,data:parcel});
  } catch(error){next(error)}
};

exports.updateStatus = async (req,res,next) => {
  try {
    const parcel=await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({success:false,message:'Parcel not found'});
    const flow=['booked','in-transit','out-for-delivery','delivered'];
    const index=flow.indexOf(parcel.status);
    if (index<0) return res.status(400).json({success:false,message:'Cancelled parcels cannot move through the delivery flow'});
    if (index===flow.length-1) return res.status(400).json({success:false,message:'Parcel is already delivered'});
    parcel.status=flow[index+1]; await parcel.save();
    res.json({success:true,data:parcel});
  } catch(error){next(error)}
};

exports.allParcels = async (req,res,next) => {
  try {
    const parcels=await Parcel.find().populate('customerId','name email phone').populate('originHubId','name city').sort({createdAt:-1});
    res.json({success:true,data:parcels});
  } catch(error){next(error)}
};
