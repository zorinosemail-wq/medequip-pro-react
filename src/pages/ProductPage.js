import React, { useState, useEffect } from 'react';

// Product data
const productData = {
    products: [
        {
            id: 1,
            name: 'Ventilator ICU Pro',
            category: 'respiratory',
            price: 'Rp 450.000.000',
            image: '🫁',
            description: 'Ventilator canggih untuk perawatan intensif dengan teknologi terdepan untuk mendukung sistem pernapasan pasien kritis.',
            features: ['Mode Ventilasi Lengkap', 'Monitoring Real-time', 'Alarm Sistem', 'Touch Screen Interface', 'Data Recording', 'Auto-Weaning Protocol'],
            specifications: {
                'Tidal Volume': '50-2000 mL',
                'Respiratory Rate': '1-100 bpm',
                'PEEP': '0-50 cmH2O',
                'Peak Pressure': '10-100 cmH2O',
                'Power Supply': '100-240V AC',
                'Display': '15" Color Touch Screen'
            },
            warranty: '2 Tahun',
            certification: 'CE, FDA, ISO 13485',
            availability: 'Ready Stock'
        },
        {
            id: 2,
            name: 'CT Scan 64 Slice',
            category: 'imaging',
            price: 'Rp 8.500.000.000',
            image: '🏥',
            description: 'CT Scan resolusi tinggi untuk diagnosis yang akurat dan cepat dengan teknologi 64 slice terdepan.',
            features: ['64 Slice Technology', 'Low Radiation', 'Fast Scanning', 'Advanced Reconstruction', '3D Imaging', 'PACS Integration'],
            specifications: {
                'Slice Count': '64 Slices',
                'Rotation Time': '0.35 seconds',
                'Detector Width': '40mm',
                'kV Range': '80-140 kV',
                'Gantry Aperture': '70cm',
                'Patient Table': '200kg max'
            },
            warranty: '3 Tahun',
            certification: 'CE, FDA, IEC 60601',
            availability: 'Pre-Order'
        },
        {
            id: 3,
            name: 'Defibrillator AED',
            category: 'emergency',
            price: 'Rp 85.000.000',
            image: '⚡',
            description: 'Automated External Defibrillator untuk penanganan darurat jantung dengan panduan suara yang jelas.',
            features: ['Fully Automatic', 'Voice Guidance', 'Portable Design', 'CPR Coaching', 'Data Storage', 'Self-Test Function'],
            specifications: {
                'Energy Output': '1-200 Joules',
                'Charge Time': '<8 seconds',
                'Battery Life': '5 years standby',
                'Weight': '2.2 kg',
                'Operating Temp': '0-50°C',
                'IP Rating': 'IP55'
            },
            warranty: '5 Tahun',
            certification: 'CE, FDA, AHA Guidelines',
            availability: 'Ready Stock'
        },
        {
            id: 4,
            name: 'Ultrasound 4D',
            category: 'imaging',
            price: 'Rp 650.000.000',
            image: '📡',
            description: 'Ultrasound 4D untuk pemeriksaan detail dengan kualitas gambar superior dan teknologi imaging terdepan.',
            features: ['4D Imaging', 'Color Doppler', 'Portable', 'Multi-frequency Probes', 'DICOM Compatible', 'Cloud Storage'],
            specifications: {
                'Display': '21.5" LED Monitor',
                'Frequency Range': '2-15 MHz',
                'Penetration': 'Up to 30cm',
                'Image Modes': '2D, 3D, 4D, Doppler',
                'Storage': '1TB HDD',
                'Connectivity': 'USB, Ethernet, WiFi'
            },
            warranty: '2 Tahun',
            certification: 'CE, FDA, ISO 13485',
            availability: 'Ready Stock'
        },
        {
            id: 5,
            name: 'Patient Monitor',
            category: 'monitoring',
            price: 'Rp 125.000.000',
            image: '📊',
            description: 'Monitor pasien multi-parameter untuk pemantauan vital sign dengan akurasi tinggi dan sistem alarm canggih.',
            features: ['Multi-Parameter', 'Wireless', 'Touch Screen', 'Trend Analysis', 'Alarm Management', 'Central Monitoring'],
            specifications: {
                'Parameters': 'ECG, SpO2, NIBP, Temp, Resp',
                'Display': '12.1" Color TFT',
                'Battery Life': '4 hours',
                'Data Storage': '72 hours',
                'Connectivity': 'WiFi, Bluetooth',
                'Alarms': 'Audio/Visual'
            },
            warranty: '2 Tahun',
            certification: 'CE, FDA, IEC 60601',
            availability: 'Ready Stock'
        },
        {
            id: 6,
            name: 'Surgical Microscope',
            category: 'surgical',
            price: 'Rp 1.200.000.000',
            image: '🔬',
            description: 'Mikroskop bedah presisi tinggi untuk operasi kompleks dengan teknologi optical terdepan.',
            features: ['High Magnification', 'LED Illumination', 'Ergonomic Design', 'Video Recording', 'Motorized Focus', '3D Visualization'],
            specifications: {
                'Magnification': '6x to 40x',
                'Working Distance': '200-400mm',
                'Illumination': 'LED 50,000 hours',
                'Camera': '4K Ultra HD',
                'Movement': '5-axis motorized',
                'Control': 'Foot switch & joystick'
            },
            warranty: '3 Tahun',
            certification: 'CE, FDA, ISO 13485',
            availability: 'Pre-Order'
        },
        {
            id: 7,
            name: 'X-Ray Digital',
            category: 'imaging',
            price: 'Rp 750.000.000',
            image: '📷',
            description: 'Sistem X-Ray digital dengan kualitas gambar tinggi dan radiasi rendah untuk diagnosis yang akurat.',
            features: ['Digital Imaging', 'Low Radiation', 'PACS Integration', 'Auto Exposure', 'Wireless Detector', 'AI Enhancement'],
            specifications: {
                'Generator': '50kW High Frequency',
                'Tube Voltage': '40-150 kVp',
                'Tube Current': '10-800 mA',
                'Detector Size': '35x43 cm',
                'Resolution': '3.5 lp/mm',
                'Exposure Time': '1ms-10s'
            },
            warranty: '2 Tahun',
            certification: 'CE, FDA, IEC 60601',
            availability: 'Ready Stock'
        },
        {
            id: 8,
            name: 'Anesthesia Machine',
            category: 'surgical',
            price: 'Rp 380.000.000',
            image: '😴',
            description: 'Mesin anestesi modern dengan sistem monitoring terintegrasi untuk keamanan maksimal selama operasi.',
            features: ['Multi-gas Monitoring', 'Ventilator Built-in', 'Safety Systems', 'Data Recording', 'User-friendly Interface', 'Emergency Backup'],
            specifications: {
                'Gas Types': 'O2, N2O, Air, Sevoflurane',
                'Flow Range': '0.1-15 L/min',
                'Vaporizer': 'Electronic controlled',
                'Ventilator': 'Volume/Pressure controlled',
                'Monitoring': 'CO2, O2, Agent',
                'Display': '15" Touch Screen'
            },
            warranty: '2 Tahun',
            certification: 'CE, FDA, ISO 8835',
            availability: 'Ready Stock'
        }
    ],

    categories: {
        'all': 'Semua Kategori',
        'respiratory': 'Sistem Pernapasan',
        'imaging': 'Pencitraan Medis',
        'emergency': 'Peralatan Darurat',
        'monitoring': 'Monitoring Pasien',
        'surgical': 'Peralatan Bedah'
    }
};

// Product Modal Component
const ProductModal = ({ product, isOpen, onClose }) => {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    if (!isOpen || !product) return null;

    const handleWhatsAppClick = () => {
        const message = `Halo, saya tertarik dengan produk ${product.name}. Bisakah saya mendapatkan informasi lebih lanjut?`;
        const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleCallClick = () => {
        window.open('tel:+6281234567890', '_blank');
    };

    const handleQuoteClick = () => {
        const emailSubject = `Request Quote - ${product.name}`;
        const emailBody = `Halo,\n\nSaya ingin mendapatkan penawaran harga untuk:\n\nProduk: ${product.name}\nHarga: ${product.price}\n\nMohon informasi lebih lanjut mengenai:\n- Harga terbaik\n- Ketersediaan stok\n- Waktu pengiriman\n- Garansi\n\nTerima kasih.`;
        window.open(`mailto:sales@medequippro.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`, '_blank');
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            style={{ backdropFilter: 'blur(4px)' }}
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                style={{ animation: 'fadeIn 0.3s ease-in-out' }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
                    <button 
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                        ×
                    </button>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                    <div className="grid md:grid-cols-2 gap-8">
                        
                        {/* Left Column */}
                        <div>
                            {/* Product Image */}
                            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center mb-6">
                                <span className="text-8xl">{product.image}</span>
                            </div>

                            {/* Basic Info */}
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Informasi Produk</h3>
                                    <p className="text-gray-600">{product.description}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="font-semibold text-gray-700">Harga:</span>
                                        <p className="text-2xl font-bold text-blue-600">{product.price}</p>
                                    </div>
                                    <div>
                                        <span className="font-semibold text-gray-700">Status:</span>
                                        <p className={`font-semibold ${
                                            product.availability === 'Ready Stock' ? 'text-green-600' : 'text-yellow-600'
                                        }`}>
                                            {product.availability}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="font-semibold text-gray-700">Garansi:</span>
                                        <p className="text-gray-900">{product.warranty}</p>
                                    </div>
                                    <div>
                                        <span className="font-semibold text-gray-700">Sertifikasi:</span>
                                        <p className="text-gray-900">{product.certification}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            
                            {/* Features */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Fitur Lengkap</h3>
                                <ul className="space-y-2">
                                    {product.features.map((feature, index) => (
                                        <li key={index} className="flex items-center text-gray-700">
                                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Specifications */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Spesifikasi Teknis</h3>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <div className="space-y-3">
                                        {Object.entries(product.specifications).map(([key, value]) => (
                                            <div key={key} className="flex justify-between items-center border-b border-gray-200 pb-2">
                                                <span className="font-medium text-gray-700">{key}:</span>
                                                <span className="text-gray-900">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={handleCallClick}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
                        >
                            📞 Hubungi Sales
                        </button>
                        <button 
                            onClick={handleWhatsAppClick}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
                        >
                            💬 Chat WhatsApp
                        </button>
                        <button 
                            onClick={handleQuoteClick}
                            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
                        >
                            📋 Request Quote
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Product Card Component
const ProductCard = ({ product, onViewDetail }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            
            {/* Product Image */}
            <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center relative">
                <span className="text-6xl">{product.image}</span>
                <div className="absolute top-4 right-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                        product.availability === 'Ready Stock' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                    }`}>
                        {product.availability}
                    </span>
                </div>
            </div>

            {/* Product Info */}
            <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {productData.categories[product.category]}
                    </span>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                
                {/* Features */}
                <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Fitur Utama:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                        {product.features.slice(0, 2).map((feature, index) => (
                            <li key={index} className="flex items-center">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                    <button 
                        onClick={() => onViewDetail(product)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                        Lihat Detail
                    </button>
                </div>
            </div>
        </div>
    );
};

// Pagination Component
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const renderPageNumbers = () => {
        const pages = [];
        
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
                pages.push(
                    <button
                        key={i}
                        onClick={() => onPageChange(i)}
                        className={`px-3 py-2 rounded-lg ${
                            currentPage === i
                                ? 'bg-blue-600 text-white'
                                : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                        {i}
                    </button>
                );
            } else if (i === currentPage - 2 || i === currentPage + 2) {
                pages.push(<span key={i} className="px-2">...</span>);
            }
        }
        
        return pages;
    };

    return (
        <div className="flex justify-center items-center space-x-2">
            <button 
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                ← Sebelumnya
            </button>
            
            {renderPageNumbers()}
            
            <button 
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Selanjutnya →
            </button>
        </div>
    );
};

// Main ProductPage Component
const ProductPage = () => {
    const [filteredProducts, setFilteredProducts] = useState(productData.products);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(15);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Filter products based on category and search term
    useEffect(() => {
        let filtered = productData.products.filter(product => {
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                               product.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        
        setFilteredProducts(filtered);
        setCurrentPage(1);
    }, [selectedCategory, searchTerm]);

    // Calculate pagination
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentProducts = filteredProducts.slice(startIndex, endIndex);

    const handleFilterChange = () => {
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (value) => {
        setItemsPerPage(value === 'all' ? filteredProducts.length : parseInt(value));
        setCurrentPage(1);
    };

    const handleViewDetail = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    const resetFilters = () => {
        setSelectedCategory('all');
        setSearchTerm('');
        setItemsPerPage(15);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Full-width Header Section - Perfectly centered */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col justify-center items-center min-h-[250px]">
                    <h1 className="text-4xl font-bold mb-6">
                        Produk Alat Kesehatan
                    </h1>
                    <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
                        Koleksi lengkap peralatan medis berkualitas tinggi untuk berbagai kebutuhan fasilitas kesehatan
                    </p>
                </div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                {/* Enhanced Filters */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <div className="grid md:grid-cols-3 gap-4">
                        
                        {/* Category Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Kategori Produk
                            </label>
                            <select 
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                {Object.entries(productData.categories).map(([key, value]) => (
                                    <option key={key} value={key}>{value}</option>
                                ))}
                            </select>
                        </div>

                        {/* Items Per Page */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tampilkan per halaman
                            </label>
                            <select 
                                value={itemsPerPage === filteredProducts.length ? 'all' : itemsPerPage}
                                onChange={(e) => handleItemsPerPageChange(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="15">15 produk</option>
                                <option value="30">30 produk</option>
                                <option value="45">45 produk</option>
                                <option value="all">Tampilkan semua</option>
                            </select>
                        </div>

                        {/* Search */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Cari Produk
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Masukkan nama produk..."
                                    className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Results Info */}
                    <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
                        <div>
                            {filteredProducts.length === 0 ? (
                                'Tidak ada produk ditemukan'
                            ) : (
                                `Menampilkan ${startIndex + 1}-${Math.min(endIndex, filteredProducts.length)} dari ${filteredProducts.length} produk`
                            )}
                        </div>
                        {totalPages > 1 && (
                            <div>
                                Halaman {currentPage} dari {totalPages}
                            </div>
                        )}
                    </div>

                    {/* Reset Button */}
                    <div className="mt-4">
                        <button 
                            onClick={resetFilters}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                            🔄 Reset Semua Filter
                        </button>
                    </div>
                </div>

                {/* Products Grid */}
                {filteredProducts.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Produk Tidak Ditemukan</h3>
                        <p className="text-gray-600 mb-4">
                            Tidak ada produk yang sesuai dengan kriteria pencarian Anda.
                        </p>
                        <button 
                            onClick={resetFilters}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
                        >
                            Reset Filter
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                            {currentProducts.map(product => (
                                <ProductCard 
                                    key={product.id} 
                                    product={product} 
                                    onViewDetail={handleViewDetail}
                                />
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mb-8">
                            <Pagination 
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        </div>
                    </>
                )}
            </div>

            {/* CTA Section - Full width like header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">Butuh Konsultasi Produk?</h2>
                    <p className="text-xl mb-6 opacity-90">
                        Tim ahli kami siap membantu Anda memilih peralatan yang tepat untuk kebutuhan fasilitas kesehatan Anda
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                            onClick={() => window.open('tel:+6281234567890', '_blank')}
                            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
                        >
                            📞 Hubungi Sales
                        </button>
                        <button 
                            onClick={() => {
                                const message = 'Halo, saya ingin mendapatkan katalog produk alat kesehatan terbaru. Terima kasih!';
                                const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
                                window.open(whatsappUrl, '_blank');
                            }}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                        >
                            📋 Request Katalog
                        </button>
                    </div>
                </div>
            </div>

            {/* Product Modal */}
            <ProductModal 
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />

            <style jsx>{`
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default ProductPage;