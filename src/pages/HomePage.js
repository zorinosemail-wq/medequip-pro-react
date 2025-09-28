import React, { useState, useEffect } from 'react';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Solusi Alat Kesehatan Terpercaya",
      subtitle: "Partner terbaik untuk kebutuhan alat kesehatan Anda",
      description: "Menyediakan produk berkualitas tinggi dan layanan maintenance profesional untuk mendukung pelayanan kesehatan optimal.",
      cta: "Jelajahi Produk",
      ctaAction: "products"
    },
    {
      title: "Layanan Servis & Maintenance",
      subtitle: "Tim teknisi bersertifikat siap melayani",
      description: "Dengan pengalaman 15+ tahun, kami memberikan layanan perbaikan, kalibrasi, dan maintenance untuk semua jenis alat kesehatan.",
      cta: "Layanan Kami",
      ctaAction: "services"
    },
    {
      title: "Konsultasi Gratis",
      subtitle: "Dapatkan solusi terbaik untuk kebutuhan Anda",
      description: "Tim ahli kami siap memberikan konsultasi dan rekomendasi produk yang tepat sesuai dengan kebutuhan fasilitas kesehatan Anda.",
      cta: "Hubungi Kami",
      ctaAction: "contact"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const features = [
    {
      icon: "🏥",
      title: "Produk Berkualitas",
      description: "Alat kesehatan dari brand terpercaya dunia dengan standar internasional"
    },
    {
      icon: "🔧",
      title: "Layanan Profesional",
      description: "Tim teknisi bersertifikat dengan pengalaman 15+ tahun"
    },
    {
      icon: "⚡",
      title: "Respon Cepat",
      description: "Layanan darurat 24/7 dan respon maksimal 2 jam kerja"
    },
    {
      icon: "🛡️",
      title: "Garansi Terjamin",
      description: "Garansi resmi untuk semua produk dan layanan yang kami berikan"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center gradient-bg overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white fade-in">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                {heroSlides[currentSlide].title}
              </h1>
              <h2 className="text-2xl text-yellow-400 font-semibold mb-4">
                {heroSlides[currentSlide].subtitle}
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                {heroSlides[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl hover-lift">
                  {heroSlides[currentSlide].cta}
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200 hover-lift">
                  Pelajari Lebih Lanjut
                </button>
              </div>

              {/* Slide Indicators */}
              <div className="flex space-x-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      currentSlide === index ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative fade-in">
              <svg className="w-full h-96" viewBox="0 0 400 300" fill="none">
                <rect x="20" y="60" width="360" height="200" rx="15" fill="white" fillOpacity="0.9"/>
                <rect x="40" y="180" width="100" height="60" rx="5" fill="#3B82F6"/>
                <rect x="160" y="180" width="100" height="60" rx="5" fill="#10B981"/>
                <rect x="280" y="180" width="80" height="60" rx="5" fill="#8B5CF6"/>
                <circle cx="90" cy="150" r="20" fill="#F59E0B"/>
                <rect x="180" y="130" width="40" height="40" rx="5" fill="#EF4444"/>
                <circle cx="320" cy="150" r="15" fill="#06B6D4"/>
                <circle cx="120" cy="110" r="12" fill="#FDE68A"/>
                <rect x="115" y="122" width="10" height="25" rx="5" fill="#3B82F6"/>
                <circle cx="250" cy="110" r="12" fill="#FDE68A"/>
                <rect x="245" y="122" width="10" height="25" rx="5" fill="#10B981"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Komitmen kami adalah memberikan yang terbaik untuk mendukung pelayanan kesehatan optimal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center hover-lift">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Tahun Pengalaman</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Alat Diperbaiki</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-blue-100">Klien Puas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Tingkat Kepuasan</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;