import axios from 'axios'
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL,timeout:10000})
export const errorText=e=>e.response?.data?.message||'Cannot reach the server. Is the backend running on port 8080?'
export const MODULES={
 programs:{name:'Programs',statuses:['Green','Yellow','Red']},
 production:{name:'Production',statuses:['Planned','In progress','Blocked','Completed']},
 quality:{name:'Quality',statuses:['Open','Containment','Verification','Closed']},
 supply:{name:'Supply chain',statuses:['Ordered','In transit','Delayed','Received']},
 service:{name:'After-sales',statuses:['Open','In repair','Shipped','Closed']},
 documents:{name:'Documents',statuses:['Draft','In review','Approved','Expired']}}
