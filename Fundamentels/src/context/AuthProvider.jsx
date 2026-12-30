import { useState } from "react";
import AuthContext from "./AuthContext";
function AuthProvider({ children }) {
  const [isLoging, setIsLoging] = useState(() => {
    const userdata = localStorage.getItem("userData");
    return userdata ? JSON.parse(userdata) : null;
  });
  function loginUser(user) {
    localStorage.setItem("userData", JSON.stringify(user));
    setIsLoging(user);
  }
  function logoutUser() {
    localStorage.removeItem("userData");
    setIsLoging(null);
  }
  return (
    <AuthContext.Provider value={{ isLoging, loginUser,logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}
export default AuthProvider;
