import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AdminProductManager from './components/AdminProductManager';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import ServicePage from './pages/ServicePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import Footer from './components/Footer';
import './App.css';

function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [user, setUser] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Check authentication saat app load
    useEffect(() => {
        const storedAuth = localStorage.getItem('medequip_auth');
        if (storedAuth) {
            const userData = JSON.parse(storedAuth);
            setUser(userData);
            setIsLoggedIn(true);
        }
    }, []);

    const handleLoginSuccess = (userData) => {
        setUser(userData);
        setIsLoggedIn(true);
        setCurrentPage('admin-dashboard');
    };

    const handleLogout = () => {
        localStorage.removeItem('medequip_auth');
        setUser(null);
        setIsLoggedIn(false);
        setCurrentPage('home');
    };

    const handleAdminClick = () => {
        if (isLoggedIn) {
            setCurrentPage('admin-dashboard');
        } else {
            setCurrentPage('login');
        }
    };

    return (
        <div className="App">
            <Header 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage}
                isLoggedIn={isLoggedIn}
                user={user}
                onAdminClick={handleAdminClick}
                onLogout={handleLogout}
            />
            
            {/* Render halaman berdasarkan currentPage */}
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'products' && <ProductPage />}
            {currentPage === 'services' && <ServicePage />}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'contact' && <ContactPage />}
            {currentPage === 'login' && (
                <LoginPage 
                    onLoginSuccess={handleLoginSuccess}
                    onBack={() => setCurrentPage('home')}
                />
            )}
            {currentPage === 'admin-dashboard' && isLoggedIn && (
                <AdminDashboard 
                    user={user}
                    onLogout={handleLogout}
                />
            )}
            {currentPage === 'admin' && <AdminProductManager />}
            
            <Footer currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </div>
    );
}

export default App;