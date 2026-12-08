import {Link,NavLink} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
export default function Navbar(){
 const {customer,role,logout}=useAuth();
 return <header className="navbar"><Link className="brand" to="/my-parcels"><span>SP</span> SwiftParcel</Link><nav>{tokenLink(role)}<NavLink to="/book">Book Parcel</NavLink><NavLink to="/my-parcels">My Parcels</NavLink>{role==='agent'&&<NavLink to="/agent">Agent Panel</NavLink>}</nav><div className="nav-user"><div><strong>{customer?.name||'User'}</strong><small>{role}</small></div><button onClick={logout}>Logout</button></div></header>
}
function tokenLink(){return null}
