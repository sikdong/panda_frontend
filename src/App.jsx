import { Navigate, Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";
import AdminAnalyticsPage from "./pages/AdminAnalyticsPage";
import AdminListingPage from "./pages/AdminListingPage";
import CreateListingPage from "./pages/CreateListingPage";
import MapListingPage from "./pages/MapListingPage";
import "./styles/layout.css";

export default function App() {
  const location = useLocation();
  const isMapPage = location.pathname === "/";
  return (
    <div className="app-shell">
      {!isMapPage && <div className="app-title">
        <img src="/panda_title.png" alt="판다 부동산 로고" />
        <h4>매물 조회</h4>
      </div>}
      <Routes>
        <Route path="/" element={<MapListingPage />} />
        <Route path="/sublssadimin" element={<CreateListingPage />} />
        <Route path="/sublssadimin/:listingId" element={<CreateListingPage />} />
        <Route path="/panda/admin/listings" element={<AdminListingPage />} />
        <Route path="/admin/dau" element={<AdminAnalyticsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
