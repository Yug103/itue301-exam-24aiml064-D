require('dotenv').config();
const express=require('express');
const cors=require('cors');
const connectDB=require('./config/db');
const requestLogger=require('./middleware/requestLogger');
const errorHandler=require('./middleware/errorHandler');
const registerNotificationListener=require('./listeners/notificationListener');

const app=express();
app.use(requestLogger);
app.use(cors());
app.use(express.json());
app.use('/api/v1/auth',require('./routes/authRoutes'));
app.use('/api/v1/hubs',require('./routes/hubRoutes'));
app.use('/api/v1/parcels',require('./routes/parcelRoutes'));
app.use((req,res)=>res.status(404).json({success:false,message:'Route not found'}));
app.use(errorHandler);

(async()=>{
 try{
  await connectDB(process.env.MONGO_URI||'mongodb://localhost:27017/swiftparcel');
  registerNotificationListener();
  const port=process.env.PORT||5000;
  app.listen(port,()=>console.log(`SwiftParcel API running on http://localhost:${port}`));
 }catch(error){console.error('Server startup failed:',error.message);process.exit(1)}
})();
