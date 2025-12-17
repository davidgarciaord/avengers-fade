import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Gallery from "./pages/Gallery";
import Booking from "./pages/Booking";
import Reviews from "./pages/Reviews";
import MyBooking from "./pages/MyBooking";


export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/equipo" element={<Team />} />
        <Route path="/galeria" element={<Gallery />} />
        <Route path="/reservar" element={<Booking />} />
        <Route path="/resenas" element={<Reviews />} />
        <Route path="/mi-cita" element={<MyBooking />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
