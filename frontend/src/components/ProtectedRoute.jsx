import {Navigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
export default function ProtectedRoute({children,role}){
 const {token,role:userRole}=useAuth();
 if(!token)return <Navigate to="/" replace/>;
 if(role&&userRole!==role&&!(role==='owner'&&['owner','admin'].includes(userRole)))return <Navigate to="/my-parcels" replace/>;
 return children;
}
