import React from 'react';
import { ClipboardPlus, FilePenLine, ChevronRight } from 'lucide-react';
export default function InicioOftalmologia({onSelect}){
 const opciones=[['registro','Nuevo diagnóstico','Captura individual o por coordinación estatal.',ClipboardPlus],['acceso','Consultar o actualizar','Ingrese con su folio y clave.',FilePenLine]];
 return <section className="mx-auto max-w-2xl space-y-3"><h2 className="mb-5 text-lg font-semibold text-gray-800">Seleccione una operación</h2>{opciones.map(([id,t,d,Icon])=><button type="button" key={id} onClick={()=>onSelect(id)} className="flex w-full items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm hover:border-[#BC955C] focus:ring-2 focus:ring-[#BC955C]"><span className="rounded-xl bg-[#10312B] p-3 text-white"><Icon size={24}/></span><span className="flex-1"><span className="block font-semibold text-[#10312B]">{t}</span><span className="block text-sm text-gray-600">{d}</span></span><ChevronRight className="text-gray-400"/></button>)}</section>;
}
