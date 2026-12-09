import {ENTIDADES,SUBESPECIALIDADES,TURNOS,RH,REZAGOS,TIPOS_EQUIPO,nombreNivel} from './oftalmologiaConfig';
const fmt=v=>v==null||v===''?'No aplica / sin dato':typeof v==='boolean'?(v?'Sí':'No'):String(v);
const labels=(a,cat)=>(Array.isArray(a)?a:[]).map(k=>cat.find(([v])=>v===k)?.[1]||k).join(', ');
const fecha=v=>{const d=new Date(v);return v&&!Number.isNaN(d.getTime())?d.toLocaleString('es-MX',{timeZone:'America/Mexico_City'}):'—';};
export async function generarPDFOftalmologia(resultado,{incluirClave=false}={}){
 const {registro:r,diagnosticos:ds,clave}=resultado;
 if(!r?.folio||!Array.isArray(ds)||!ds.length)throw new Error('No hay información para generar el comprobante.');
 if(incluirClave&&!clave)throw new Error('No hay clave disponible. Consulte nuevamente el folio.');
 const m=await import('jspdf');const jsPDF=m.jsPDF||m.default?.jsPDF||m.default;if(typeof jsPDF!=='function')throw new Error('jsPDF no disponible.');
 const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'letter'});const verde=[16,49,43],gris=[60,60,60];let y=45;
 const ancho=doc.internal.pageSize.getWidth(), alto=doc.internal.pageSize.getHeight(), izquierda=(ancho-176)/2, limite=alto-35;
 const url=`${import.meta.env.BASE_URL || '/'}hoja_membretada.jpg`;
 const fondo=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('No se encontró la hoja membretada en '+url));img.src=url;});
 function pintarFondo(){doc.addImage(fondo,'JPEG',0,0,ancho,alto,'membrete');}
 function nuevaPagina(){doc.addPage();pintarFondo();y=45;}
 pintarFondo();
 doc.setFont('helvetica','bold');doc.setFontSize(13);doc.setTextColor(105,28,50);doc.text('DIAGNÓSTICO NACIONAL DE OFTALMOLOGÍA',ancho/2,y,{align:'center'});y+=6;doc.setFontSize(11);doc.text('Ver por México 2027',ancho/2,y,{align:'center'});y+=9;
 function espacio(h=13){if(y+h>limite){nuevaPagina();}}
 function titulo(t){espacio(18);doc.setFont('helvetica','bold');doc.setFontSize(12);doc.setTextColor(...verde);doc.text(t,izquierda,y);y+=5;}
 function tabla(head,body,widths){
  const ws=head.length===2?[78,98]:[54,45,45,16,16];
  function fila(row,encabezado=false){
   doc.setFont('helvetica',encabezado?'bold':'normal');doc.setFontSize(9);
   const lineas=row.map((v,i)=>doc.splitTextToSize(fmt(v),ws[i]-4));
   const max=Math.max(1,...lineas.map(l=>l.length));let offset=0;
   while(offset<max){
    if(y+8>limite){nuevaPagina(); if(!encabezado)fila(head,true);doc.setFont('helvetica',encabezado?'bold':'normal');doc.setFontSize(9);}
    const n=Math.min(max-offset,Math.max(1,Math.floor((limite-y-4)/4)));const h=n*4+4;let x=izquierda;
    for(let i=0;i<ws.length;i++){doc.setDrawColor(220);doc.setFillColor(...(encabezado?verde:[255,255,255]));doc.rect(x,y,ws[i],h,'FD');doc.setTextColor(...(encabezado?[255,255,255]:gris));const ls=lineas[i].slice(offset,offset+n);ls.forEach((l,j)=>doc.text(l,x+2,y+4+j*4));x+=ws[i];}
    y+=h;offset+=n;
   }
  }
  if(y+16>limite){nuevaPagina();}fila(head,true);for(const row of body)fila(row);y+=7;
 }
 function pares(t,rows){titulo(t);tabla(['Concepto','Información'],rows,{0:{cellWidth:78}});}
 pares('Comprobante de registro',[['Folio institucional',r.folio],['Modalidad',r.modalidad==='ESTATAL'?'Coordinación estatal':'Unidad médica'],['Entidad',ENTIDADES[r.entidad_id]||r.entidad_id],['Responsable',r.nombre_requisitante],['Cargo',r.cargo],['Correo',r.correo_institucional],['Teléfono',r.telefono],['Fecha de registro',fecha(r.fecha_registro)],['Última actualización',fecha(r.fecha_actualizacion)],['Unidades registradas',ds.length],...(incluirClave?[['Folio corto',r.folio_corto],['Clave de actualización',clave]]:[])]);
 if(incluirClave){espacio(18);doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(105,28,50);doc.text(doc.splitTextToSize('Documento de uso reservado. Conserve el folio y la clave en un lugar seguro. Permiten consultar y modificar los diagnósticos asociados.',176),izquierda,y);y+=14;}
 // Relación de CLUES del folio, antes de los diagnósticos individuales.
 const cluesRegistradas=ds.map(d=>String(d.clues||'—'));
 const columnas=4, anchoColumna=176/columnas, altoFila=6;
 titulo('CLUES registradas');
 for(let i=0;i<cluesRegistradas.length;i+=columnas){
  if(y+altoFila>limite){nuevaPagina();titulo('CLUES registradas (continuación)');}
  doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(...gris);
  cluesRegistradas.slice(i,i+columnas).forEach((c,j)=>{
   doc.text(c,izquierda+j*anchoColumna+2,y+4);
  });
  y+=altoFila;
 }
 for(const d of ds){nuevaPagina();pares('Identificación de la unidad',[['Unidad médica',d.nombre_unidad],['CLUES',d.clues],['Nivel de atención',nombreNivel(d.nivel_atencion)],['Versión del diagnóstico',d.version],['Última actualización',fecha(d.fecha_actualizacion)]]);
 pares('1. Servicios de oftalmología',[['Cuenta con subespecialidades',d.tiene_subespecialidad],['Subespecialidades',labels(d.subespecialidades,SUBESPECIALIDADES)],['Otras subespecialidades',d.otras_subespecialidades],['SMI vigente',d.tiene_smi],...REZAGOS.map(([k,l])=>['SMI: '+l,d['smi_'+k]]),['Equipos quirúrgicos completos',d.tiene_equipos_jornada],['Cantidad de equipos completos',d.equipos_jornada],['Sede de jornadas 2027',d.sede_jornadas],['Observaciones',d.observaciones_servicio]]);
 pares('2. Infraestructura',[['Consultorios',d.consultorios],['Turnos de consultorios',labels(d.turnos_consultorios,TURNOS)],['Observaciones de consultorios',d.observaciones_consultorios],['Quirófanos',d.quirofanos],['Turnos de quirófanos',labels(d.turnos_quirofanos,TURNOS)],['Observaciones de quirófanos',d.observaciones_quirofanos]]);
 pares('3. Recursos humanos',[...RH.map(([k,l])=>[l,d[k]]),['Otros subespecialistas',d.otros_subespecialistas],['Observaciones',d.observaciones_rh]]);
 titulo('4. Equipamiento');tabla(['Equipo','Marca','Modelo','Exist.','Func.'],[...(d.equipamiento||[])].sort((a,b)=>{const orden=k=>{const i=TIPOS_EQUIPO.findIndex(([v])=>v===k);return i<0?TIPOS_EQUIPO.length:i;};return orden(a.tipo_equipo)-orden(b.tipo_equipo)||String(a.tipo_equipo).localeCompare(String(b.tipo_equipo))||String(a.marca||'').localeCompare(String(b.marca||''),'es')||String(a.modelo||'').localeCompare(String(b.modelo||''),'es');}).map(e=>[TIPOS_EQUIPO.find(([k])=>k===e.tipo_equipo)?.[1]||e.tipo_equipo,e.marca||'—',e.modelo||'—',e.existentes,e.funcionales]),{0:{cellWidth:54},3:{cellWidth:16,halign:'right'},4:{cellWidth:16,halign:'right'}});if(d.observaciones_equipamiento)pares('Observaciones de equipamiento',[['Observaciones',d.observaciones_equipamiento]]);
 pares('5. Rezago quirúrgico',[...REZAGOS.flatMap(([k,l])=>[['Existe rezago: '+l,d['tiene_rezago_'+k]],['Cantidad: '+l,d['rezago_'+k]]]),['Censo nominal',d.censo_nominal]]);
 pares('6. Proyección 2027',[['Cirugías de catarata proyectadas',d.proyeccion_catarata]]);
 }
 const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setTextColor(...gris);doc.setFontSize(8);doc.text(`${i} / ${n}`,ancho-izquierda,alto-30,{align:'right'});}
 doc.save(`${r.folio}${incluirClave?'-reservado':'-sin-clave'}.pdf`);
}
