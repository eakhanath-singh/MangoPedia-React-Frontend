export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  CART: "/cart",
  CHECKOUT: "/checkout",
  MENU_MANAGEMENT: "/menu-management",
  MENU_DETAILS: "/menu/:id",
  ORDER_CONFIRMATION: "/order-confrimation",
  ORDER_MANAGEMENT: "/order-management",
};

export const API_BASE_URL = "https://localhost:7282";

export const CATEGORY = ["Appetizer", "Entrée", "Dessert"];

export const ROLES = {
  ADMIN: "Admin",
  CUSTOMER: "Customer",
};

export const SPECIAL_TAG = [
  "",
  "Best Seller",
  "Top Rated",
  "Chef's Special",
  "New",
];

export const STORAGE_KEYS = {
  TOKEN: "token-mango",
  USER: "user-mango",
};

export const ORDER_STATUS = {
  CONFIRMED: "Confirmed",
  READY_FOR_PICKUP: "ReadyForPickUp",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export const ORDER_STATUS_OPTIONS = [
  {
    value: ORDER_STATUS.CONFIRMED,
    label: ORDER_STATUS.CONFIRMED,
    color: "warning",
  },
  {
    value: ORDER_STATUS.READY_FOR_PICKUP,
    label: ORDER_STATUS.READY_FOR_PICKUP,
    color: "info",
  },
  {
    value: ORDER_STATUS.COMPLETED,
    label: ORDER_STATUS.COMPLETED,
    color: "success",
  },
  {
    value: ORDER_STATUS.CANCELLED,
    label: ORDER_STATUS.CANCELLED,
    color: "danger",
  },
];
