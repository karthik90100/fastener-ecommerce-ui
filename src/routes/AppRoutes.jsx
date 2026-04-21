import { Routes, Route } from "react-router-dom";
import Home from "../Pages/HomePage";
import Layout from "../Layout/layout";
import Productss from "../Pages/Products";
import AboutUs from "../Pages/AboutUS";
import Services from "../Pages/Services"
import ContactUs from "../Pages/ContactUs";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        {/* Home */}
        <Route index element={<Home />} />

        {/* New Pages */}
        <Route path="about" element={<AboutUs />} />
        <Route path="services" element={<Services />} />
        <Route path="products" element={<Productss />} />
        <Route path="contactus" element={<ContactUs />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;