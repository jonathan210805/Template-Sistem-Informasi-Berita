import React, { useState } from 'react';
import { FaAward, FaBuilding, FaInstagram, FaShieldAlt, FaTiktok, FaYoutube } from 'react-icons/fa';

type ActiveTab = 'achievement' | 'unit' | 'social';

const achievementData = [
    {
        icon: <FaAward />,
        title: 'Penghargaan Inovasi Layanan Publik',
        description: 'Instansi berhasil meraih penghargaan atas inovasi dalam meningkatkan kualitas pelayanan.',
    },
    {
        icon: <FaAward />,
        title: 'Pencapaian Kinerja Terbaik Tahun 2024',
        description: 'Pengakuan atas kinerja organisasi yang konsisten dan berkelanjutan.',
    },
    {
        icon: <FaAward />,
        title: 'Sertifikasi Standar Mutu',
        description: 'Instansi memperoleh sertifikasi standar mutu nasional/internasional.',
    },
];

const unitData = [
    { icon: <FaBuilding />, name: 'Unit Administrasi' },
    { icon: <FaBuilding />, name: 'Unit Teknologi Informasi' },
    { icon: <FaBuilding />, name: 'Unit Keuangan' },
    { icon: <FaBuilding />, name: 'Unit SDM' },
    { icon: <FaBuilding />, name: 'Unit Operasional' },
    { icon: <FaBuilding />, name: 'Unit Pelayanan' },
];

const socialMediaData = [
    {
        icon: <FaInstagram />,
        name: 'Instagram',
        handle: '@nama_instansi',
        url: '#',
    },
    {
        icon: <FaTiktok />,
        name: 'Tiktok',
        handle: '@nama_instansi',
        url: '#',
    },
    {
        icon: <FaYoutube />,
        name: 'YouTube',
        handle: 'Nama Instansi Resmi',
        url: '#',
    },
];

// COMPONENT
const InfoSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('achievement');

    const renderContent = () => {
        switch (activeTab) {
            case 'achievement':
                return (
                    <div className="mx-auto mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {achievementData.map((item, index) => (
                            <div key={index} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-all hover:shadow-xl">
                                <div className="mb-4 text-4xl text-[#193043]">{item.icon}</div>
                                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                );

            case 'unit':
                return (
                    <div className="mx-auto mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {unitData.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center rounded-2xl border border-gray-100 bg-white p-4 shadow-md transition-all hover:shadow-xl"
                            >
                                <div className="mr-3 text-2xl text-[#193043]">{item.icon}</div>
                                <span className="font-medium text-gray-700">{item.name}</span>
                            </div>
                        ))}
                    </div>
                );

            case 'social':
                return (
                    <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
                        {socialMediaData.map((item, index) => (
                            <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={index}
                                className="flex items-center rounded-2xl border border-gray-100 bg-white p-5 shadow-md transition-all hover:shadow-xl"
                            >
                                <div className="mr-4 text-3xl text-[#193043]">{item.icon}</div>
                                <div>
                                    <p className="font-semibold text-gray-800">{item.name}</p>
                                    <p className="text-sm text-blue-500">{item.handle}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <section className="my-12">
            {/* Heading */}
            <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Informasi Instansi</h2>
                <p className="text-sm text-gray-500">Informasi pencapaian, unit kerja, dan media sosial resmi.</p>
            </div>

            {/* Tab Menu */}
            <div className="mb-8 flex justify-center">
                <div className="inline-flex rounded-full bg-gray-100 p-1">
                    <button
                        onClick={() => setActiveTab('achievement')}
                        className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                            activeTab === 'achievement' ? 'bg-[#193043] text-white shadow' : 'text-gray-600 hover:text-[#193043]'
                        }`}
                    >
                        <FaAward className="mr-2 inline-block" /> Pencapaian
                    </button>

                    <button
                        onClick={() => setActiveTab('unit')}
                        className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                            activeTab === 'unit' ? 'bg-[#193043] text-white shadow' : 'text-gray-600 hover:text-[#193043]'
                        }`}
                    >
                        <FaShieldAlt className="mr-2 inline-block" /> Unit Kerja
                    </button>

                    <button
                        onClick={() => setActiveTab('social')}
                        className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                            activeTab === 'social' ? 'bg-[#193043] text-white shadow' : 'text-gray-600 hover:text-[#193043]'
                        }`}
                    >
                        <FaInstagram className="mr-2 inline-block" /> Media Sosial
                    </button>
                </div>
            </div>

            {/* Content */}
            {renderContent()}
        </section>
    );
};

export default InfoSection;
