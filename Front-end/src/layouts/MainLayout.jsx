import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const MainLayout = () => {
  return (
    <div>
    <Navbar/>
      
      {/* Navbar will come here */}
      
      <main>
        <Outlet />
      </main>

      {/* Footer will come here */}
            <Footer/>
    </div>
  );
};

export default MainLayout;