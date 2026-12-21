import {
  Navigate,
  useLocation
} from "react-router-dom";

import { isTokenValid } from "../helpers/jwt.js";

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!isTokenValid()) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}