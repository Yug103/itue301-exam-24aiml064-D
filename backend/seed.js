require('dotenv').config();
const bcrypt=require('bcryptjs');
const mongoose=require('mongoose');
const connectDB=require('./config/db');
const Customer=require('./models/Customer');
const Hub=require('./models/Hub');

(async()=>{
 try{
  await connectDB(process.env.MONGO_URI);
  await Customer.deleteMany({role:{$in:['customer','agent','owner','admin']}});
  await Hub.deleteMany({});
  const customerPassword=await bcrypt.hash('Customer@123',10);
  const agentPassword=await bcrypt.hash('Agent@123',10);
  const ownerPassword=await bcrypt.hash('Owner@123',10);
  await Customer.create([
   {name:'Test Customer',email:'customer@swiftparcel.test',password:customerPassword,phone:'9876543210',role:'customer'},
   {name:'Test Agent',email:'agent@swiftparcel.test',password:agentPassword,phone:'9876543211',role:'agent'},
   {name:'SwiftParcel Owner',email:'owner@swiftparcel.test',password:ownerPassword,phone:'9876543212',role:'owner'}
  ]);
  await Hub.create([
   {name:'Ahmedabad Central Hub',city:'Ahmedabad',pincode:'380001',isOperational:true},
   {name:'Surat Logistics Hub',city:'Surat',pincode:'395001',isOperational:true},
   {name:'Vadodara West Hub',city:'Vadodara',pincode:'390001',isOperational:false}
  ]);
  console.log('Seed complete');
  console.log('Customer: customer@swiftparcel.test / Customer@123');
  console.log('Agent: agent@swiftparcel.test / Agent@123');
  console.log('Owner: owner@swiftparcel.test / Owner@123');
 } catch(e){console.error(e.message)} finally{await mongoose.disconnect();}
})();
