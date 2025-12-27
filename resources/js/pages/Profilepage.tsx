import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { Head } from '@inertiajs/react';
import { Layers, Phone, Users } from 'lucide-react';
import React from 'react';

const ProfilePage: React.FC = () => {
    return (
        <>
            <Head title="Profil - Nama Instansi" />
            <div className="flex min-h-screen flex-col bg-gray-50">
                <Navbar />

                {/* Hero Section */}
                <section className="bg-white py-16 shadow-sm">
                    <div className="mx-auto max-w-4xl px-6 text-center">
                        <img
                            src="logo profil.png"
                            alt="logo instansi"
                            className="mx-auto mb-6 h-40 w-40 rounded-full border-4 border-gray-200 object-cover shadow"
                        />
                        <h1 className="text-4xl font-bold text-gray-800">Nama Instansi</h1>
                        <p className="mt-3 text-lg text-gray-600">Deskripsi Singkat Instansi</p>
                    </div>
                </section>

                {/* Visi & Misi */}
                <section className="bg-gray-50 py-20">
                    <div className="mx-auto max-w-4xl px-6">
                        <div className="mb-8 flex items-center gap-3">
                            <Users className="h-8 w-8 text-red-600" />
                            <h2 className="text-2xl font-bold text-gray-800">Visi & Misi</h2>
                        </div>
                        <p className="text-lg leading-relaxed font-bold text-gray-700">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci nobis consectetur amet eos assumenda ducimus rerum, enim
                            quam sit eum eius soluta, aliquam, culpa facilis. Blanditiis, ad pariatur. Accusantium, blanditiis? <br />
                            <br />
                            Misi Instansi
                        </p>
                        <ul className="mt-6 list-disc space-y-3 pl-6 font-bold text-gray-700">
                            <li>
                                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur possimus maiores quae, repellat voluptatum ut. Et
                                ratione numquam a provident ducimus obcaecati veniam, nisi doloremque excepturi deleniti, explicabo, aut repellendus.
                            </li>
                            <li>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae odio dignissimos quis quod tempora laboriosam
                                tempore dolor debitis vero beatae fuga, repellat pariatur praesentium eos, et placeat possimus? Minus, minima?
                            </li>
                            <li>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, rem eum alias, natus, est modi doloribus sed
                                maxime facilis atque nemo corporis minus. Neque sit quisquam libero quidem assumenda similique.
                            </li>
                        </ul>
                    </div>
                </section>

                {/* Struktur Organisasi */}
                <section className="bg-white py-20 shadow-inner">
                    <div className="mx-auto max-w-4xl px-6">
                        <div className="mb-8 flex items-center gap-3">
                            <Layers className="h-8 w-8 text-red-600" />
                            <h2 className="text-2xl font-bold text-gray-800">Struktur Organisasi</h2>
                        </div>
                        <p className="mb-6 text-lg leading-relaxed text-gray-700">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident optio maiores similique consequuntur corrupti error?
                            Doloribus repudiandae obcaecati magnam facere repellendus quo ea veniam tenetur tempore iure aut, ducimus accusamus?
                        </p>
                        <img src="struktur organisasi dummy.webp" alt="Struktur Organisasi" className="mx-auto rounded-lg text-gray-700 shadow-md" />
                    </div>
                </section>

                {/* Kontak Kami */}
                <section className="bg-gray-50 py-20">
                    <div className="mx-auto max-w-4xl px-6">
                        <div className="mb-8 flex items-center gap-3">
                            <Phone className="h-8 w-8 text-red-600" />
                            <h2 className="text-2xl font-bold text-gray-800">Kontak Kami</h2>
                        </div>
                        <p className="mb-6 text-lg leading-relaxed text-gray-700">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cumque quod veniam eaque inventore, voluptatibus ut molestiae
                            ducimus debitis nemo saepe nisi cupiditate nihil voluptas, dicta, itaque molestias voluptate blanditiis impedit?
                        </p>
                        <div className="space-y-4 text-gray-700">
                            <p>
                                <strong>Alamat:</strong> Alamat Instansi
                            </p>
                            <p>
                                <strong>Telepon:</strong> 000000000
                            </p>
                            <p>
                                <strong>Email:</strong> emailinstansi@gmail.com
                            </p>
                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    );
};

export default ProfilePage;
