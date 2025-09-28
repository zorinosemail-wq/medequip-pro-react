// Authentication State Management
const AuthContext = {
    isLoggedIn: false,
    user: null,
    
    login: function(username, password) {
        // Demo credentials - dalam aplikasi nyata, ini harus divalidasi di server
        const validCredentials = [
            { username: 'admin', password: 'admin123', role: 'admin', name: 'Administrator' },
            { username: 'manager', password: 'manager123', role: 'manager', name: 'Manager' },
            { username: 'demo', password: 'demo123', role: 'admin', name: 'Demo User' }
        ];
        
        const user = validCredentials.find(cred => 
            cred.username === username && cred.password === password
        );
        
        if (user) {
            this.isLoggedIn = true;
            this.user = { ...user };
            localStorage.setItem('medequip_auth', JSON.stringify(this.user));
            return { success: true, user: this.user };
        }
        
        return { success: false, message: 'Username atau password salah' };
    },
    
    logout: function() {
        this.isLoggedIn = false;
        this.user = null;
        localStorage.removeItem('medequip_auth');
    },
    
    checkAuth: function() {
        const stored = localStorage.getItem('medequip_auth');
        if (stored) {
            this.user = JSON.parse(stored);
            this.isLoggedIn = true;
            return true;
        }
        return false;
    }
};

// Login Modal Component
const LoginModal = {
    isOpen: false,
    username: '',
    password: '',
    error: '',
    isLoading: false,
    
    open: function() {
        this.isOpen = true;
        this.username = '';
        this.password = '';
        this.error = '';
        this.isLoading = false;
        renderApp();
    },
    
    close: function() {
        this.isOpen = false;
        renderApp();
    },
    
    handleSubmit: function(e) {
        e.preventDefault();
        this.error = '';
        this.isLoading = true;
        renderApp();
        
        // Simulate loading delay
        setTimeout(() => {
            const result = AuthContext.login(this.username, this.password);
            
            if (result.success) {
                this.close();
                AppState.currentPage = 'admin';
            } else {
                this.error = result.message;
                // Add shake animation to form
                const form = document.querySelector('.login-form');
                if (form) {
                    form.classList.add('shake');
                    setTimeout(() => form.classList.remove('shake'), 500);
                }
            }
            
            this.isLoading = false;
            renderApp();
        }, 1000);
    },
    
    render: function() {
        if (!this.isOpen) return '';
        
        return `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div class="bg-white rounded-xl max-w-md w-full login-animation">
                    
                    <!-- Header -->
                    <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-xl">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-3">
                                <div class="bg-white bg-opacity-20 p-2 rounded-lg">
                                    <span class="text-2xl">🔐</span>
                                </div>
                                <div>
                                    <h2 class="text-xl font-bold">Login Admin</h2>
                                    <p class="text-blue-100 text-sm">Masuk ke panel administrator</p>
                                </div>
                            </div>
                            <button onclick="LoginModal.close()" class="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Form -->
                    <form class="login-form p-6" onsubmit="LoginModal.handleSubmit(event)">
                        
                        <!-- Demo Credentials Info -->
                        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                            <div class="flex items-start space-x-2">
                                <span class="text-blue-600 text-lg">💡</span>
                                <div>
                                    <h4 class="font-semibold text-blue-900 mb-2">Demo Credentials:</h4>
                                    <div class="text-sm text-blue-800 space-y-1">
                                        <div><strong>admin</strong> / admin123</div>
                                        <div><strong>manager</strong> / manager123</div>
                                        <div><strong>demo</strong> / demo123</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        ${this.error ? `
                            <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                                <div class="flex items-center space-x-2">
                                    <span>❌</span>
                                    <span>${this.error}</span>
                                </div>
                            </div>
                        ` : ''}
                        
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    required
                                    value="${this.username}"
                                    oninput="LoginModal.username = this.value"
                                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                    placeholder="Masukkan username"
                                    ${this.isLoading ? 'disabled' : ''}
                                />
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    required
                                    value="${this.password}"
                                    oninput="LoginModal.password = this.value"
                                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                    placeholder="Masukkan password"
                                    ${this.isLoading ? 'disabled' : ''}
                                />
                            </div>
                        </div>
                        
                        <div class="flex space-x-3 mt-6">
                            <button
                                type="button"
                                onclick="LoginModal.close()"
                                class="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                ${this.isLoading ? 'disabled' : ''}
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                class="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                ${this.isLoading ? 'disabled' : ''}
                            >
                                ${this.isLoading ? `
                                    <div class="flex items-center justify-center space-x-2">
                                        <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Memverifikasi...</span>
                                    </div>
                                ` : 'Masuk'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    }
};