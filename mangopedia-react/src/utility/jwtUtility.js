import { jwtDecode } from "jwt-decode";
// to create a react JWT decoder
const decodeJWT = (token) => {
  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};

// to check token expiry
export const isTokenExpired = (token) => {
  const decodedToken = decodeJWT(token);
  return !decodedToken?.exp || decodedToken.exp * 1000 < Date.now();
};

// to get  information from Token, id, name, email, Expiry value

export const getUserInformationFromToken = (token) => {
  const decodedToken = decodeJWT(token);
  if (!decodedToken) return null;

  return {
    id: decodedToken.id,
    name: decodedToken.fullname,
    email: decodedToken.email,
    role: decodedToken.role,
    exp: decodedToken.exp,
  };
};
