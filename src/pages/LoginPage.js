import React, { useState } from 'react';

const LoginPage = ({ onLoginSuccess, onBack }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Demo credentials
    const validCredentials = [
        { username: 'admin', password: 'admin123', name: 'Administrator', role: 'admin' },
        { username: 'manager', password: 'manager123', name: 'Manager', role: 'manager' },
        { username: 'demo', password: 'demo123', name: 'Demo User', role: 'admin' }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError(''); // Clear error saat user mengetik
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulasi loading
        setTimeout(() => {
            const user = validCredentials.find(cred => 
                cred.username === formData.username && cred.password === formData.password
            );

            if (user) {
                // Simpan ke localStorage
                localStorage.setItem('medequip_auth', JSON.stringify(user));
                onLoginSuccess(user);
            } else {
                setError('Username atau password salah');
            }
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
                
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 text-center">
                    <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">🔐</span>
                    </div>
                    <h1 className="text-2xl font-bold mb-2">Login Admin</h1>
                    <p className="text-blue-100">Masuk ke panel administrator</p>
                </div>

                {/* Form */}
                <div className="p-8">
                    
                    {/* Demo Credentials Info */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                        <div className="flex items-start space-x-2">
                            <span className="text-blue-600 text-lg">💡</span>
                            <div>
                                <h4 className="font-semibold text-blue-900 mb-2">Demo Credentials:</h4>
                                <div className="text-sm text-blue-800 space-y-1">
                                    <div><strong>admin</strong> / admin123</div>
                                    <div><strong>manager</strong> / manager123</div>
                                    <div><strong>demo</strong> / demo123</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 animate-shake">
                            <div className="flex items-center space-x-2">
                                <span>❌</span>
                                <span>{error}</span>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                name="username"
                                required
                                value={formData.username}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                placeholder="Masukkan username"
                                disabled={isLoading}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                placeholder="Masukkan password"
                                disabled={isLoading}
                            />
                        </div>

                        <div className="flex space-x-3">
                            <button
                                type="button"
                                onClick={onBack}
                                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                                disabled={isLoading}
                            >
                                Kembali
                            </button>
                            <button
                                type="submit"
                                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Memverifikasi...</span>
                                    </div>
                                ) : (
                                    'Masuk'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;