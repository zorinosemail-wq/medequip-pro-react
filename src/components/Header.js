import React, { useState } from 'react';

// 1. Update component signature with new props: isLoggedIn, user, onAdminClick, onLogout
const Header = ({ currentPage, setCurrentPage, isLoggedIn, user, onAdminClick, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // 2. Remove 'admin' from navigationItems as it will be a dedicated action button
    const navigationItems = [
        { id: 'home', label: 'Beranda', icon: '🏠' },
        { id: 'products', label: 'Produk', icon: '🏥' },
        { id: 'services', label: 'Layanan', icon: '🛠️' },
        { id: 'about', label: 'Tentang', icon: 'ℹ️' },
        { id: 'contact', label: 'Kontak', icon: '📞' },
    ];

    const handleNavigation = (pageId) => {
        setCurrentPage(pageId);
        setIsMenuOpen(false); // Close mobile menu after navigation
    };
    
    // Helper function for Admin Button action (and closes mobile menu if open)
    const handleAdminClick = () => {
        onAdminClick();
        setIsMenuOpen(false);
    };

    // Determine if the current page is the Admin Dashboard or Login page for styling
    // This assumes your admin/login pages use these page IDs
    const isAdminActive = currentPage === 'admin-dashboard' || currentPage === 'login';

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">

                    {/* Logo */}
                    <div
                        onClick={() => handleNavigation('home')}
                        className="flex items-center space-x-3 cursor-pointer"
                    >
                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg shadow-md">
                            <span className="text-white text-2xl">🏥</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">MedEquip Pro</h1>
                            <p className="text-sm text-gray-600">Medical Equipment Solutions</p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-2">
                        {/* Regular Navigation Items */}
                        {navigationItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavigation(item.id)}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                    currentPage === item.id
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                                        : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                                }`}
                            >
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
                            </button>
                        ))}
                        
                        {/* Dedicated Admin Panel Button (Calls onAdminClick) */}
                        {!isLoggedIn && (
                            <button
                                onClick={onAdminClick}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ml-4 ${
                                    isAdminActive
                                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                                        : 'text-gray-700 hover:bg-gray-100 hover:text-purple-600'
                                }`}
                            >
                                <span>🔧</span>
                                <span>Admin Panel</span>
                                <span className={`ml-1 px-2 py-1 text-xs rounded-full ${isAdminActive ? 'bg-white text-purple-600 font-semibold' : 'bg-purple-100 text-purple-600'}`}>
                                    Login
                                </span>
                            </button>
                        )}

                        {/* User Info & Logout (Conditional) */}
                        {isLoggedIn && user && (
                            <div className="ml-4 pl-4 border-l border-gray-200 flex items-center space-x-3">
                                <div className="flex items-center space-x-2 text-sm">
                                    {/* User Avatar */}
                                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-md">
                                        <span className="text-white font-semibold text-lg">
                                            {/* Safely get the first letter of the name and make it uppercase */}
                                            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                        </span>
                                    </div>
                                    {/* User Details */}
                                    <div>
                                        <div className="font-medium text-gray-900">{user.name || 'Pengguna'}</div>
                                        <div className="text-xs text-gray-500 capitalize">{user.role || 'user'}</div>
                                    </div>
                                </div>
                                
                                {/* Logout Button */}
                                <button
                                    onClick={onLogout}
                                    className="flex items-center space-x-1 px-3 py-2 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors font-medium shadow-sm"
                                >
                                    <span>🚪</span>
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-gray-200 py-4">
                        <nav className="flex flex-col space-y-2">
                            
                            {/* User Info - Mobile (if logged in) */}
                            {isLoggedIn && user && (
                                <div className="p-4 bg-gray-50 rounded-lg mb-2 flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        {/* User Avatar */}
                                        <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-md">
                                            <span className="text-white font-semibold text-xl">
                                                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                            </span>
                                        </div>
                                        {/* User Details */}
                                        <div>
                                            <div className="font-bold text-gray-900">{user.name || 'Pengguna'}</div>
                                            <div className="text-sm text-gray-500 capitalize">{user.role || 'user'}</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={onLogout}
                                        className="flex items-center space-x-1 px-3 py-2 text-sm text-red-600 bg-red-100 hover:bg-red-200 rounded-lg transition-colors font-medium"
                                    >
                                        <span>🚪</span>
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}

                            {/* Regular Navigation Items - Mobile */}
                            {navigationItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleNavigation(item.id)}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 text-left ${
                                        currentPage === item.id
                                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                                            : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                                    }`}
                                >
                                    <span className="text-xl">{item.icon}</span>
                                    <span>{item.label}</span>
                                </button>
                            ))}
                            
                            {/* Dedicated Admin Panel Button - Mobile */}
                            {!isLoggedIn && (
                                <button
                                    onClick={handleAdminClick}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 text-left w-full ${
                                        isAdminActive
                                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                                            : 'text-gray-700 hover:bg-gray-100 hover:text-purple-600'
                                    }`}
                                >
                                    <span className="text-xl">🔧</span>
                                    <span>Admin Panel</span>
                                    <span className={`ml-auto px-2 py-1 text-xs rounded-full ${isAdminActive ? 'bg-white text-purple-600 font-semibold' : 'bg-purple-100 text-purple-600'}`}>
                                        Login
                                    </span>
                                </button>
                            )}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
