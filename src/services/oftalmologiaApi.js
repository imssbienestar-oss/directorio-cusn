import API_URL from '../config/api';
const base = String(API_URL).replace(/\/+$/, '');
const API = `${base}${base.endsWith('/api') ? '' : '/api'}/oftalmologia`;
async function request(path, {method='GET',body,token,signal}={}) {
  const res = await fetch(`${API}${path}`, {method, signal, cache:'no-store', headers:{...(body!==undefined?{'Content-Type':'application/json'}:{}), ...(token?{Authorization:`Bearer ${token}`}:{})}, ...(body!==undefined?{body:JSON.stringify(body)}:{})});
  const data = await res.json().catch(()=>null);
  if(!res.ok) throw Object.assign(new Error(data?.error || `Error HTTP ${res.status}`),{status:res.status});
  if(data===null) throw new Error('Respuesta inválida del servidor.');
  return data;
}
export const oftalmologiaApi = {
 entidades: signal=>request('/entidades?prefijos=1',{signal}),
 unidades: (entidad,signal,nivel)=>request(`/unidades?entidad=${encodeURIComponent(entidad)}${nivel?`&nivel=${encodeURIComponent(nivel)}`:""}`,{signal}),
 estadoManual: clues=>request(`/estado/${encodeURIComponent(clues)}?manual=1`),
 estado: clues=>request(`/estado/${encodeURIComponent(clues)}`),
 registrar: body=>request('/registro',{method:'POST',body}),
 acceso: (folio,clave)=>request('/acceso',{method:'POST',body:{folio,clave}}),
 agregarUnidades: (diagnosticos,token)=>request('/registro/unidades',{method:'POST',body:{diagnosticos},token}),
 actualizar: (id,body,token)=>request(`/registro/${encodeURIComponent(id)}`,{method:'PUT',body,token})
};
