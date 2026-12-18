import { BrowserRouter, Routes, Route } from "react-router-dom";

import Loginjilc from "../pages/auth/login";

// LAYOUTS DE SIDEBAR
import { SidebarAdminjilc } from "../components/layout/sidebars/SidebarAdminjilc";
import { SidebarDocenteAcompañantejilc } from "../components/layout/sidebars/SidebarDocenteAcompañantejilc";
import SidebarDocenteGuiajilc from "../components/layout/sidebars/SidebarDocenteGuiajilc";
import SidebarEstudiantejilc from "../components/layout/sidebars/SidebarEstudiantejilc";

// ADMINISTRADOR
import { AdminDashboard } from "../pages/admin/dashborad";
import { UserManagement } from "../pages/admin/UserManagement";
import { DocentesAcompañantesManagement } from "../pages/admin/DocentesManagement";
import { StudentsManagement } from "../pages/admin/StudentsManagement";
import { DocentesGuiaManagement } from "../pages/admin/DocentesGuiaManagement";
import { GestionesManagement } from "../pages/admin/GestionesManagement";
import { AnosFormacionManagement } from "../pages/admin/AnosFormacionManagement";
import { EspecialidadesManagement } from "../pages/admin/EspecialidadesManagement";
import { RevisionValidacionManagement } from "../pages/admin/RevisionValidacionManagement";
import { BlockchainIntegrityManagement } from "../pages/admin/BlockchainIntegrityManagement";
import { ConfiguracionManagement } from "../pages/admin/ConfiguracionManagement";


// DOCENTE ACOMPAÑANTE
import { DocenteAcompananteDashboard } from "../pages/docentes/acompañante/DocenteAcompananteDashboard";
import { MisEstudiantes } from "../pages/docentes/acompañante/MisEstudiantes";
import { MisActasAcompanante } from "../pages/docentes/acompañante/ACTAS/MisActasAcompanante";
import { FichasAcompanante } from "../pages/docentes/acompañante/ACTAS/FichasAcompanante";
import { CentralizadoresAcompanante } from "../pages/docentes/acompañante/ACTAS/CentralizadoresAcompanante";
import { SeguimientoAcompanante } from "../pages/docentes/acompañante/SeguimientoAcompanante";
import { VerificarIntegridadAcompanante } from "../pages/docentes/acompañante/VerificarIntegridadAcompanante";
import { ReportesAcompanante } from "../pages/docentes/acompañante/ReportesAcompanante";
import { MiCuentaAcompanante } from "../pages/docentes/acompañante/MiCuentaAcompanante";

// DOCENTE GUÍA
import { DocenteGuiaDashboard } from "../pages/docentes/guia/DocenteGuiaDashboard";
import { MisEstudiantesGuia } from "../pages/docentes/guia/MisEstudiantesGuia";
import { FichasAsignadasGuia } from "../pages/docentes/guia/FichasAsignadasGuia";
import { SeguimientoGuia } from "../pages/docentes/guia/SeguimientoGuia";

import { MiCuentaGuia } from "../pages/docentes/guia/MiCuentaGuia";

// ESTUDIANTE
import { EstudianteDashboard } from "../pages/student/EstudianteDashboard";
import { MisFichasEstudiante } from "../pages/student/MisFichasEstudiante";
import { DocumentosActasEstudiante } from "../pages/student/documentos/DocumentosActasEstudiante";
import { DocumentosFichasEstudiante } from "../pages/student/documentos/DocumentosFichasEstudiante";
import { DocumentosCentralizadorEstudiante } from "../pages/student/documentos/DocumentosCentralizadorEstudiante";
import { DocumentosCertificadoEstudiante } from "../pages/student/documentos/DocumentosCertificadoEstudiante";
import { MisActasEstudiante } from "../pages/student/MisActasEstudiante";
import { MisCalificacionesEstudiante } from "../pages/student/MisCalificacionesEstudiante";
import { BlockchainIntegrityManagementStudent } from "../pages/student/BlockchainIntegrity";
import { MiCuentaEstudiante } from "../pages/student/MiCuentaEstudiante";
import { ProtectedRoute } from "./ProtectedRoute";
import { ActaAnoContainer } from "../pages/admin/actas/ActaAnoContainer";
import { ReporteEspecialidad, ReporteEtapa, ReporteGestion } from "../pages/admin/reportes/ReportesPages";
import { ReportesGuia } from "../pages/docentes/guia/ReportesGuia";
import { AuditLogsManagement } from "../pages/admin/AuditLogsManagement";
import { BlockchainIntegrityManagementGuia } from "../pages/docentes/guia/BlockchainIntegrityManagementGuia";
import { BlockchainIntegrityManagementAcompanante } from "../pages/docentes/acompañante/BlockchainIntegrityManagementAcompanante";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta Pública */}
        <Route path="/" element={<Loginjilc />} />

        {/* --- MÓDULO ADMINISTRADOR --- */}
        <Route element={<ProtectedRoute allowedRoles={["ADMINISTRADOR"]} />}>
          <Route path="/admin" element={<SidebarAdminjilc />}>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="usuarios" element={<UserManagement />} />
            <Route path="academica">
              <Route path="estudiantes" element={<StudentsManagement />} />
              <Route
                path="docentes-acompanantes"
                element={<DocentesAcompañantesManagement />}
              />
              <Route
                path="docentes-guia"
                element={<DocentesGuiaManagement />}
              />
              <Route path="gestiones" element={<GestionesManagement />} />
              <Route
                path="anos-formacion"
                element={<AnosFormacionManagement />}
              />
              <Route
                path="especialidades"
                element={<EspecialidadesManagement />}
              />
            </Route>
            <Route path="actas">
              <Route path=":gestion/:ano" element={<ActaAnoContainer />} />
            </Route>
            <Route
              path="blockchain"
              element={<BlockchainIntegrityManagement />}
            />
            <Route
              path="validacion"
              element={<RevisionValidacionManagement />}
            />
            <Route
              path="auditoria"
              element={<AuditLogsManagement />}
            />


            <Route path="reportes/especialidad" element={<ReporteEspecialidad />} />
          <Route path="reportes/etapa" element={<ReporteEtapa />} />
          <Route path="reportes/gestion" element={<ReporteGestion />} />
            <Route path="configuracion" element={<ConfiguracionManagement />} />
          </Route>
        </Route>

        {/* --- MÓDULO DOCENTE ACOMPAÑANTE --- */}
        <Route
          element={<ProtectedRoute allowedRoles={["DOCENTE_ACOMPANANTE"]} />}
        >
          <Route
            path="/docente-acompanante"
            element={<SidebarDocenteAcompañantejilc />}
          >
            <Route index element={<DocenteAcompananteDashboard />} />
            <Route path="dashboard" element={<DocenteAcompananteDashboard />} />
            <Route path="estudiantes" element={<MisEstudiantes />} />
            <Route path="ACTAS">
              <Route path="actas" element={<MisActasAcompanante />} />
              <Route path="fichas" element={<FichasAcompanante />} />
              <Route
                path="centralizadores"
                element={<CentralizadoresAcompanante />}
              />
            </Route>
            <Route path="seguimiento" element={<SeguimientoAcompanante />} />
            <Route
              path="verificar-integridad"
              element={<VerificarIntegridadAcompanante />}
            />
            <Route path="reportes" element={<ReportesAcompanante />} />
            <Route path="cuenta" element={<MiCuentaAcompanante />} />
            <Route path="blockchain" element={<BlockchainIntegrityManagementAcompanante />} />
          </Route>
        </Route>

        {/* --- MÓDULO DOCENTE GUÍA --- */}
        <Route element={<ProtectedRoute allowedRoles={["DOCENTE_GUIA"]} />}>
          <Route path="/docente-guia" element={<SidebarDocenteGuiajilc />}>
            <Route index element={<DocenteGuiaDashboard />} />
            <Route path="dashboard" element={<DocenteGuiaDashboard />} />
            <Route path="estudiantes" element={<MisEstudiantesGuia />} />
            <Route path="fichas-asignadas" element={<FichasAsignadasGuia />} />
            <Route path="seguimiento" element={<SeguimientoGuia />} />
            <Route path="blockchain" element={<BlockchainIntegrityManagementGuia />} />
            
            <Route path="reportes" element={<ReportesGuia />} />
            <Route path="cuenta" element={<MiCuentaGuia />} />
          </Route>
        </Route>

        {/* --- MÓDULO ESTUDIANTE --- */}
        <Route element={<ProtectedRoute allowedRoles={["ESTUDIANTE"]} />}>
          <Route path="/estudiante" element={<SidebarEstudiantejilc />}>
            <Route index element={<EstudianteDashboard />} />
            <Route path="dashboard" element={<EstudianteDashboard />} />
            <Route path="mis-actas" element={<MisActasEstudiante />} />
            <Route path="mis-fichas" element={<MisFichasEstudiante />} />
            <Route
              path="mis-calificaciones"
              element={<MisCalificacionesEstudiante />}
            />
            <Route path="documentos">
              <Route path="actas" element={<DocumentosActasEstudiante />} />
              <Route path="fichas" element={<DocumentosFichasEstudiante />} />
              <Route
                path="centralizador"
                element={<DocumentosCentralizadorEstudiante />}
              />
              <Route
                path="certificado"
                element={<DocumentosCertificadoEstudiante />}
              />
            </Route>
            <Route
              path="blockchain"
              element={<BlockchainIntegrityManagementStudent />}
            />
            <Route path="cuenta" element={<MiCuentaEstudiante />} />
          </Route>
        </Route>

        {/* Redirección por defecto */}
        <Route path="*" element={<Loginjilc />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
