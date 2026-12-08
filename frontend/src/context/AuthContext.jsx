import {createContext,useContext,useMemo,useState} from 'react';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [customer,setCustomer]=useState(()=>JSON.parse(localStorage.getItem('swiftparcel_customer')||'null'));
 const [token,setToken]=useState(()=>localStorage.getItem('swiftparcel_token'));
 const [role,setRole]=useState(()=>localStorage.getItem('swiftparcel_role')||'');
 const login=(payload)=>{setCustomer(payload.customer);setToken(payload.token);setRole(payload.role);localStorage.setItem('swiftparcel_customer',JSON.stringify(payload.customer));localStorage.setItem('swiftparcel_token',payload.token);localStorage.setItem('swiftparcel_role',payload.role)};
 const logout=()=>{setCustomer(null);setToken(null);setRole('');['swiftparcel_customer','swiftparcel_token','swiftparcel_role'].forEach(k=>localStorage.removeItem(k))};
 const value=useMemo(()=>({customer,token,role,login,logout}),[customer,token,role]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
