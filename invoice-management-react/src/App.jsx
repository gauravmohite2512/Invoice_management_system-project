import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getRoleHomePath } from "./utils/roleConfig";

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const checkUserToken = () => {
      const userToken = localStorage.getItem('user-token');
      const role = localStorage.getItem('role');
      if (!userToken || userToken === 'undefined' || !role) {
        return navigate('/login');
      }
      return navigate(getRoleHomePath(role));
    };
    checkUserToken();
  }, []);

}

export default App;
