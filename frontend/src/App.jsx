import {lazy,Suspense} from 'react';
import {Routes,Route} from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import BookParcelPage from './pages/BookParcelPage';
import MyParcelsPage from './pages/MyParcelsPage';
import ProtectedRoute from './components/ProtectedRoute';
const AgentPanel=lazy(()=>import('./pages/AgentPanel'));
const OwnerPanel=lazy(()=>import('./pages/OwnerPanel'));
export default function App(){return <Routes><Route path="/" element={<LoginPage/>}/><Route path="/book" element={<ProtectedRoute><BookParcelPage/></ProtectedRoute>}/><Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage/></ProtectedRoute>}/><Route path="/agent" element={<ProtectedRoute role="agent"><Suspense fallback={<div className="lazy-fallback">Loading agent tools...</div>}><AgentPanel/></Suspense></ProtectedRoute>}/><Route path="/owner" element={<ProtectedRoute role="owner"><Suspense fallback={<div className="lazy-fallback">Loading owner dashboard...</div>}><OwnerPanel/></Suspense></ProtectedRoute>}/></Routes>}
