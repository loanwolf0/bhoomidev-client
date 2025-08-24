import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
import App from './App';
import store from './store';
import theme from './theme';
import { Toaster } from 'react-hot-toast';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        {/* <ThemeProvider theme={theme}> */}
          {/* <CssBaseline /> */}
          <App />
          <Toaster position="top-right" />
        {/* </ThemeProvider> */}
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
); 