import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { Head } from '@inertiajs/react';

const ContactPage: React.FC = () => {
    return (
        <>
            <Head title="Kontak Instansi" />

            <div className="flex min-h-screen flex-col bg-gray-50">
                <Navbar />

                <main className="mx-auto w-[80%] flex-grow px-4 py-10">
                    <h1 className="mb-6 text-2xl font-bold text-gray-800">Kontak</h1>

                    <p className="mb-8 text-gray-600">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt repellat dignissimos amet dolorum dolorem perspiciatis
                        adipisci molestias consectetur magni corporis cumque necessitatibus odio eaque eligendi, enim repudiandae est animi autem.
                    </p>

                    {/* Informasi Kontak */}
                    <div className="mb-10 rounded-lg bg-white p-6 shadow">
                        <div className="space-y-4 text-gray-700">
                            <p>
                                <strong>Alamat:</strong> Alamat Kantor Instansi
                            </p>
                            <p>
                                <strong>Email:</strong> emailinstansi@gmail.com
                            </p>
                            <p>
                                <strong>Telepon:</strong> 000000000
                            </p>
                            <p>
                                <strong>Jam Operasional:</strong> Senin – Jumat, 08.00 – 16.00
                            </p>
                        </div>
                    </div>

                    {/* Lokasi */}
                    <div className="rounded-lg bg-white p-6 shadow">
                        <h2 className="mb-4 text-xl font-bold text-gray-800">Lokasi Kantor</h2>

                        <div className="overflow-hidden rounded-lg border">
                            <iframe
                                title="Lokasi Instansi"
                                src="https://www.google.com/maps?q=Indonesia&output=embed"
                                className="h-[400px] w-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default ContactPage;
