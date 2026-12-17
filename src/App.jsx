import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./LandingPage.jsx";
import DetailServices from "./DetailServices.jsx";

export default function App() {
  return (
    <BrowserRouter basename="/senopati/">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services/:serviceSlug" element={<DetailServices />} />
      </Routes>
    </BrowserRouter>
  );
}
