import React, { useState, useEffect } from 'react';

const ServicePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <ServiceHero />
      <ServiceOfferings />
      <WorkflowProcess />
      <ServiceRequestForm />
    </div>
  );
};

// Service Hero Component
const ServiceHero = () => {
  return (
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
              Layanan Servis &
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                Maintenance
              </span>
              Profesional
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Tim teknisi bersertifikat dengan pengalaman 15+ tahun siap memberikan layanan terbaik untuk alat kesehatan Anda.
            </p>
            
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">500+</div>
                <div className="text-sm text-blue-100">Alat Diperbaiki</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">98%</div>
                <div className="text-sm text-blue-100">Tingkat Kepuasan</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">24/7</div>
                <div className="text-sm text-blue-100">Support Teknis</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl hover-lift">
                Minta Penawaran Servis
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200 hover-lift">
                Lihat Layanan Kami
              </button>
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
              <rect x="60" y="90" width="15" height="3" rx="1" fill="#6B7280"/>
              <rect x="300" y="95" width="20" height="3" rx="1" fill="#6B7280"/>
            </svg>
            
            <div className="absolute top-4 right-4 glass-effect rounded-lg p-4 text-white">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span className="text-sm font-medium">Teknisi Bersertifikat</span>
              </div>
            </div>
            
            <div className="absolute bottom-4 left-4 glass-effect rounded-lg p-4 text-white">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full pulse-animation"></div>
                <span className="text-sm font-medium">15+ Tahun Pengalaman</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Service Offerings Component
const ServiceOfferings = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const services = [
    {
      id: 1,
      title: "Perbaikan & Troubleshooting",
      description: "Diagnosa dan perbaikan komprehensif untuk semua jenis alat kesehatan",
      icon: "🔧",
      color: "blue",
      details: {
        scope: [
          "Diagnosa kerusakan dengan peralatan canggih",
          "Perbaikan komponen elektronik dan mekanik",
          "Penggantian spare part original",
          "Testing dan kalibrasi ulang"
        ],
        warranty: "6 bulan untuk perbaikan mayor, 3 bulan untuk perbaikan minor",
        duration: "2-7 hari kerja tergantung kompleksitas"
      }
    },
    {
      id: 2,
      title: "Kalibrasi & Sertifikasi",
      description: "Kalibrasi berkala sesuai standar internasional dengan sertifikat resmi",
      icon: "📏",
      color: "green",
      details: {
        scope: [
          "Kalibrasi sesuai standar ISO 17025",
          "Penerbitan sertifikat kalibrasi",
          "Dokumentasi lengkap hasil kalibrasi",
          "Rekomendasi interval kalibrasi berikutnya"
        ],
        warranty: "Sertifikat berlaku 1 tahun",
        duration: "1-3 hari kerja"
      }
    },
    {
      id: 3,
      title: "Kontrak Pemeliharaan",
      description: "Program pemeliharaan rutin untuk menjaga performa optimal alat",
      icon: "📋",
      color: "purple",
      details: {
        scope: [
          "Pemeliharaan preventif terjadwal",
          "Monitoring kondisi alat berkala",
          "Prioritas layanan darurat",
          "Laporan kondisi alat bulanan"
        ],
        warranty: "Garansi penuh selama kontrak berlaku",
        duration: "Kontrak 6-36 bulan"
      }
    },
    {
      id: 4,
      title: "Instalasi & Commissioning",
      description: "Instalasi profesional dan commissioning untuk alat baru",
      icon: "⚙️",
      color: "orange",
      details: {
        scope: [
          "Survey lokasi dan persiapan instalasi",
          "Instalasi sesuai spesifikasi pabrik",
          "Commissioning dan testing lengkap",
          "Training operator dan maintenance"
        ],
        warranty: "12 bulan garansi instalasi",
        duration: "1-5 hari tergantung kompleksitas alat"
      }
    }
  ];

  const toggleExpand = (cardId) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        button: 'bg-blue-600 hover:bg-blue-700',
        border: 'border-blue-200'
      },
      green: {
        bg: 'bg-green-100',
        text: 'text-green-600',
        button: 'bg-green-600 hover:bg-green-700',
        border: 'border-green-200'
      },
      purple: {
        bg: 'bg-purple-100',
        text: 'text-purple-600',
        button: 'bg-purple-600 hover:bg-purple-700',
        border: 'border-purple-200'
      },
      orange: {
        bg: 'bg-orange-100',
        text: 'text-orange-600',
        button: 'bg-orange-600 hover:bg-orange-700',
        border: 'border-orange-200'
      }
    };
    return colors[color];
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Layanan Kami</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Solusi lengkap untuk semua kebutuhan maintenance dan servis alat kesehatan Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const colorClasses = getColorClasses(service.color);
            const isExpanded = expandedCard === service.id;
            
            return (
              <div key={service.id} className="bg-white border border-gray-200 rounded-2xl p-8 hover-lift">
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl ${colorClasses.bg}`}>
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleExpand(service.id)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 mb-4 ${colorClasses.button}`}
                >
                  {isExpanded ? 'Tutup Detail' : 'Detail Layanan'}
                </button>

                {isExpanded && (
                  <div className={`border-t ${colorClasses.border} pt-6 slide-down`}>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Cakupan Pekerjaan:</h4>
                        <ul className="space-y-1">
                          {service.details.scope.map((item, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <svg className={`w-4 h-4 mt-0.5 ${colorClasses.text}`} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                              </svg>
                              <span className="text-gray-600 text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Garansi:</h4>
                          <p className="text-sm text-gray-600">{service.details.warranty}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Estimasi Waktu:</h4>
                          <p className="text-sm text-gray-600">{service.details.duration}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Workflow Process Component
const WorkflowProcess = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Ajukan Permintaan",
      description: "Isi formulir atau hubungi tim kami untuk mengajukan permintaan servis",
      icon: "📝",
      details: "Tim customer service akan merespon dalam 2 jam kerja"
    },
    {
      title: "Analisis & Survey",
      description: "Teknisi melakukan analisis kondisi alat dan survey lokasi jika diperlukan",
      icon: "🔍",
      details: "Evaluasi menyeluruh untuk menentukan solusi terbaik"
    },
    {
      title: "Perbaikan/Kalibrasi",
      description: "Eksekusi pekerjaan sesuai standar dengan spare part original",
      icon: "🛠️",
      details: "Proses dikerjakan oleh teknisi bersertifikat"
    },
    {
      title: "Testing & QC",
      description: "Testing menyeluruh dan quality control sebelum serah terima",
      icon: "✅",
      details: "Memastikan alat berfungsi optimal sesuai spesifikasi"
    },
    {
      title: "Serah Terima & Follow Up",
      description: "Serah terima hasil kerja dengan laporan lengkap dan follow up garansi",
      icon: "📋",
      details: "Dokumentasi lengkap dan support berkelanjutan"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Proses Kerja Kami</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Alur kerja yang terstruktur dan transparan untuk memastikan kualitas layanan terbaik
          </p>
        </div>

        {/* Desktop Workflow */}
        <div className="hidden lg:flex items-center justify-between mb-12">
          {steps.map((step, index) => (
            <div key={index} className="workflow-step flex-1 text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 transition-all duration-300 ${
                activeStep === index 
                  ? 'bg-blue-600 text-white shadow-lg scale-110' 
                  : 'bg-white text-gray-600 shadow-md'
              }`}>
                {step.icon}
              </div>
              <h3 className={`font-bold mb-2 transition-colors duration-300 ${
                activeStep === index ? 'text-blue-600' : 'text-gray-900'
              }`}>
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 max-w-xs mx-auto">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile Workflow */}
        <div className="lg:hidden space-y-6 mb-12">
          {steps.map((step, index) => (
            <div key={index} className={`flex items-start space-x-4 p-6 rounded-xl transition-all duration-300 ${
              activeStep === index ? 'bg-blue-50 border-2 border-blue-200' : 'bg-white border border-gray-200'
            }`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg ${
                activeStep === index ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {step.icon}
              </div>
              <div className="flex-1">
                <h3 className={`font-bold mb-1 ${activeStep === index ? 'text-blue-600' : 'text-gray-900'}`}>
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Active Step Details */}
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
            {steps[activeStep].icon}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{steps[activeStep].title}</h3>
          <p className="text-gray-600 mb-4">{steps[activeStep].description}</p>
          <p className="text-sm text-blue-600 font-medium">{steps[activeStep].details}</p>
        </div>
      </div>
    </section>
  );
};

// Service Request Form Component
const ServiceRequestForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    equipmentType: '',
    problem: '',
    preferredDate: '',
    urgency: 'normal'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const equipmentTypes = [
    'Stetoskop',
    'Tensimeter',
    'Termometer',
    'Pulse Oximeter',
    'ECG/EKG',
    'Ultrasound',
    'X-Ray',
    'Defibrillator',
    'Ventilator',
    'Lainnya'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSubmitSuccess(true);

    // Reset form after success
    setTimeout(() => {
      setSubmitSuccess(false);
      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        equipmentType: '',
        problem: '',
        preferredDate: '',
        urgency: 'normal'
      });
      setUploadedFile(null);
    }, 3000);
  };

  if (submitSuccess) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-green-900 mb-4">Permintaan Berhasil Dikirim!</h3>
            <p className="text-green-700 mb-6">
              Tim kami akan menghubungi Anda dalam 2 jam kerja untuk membahas detail lebih lanjut.
            </p>
            <div className="bg-white rounded-lg p-4 inline-block">
              <p className="text-sm text-gray-600">
                <strong>Nomor Tiket:</strong> <span className="text-blue-600 font-mono">SRV-{Date.now().toString().slice(-6)}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ajukan Permintaan Servis</h2>
          <p className="text-xl text-gray-600">
            Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Lengkap *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Perusahaan/Instansi *
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Masukkan nama perusahaan"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nomor Telepon *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="08xxxxxxxxxx"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="nama@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Jenis Alat Kesehatan *
              </label>
              <select
                name="equipmentType"
                value={formData.equipmentType}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Pilih jenis alat</option>
                {equipmentTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tingkat Urgensi
              </label>
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="normal">Normal (3-7 hari)</option>
                <option value="urgent">Mendesak (1-2 hari)</option>
                <option value="emergency">Darurat (Same day)</option>
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Deskripsi Masalah *
            </label>
            <textarea
              name="problem"
              value={formData.problem}
              onChange={handleInputChange}
              required
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Jelaskan masalah yang dialami alat, gejala kerusakan, atau layanan yang dibutuhkan..."
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tanggal Preferensi Servis
            </label>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleInputChange}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload Foto/Dokumen (Opsional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                onChange={handleFileUpload}
                accept="image/*,.pdf,.doc,.docx"
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                </svg>
                <p className="text-gray-600">
                  {uploadedFile ? uploadedFile.name : 'Klik untuk upload atau drag & drop'}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  PNG, JPG, PDF hingga 10MB
                </p>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <div className="loading-spinner mr-3"></div>
                Mengirim Permintaan...
              </>
            ) : (
              'Kirim Permintaan Servis'
            )}
          </button>

          <p className="text-sm text-gray-500 text-center mt-4">
            Dengan mengirim formulir ini, Anda menyetujui bahwa tim kami akan menghubungi Anda untuk membahas detail servis.
          </p>
        </form>
      </div>
    </section>
  );
};

export default ServicePage;