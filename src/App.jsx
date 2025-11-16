import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      {/* Navbar will be on all pages */}
      <Navbar />

      {/* The <Outlet> component renders the active page */}
      {/* We set a min-height to push the footer down on short pages */}
      <div className="min-h-[calc(100vh-340px)]">
        <Outlet />
      </div>

      {/* Footer will be on all pages */}
      <Footer />
    </div>
  )
}

export default App