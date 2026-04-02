import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Main menu pages
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Destinations from "./pages/Destinations";
import Packages from "./pages/Packages";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import GetQuotation from "./pages/GetQuotation";
import PopularRoutes from "./pages/PopularRoutes";

// About Us dropdown pages
import AboutKQAFRIKA from "./pages/AboutKQAFRIKA";
import Services from "./pages/Services";
import Partners from "./pages/Partners";

// Destinations dropdown pages
import Africa from "./pages/Africa";
import Europe from "./pages/Europe";
import Asia from "./pages/Asia";
import NorthAmerica from "./pages/NorthAmerica";
import SouthAmerica from "./pages/SouthAmerica";
import Australia from "./pages/Australia";
import Antarctica from "./pages/Antarctica";

// Packages dropdown pages
import Personal from "./pages/Personal";
import Family from "./pages/Family";
import Corporate from "./pages/Corporate";
import StateVisits from "./pages/StateVisits";

function App() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Main menu pages */}
          <Route index element={<Home />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="packages" element={<Packages />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="get-quotation" element={<ProtectedRoute><GetQuotation /></ProtectedRoute>} />
          <Route path="popular-routes" element={<PopularRoutes />} />

          {/* About Us dropdown */}
          <Route path="aboutkqafrika" element={<AboutKQAFRIKA />} />
          <Route path="services" element={<Services />} />
          <Route path="partners" element={<Partners />} />

          {/* Destinations dropdown */}
          <Route path="africa" element={<Africa />} />
          <Route path="europe" element={<Europe />} />
          <Route path="asia" element={<Asia />} />
          <Route path="north-america" element={<NorthAmerica />} />
          <Route path="south-america" element={<SouthAmerica />} />
          <Route path="australia" element={<Australia />} />
          <Route path="antarctica" element={<Antarctica />} />

          {/* Packages dropdown */}
          <Route path="personal" element={<Personal />} />
          <Route path="family" element={<Family />} />
          <Route path="corporate" element={<Corporate />} />
          <Route path="state-visits" element={<StateVisits />} />
        </Route>
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;

