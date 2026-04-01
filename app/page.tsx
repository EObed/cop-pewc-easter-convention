'use client';
import logo from "@/public/copLogo1.png";
import Image from 'next/image';
import { MapPin} from 'lucide-react';
import CarouselComponent from "@/components/CrouselComponent";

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
          className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-5xl">
            <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8 md:py-6">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
                <div className="flex items-center justify-start gap-x-4">
                  <div className="relative w-10 h-10 md:w-12 md:h-12">
                    <Image
                        src={logo}
                        alt="Church of Pentecost Logo"
                        fill
                        className="object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-white text-sm md:text-base">
                      Church Of Pentecost
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm">
                      Achimota Area - Ofankor Zone
                    </p>
                  </div>

                </div>
              </div>
            </header>

            <div className="relative z-10 px-4 pt-28 md:pt-36 pb-8 md:pb-12 flex items-center justify-center">
              <div className="max-w-4xl w-full">
                {/* Hero Card */}
                <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
                  {/* Carousel Section */}
                  <div className="relative h-72 md:h-96 overflow-hidden">
                    <CarouselComponent />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80 pointer-events-none" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6 pointer-events-none">
                      <div className="bg-white/5 backdrop-blur-xl rounded-3xl px-10 py-8 border border-white/20 shadow-2xl">
                        <div className="inline-block mb-6 p-4 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
                          <Image
                              src={logo}
                              alt="Church of Pentecost Logo"
                              className="size-14 md:size-16"
                          />
                        </div>
                        <h1 className="text-4xl md:text-6xl mb-3">Easter Convention</h1>
                        <p className="text-xl md:text-2xl text-white/90">Join us in worship</p>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 sm:p-6 md:p-10 lg:p-12">                    {/* Mobile Church Info */}
                    <div className="text-center mb-10 md:hidden">
                      <h2 className="text-2xl text-white mb-1">Church Of Pentecost</h2>
                      <p className="text-white/60">Achimota Area - Ofankor Zone</p>
                    </div>

                    {/* Watch Links */}
                    <div className="mb-10">
                      <h3 className="text-center text-white/90 mb-6">Watch the Live Event</h3>
                      <div className="flex flex-col md:justify-center md:flex-row gap-5">
                        <a
                            href="https://www.youtube.com/@petroleumestateworshipcentre"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white px-8 py-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-red-500/50 hover:scale-105 overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                          <YoutubeIcon  />
                          <span className="text-lg relative z-10">Watch on YouTube</span>
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-8 py-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-blue-500/50 hover:scale-105 overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                          <FacebookIcon />
                          <span className="text-lg relative z-10">Watch on Facebook</span>
                        </a>
                      </div>
                    </div>

                    {/* Location Section */}
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl">
                      <div className="flex items-start gap-4">
                        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-3 rounded-xl shadow-lg">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl text-white mb-2">Event Location</h3>
                          <p className="text-white/90 text-lg mb-2">Ofankor Astro Turf</p>

                        </div>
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
                      <p className="text-white/70 mt-3 text-center">We look forward to seeing you there!</p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="bg-white/5 backdrop-blur-xl border-t border-white/10 px-8 py-6 text-center">
                    <p className="text-white/60 text-sm">Powered by PEWC Media Team</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}
