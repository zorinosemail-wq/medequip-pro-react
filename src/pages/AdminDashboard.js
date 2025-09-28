
import React, { useState, useEffect } from 'react';

const AdminProductManager = () => {
    const [products, setProducts] = useState([]);
    const [services, setServices] = useState([]);
    const [activeTab, setActiveTab] = useState('products');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    // Categories for products and services
    const productCategories = {
        'respiratory': 'Sistem Pernapasan',
        'imaging': 'Pencitraan Medis',
        'emergency': 'Peralatan Darurat',
        'monitoring': 'Monitoring Pasien',
        'surgical': 'Peralatan Bedah'
    };

    const serviceCategories = {
        'maintenance': 'Maintenance & Kalibrasi',
        'installation': 'Instalasi & Setup',
        'training': 'Training & Edukasi',
        'consultation': 'Konsultasi Teknis',
        'support': 'Technical Support'
    };

    // Initialize with sample data
    useEffect(() => {
        // Sample products data
        setProducts([
            {
                id: 1,
                name: 'Ventilator ICU Pro',
                category: 'respiratory',
                price: 'Rp 450.000.000',
                image: '🫁',
                description: 'Ventilator canggih untuk perawatan intensif dengan teknologi terdepan.',
                features: ['Mode Ventilasi Lengkap', 'Monitoring Real-time', 'Alarm Sistem'],
                specifications: {
                    'Tidal Volume': '50-2000 mL',
                    'Respiratory Rate': '1-100 bpm',
                    'PEEP': '0-50 cmH2O'
                },
                warranty: '2 Tahun',
                certification: 'CE, FDA, ISO 13485',
                availability: 'Ready Stock',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                name: 'CT Scan 64 Slice',
                category: 'imaging',
                price: 'Rp 2.500.000.000',
                image: '🏥',
                description: 'CT Scanner 64 slice dengan resolusi tinggi untuk diagnosis akurat.',
                features: ['64 Slice Technology', 'Low Dose Radiation', 'Fast Scanning'],
                specifications: {
                    'Slice Thickness': '0.5-10 mm',
                    'Rotation Time': '0.35 sec',
                    'kV Range': '80-140 kV'
                },
                warranty: '3 Tahun',
                certification: 'CE, FDA, ISO 13485',
                availability: 'Pre-Order',
                createdAt: new Date().toISOString()
            }
        ]);

        // Sample services data
        setServices([
            {
                id: 1,
                name: 'Kalibrasi Alat Medis',
                category: 'maintenance',
                price: 'Rp 2.500.000',
                image: '🔧',
                description: 'Layanan kalibrasi profesional untuk memastikan akurasi alat medis.',
                features: ['Sertifikat Kalibrasi', 'Laporan Detail', 'Garansi Akurasi'],
                specifications: {
                    'Standar Acuan': 'ISO 17025',
                    'Akurasi': '±0.1%',
                    'Sertifikat': 'Terakreditasi KAN'
                },
                duration: '2-3 Hari Kerja',
                coverage: 'Seluruh Indonesia',
                certification: 'ISO 17025',
                availability: 'Available',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Training Operator Alat Medis',
                category: 'training',
                price: 'Rp 5.000.000',
                image: '👨‍🏫',
                description: 'Pelatihan komprehensif untuk operator alat medis.',
                features: ['Sertifikat Kompetensi', 'Materi Lengkap', 'Praktik Langsung'],
                specifications: {
                    'Durasi': '3 Hari',
                    'Peserta': 'Max 20 orang',
                    'Sertifikat': 'Terakreditasi'
                },
                duration: '3 Hari',
                coverage: 'Jakarta, Surabaya, Medan',
                certification: 'BNSP',
                availability: 'Available',
                createdAt: new Date().toISOString()
            }
        ]);
    }, []);

    // Form state for adding/editing
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        image: '',
        description: '',
        features: [''],
        specifications: {},
        warranty: '',
        certification: '',
        availability: 'Ready Stock',
        // Service specific fields
        duration: '',
        coverage: ''
    });

    const resetForm = () => {
        setFormData({
            name: '',
            category: '',
            price: '',
            image: '',
            description: '',
            features: [''],
            specifications: {},
            warranty: '',
            certification: '',
            availability: 'Ready Stock',
            duration: '',
            coverage: ''
        });
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFeatureChange = (index, value) => {
        const newFeatures = [...formData.features];
        newFeatures[index] = value;
        setFormData(prev => ({
            ...prev,
            features: newFeatures
        }));
    };

    const addFeature = () => {
        setFormData(prev => ({
            ...prev,
            features: [...prev.features, '']
        }));
    };

    const removeFeature = (index) => {
        const newFeatures = formData.features.filter((_, i) => i !== index);
        setFormData(prev => ({
            ...prev,
            features: newFeatures
        }));
    };

    const handleSpecificationChange = (key, value) => {
        setFormData(prev => ({
            ...prev,
            specifications: {
                ...prev.specifications,
                [key]: value
            }
        }));
    };

    const addSpecification = () => {
        const key = prompt('Masukkan nama spesifikasi:');
        if (key) {
            handleSpecificationChange(key, '');
        }
    };

    const removeSpecification = (key) => {
        const newSpecs = { ...formData.specifications };
        delete newSpecs[key];
        setFormData(prev => ({
            ...prev,
            specifications: newSpecs
        }));
    };

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({ ...item });
        } else {
            setEditingItem(null);
            resetForm();
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        resetForm();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newItem = {
            ...formData,
            id: editingItem ? editingItem.id : Date.now(),
            createdAt: editingItem ? editingItem.createdAt : new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        if (activeTab === 'products') {
            if (editingItem) {
                setProducts(prev => prev.map(p => p.id === editingItem.id ? newItem : p));
            } else {
                setProducts(prev => [...prev, newItem]);
            }
        } else {
            if (editingItem) {
                setServices(prev => prev.map(s => s.id === editingItem.id ? newItem : s));
            } else {
                setServices(prev => [...prev, newItem]);
            }
        }

        closeModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus item ini?')) {
            if (activeTab === 'products') {
                setProducts(prev => prev.filter(p => p.id !== id));
            } else {
                setServices(prev => prev.filter(s => s.id !== id));
            }
        }
    };

    // Filter data
    const currentData = activeTab === 'products' ? products : services;
    const currentCategories = activeTab === 'products' ? productCategories : serviceCategories;
    
    const filteredData = currentData.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h1 className="text-4xl font-bold mb-4">Admin Panel</h1>
                    <p className="text-xl opacity-90">
                        Kelola Data Produk & Layanan
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Tabs */}
                <div className="bg-white rounded-lg shadow-md mb-6">
                    <div className="flex border-b">
                        <button
                            onClick={() => setActiveTab('products')}
                            className={`flex-1 py-4 px-6 text-center font-semibold ${
                                activeTab === 'products'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            🏥 Kelola Produk ({products.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('services')}
                            className={`flex-1 py-4 px-6 text-center font-semibold ${
                                activeTab === 'services'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            🛠️ Kelola Layanan ({services.length})
                        </button>
                    </div>
                </div>

                {/* Controls */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        
                        {/* Search & Filter */}
                        <div className="flex flex-col md:flex-row gap-4 flex-1">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder={`Cari ${activeTab === 'products' ? 'produk' : 'layanan'}...`}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>

                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="all">Semua Kategori</option>
                                {Object.entries(currentCategories).map(([key, value]) => (
                                    <option key={key} value={key}>{value}</option>
                                ))}
                            </select>
                        </div>

                        {/* Add Button */}
                        <button
                            onClick={() => openModal()}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                        >
                            ➕ Tambah {activeTab === 'products' ? 'Produk' : 'Layanan'}
                        </button>
                    </div>

                    {/* Results Info */}
                    <div className="mt-4 text-sm text-gray-600">
                        Menampilkan {filteredData.length} dari {currentData.length} {activeTab === 'products' ? 'produk' : 'layanan'}
                    </div>
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    {filteredData.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">📋</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                Tidak ada data ditemukan
                            </h3>
                            <p className="text-gray-600">
                                {searchTerm || filterCategory !== 'all' 
                                    ? 'Coba ubah kriteria pencarian Anda'
                                    : `Belum ada ${activeTab === 'products' ? 'produk' : 'layanan'} yang ditambahkan`
                                }
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            {activeTab === 'products' ? 'Produk' : 'Layanan'}
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Kategori
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Harga
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredData.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <span className="text-2xl mr-3">{item.image}</span>
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {item.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500 max-w-xs truncate">
                                                            {item.description}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                                    {currentCategories[item.category]}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {item.price}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                    item.availability === 'Ready Stock' || item.availability === 'Available'
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {item.availability}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                                <button
                                                    onClick={() => openModal(item)}
                                                    className="text-blue-600 hover:text-blue-900"
                                                >
                                                    ✏️ Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    🗑️ Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Form */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-6 border-b">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {editingItem ? 'Edit' : 'Tambah'} {activeTab === 'products' ? 'Produk' : 'Layanan'}
                            </h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-2xl">
                                ×
                            </button>
                        </div>

                        {/* Modal Content */}
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                
                                {/* Left Column */}
                                <div className="space-y-4">
                                    
                                    {/* Basic Info */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Nama {activeTab === 'products' ? 'Produk' : 'Layanan'} *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Masukkan nama..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Kategori *
                                        </label>
                                        <select
                                            required
                                            value={formData.category}
                                            onChange={(e) => handleInputChange('category', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="">Pilih kategori...</option>
                                            {Object.entries(currentCategories).map(([key, value]) => (
                                                <option key={key} value={key}>{value}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Harga *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.price}
                                            onChange={(e) => handleInputChange('price', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Rp 0"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Icon/Emoji
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.image}
                                            onChange={(e) => handleInputChange('image', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="🏥"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Deskripsi *
                                        </label>
                                        <textarea
                                            required
                                            rows="4"
                                            value={formData.description}
                                            onChange={(e) => handleInputChange('description', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Masukkan deskripsi..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Status Ketersediaan
                                        </label>
                                        <select
                                            value={formData.availability}
                                            onChange={(e) => handleInputChange('availability', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            {activeTab === 'products' ? (
                                                <>
                                                    <option value="Ready Stock">Ready Stock</option>
                                                    <option value="Pre-Order">Pre-Order</option>
                                                    <option value="Out of Stock">Out of Stock</option>
                                                </>
                                            ) : (
                                                <>
                                                    <option value="Available">Available</option>
                                                    <option value="Busy">Busy</option>
                                                    <option value="Unavailable">Unavailable</option>
                                                </>
                                            )}
                                        </select>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className="space-y-4">
                                    
                                    {/* Features */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className="block text-sm font-medium text-gray-700">
                                                Fitur/Keunggulan
                                            </label>
                                            <button
                                                type="button"
                                                onClick={addFeature}
                                                className="text-blue-600 hover:text-blue-700 text-sm"
                                            >
                                                + Tambah Fitur
                                            </button>
                                        </div>
                                        <div className="space-y-2">
                                            {formData.features.map((feature, index) => (
                                                <div key={index} className="flex gap-2">
                                                    <input
                                                        type="text"
                                                        value={feature}
                                                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                        placeholder="Masukkan fitur..."
                                                    />
                                                    {formData.features.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeFeature(index)}
                                                            className="text-red-600 hover:text-red-700 px-2"
                                                        >
                                                            🗑️
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Specifications */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className="block text-sm font-medium text-gray-700">
                                                {activeTab === 'products' ? 'Spesifikasi Teknis' : 'Informasi Tambahan'}
                                            </label>
                                            <button
                                                type="button"
                                                onClick={addSpecification}
                                                className="text-blue-600 hover:text-blue-700 text-sm"
                                            >
                                                + Tambah {activeTab === 'products' ? 'Spesifikasi' : 'Info'}
                                            </button>
                                        </div>
                                        <div className="space-y-2">
                                            {Object.entries(formData.specifications).map(([key, value]) => (
                                                <div key={key} className="flex gap-2">
                                                    <input
                                                        type="text"
                                                        value={key}
                                                        readOnly
                                                        className="w-1/3 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                                                    />
                                                    <input
                                                        type="text"
                                                        value={value}
                                                        onChange={(e) => handleSpecificationChange(key, e.target.value)}
                                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                        placeholder="Masukkan nilai..."
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeSpecification(key)}
                                                        className="text-red-600 hover:text-red-700 px-2"
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Additional Fields */}
                                    {activeTab === 'products' ? (
                                        <>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Garansi
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.warranty}
                                                    onChange={(e) => handleInputChange('warranty', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="2 Tahun"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Sertifikasi
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.certification}
                                                    onChange={(e) => handleInputChange('certification', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="CE, FDA, ISO"
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Durasi Layanan
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.duration}
                                                    onChange={(e) => handleInputChange('duration', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="2-3 Hari Kerja"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Cakupan Area
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.coverage}
                                                    onChange={(e) => handleInputChange('coverage', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="Seluruh Indonesia"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Sertifikasi/Standar
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.certification}
                                                    onChange={(e) => handleInputChange('certification', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="ISO 17025"
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Form Actions */}
                            <div className="flex justify-end space-x-4 mt-8 pt-6 border-t">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                                >
                                    {editingItem ? 'Update' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProductManager;