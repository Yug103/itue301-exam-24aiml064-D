import {useEffect,useState} from 'react';
import Navbar from '../components/Navbar';
import {api} from '../services/api';
export default function BookParcelPage(){
 const [hubs,setHubs]=useState([]);const [cities,setCities]=useState([]);const [form,setForm]=useState({originHubId:'',destinationCity:'',weightKg:1,serviceType:'standard'});const [message,setMessage]=useState('');const [error,setError]=useState('');const [loading,setLoading]=useState(false);
 useEffect(()=>{Promise.all([api('/api/v1/hubs'),api('/api/v1/hubs/cities')]).then(([hubData,cityData])=>{setHubs(hubData.data);setCities(cityData.data)}).catch(e=>setError(e.message))},[]);
 const weight=Number(form.weightKg)||0;const base=50+20*weight;
 const selectedHub=hubs.find(h=>h._id===form.originHubId);
 const selectedDestination=cities.find(c=>c.city===form.destinationCity);
 const originRate=selectedHub?cities.find(c=>c.city===selectedHub.city)?.rate||60:0;
 const routeSurcharge=selectedHub&&selectedDestination&&selectedHub.city!==selectedDestination.city?originRate+selectedDestination.rate:0;
 const charge=Math.round(form.serviceType==='express'?(base+routeSurcharge)*1.5:base+routeSurcharge);
 const submit=async(e)=>{
 e.preventDefault();
 setError(''); setMessage(''); setLoading(true);
 try {
  const d=await api('/api/v1/parcels',{method:'POST',body:JSON.stringify({...form,weightKg:weight})});
  setMessage(`Booked successfully. Tracking ID: ${d.data.trackingId}`);
 } catch(e) { setError(e.message); }
 finally { setLoading(false); }
};
 return <><Navbar/><main className="dashboard"><div className="page-title"><div><span>SHIPMENT</span><h1>Book a parcel</h1></div></div><section className="booking-layout"><form className="panel form-panel" onSubmit={submit}><h2>Parcel details</h2>{error&&<div className="error">{error}</div>}<label>Collection city / origin hub<select required value={form.originHubId} onChange={e=>setForm({...form,originHubId:e.target.value})}><option value="">Select collection city</option>{hubs.map(h=><option disabled={!h.isOperational} key={h._id} value={h._id}>{h.city} — {h.name}{!h.isOperational?' (Unavailable)':''}</option>)}</select></label><label>Receiving city<select required value={form.destinationCity} onChange={e=>setForm({...form,destinationCity:e.target.value})}><option value="">Select receiving city</option>{cities.map(c=><option disabled={selectedHub?.city===c.city} key={c.city} value={c.city}>{c.city}{selectedHub?.city===c.city?' (Same as collection)':''}</option>)}</select></label><label>Weight (kg)<input type="number" min="0.1" max="30" step="0.1" required value={form.weightKg} onChange={e=>setForm({...form,weightKg:e.target.value})}/></label><label>Service type<select value={form.serviceType} onChange={e=>setForm({...form,serviceType:e.target.value})}><option value="standard">Standard</option><option value="express">Express</option></select></label><button className="primary" disabled={loading}>{loading?'Booking...':'Confirm booking'}</button>{message&&<div className="success">{message}</div>}</form><aside className="charge-card"><small>ESTIMATED CHARGE</small><h2>₹{charge}</h2><p>{form.serviceType==='express'?'Includes 1.5× express multiplier':'Standard delivery pricing'}</p><div><span>Base</span><strong>₹50</strong></div><div><span>Weight × ₹20</span><strong>₹{20*weight}</strong></div><div><span>City route charge</span><strong>₹{routeSurcharge}</strong></div></aside></section></main></>
}
