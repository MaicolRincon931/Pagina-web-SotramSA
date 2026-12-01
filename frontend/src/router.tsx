import { BrowserRouter, Route, Routes } from "react-router-dom";
import PqrsForm from "./views/PqrsForm";
import Nosotros from "./views/Nosotros";
import Trabajo from "./views/Trabajo";
import NotFoundPage from "./views/404Error";
import Rutas from "./views/Rutas";
import Inicio from "./views/Inicio";
import Login from "./views/auth/Login";


import { ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Layout con Header y Footer
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminPanel from "./views/auth/AdminPanel";
import RutaAdmin from "./views/auth/RutaAdmin";
import PQRSAdmin from "./views/auth/PQRSAdmin";
import NosotrosAdmin from "./views/auth/NosotrosAdmin";
import TrabajoAdmin from "./views/auth/TrabajoAdmin";
import Hero from "./views/Hero";
import Servicio from "./views/Servicio";
import EstacionServicio from "./views/EstacionServicio";
import ViajeSeguro from "./views/ViajeSeguro";



// Layout general
function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header 
        admin= {false}
      />
      {children}
      <Footer />
      <ToastContainer
      pauseOnHover={false}
      pauseOnFocusLoss={false}
    />
    </>
  );
}

function MainLayoutAdmin({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header 
        admin= {true}
      />
      {children}
      <ToastContainer
      pauseOnHover={false}
      pauseOnFocusLoss={false}
    />
    </>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas que usan el layout general */}
        <Route
          path="/hero"
          element={
            <MainLayout>
              <Hero />
            </MainLayout>
          }
        />

        <Route
          path="/"
          element={
            <MainLayout>
              <Inicio />
            </MainLayout>
          }
        />

        <Route
          path="/servicios"
          element={
            <MainLayout>
              <Servicio />
            </MainLayout>
          }
        />

        <Route
          path="/estacionservicio"
          element={
            <MainLayout>
              <EstacionServicio />
            </MainLayout>
          }
        />

        <Route
          path="/viajeseguro"
          element={
            <MainLayout>
              <ViajeSeguro />
            </MainLayout>
          }
        />

        <Route
          path="/pqrs"
          element={
            <MainLayout>
              <PqrsForm />
            </MainLayout>
          }
        />
        <Route
          path="/nosotros"
          element={
            <MainLayout>
              <Nosotros />
            </MainLayout>
          }
        />
        <Route
          path="/trabajo"
          element={
            <MainLayout>
              <Trabajo />
            </MainLayout>
          }
        />
        <Route
          path="/rutas"
          element={
            <MainLayout>
              <Rutas />
            </MainLayout>
          }
        />
        <Route
          path="*"
          element={
            <MainLayout>
              <NotFoundPage />
            </MainLayout>
          }
        />

        {/* Ruta sin Header/Footer */}
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <MainLayoutAdmin>
             <AdminPanel/>
            </MainLayoutAdmin>
          }
        />

         <Route
          path="/rutasadmin"
          element={
            <MainLayoutAdmin>
             <RutaAdmin/>
            </MainLayoutAdmin>
          }
        />

        <Route
          path="/pqrsadmin"
          element={
            <MainLayoutAdmin>
             <PQRSAdmin/>
            </MainLayoutAdmin>
          }
        />

         <Route
          path="/nosotrosadmin"
          element={
            <MainLayoutAdmin>
             <NosotrosAdmin/>
            </MainLayoutAdmin>
          }
        />

           <Route
          path="/trabajoadmin"
          element={
            <MainLayoutAdmin>
             <TrabajoAdmin/>
            </MainLayoutAdmin>
          }
        />

        

      </Routes>
    </BrowserRouter>
  );
}
