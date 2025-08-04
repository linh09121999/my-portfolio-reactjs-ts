import React, { Suspense} from 'react';
import { Route, Routes, Navigate, Outlet, BrowserRouter } from 'react-router-dom';
import { BackToTop, ScrollProgress } from './action';
import { Footer, Header, Nav, BottomNavigations } from './components';
import { useGlobal } from './context/GlobalContext';
import "../src/assets/css/index.css"

const Portfolio = React.lazy(() => import('./view/index'));

const ProtectedRoute: React.FC = () => {
  const { isMobile } = useGlobal();
  return (
    <div className="flex flex-col font-sans body-cv leading-relaxed scroll-smooth m-0 p-0">
      {/* <!-- Header --> */}
      <ScrollProgress />
      <BackToTop />
      <Header />
      {isMobile == false ? <Nav /> : <BottomNavigations />}
      <Outlet />
      <Footer />
    </div>

  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter >
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<ProtectedRoute />}>
            <Route index element={<Navigate to="/portfolio" replace />} />
            <Route path="/portfolio" element={<Portfolio />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter >
  )
};

export default App
