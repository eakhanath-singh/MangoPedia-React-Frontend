import { Link, NavLink, useNavigate } from "react-router-dom";
import { ROLES, ROUTES } from "../../utility/constants";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/slice/authSlice";
import { toggleTheme } from "../../store/slice/themeSlice";

function Header() {
  // using selector to get auth slice values , help of redux tool
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  // using selector to get cart slice values , help of redux tool
  const { totalItems } = useSelector((state) => state.cart);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.HOME);
  };
  //console.log(isAuthenticated, user);
  return (
    <nav className="navbar navbar-expand-lg  border-bottom shadow-sm">
      <div className="container py-2">
        <NavLink
          className="navbar-brand d-flex align-items-center gap-2"
          to={ROUTES.HOME}
        >
          <i className="bi bi-fire text-primary fs-4"></i>
          <span className="fw-bold">MangoFusion</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to={ROUTES.ORDER_MANAGEMENT}>
                My Orders
              </NavLink>
            </li>
          </ul>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            {/* Theme toggle visible for all users */}

            <li className="nav-item me-lg-2">
              <NavLink
                className={`nav-link position-relative d-flex align-items-center justify-content-center bg-primary-subtle border-0 rounded-circle `}
                style={{ width: "44px", height: "44px" }}
                to={ROUTES.CART}
              >
                <i className="bi bi-cart3 fs-5"></i>

                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger text-white shadow-sm"
                  style={{ fontSize: "0.7rem" }}
                >
                  {totalItems > 0 ? totalItems : 0}
                </span>
              </NavLink>
            </li>
            {isAuthenticated ? (
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle btn btn-link d-flex align-items-center gap-2"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-circle fs-5 text-primary"></i>
                  <span className="text-truncate" style={{ maxWidth: "120px" }}>
                    Hello {user?.name ? user.name.split(" ")?.[0] : "User"}
                  </span>
                </button>
                <ul
                  className="dropdown-menu dropdown-menu-end shadow border rounded-3 p-2 small"
                  style={{
                    minWidth: "220px",
                    zIndex: 1050,
                    "--bs-dropdown-link-active-bg":
                      "rgba(var(--bs-primary-rgb), .12)",
                    "--bs-dropdown-link-active-color": "var(--bs-body-color)",
                    "--bs-dropdown-link-hover-bg":
                      "rgba(var(--bs-primary-rgb), .08)",
                  }}
                >
                  {/* Removed header (avatar/name/role) for a cleaner minimal dropdown */}
                  {user?.role == ROLES.ADMIN && (
                    <>
                      <li>
                        <NavLink
                          className="nav-link dropdown-item d-flex align-items-center gap-2 rounded-2"
                          to={ROUTES.ORDER_MANAGEMENT}
                        >
                          <i className="bi bi-speedometer2 text-primary"></i>
                          <span>Order Management</span>
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className="nav-link dropdown-item d-flex align-items-center gap-2 rounded-2"
                          to={ROUTES.MENU_MANAGEMENT}
                        >
                          <i className="bi bi-list-ul text-primary"></i>
                          <span>Menu Management</span>
                        </NavLink>
                      </li>
                      <li>
                        <hr className="dropdown-divider my-2" />
                      </li>
                    </>
                  )}

                  <li>
                    <button
                      onClick={handleLogout}
                      className="dropdown-item d-flex align-items-center gap-2 text-danger rounded-2"
                    >
                      <i className="bi bi-box-arrow-right"></i>
                      <span>Logout</span>
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to={ROUTES.LOGIN}>
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to={ROUTES.REGISTER}>
                    Register
                  </NavLink>
                </li>
              </>
            )}
            <li className="nav-item me-lg-2">
              <button
                className="nav-link btn btn-link d-flex align-items-center p-0"
                onClick={() => dispatch(toggleTheme())}
              >
                <i className="bi bi-moon-stars fs-5"></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
