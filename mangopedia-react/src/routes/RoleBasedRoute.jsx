import { Children } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTES } from "../utility/constants";

function RoleBasedRoute({ allowedRoles, children }) {
  //{children}

  // using selector to get auth slice values , help of redux tool
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const location = useLocation();

  // checking for is isAuthenticated user
  if (!isAuthenticated) {
    // adding state of current pathname
    return (
      <Navigate to={ROUTES.LOGIN} state={{ from: location.pathname }} replace />
    );
  }

  // checking for the role form allowedRoles
  // checking only for the pages which need the roles access like MenuManagement page
  // else we will make available for every one like Cart page
  const hasRequiredRole = allowedRoles
    ? Array.isArray(allowedRoles)
      ? allowedRoles.includes(user?.role)
      : user?.role === allowedRoles
    : true;
  if (!hasRequiredRole && allowedRoles) {
    return (
      <div className="container py-5" style={{ marginTop: "80px" }}>
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <div className="card border-danger">
              <div className="card-body p-5">
                <i
                  className="bi bi-shield-exclamation text-danger"
                  style={{ fontSize: "64px" }}
                ></i>
                <h1 className="text-danger mt-3">Access Denied</h1>
                <p className="text-muted mb-3">
                  You don't have permission to access this page.
                </p>
                <div className="p-3 rounded mb-4">
                  <p className="mb-1">
                    <strong>Your role: </strong>
                    <span className="badge bg-secondary ms-1">
                      {user?.role || "Unknown"}
                    </span>
                  </p>
                  <p className="mb-0">
                    <strong>Required roles: </strong>
                    {Array.isArray(allowedRoles) ? (
                      allowedRoles.map((role) => (
                        <strong key={role} className="badge bg-primary ms-1">
                          {" "}
                          {role}
                        </strong>
                      ))
                    ) : (
                      <strong className="badge bg-primary ms-1">
                        {allowedRoles}
                      </strong>
                    )}
                  </p>
                </div>
                <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                  <button
                    className="btn btn-secondary"
                    onClick={() => window.history.back()}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Go Back
                  </button>
                  <Link to={ROUTES.HOME} className="btn btn-primary">
                    <i className="bi bi-house me-2"></i>
                    Go Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return children;
}

export default RoleBasedRoute;
