import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ServiceTypePage from "./pages/ServiceTypePage";
import KioskPage from "./pages/KioskPage";
import StudentPage from "./pages/StudentPage";
import VendorPage from "./pages/VendorPage";
import VendorDetailPage from "./pages/VendorDetailPage";
import ServiceOrderPage from "./pages/ServiceOrderPage";
import ServiceOrderFormPage from "./pages/ServiceOrderFormPage";
import ServiceOrderDetailPage from "./pages/ServiceOrderDetailPage";
import StudentHistoryPage from "./pages/StudentHistoryPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="service-types" element={<ServiceTypePage />} />
        <Route path="kiosks" element={<KioskPage />} />
        <Route path="students" element={<StudentPage />} />
        <Route path="vendors" element={<VendorPage />} />
        <Route path="vendors/:id" element={<VendorDetailPage />} />
        <Route path="service-orders" element={<ServiceOrderPage />} />
        <Route path="service-orders/new" element={<ServiceOrderFormPage />} />
        <Route path="service-orders/:id" element={<ServiceOrderDetailPage />} />
        <Route
          path="students/:studentNumber/service-reviews"
          element={<StudentHistoryPage />}
        />
      </Route>
    </Routes>
  );
}
