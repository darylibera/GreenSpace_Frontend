import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MyGarden from "./pages/MyGarden";
import AddPlant from "./pages/AddPlant";
import EditPlant from "./pages/EditPlant";
import Plantinfo from "./pages/PlantInfo";
import About from "./pages/About";
import { ToastContainer, Zoom } from "react-toastify";
import Favourite from "./pages/Favourite";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/garden" element={<MyGarden />} />
        <Route path="/add" element={<AddPlant />} />
        <Route path="/:id/edit" element={<EditPlant />} />
        <Route path="/:id/plant" element={<Plantinfo />} />
        <Route path="/about" element={<About />} />
        <Route path="/favourite" element={<Favourite />} />
      </Routes>
      <Footer />
      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        limit={5}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Zoom}
      />
    </>
  );
};

export default App;
