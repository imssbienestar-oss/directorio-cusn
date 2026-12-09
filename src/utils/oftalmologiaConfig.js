export const ENTIDADES = Object.fromEntries('Aguascalientes|Baja California|Baja California Sur|Campeche|Coahuila|Colima|Chiapas|Chihuahua|Ciudad de México|Durango|Guanajuato|Guerrero|Hidalgo|Jalisco|Estado de México|Michoacán|Morelos|Nayarit|Nuevo León|Oaxaca|Puebla|Querétaro|Quintana Roo|San Luis Potosí|Sinaloa|Sonora|Tabasco|Tamaulipas|Tlaxcala|Veracruz|Yucatán|Zacatecas'.split('|').map((n,i)=>[String(i+1).padStart(2,'0'),n]));
export const CONTACTO_INICIAL = {modalidad:'UNIDAD',entidad_id:'',nombre_requisitante:'',cargo:'',correo_institucional:'',telefono:''};
export const inputClass='w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#BC955C]';
export const primaryClass='rounded-lg bg-[#10312B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#19483e] disabled:opacity-50 disabled:cursor-not-allowed';
export function validarContacto(r, unidades){
 if(!r.entidad_id || !unidades.length) return 'Seleccione la entidad y las unidades.';
 if(r.modalidad==='UNIDAD' && unidades.length!==1) return 'Seleccione una sola unidad.';
 if(!r.nombre_requisitante.trim() || r.nombre_requisitante.length>200 || !r.cargo.trim() || r.cargo.length>150) return 'Capture nombre y cargo del responsable.';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.correo_institucional.trim()) || r.correo_institucional.length>254) return 'Capture un correo válido.';
 if(!/^\d{10}$/.test(r.telefono)) return 'Capture un teléfono de 10 dígitos.';
 return '';
}

export const TIPOS_EQUIPO = [['ULTRASONIDO_AB','Ultrasonido modo A/B'],['AUTOCLAVE_STATIM','Esterilizador autoclave tipo STATIM'],['FACOEMULSIFICADOR','Equipo de facoemulsificación'],['MICROSCOPIO','Microscopio para oftalmocirugía'],['LAMPARA_HENDIDURA','Lámpara de hendidura'],['TONOMETRO','Tonómetro'],['VITRECTOMIA','Equipo de vitrectomía']];
export const SUBESPECIALIDADES = [['RETINA','Retina'],['GLAUCOMA','Glaucoma'],['CORNEA','Córnea (trasplante)'],['SEGMENTO_ANTERIOR','Segmento anterior'],['PEDIATRICA','Oftalmología pediátrica'],['ESTRABISMO','Estrabismo'],['NEUROOFTALMOLOGIA','Neurooftalmología'],['UVEITIS','Uveítis'],['OCULOPLASTICA','Oculoplástica (órbita)'],['BAJA_VISION','Baja visión'],['ECOGRAFIA','Ecografía oftálmica'],['REHABILITACION_VISUAL','Rehabilitación visual'],['OTRAS','Otras']];
export const TURNOS = [['MATUTINO','Matutino'],['VESPERTINO','Vespertino'],['NOCTURNO','Nocturno'],['JORNADA_ACUMULADA','Jornada acumulada']];
export const REZAGOS = [['catarata','Catarata'],['retina','Retina'],['pediatrica','Oftalmología pediátrica']];
export const RH = [['especialistas','Total de especialistas en oftalmología'],['especialistas_faco','Especialistas capacitados en facoemulsificación (FACO)'],['especialistas_ecce','Especialistas capacitados en extracción extracapsular (ECCE)'],['subespecialistas_retina','Subespecialistas en retina'],['subespecialistas_pediatrica','Subespecialistas en oftalmología pediátrica'],['oftalmologos_matutino','Oftalmólogos en turno matutino'],['oftalmologos_vespertino','Oftalmólogos en turno vespertino'],['oftalmologos_nocturno','Oftalmólogos en turno nocturno'],['oftalmologos_jornada_acumulada','Oftalmólogos en jornada acumulada'],['personal_calculo_lente','Personal capacitado para cálculo del lente']];
export const PASOS=['Servicios','Infraestructura','Recursos humanos','Equipamiento','Rezago','Proyección','Revisión'];
export const equipoVacio=tipo_equipo=>({tipo_equipo,marca:'',modelo:'',existentes:'',funcionales:''});
export function diagnosticoInicial(clues){return {clues,tiene_subespecialidad:null,subespecialidades:[],otras_subespecialidades:'',tiene_smi:null,smi_catarata:'',smi_retina:'',smi_pediatrica:'',tiene_equipos_jornada:null,equipos_jornada:'',sede_jornadas:null,observaciones_servicio:'',consultorios:'',quirofanos:'',turnos_consultorios:[],turnos_quirofanos:[],observaciones_consultorios:'',observaciones_quirofanos:'',...Object.fromEntries(RH.map(([k])=>[k,''])),otros_subespecialistas:'',observaciones_rh:'',equipamiento:TIPOS_EQUIPO.map(([t])=>equipoVacio(t)),observaciones_equipamiento:'',tiene_rezago_catarata:null,tiene_rezago_retina:null,tiene_rezago_pediatrica:null,rezago_catarata:'',rezago_retina:'',rezago_pediatrica:'',censo_nominal:null,proyeccion_catarata:''};}
const entero=(x,min=0,max=2147483647)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
// Conserva las reglas existentes y devuelve el campo exacto que requiere atención.
export function errorPaso(d,p){
 const fallo=(campo,error)=>({paso:p,campo,error});
 const bool=k=>typeof d[k]==='boolean';
 if(p===0){
  for(const k of ['tiene_subespecialidad','tiene_smi','tiene_equipos_jornada','sede_jornadas'])if(!bool(k))return fallo(k,'Seleccione Sí o No.');
  if(d.tiene_subespecialidad&&!d.subespecialidades.length)return fallo('subespecialidades','Seleccione las subespecialidades.');
  if(d.tiene_subespecialidad&&d.subespecialidades.includes('OTRAS')&&!d.otras_subespecialidades.trim())return fallo('otras_subespecialidades','Especifique otras subespecialidades.');
  if(d.tiene_smi)for(const [k] of REZAGOS)if(!entero(d['smi_'+k]))return fallo('smi_'+k,'Capture la cantidad de procedimientos cubiertos.');
  if(d.tiene_equipos_jornada&&!entero(d.equipos_jornada,1))return fallo('equipos_jornada','Capture la cantidad de equipos quirúrgicos completos (mínimo 1).');
 }
 if(p===1)for(const k of ['consultorios','quirofanos']){if(!entero(d[k]))return fallo(k,'Capture una cantidad entera no negativa.');if(d[k]>0&&!d['turnos_'+k].length)return fallo('turnos_'+k,'Seleccione los turnos disponibles.');}
 if(p===2)for(const [k] of RH){
  const limitado=!['especialistas','personal_calculo_lente'].includes(k);
  if(!entero(d[k]))return fallo(k,'Capture una cantidad entera no negativa.');
  if(limitado&&d[k]>d.especialistas)return fallo(k,`Capture de 0 a ${d.especialistas}. El total de especialistas registrado es ${d.especialistas}.`);
 }
 if(p===3){if(d.equipamiento.length>350)return fallo('equipamiento','Máximo 350 filas de equipamiento.');for(const [t,l] of TIPOS_EQUIPO){const g=d.equipamiento.map((x,i)=>({...x,i})).filter(x=>x.tipo_equipo===t);if(!g.length)return fallo('equipo_'+t,'Capture el equipo '+l+'.');const vistos=new Set();for(const x of g){const f=(k,m)=>fallo('eq_'+x.i+'_'+k,m);if(!entero(x.existentes)||(g.length>1&&x.existentes===0))return f('existentes','Capture existencias válidas; elimine las filas adicionales sin equipo.');if(!entero(x.funcionales,0,x.existentes))return f('funcionales','Capture una cantidad entre 0 y las existencias.');if(x.existentes>0&&!x.marca.trim())return f('marca','Capture la marca.');if(x.existentes>0&&!x.modelo.trim())return f('modelo','Capture el modelo.');if(x.existentes===0&&(x.marca.trim()||x.modelo.trim()))return f('existentes','Con cero existencias no corresponde marca ni modelo.');const clave=JSON.stringify([x.marca.trim().toLowerCase(),x.modelo.trim().toLowerCase()]);if(vistos.has(clave))return f('modelo','No repita la combinación de marca y modelo.');vistos.add(clave);}}}
 if(p===4){for(const [k] of REZAGOS){if(!bool('tiene_rezago_'+k))return fallo('tiene_rezago_'+k,'Seleccione Sí o No.');if(d['tiene_rezago_'+k]&&!entero(d['rezago_'+k],1))return fallo('rezago_'+k,'Capture la cantidad de rezago (mínimo 1).');}if(REZAGOS.some(([k])=>d['tiene_rezago_'+k])&&!bool('censo_nominal'))return fallo('censo_nominal','Indique si existe censo nominal.');}
 if(p===5&&!entero(d.proyeccion_catarata))return fallo('proyeccion_catarata','Capture la proyección de cataratas 2027.');
 return null;
}
export const validarPaso=(d,p)=>errorPaso(d,p)?.error||'';
export const validarDiagnostico=d=>{for(let p=0;p<6;p++){const error=errorPaso(d,p);if(error)return error;}return null;};
export function cantidadEntrada(v){return /^\d*$/.test(v)&&Number(v)<=2147483647?(v===''?'':Number(v)):undefined;}
export function prepararDiagnostico(d){const x={...d};if(!x.tiene_subespecialidad)x.subespecialidades=[];if(!x.subespecialidades.includes('OTRAS'))x.otras_subespecialidades=null;if(!x.tiene_smi)for(const [k] of REZAGOS)x['smi_'+k]=null;if(!x.tiene_equipos_jornada)x.equipos_jornada=null;for(const k of ['consultorios','quirofanos'])if(!x[k])x['turnos_'+k]=[];for(const [k] of REZAGOS)if(!x['tiene_rezago_'+k])x['rezago_'+k]=null;if(!REZAGOS.some(([k])=>x['tiene_rezago_'+k]))x.censo_nominal=null;return x;}

// Convierte exclusivamente los campos editables de la respuesta del servidor.
export function hidratarDiagnostico(row){
 const d=diagnosticoInicial(row.clues);
 for(const k of Object.keys(d)){
  if(k==='equipamiento')continue;
  if(row[k]!=null)d[k]=Array.isArray(d[k])?[...row[k]]:row[k];
 }
 d.equipamiento=(row.equipamiento||[]).map(({tipo_equipo,marca,modelo,existentes,funcionales})=>({tipo_equipo,marca:marca||'',modelo:modelo||'',existentes,funcionales}));
 return d;
}

export const nombreNivel = nivel => ({1:"Primer Nivel",2:"Segundo Nivel",3:"Tercer Nivel"}[nivel] || "Nivel no especificado");
export function aplicarTotalEspecialistas(d,total){
 const x={...d,especialistas:total};
 if(total===0){for(const [k] of RH.slice(1,9))x[k]=0;x.otros_subespecialistas="";}
 return x;
}
