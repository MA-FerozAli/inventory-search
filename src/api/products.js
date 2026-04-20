import axios from 'axios' ;
const BASE='http://127.0.0.1:8000/api';
export const getProducts=( search='',category='') =>{
     return axios.get(`${BASE}/products/`,{params: {search,category}}
        
     );
};