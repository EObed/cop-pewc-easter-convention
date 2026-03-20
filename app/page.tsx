'use client';

import Image from 'next/image';
import { MapPin } from 'lucide-react';

const YoutubeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

export default function Home() {
  return (
      <main
          className="min-h-screen w-full"
          style={{ background: 'linear-gradient(135deg, #0014a5 0%, #f0e54c 100%)' }}
      >
        <div className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md">

            <div className="mb-12 text-center text-white flex flex-col items-center">

              <div className="mb-6">
                <Image
                    src="/cop-logo.png"
                    alt="Church of Pentecost Logo"
                    width={120}
                    height={120}
                    priority
                    className="drop-shadow-xl"
                />
              </div>

              <div className="text-4xl sm:text-6xl mb-4 font-extrabold">
                Church Of Pentecost <br />
                <span className="sm:text-4xl text-2xl block mt-2">Achimota Area - Ofankor Zone</span>
              </div>

              <h1
                  className="text-3xl sm:text-5xl font-bold mb-3 drop-shadow-lg"
                  style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)' }}
              >
                Easter Convention
              </h1>
              <p
                  className="text-lg sm:text-xl drop-shadow-md"
                  style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.2)' }}
              >
                Join us in worship
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <a
                  href="https://www.youtube.com/@petroleumestateworshipcentre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-white rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95"
                  style={{ color: '#0014a5' }}
              >
                <YoutubeIcon />
                <span>Watch on YouTube</span>
              </a>

              <a
                  href="https://www.facebook.com/share/17nLoa4VvY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-white rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95"
                  style={{ color: '#0014a5' }}
              >
                <FacebookIcon />
                <span>Watch on Facebook</span>
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={24} style={{ color: '#0014a5' }} />
                <h2 className="text-xl font-bold" style={{ color: '#0014a5' }}>
                  Event Location
                </h2>
              </div>

              <div className="mb-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  Ofankor Astro Turf
                </p>
              </div>

              <div className="w-full rounded-lg overflow-hidden h-64 border border-gray-100">
                <iframe
                    title="Shell Fuel Station Ofankor Barrier"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    src="https://www.google.com/maps?q=Shell+Fuel+Station,+Ofankor+Barrier,+Taifa&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="text-center mt-8">
              <p
                  className="text-white text-sm drop-shadow-md mb-2"
                  style={{ textShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)' }}
              >
                We look forward to seeing you there!
              </p>
              <p className="text-xs font-medium text-blue-900/60 uppercase tracking-widest">
                Powered by PEWC Media Team
              </p>
            </div>
          </div>
        </div>
      </main>
  );
}