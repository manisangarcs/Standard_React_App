import axios from "axios";

const axiosInstance = axios.create({
    baseUrl: 'url',
    headers: {
        Authorization: `Bearer`,
        'Content-Type': 'application/json'
    }
})

axiosInstance.interceptors.request.use((config)=>{
    console.log("config is ",config)
    config.headers["Authorization"] = `Bearer something`
    return config;
    },
    (error)=>{
        console.log("Error ",error)
    }
)

axiosInstance.interceptors.response.use((data)=> {
    console.log("data is ",data)
    return data
    },
    (error)=>{
        console.log("Error ",error)
    }
)
export default axiosInstance;