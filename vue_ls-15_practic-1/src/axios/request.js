import axios from "axios";
// import { useRouter } from 'vue-router'
import router from '../router/router.js'

const requestAxios = axios.create({
  baseURL: import.meta.env.VITE_VUE_APP_FB_BASEURL
})


// Add a response interceptor
requestAxios.interceptors.response.use(res => res, error => {
  console.log(error.response?.status);
  
  
  if (error.response?.status !== 401) {
    router.push('/auth?message=auth')
  }

  return Promise.reject(error)
});

export default requestAxios