import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <span className="text-xl font-bold">MedEquip Pro</span>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Partner terpercaya untuk solusi alat kesehatan berkualitas tinggi sejak 2008.
            </p>
            <div className="text-sm text-gray-400">
              <p>📍 Jl. Kesehatan Raya No. 123, Jakarta Selatan</p>
              <p>⏰ Senin-Jumat: 08:00-17:00 | Emergency 24/7</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hubungi Kami</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span>📞</span>
                <a href="tel:+622112345678" className="text-gray-300 hover:text-white transition-colors">
                  +62 21 1234 5678
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span>📱</span>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                  +62 812 3456 7890 (WhatsApp)
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span>✉️</span>
                <a href="mailto:info@medequippro.com" className="text-gray-300 hover:text-white transition-colors">
                  info@medequippro.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span>🆘</span>
                <a href="tel:+6281234567891" className="text-red-400 hover:text-red-300 transition-colors">
                  Emergency: +62 812 3456 7891
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Menu & Media Sosial</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="space-y-2 text-sm">
                <a href="#home" className="text-gray-300 hover:text-white transition-colors block">Beranda</a>
                <a href="#products" className="text-gray-300 hover:text-white transition-colors block">Produk</a>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors block">Layanan</a>
              </div>
              <div className="space-y-2 text-sm">
                <a href="#about" className="text-gray-300 hover:text-white transition-colors block">Tentang Kami</a>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors block">Kontak</a>
                <a href="#careers" className="text-gray-300 hover:text-white transition-colors block">Karir</a>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-3">
              <a href="https://facebook.com/medequippro" target="_blank" rel="noopener noreferrer" 
                 className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://instagram.com/medequippro" target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 bg-pink-600 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zm5.96 18.188h-2.638v-6.388c0-.95-.017-2.176-1.325-2.176-1.325 0-1.528 1.035-1.528 2.103v6.461H9.847v-9.876h2.532v1.35h.037c.353-.666 1.216-1.367 2.503-1.367 2.676 0 3.17 1.76 3.17 4.04v5.853z"/>
                </svg>
              </a>
              <a href="https://linkedin.com/company/medequippro" target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 bg-blue-700 hover:bg-blue-800 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.085"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© 2024 MedEquip Pro. Semua hak cipta dilindungi. | ISO 9001:2015 Certified</p>
            <div className="flex space-x-4 mt-2 md:mt-0">
              <a href="#privacy" className="hover:text-white transition-colors">Privasi</a>
              <a href="#terms" className="hover:text-white transition-colors">Syarat</a>
              <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;