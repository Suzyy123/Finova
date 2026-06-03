import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { Provider } from "react-redux";
import { store } from "./components/Store";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./components/auth/AuthProvider";

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </Provider>
);
