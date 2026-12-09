import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importamos las páginas desde sus nuevas carpetas
import PerfilFuncionario from './pages/PerfilFuncionario';
import TarjetasInformativas from './pages/TarjetasInformativas';
import Estadisticas from './pages/Estadisticas';
import NuevaInspeccion from './pages/NuevaInspeccion';
import CuestionarioInspeccion from './pages/CuestionarioInspeccion';
import DiagnosticoUasForm from './pages/DiagnosticoUasForm';
import ChecklistIntervencion from './pages/ChecklistIntervencion';
import HomeCheck from './pages/HomeChecklist';
import FormularioDirectores from './pages/FormularioDirectores';
import FormularioOftalmologia from './pages/FormularioOftalmologia';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TarjetasInformativas />} />
        <Route path="/informativas" element={<TarjetasInformativas />} />
        <Route path="/perfil/:slug" element={<PerfilFuncionario />} />
        <Route path="/estadisticas" element={<Estadisticas />} />
        <Route path="/inspeccion/nueva" element={<NuevaInspeccion />} />
        <Route path="/inspeccion/cuestionario" element={<CuestionarioInspeccion />} />
        <Route path='/diagnostico/formulario' element={<DiagnosticoUasForm /> } />
        <Route path='/intervencion/formulario' element={<ChecklistIntervencion /> } />
        <Route path='/intervencion/inicio' element={<HomeCheck /> } />
        <Route path="/formulario-directores" element={<FormularioDirectores />} />
        <Route path="/formulario-oftalmologia" element={<FormularioOftalmologia />} />  
      </Routes>
    </BrowserRouter>
  );
}

export default App;
