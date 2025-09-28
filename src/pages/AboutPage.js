import React from 'react';

const AboutPage = () => {
  const stats = [
    { number: '15+', label: 'Tahun Pengalaman', icon: '📅' },
    { number: '500+', label: 'Alat Diperbaiki', icon: '🔧' },
    { number: '200+', label: 'Klien Puas', icon: '😊' },
    { number: '98%', label: 'Tingkat Kepuasan', icon: '⭐' }
  ];

  const team = [
    {
      name: 'Dr. Ahmad Wijaya',
      position: 'Direktur Utama',
      experience: '20+ tahun',
      expertise: 'Biomedical Engineering',
      image: '👨‍⚕️'
    },
    {
      name: 'Ir. Siti Nurhaliza',
      position: 'Technical Manager',
      experience: '15+ tahun',
      expertise: 'Medical Equipment Specialist',
      image: '👩‍🔬'
    },
    {
      name: 'Budi Santoso',
      position: 'Senior Technician',
      experience: '12+ tahun',
      expertise: 'Diagnostic Equipment',
      image: '👨‍🔧'
    },
    {
      name: 'Maya Sari',
      position: 'Quality Assurance',
      experience: '10+ tahun',
      expertise: 'ISO Compliance',
      image: '👩‍💼'
    }
  ];

  const certifications = [
    { name: 'ISO 9001:2015', description: 'Quality Management System' },
    { name: 'ISO 13485:2016', description: 'Medical Devices QMS' },
    { name: 'ISO 17025:2017', description: 'Testing & Calibration' },
    { name: 'Kemenkes RI', description: 'Izin Distributor Alkes' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Tentang MedEquip Pro</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Partner terpercaya untuk solusi alat kesehatan dengan komitmen pada kualitas dan inovasi
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Cerita Kami</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  MedEquip Pro didirikan pada tahun 2008 dengan visi menjadi penyedia layanan alat kesehatan terdepan di Indonesia. Berawal dari keprihatinan terhadap minimnya layanan maintenance alat kesehatan yang berkualitas.
                </p>
                <p>
                  Dengan tim yang berpengalaman lebih dari 15 tahun di bidang biomedical engineering, kami telah melayani ratusan rumah sakit, klinik, dan fasilitas kesehatan di seluruh Indonesia.
                </p>
                <p>
                  Komitmen kami adalah memastikan setiap alat kesehatan berfungsi optimal untuk mendukung pelayanan kesehatan yang terbaik bagi masyarakat.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <svg className="w-64 h-64" viewBox="0 0 300 200" fill="none">
                  <rect x="50" y="80" width="200" height="100" rx="10" fill="#3B82F6"/>
                  <rect x="70" y="100" width="20" height="20" rx="2" fill="white"/>
                  <rect x="100" y="100" width="20" height="20" rx="2" fill="white"/>
                  <rect x="130" y="100" width="20" height="20" rx="2" fill="white"/>
                  <rect x="160" y="100" width="20" height="20" rx="2" fill="white"/>
                  <rect x="190" y="100" width="20" height="20" rx="2" fill="white"/>
                  <rect x="220" y="100" width="20" height="20" rx="2" fill="white"/>
                  <rect x="70" y="130" width="20" height="20" rx="2" fill="white"/>
                  <rect x="100" y="130" width="20" height="20" rx="2" fill="white"/>
                  <rect x="130" y="130" width="20" height="20" rx="2" fill="white"/>
                  <rect x="160" y="130" width="20" height="20" rx="2" fill="white"/>
                  <rect x="190" y="130" width="20" height="20" rx="2" fill="white"/>
                  <rect x="220" y="130" width="20" height="20" rx="2" fill="white"/>
                  <rect x="140" y="40" width="20" height="60" rx="2" fill="#EF4444"/>
                  <rect x="120" y="50" width="60" height="20" rx="2" fill="#EF4444"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Visi & Misi</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-2xl p-8">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl mb-6">
                👁️
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Visi</h3>
              <p className="text-gray-600">
                Menjadi perusahaan penyedia layanan alat kesehatan terdepan di Indonesia yang memberikan solusi terpadu dan berkualitas tinggi untuk mendukung sistem kesehatan nasional.
              </p>
            </div>
            <div className="bg-purple-50 rounded-2xl p-8">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-white text-2xl mb-6">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Misi</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Memberikan layanan maintenance berkualitas tinggi</li>
                <li>• Menyediakan alat kesehatan dengan standar internasional</li>
                <li>• Mengembangkan SDM yang kompeten dan profesional</li>
                <li>• Berkontribusi pada peningkatan kualitas kesehatan masyarakat</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tim Ahli Kami</h2>
            <p className="text-xl text-gray-600">
              Profesional berpengalaman yang siap memberikan layanan terbaik
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center hover-lift">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  {member.image}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.position}</p>
                <p className="text-sm text-gray-600 mb-2">{member.experience}</p>
                <p className="text-sm text-gray-500">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Sertifikasi & Standar</h2>
            <p className="text-xl text-gray-600">
              Berkomitmen pada standar kualitas internasional
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{cert.name}</h3>
                <p className="text-sm text-gray-600">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Bergabunglah dengan Klien Kami</h2>
          <p className="text-xl text-blue-100 mb-8">
            Ratusan fasilitas kesehatan telah mempercayai layanan kami
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Hubungi Kami Sekarang
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;