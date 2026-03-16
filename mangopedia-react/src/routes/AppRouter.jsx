import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Login from "../pages/auth/Login.jsx";
import Register from "../pages/auth/Register.jsx";
import Cart from "../pages/cart/Cart.jsx";
import Checkout from "../pages/cart/Checkout.jsx";
import OrderConfrimation from "../pages/order/OrderConfirmation.jsx";
import OrderManagement from "../pages/order/OrderManagement.jsx";
import { ROLES, ROUTES } from "../utility/constants.js";
import MenuManagement from "../pages/menu/MenuItemsManagement.jsx";
import MenuItemDetails from "../pages/menu/MenuItemDetails.jsx";
import RoleBasedRoute from "./RoleBasedRoute.jsx";

const AppRouter = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route
        path={ROUTES.CART}
        element={
          <RoleBasedRoute>
            <Cart />
          </RoleBasedRoute>
        }
      />
      <Route path={ROUTES.CHECKOUT} element={<Checkout />} />
      <Route
        path={ROUTES.MENU_MANAGEMENT}
        element={
          <RoleBasedRoute allowedRoles={[ROLES.ADMIN]}>
            <MenuManagement />
          </RoleBasedRoute>
        }
      />
      <Route path={ROUTES.MENU_DETAILS} element={<MenuItemDetails />} />
      <Route path={ROUTES.ORDER_CONFIRMATION} element={<OrderConfrimation />} />
      <Route
        path={ROUTES.ORDER_MANAGEMENT}
        element={
          <RoleBasedRoute>
            <OrderManagement />
          </RoleBasedRoute>
        }
      />
    </Routes>
  );
};

export default AppRouter;
