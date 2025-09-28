const AdminPage = {
    currentView: 'dashboard', // dashboard, products, services
    
    // Sample data untuk demo
    products: [
        { id: 1, name: 'X-Ray Machine Digital', category: 'Radiologi', price: 'Rp 250.000.000', status: 'Tersedia', stock: 5 },
        { id: 2, name: 'Ventilator ICU', category: 'ICU', price: 'Rp 180.000.000', status: 'Tersedia', stock: 3 },
        { id: 3, name: 'Ultrasound 4D', category: 'Radiologi', price: 'Rp 120.000.000', status: 'Pre-Order', stock: 0 },
        { id: 4, name: 'Defibrillator', category: 'Emergency', price: 'Rp 45.000.000', status: 'Tersedia', stock: 8 }
    ],
    
    services: [
        { id: 1, name: 'Maintenance Rutin', description: 'Perawatan berkala peralatan medis', price: 'Rp 2.500.000/bulan', status: 'Aktif' },
        { id: 2, name: 'Kalibrasi Alat', description: 'Kalibrasi dan sertifikasi peralatan', price: 'Rp 1.500.000/alat', status: 'Aktif' },
        { id: 3, name: 'Emergency Repair', description: 'Perbaikan darurat 24/7', price: 'Rp 5.000.000/panggilan', status: 'Aktif' },
        { id: 4, name: 'Training Operator', description: 'Pelatihan penggunaan alat medis', price: 'Rp 3.000.000/sesi', status: 'Aktif' }
    ],
    
    setView: function(view) {
        this.currentView = view;
        renderApp();
    },
    
    render: function() {
        if (!AuthContext.isLoggedIn) {
            return `
                <div class="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div class="text-center">
                        <div class="text-6xl mb-4">🔒</div>
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">Akses Ditolak</h2>
                        <p class="text-gray-600 mb-6">Anda harus login terlebih dahulu untuk mengakses Admin Panel.</p>
                        <button onclick="Header.handleLogin()" class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            🔐 Login Sekarang
                        </button>
                    </div>
                </div>
            `;
        }
        
        return `
            <div class="bg-gray-50 min-h-screen">
                <!-- Header -->
                <div class="bg-gradient-to-r from-purple-600 to-pink-600 py-12">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                        <h1 class="text-4xl font-bold mb-4">Admin Panel</h1>
                        <p class="text-xl opacity-90">
                            Selamat datang, ${AuthContext.user.name}! Kelola produk & layanan di sini.
                        </p>
                    </div>
                </div>

                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    
                    <!-- Navigation Tabs -->
                    <div class="bg-white rounded-lg shadow-md mb-8">
                        <div class="flex border-b border-gray-200">
                            <button
                                onclick="AdminPage.setView('dashboard')"
                                class="flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                                    this.currentView === 'dashboard'
                                        ? 'border-b-2 border-purple-600 text-purple-600 bg-purple-50'
                                        : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                                }"
                            >
                                <span>📊</span>
                                <span>Dashboard</span>
                            </button>
                            <button
                                onclick="AdminPage.setView('products')"
                                class="flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                                    this.currentView === 'products'
                                        ? 'border-b-2 border-purple-600 text-purple-600 bg-purple-50'
                                        : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                                }"
                            >
                                <span>🏥</span>
                                <span>Kelola Produk</span>
                            </button>
                            <button
                                onclick="AdminPage.setView('services')"
                                class="flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                                    this.currentView === 'services'
                                        ? 'border-b-2 border-purple-600 text-purple-600 bg-purple-50'
                                        : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                                }"
                            >
                                <span>🛠️</span>
                                <span>Kelola Layanan</span>
                            </button>
                        </div>
                    </div>
                    
                    ${this.renderContent()}
                </div>
            </div>
        `;
    },
    
    renderContent: function() {
        switch(this.currentView) {
            case 'dashboard':
                return this.renderDashboard();
            case 'products':
                return this.renderProducts();
            case 'services':
                return this.renderServices();
            default:
                return this.renderDashboard();
        }
    },
    
    renderDashboard: function() {
        return `
            <!-- Quick Stats -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
                <div class="bg-white rounded-lg shadow-md p-6">
                    <div class="flex items-center">
                        <div class="bg-blue-100 p-3 rounded-lg">
                            <span class="text-2xl">🏥</span>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-lg font-semibold text-gray-900">Total Produk</h3>
                            <p class="text-3xl font-bold text-blue-600">${this.products.length}</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-md p-6">
                    <div class="flex items-center">
                        <div class="bg-green-100 p-3 rounded-lg">
                            <span class="text-2xl">🛠️</span>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-lg font-semibold text-gray-900">Total Layanan</h3>
                            <p class="text-3xl font-bold text-green-600">${this.services.length}</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-md p-6">
                    <div class="flex items-center">
                        <div class="bg-yellow-100 p-3 rounded-lg">
                            <span class="text-2xl">📦</span>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-lg font-semibold text-gray-900">Stok Tersedia</h3>
                            <p class="text-3xl font-bold text-yellow-600">${this.products.reduce((sum, p) => sum + p.stock, 0)}</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-md p-6">
                    <div class="flex items-center">
                        <div class="bg-purple-100 p-3 rounded-lg">
                            <span class="text-2xl">✅</span>
                        </div>
                        <div class="ml-4">
                            <h3 class="text-lg font-semibold text-gray-900">Layanan Aktif</h3>
                            <p class="text-3xl font-bold text-purple-600">${this.services.filter(s => s.status === 'Aktif').length}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="grid md:grid-cols-2 gap-6">
                <div class="bg-white rounded-lg shadow-md p-6">
                    <h3 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                        <span class="mr-2">🏥</span>
                        Produk Terbaru
                    </h3>
                    <div class="space-y-3">
                        ${this.products.slice(0, 3).map(product => `
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <div class="font-medium text-gray-900">${product.name}</div>
                                    <div class="text-sm text-gray-600">${product.category}</div>
                                </div>
                                <div class="text-right">
                                    <div class="font-semibold text-blue-600">${product.price}</div>
                                    <div class="text-sm text-gray-500">Stok: ${product.stock}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <button onclick="AdminPage.setView('products')" class="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Lihat Semua Produk
                    </button>
                </div>
                
                <div class="bg-white rounded-lg shadow-md p-6">
                    <h3 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                        <span class="mr-2">🛠️</span>
                        Layanan Aktif
                    </h3>
                    <div class="space-y-3">
                        ${this.services.slice(0, 3).map(service => `
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <div class="font-medium text-gray-900">${service.name}</div>
                                    <div class="text-sm text-gray-600">${service.description}</div>
                                </div>
                                <div class="text-right">
                                    <div class="font-semibold text-green-600">${service.price}</div>
                                    <div class="text-sm text-green-500">${service.status}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <button onclick="AdminPage.setView('services')" class="w-full mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                        Lihat Semua Layanan
                    </button>
                </div>
            </div>
        `;
    },
    
    renderProducts: function() {
        return `
            <div class="bg-white rounded-lg shadow-md">
                <!-- Header -->
                <div class="p-6 border-b border-gray-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-2xl font-bold text-gray-900 flex items-center">
                                <span class="mr-3">🏥</span>
                                Kelola Produk
                            </h2>
                            <p class="text-gray-600 mt-1">Tambah, edit, atau hapus produk medis</p>
                        </div>
                        <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                            <span>➕</span>
                            <span>Tambah Produk</span>
                        </button>
                    </div>
                </div>
                
                <!-- Products Table -->
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produk</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harga</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stok</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            ${this.products.map(product => `
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <div class="font-medium text-gray-900">${product.name}</div>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                            ${product.category}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-gray-900 font-semibold">
                                        ${product.price}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="text-gray-900 font-medium">${product.stock} unit</span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="px-2 py-1 text-xs font-medium rounded-full ${
                                            product.status === 'Tersedia' 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-yellow-100 text-yellow-800'
                                        }">
                                            ${product.status}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div class="flex space-x-2">
                                            <button class="text-blue-600 hover:text-blue-900 px-2 py-1 rounded hover:bg-blue-50">
                                                ✏️ Edit
                                            </button>
                                            <button class="text-red-600 hover:text-red-900 px-2 py-1 rounded hover:bg-red-50">
                                                🗑️ Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },
    
    renderServices: function() {
        return `
            <div class="bg-white rounded-lg shadow-md">
                <!-- Header -->
                <div class="p-6 border-b border-gray-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-2xl font-bold text-gray-900 flex items-center">
                                <span class="mr-3">🛠️</span>
                                Kelola Layanan
                            </h2>
                            <p class="text-gray-600 mt-1">Tambah, edit, atau hapus layanan maintenance</p>
                        </div>
                        <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
                            <span>➕</span>
                            <span>Tambah Layanan</span>
                        </button>
                    </div>
                </div>
                
                <!-- Services Grid -->
                <div class="p-6">
                    <div class="grid md:grid-cols-2 gap-6">
                        ${this.services.map(service => `
                            <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                <div class="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 class="text-lg font-semibold text-gray-900">${service.name}</h3>
                                        <p class="text-gray-600 text-sm mt-1">${service.description}</p>
                                    </div>
                                    <span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                                        ${service.status}
                                    </span>
                                </div>
                                
                                <div class="mb-4">
                                    <div class="text-xl font-bold text-green-600">${service.price}</div>
                                </div>
                                
                                <div class="flex space-x-2">
                                    <button class="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center space-x-1">
                                        <span>✏️</span>
                                        <span>Edit</span>
                                    </button>
                                    <button class="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm flex items-center justify-center space-x-1">
                                        <span>🗑️</span>
                                        <span>Hapus</span>
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
};