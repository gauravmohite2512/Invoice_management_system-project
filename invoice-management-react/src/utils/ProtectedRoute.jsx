import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getRoleHomePath } from "./roleConfig";
const ProtectedRoute = (props) => {
     const navigate = useNavigate();
     const location = useLocation();
     const [isLoggedIn, setIsLoggedIn] = useState(false);
     const checkUserToken = () => {
          const userToken = localStorage.getItem('user-token');
          const role = localStorage.getItem('role');
          if (!userToken || userToken === 'undefined' || !role) {
               setIsLoggedIn(false);
               return navigate('/login');
          }
          if (props.allowedRoles && !props.allowedRoles.includes(role)) {
               return navigate(getRoleHomePath(role), { replace: true, state: { from: location.pathname } });
          }
          setIsLoggedIn(true);
     }
     useEffect(() => {
          checkUserToken();
          // eslint-disable-next-line react-hooks/exhaustive-deps
     }, [isLoggedIn, location.pathname]);
     return (
          <React.Fragment>
               {
                    isLoggedIn ? props.children : null
               }
          </React.Fragment>
     );
}
export default ProtectedRoute;
