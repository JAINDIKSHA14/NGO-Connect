import api from "../Api/Api";
import {endpoint} from "../Api/endpoint";
 const authService={

    login:async(req) =>{
        const data=await api.post(endpoint.LOGIN,req);
        return data.data;
    },
    register:async(req) =>{
        const data=await api.post(endpoint.REGISTER,req);
        return data.data;
    }
};

export default authService;