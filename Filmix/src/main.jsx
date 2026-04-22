import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import IndexContents from './Components'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import RegisterContents from './Components/register';
import LoginContents from './Components/login';

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IndexContents/>}/>
        <Route path="reg" element={<RegisterContents/>}/>
        <Route path="log" element={<LoginContents/>}/>
      </Routes>
    </BrowserRouter>
  </>
)
