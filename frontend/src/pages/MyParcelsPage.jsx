import {useEffect,useMemo,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Navbar from '../components/Navbar';
import ParcelCard from '../components/ParcelCard';
import {api} from '../services/api';
import {useAuth} from '../context/AuthContext';
export default function MyParcelsPage(){
 const [parcels,setParcels]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('');const [filter,setFilter]=useState('All');const {logout}=useAuth();const navigate=useNavigate();
 useEffect(()=>{let active=true;(async()=>{try{const d=await api('/api/v1/parcels/my');if(active)setParcels(d.data)}catch(e){if(e.status===401){logout();navigate('/');return}if(active)setError('Unable to load your parcels. Please try again.')}finally{if(active)setLoading(false)}})();return()=>{active=false}},[]);
 const filtered=useMemo(()=>filter==='All'?parcels:parcels.filter(p=>p.status===filter),[parcels,filter]);
 const cancel=async(trackingId)=>{const parcel=parcels.find(p=>p.trackingId===trackingId);if(!parcel)return;try{const d=await api(`/api/v1/parcels/${parcel._id}/cancel`,{method:'PATCH'});setParcels(items=>items.map(p=>p._id===d.data._id?d.data:p))}catch(e){setError(e.message)}};
 return <><Navbar/><main className="dashboard"><div className="page-title"><div><span>YOUR SHIPMENTS</span><h1>My Parcels</h1></div><label>Status<select value={filter} onChange={e=>setFilter(e.target.value)}>{['All','booked','in-transit','out-for-delivery','delivered','cancelled'].map(s=><option key={s}>{s}</option>)}</select></label></div>{loading&&<div className="loading">Loading your parcels...</div>} {error&&<div className="error">{error}</div>}{!loading&&!error&&filtered.length===0&&<div className="empty">No parcels match this filter.</div>}<section className="parcel-list">{filtered.map(p=><ParcelCard key={p._id} trackingId={p.trackingId} destinationCity={p.destinationCity} weightKg={p.weightKg} serviceType={p.serviceType} status={p.status} charge={p.charge} onCancel={cancel}/>)}</section></main></>
}
