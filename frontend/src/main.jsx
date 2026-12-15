import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import AuthContextProvider from './context/AuthContext.jsx';
import TaskContextProvider from './context/TaskContext.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <TaskContextProvider>
        <ToastContainer/>
        <App />
      </TaskContextProvider>
    </AuthContextProvider>
  </BrowserRouter>,

)
