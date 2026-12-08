import {useEffect,useState} from 'react';
import Navbar from '../components/Navbar';
import {api} from '../services/api';
export default function AgentPanel(){
 const [hubs,setHubs]=useState([]);const [trackingId,setTrackingId]=useState('');const [parcelId,setParcelId]=useState('');const [message,setMessage]=useState('');const [error,setError]=useState('');
 useEffect(()=>{api('/api/v1/hubs').then(d=>setHubs(d.data)).catch(e=>setError(e.message))},[]);
 const toggle=async(id)=>{try{const d=await api(`/api/v1/hubs/${id}`,{method:'PATCH'});setHubs(items=>items.map(h=>h._id===d.data._id?d.data:h));setMessage('Hub status updated')}catch(e){setError(e.message)}};
 const advance=async()=>{try{const d=await api(`/api/v1/parcels/${parcelId}/status`,{method:'PATCH'});setTrackingId(d.data.trackingId);setMessage(`Status advanced to ${d.data.status}`)}catch(e){setError(e.message)}};
 return <><Navbar/><main className="dashboard"><div className="page-title"><div><span>OPERATIONS</span><h1>Agent Panel</h1></div></div>{error&&<div className="error">{error}</div>}{message&&<div className="success">{message}</div>}<section className="agent-grid"><article className="panel"><h2>Hub operations</h2>{hubs.map(h=><div className="hub-row" key={h._id}><div><strong>{h.name}</strong><small>{h.city} • {h.pincode}</small></div><button onClick={()=>toggle(h._id)} className={h.isOperational?'outline':'primary'}>{h.isOperational?'Mark unavailable':'Mark operational'}</button></div>)}</article><article className="panel"><h2>Advance parcel status</h2><label>Parcel MongoDB ID<input value={parcelId} onChange={e=>setParcelId(e.target.value)} placeholder="ObjectId"/></label>{trackingId&&<p>Updated: <strong>{trackingId}</strong></p>}<button className="primary" onClick={advance}>Advance to next status</button></article></section></main></>
}
