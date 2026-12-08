import {useEffect,useMemo,useState} from 'react';
import Navbar from '../components/Navbar';
import {api} from '../services/api';

export default function OwnerPanel(){
 const [parcels,setParcels]=useState([]);const [hubs,setHubs]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('');
 useEffect(()=>{Promise.all([api('/api/v1/parcels/all'),api('/api/v1/hubs')]).then(([parcelData,hubData])=>{setParcels(parcelData.data);setHubs(hubData.data)}).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[]);
 const summary=useMemo(()=>({
  total:parcels.length,
  booked:parcels.filter(p=>p.status==='booked').length,
  transit:parcels.filter(p=>p.status==='in-transit'||p.status==='out-for-delivery').length,
  delivered:parcels.filter(p=>p.status==='delivered').length,
  revenue:parcels.filter(p=>p.status!=='cancelled').reduce((sum,p)=>sum+(p.charge||0),0),
  customers:new Set(parcels.map(p=>p.customerId?._id).filter(Boolean)).size
 }),[parcels]);
 return <><Navbar/><main className="dashboard"><div className="page-title"><div><span>OWNER CONTROL</span><h1>Operations Overview</h1></div></div>{loading&&<div className="loading">Loading monitoring dashboard...</div>} {error&&<div className="error">{error}</div>} {!loading&&!error&&<><section className="owner-stats"><article><small>TOTAL PARCELS</small><strong>{summary.total}</strong></article><article><small>BOOKED</small><strong>{summary.booked}</strong></article><article><small>IN MOVEMENT</small><strong>{summary.transit}</strong></article><article><small>DELIVERED</small><strong>{summary.delivered}</strong></article><article><small>REVENUE</small><strong>₹{summary.revenue}</strong></article><article><small>CUSTOMERS</small><strong>{summary.customers}</strong></article></section><section className="owner-grid"><article className="panel"><div className="section-heading"><h2>Live parcel monitoring</h2><span>{parcels.length} records</span></div><div className="owner-table-wrap"><table className="owner-table"><thead><tr><th>Tracking</th><th>Customer</th><th>Destination</th><th>Hub</th><th>Status</th><th>Charge</th></tr></thead><tbody>{parcels.map(p=><tr key={p._id}><td><strong>{p.trackingId}</strong></td><td>{p.customerId?.name||'Unknown'}</td><td>{p.destinationCity}</td><td>{p.originHubId?.city||'—'}</td><td><span className={`status ${p.status==='delivered'?'green':p.status==='cancelled'?'grey':p.status==='in-transit'||p.status==='out-for-delivery'?'orange':'blue'}`}>{p.status}</span></td><td>₹{p.charge}</td></tr>)}</tbody></table>{parcels.length===0&&<div className="empty">No parcel activity yet.</div>}</div></article><article className="panel"><h2>Hub availability</h2>{hubs.map(h=><div className="hub-row" key={h._id}><div><strong>{h.name}</strong><small>{h.city} • {h.pincode}</small></div><span className={h.isOperational?'hub-online':'hub-offline'}>{h.isOperational?'Operational':'Unavailable'}</span></div>)}</article></section></>}</main></>
}
