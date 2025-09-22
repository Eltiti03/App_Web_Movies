// Layout.tsx
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import IconButton from "./components/Retroicon";
import retrocederIcon from "./assets/retroceder.png";
import Drawer from "./components/Drawer";

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  // 👉 solo se muestra Drawer en estas rutas
  const drawerRoutes = ["/home"];

  const showDrawer = drawerRoutes.includes(location.pathname.toLowerCase());

  const showBackButton = !["/", "/home", "/salir"].includes(
    location.pathname.toLowerCase()
  );

  return (
    <div>
      {showDrawer && <Drawer />}
      {showBackButton && (
        <IconButton
          icon={retrocederIcon}
          alt="Volver"
          size={28}
          onClick={() => navigate(-1)}
          position="fixed"
          top="20px"
          left="20px"
        />
      )}
      <Outlet />
    </div>
  );
}

export default Layout;
