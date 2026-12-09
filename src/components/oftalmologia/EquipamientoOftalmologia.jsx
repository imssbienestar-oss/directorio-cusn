import React from 'react';
import {TIPOS_EQUIPO,equipoVacio,inputClass,cantidadEntrada} from '../../utils/oftalmologiaConfig';

export default function EquipamientoOftalmologia({rows,onChange,error}) {
  const cambiar=(i,k,v)=>onChange(rows.map((r,j)=>j===i?{
    ...r,[k]:v,...(k==='existentes'&&v===0?{marca:'',modelo:'',funcionales:0}:{})
  }:r));
  const alerta=campo=>error?.campo===campo&&<p role="alert" className="mt-1 text-sm font-normal text-[#691C32]">{error.error}</p>;
  return <div data-campo="equipamiento" className="space-y-4">
    {alerta('equipamiento')}
    <p className="text-sm text-gray-600">Capture las existencias por marca y modelo. Si no dispone del equipo, indique 0.</p>
    {TIPOS_EQUIPO.map(([tipo,nombre])=>{
      const grupo=rows.map((r,i)=>({...r,i})).filter(r=>r.tipo_equipo===tipo);
      return <section data-campo={'equipo_'+tipo} key={tipo} className="rounded-lg border border-gray-200 bg-white p-4 sm:p-5">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-[#10312B]">{nombre}</h3>
          <p className="text-xs text-gray-600">Existentes: {grupo.reduce((s,r)=>s+(Number(r.existentes)||0),0)} · Funcionales: {grupo.reduce((s,r)=>s+(Number(r.funcionales)||0),0)}</p>
        </header>
        {alerta('equipo_'+tipo)}
        {grupo.map(r=><div key={r.i} className="mb-3 rounded-md border border-gray-200 bg-gray-50 p-3">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[['existentes','Existentes'],['funcionales','Funcionales'],['marca','Marca'],['modelo','Modelo']].map(([k,l])=>{
              const numerico=k==='existentes'||k==='funcionales';
              const deshabilitado=r.existentes===0&&k!=='existentes';
              const campo=`eq_${r.i}_${k}`;
              return <label data-campo={campo} key={k} className="block min-w-0 text-sm font-medium text-gray-700">
                <span className="block mb-1">{l}</span>
                <input className={deshabilitado?'block w-full min-w-0 rounded-lg border border-gray-300 bg-gray-300 px-3 py-2.5 text-sm text-gray-600 cursor-not-allowed':`${inputClass} block min-w-0`} type="text" inputMode={numerico?'numeric':undefined} maxLength={numerico?10:150} disabled={deshabilitado} aria-invalid={error?.campo===campo} value={r[k]??''} onChange={e=>{const v=numerico?cantidadEntrada(e.target.value):e.target.value;if(v!==undefined)cambiar(r.i,k,v);}}/>
                {alerta(campo)}
              </label>;
            })}
          </div>
          {grupo.length>1&&<button type="button" className="mt-3 text-sm text-[#691C32]" onClick={()=>onChange(rows.filter((_,i)=>i!==r.i))}>Eliminar fila</button>}
        </div>)}
        <button type="button" className="text-sm font-medium text-[#10312B] disabled:cursor-not-allowed disabled:opacity-40" disabled={rows.length>=350||grupo.some(r=>!Number.isInteger(r.existentes)||r.existentes<=0)} onClick={()=>onChange([...rows,equipoVacio(tipo)])}>+ Agregar otra marca o modelo</button>
      </section>;
    })}
  </div>;
}
