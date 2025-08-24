// // src/components/AuthHandler.jsx
// import { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import jwt from 'jsonwebtoken';
// import { loginSuccess, logout } from './store/slices/authSlice';
// import api from './api/api';

// const AuthHandler = ({ children }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

//   useEffect(() => {
//     const initializeAuth = async () => {
//       const token = localStorage.getItem('token');
      
//       if (token) {
//         try {
//           // Verify token is not expired
//           const decoded = jwt.decode(token);
//           if (decoded.exp * 1000 < Date.now()) {
//             throw new Error('Token expired');
//           }

//           // Optionally verify with backend
//         //   const response = await api.get('/auth/verify');
          
//           dispatch(loginSuccess({ 
//             token,
//             user: response.data.user 
//           }));
          
//         } catch (error) {
//           localStorage.removeItem('token');
//           dispatch(logout());
//           navigate('/');
//         }
//       }
//     };

//     initializeAuth();
//   }, [dispatch, navigate]);

// //   // Add response interceptor for 401 errors
// //   useEffect(() => {
// //     const interceptor = api.interceptors.response.use(
// //       response => response,
// //       error => {
// //         if (error.response?.status === 401) {
// //           localStorage.removeItem('token');
// //           dispatch(logout());
// //           navigate('/');
// //         }
// //         return Promise.reject(error);
// //       }
// //     );

// //     return () => {
// //       api.interceptors.response.eject(interceptor);
// //     };
// //   }, [dispatch, navigate]);

//   return children;
// };

// export default AuthHandler;