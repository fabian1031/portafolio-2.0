import { Outlet } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

export default function App() {
  return (
    <ThemeProvider>
      <div className="bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <Navbar />
        <Outlet />
        <Footer />
        <ChatWidget />
      </div>
    </ThemeProvider>
  );
}
