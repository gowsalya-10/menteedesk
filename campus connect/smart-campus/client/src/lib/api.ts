import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:4000' });

let accessToken: string | null = null;
export function setAccessToken(token: string | null){ accessToken = token }

API.interceptors.request.use(cfg => {
  if (accessToken) cfg.headers = { ...(cfg.headers||{}), Authorization: `Bearer ${accessToken}` };
  return cfg;
});

API.interceptors.response.use(r=>r, async err => {
  const original = err.config;
  if (err.response && err.response.status === 401 && !original._retry){
    original._retry = true;
    try{
      const res = await axios.post('http://localhost:4000/api/auth/refresh-token', {}, { withCredentials: true });
      accessToken = res.data.accessToken;
      original.headers['Authorization'] = `Bearer ${accessToken}`;
      return axios(original);
    }catch(e){
      setAccessToken(null);
      return Promise.reject(e);
    }
  }
  return Promise.reject(err);
});

export default API;
