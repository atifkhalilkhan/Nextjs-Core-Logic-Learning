
import axios from "axios";

const apiInstance = axios.create({
  baseURL: "https://fakestoreapi.com",
  
});

// export default apiInstance; You can add interceptors or default headers here if needed

export const get=(endpoint:string,id?:any)=>{
    return apiInstance.get(id ? `${endpoint}/${id}` : endpoint);
}



export const post=(endpoint:string,data:any)=>{
    return apiInstance.post(endpoint,data);
}            

export const put=(endpoint:string,id:any,data:any)=>{
    return apiInstance.put(`${endpoint}/${id}`,data);
}

export const del=(endpoint:string,id:any)=>{
    return apiInstance.delete(`${endpoint}/${id}`);
}

