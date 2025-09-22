//Home.tsx

import "../styles/home.css";
import DrawNavigation from "../components/Drawer";
import Carrusel from "../components/Carrusel";

function Home() {
  return (
    <div className="home-container">
      <DrawNavigation />
      <div className="image-wrapper">
        <Carrusel />
      </div>
    </div>
  );
}

export default Home;
