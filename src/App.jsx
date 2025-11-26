
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Admissions from "./pages/Admissions";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Contact from './pages/Contact';
import Course from './pages/Course';
import View from "./pages/View";
import { AdmissionForm } from "./pages/AdmissionForm";
import Auth from "./pages/Auth";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
export default function App() {
return (
<Router>


 <ToastContainer
          position="top-center"
          autoClose={3000}
          closeOnClick={false}
          theme="colored"
        />

<Navbar />


<Routes>
<Route path="/" element={<Home />} />
<Route path="/admissions" element={<Admissions />} />
<Route path="/about" element={<About />} />
<Route path="/dashboard" element={<Dashboard />} />
 <Route path="/contact" element={<Contact />} />
 <Route path="/course" element={<Course />} />
 <Route path="/view" element={<View />} />
<Route path="/form" element={<AdmissionForm />} />
<Route path="/login" element={<Auth />} />
<Route path="/register" element={<Auth insideRegister={true} />} />          

</Routes>


<Footer />
</Router>
);
}

