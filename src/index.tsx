import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import NavBar from './navbar.tsx';
import home from './home.tsx';
import allWork from './allWork.tsx';


function App() {
  return (
    <>
      <header>
        <NavBar/>
      </header>

      <main>
      <div>
        <Routes>
          <Route path = "/" element={ home() }/>
          <Route path = "/projects" element={ allWork() }></Route>
        </Routes>
      </div>
      </main>
    </>
  );
}

const container = document.getElementById('root')!;
createRoot(container).render(
    <StrictMode>
        <BrowserRouter>
        <App/>
        </BrowserRouter>
    </StrictMode>
);
