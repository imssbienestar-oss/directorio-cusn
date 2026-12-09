import React,{useState,useRef} from 'react';
import {oftalmologiaApi} from '../../services/oftalmologiaApi';
import {inputClass,primaryClass} from '../../utils/oftalmologiaConfig';
export default function AccesoOftalmologia({onAcceso,onBusy}){
 const [folio,F]=useState(''),[clave,K]=useState(''),[visible,V]=useState(false),[error,X]=useState(''),[busy,B]=useState(false);
 const lock=useRef(false);const valido=/^\d{5}$/.test(folio)&&/^[A-HJ-NP-Z2-9]{6}$/.test(clave);
 async function submit(e){e.preventDefault();if(!valido||lock.current)return;lock.current=true;B(true);onBusy(true);X('');try{const r=await oftalmologiaApi.acceso(folio,clave);onAcceso({...r,clave});}catch(e){X(e.status?e.message:'No se pudo consultar el registro. Verifique su conexión.');}finally{lock.current=false;B(false);onBusy(false);}}
 return <section className="mx-auto max-w-lg overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
 <header className="border-b border-gray-200 px-6 py-5 sm:px-8"><p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#897044]">Ver por México 2027</p><h2 className="text-xl font-semibold text-[#10312B]">Consultar o actualizar diagnóstico</h2><p className="mt-2 text-sm text-gray-600">Ingrese los datos de acceso de su comprobante.</p></header>
 <form className="space-y-5 px-6 py-6 sm:px-8" onSubmit={submit}>
 <div><label htmlFor="oft-folio" className="mb-2 block text-sm font-medium text-gray-700">Folio de registro</label><div className="flex w-full max-w-[16rem] items-stretch overflow-hidden rounded-md border border-gray-300 focus-within:ring-2 focus-within:ring-[#BC955C]"><span className="flex shrink-0 items-center whitespace-nowrap border-r border-gray-200 bg-gray-100 px-3 text-sm font-medium text-gray-600">OFT-2027-</span><input id="oft-folio" className="min-w-0 flex-1 bg-white px-3 py-3 text-center font-mono text-base tracking-wider outline-none" inputMode="numeric" autoComplete="off" maxLength={5} placeholder="00000" value={folio} onChange={e=>F(e.target.value.replace(/\D/g,''))} required disabled={busy}/></div></div>
 <div><label htmlFor="oft-clave" className="mb-2 block text-sm font-medium text-gray-700">Clave de actualización</label><div className="flex max-w-[16rem] items-stretch overflow-hidden rounded-md border border-gray-300 focus-within:ring-2 focus-within:ring-[#BC955C]"><input id="oft-clave" className="min-w-0 flex-1 px-3 py-3 font-mono text-base tracking-widest outline-none" type={visible?'text':'password'} autoComplete="off" maxLength={6} value={clave} onChange={e=>K(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,''))} required disabled={busy}/><button type="button" aria-pressed={visible} className="border-l border-gray-200 px-3 text-xs font-medium text-[#10312B]" onClick={()=>V(!visible)}>{visible?'Ocultar':'Mostrar'}</button></div></div>
 {error&&<p role="alert" className="text-sm text-[#691C32]">{error}</p>}
 <button className={`${primaryClass} w-full`} disabled={busy||!valido}>{busy?'Consultando…':'Consultar diagnóstico'}</button>
 </form></section>;
}
