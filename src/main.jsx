import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import './index.css'
import App from './App.jsx'
import { router } from "./router";
import { RouterProvider } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <>
      <RouterProvider router={router}/>
      <StrictMode>
        <App/>
      </StrictMode>
  </>
)
