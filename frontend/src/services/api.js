const API_URL=import.meta.env.VITE_API_URL||'http://localhost:5000';
export async function api(path,options={}){
 const token=localStorage.getItem('swiftparcel_token');
 const headers={'Content-Type':'application/json',...(options.headers||{})};
 if(token) headers.Authorization=`Bearer ${token}`;
 const response=await fetch(`${API_URL}${path}`,{...options,headers});
 const data=await response.json().catch(()=>({success:false,message:'Invalid server response'}));
 if(!response.ok){const error=new Error(data.message||'Request failed');error.status=response.status;throw error}
 return data;
}
