import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pb-24 space-y-4 pt-8 max-w-[1400px] mx-auto px-4 sm:px-6">
      
      {/* 1. HERO BENTO (2 Columns) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-navy rounded-[2rem] p-10 md:p-16 flex flex-col justify-center shadow-card">
          <span className="text-teal font-bold tracking-widest uppercase text-sm mb-4">Mission to Seafarers Toronto</span>
          <h1 className="text-white text-5xl md:text-[3.5rem] font-black leading-[1.05] mb-6">
            A Global Lifeline with a <span className="text-coral">Local Heart.</span>
          </h1>
          <p className="text-white/80 text-lg mb-10 max-w-lg leading-relaxed">
            At the Port of Toronto, seafarers arrive after time at sea, sometimes for days, weeks and even months. We welcome them with hospitality, practical support, and a place to belong while they are far from home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="bg-coral text-white px-8 py-4 rounded-full font-bold text-center hover:bg-coral-light transition shadow-warm">
              Contact Toronto Station
            </Link>
            <a href="https://missiontoseafarers.ca/donate" target="_blank" rel="noreferrer" className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-center hover:bg-white hover:text-navy transition">
              Donate via MtS Canada
            </a>
          </div>
        </div>
        
        <div className="bg-gray-200 rounded-[2rem] overflow-hidden relative min-h-[400px]">
          <img src="https://images.unsplash.com/photo-1572084794833-2ba20eb18086?q=80&w=1200" alt="Port of Toronto" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent flex items-end p-10 md:p-16">
             <p className="text-white font-bold text-2xl max-w-md leading-snug">
               "A welcoming place where seafarers can rest, connect, and know they are not alone."
             </p>
          </div>
        </div>
      </section>

      {/* 2. WHY TORONTO MATTERS BENTO */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-4">
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-10 md:p-16 shadow-card flex flex-col justify-center border border-transparent hover:border-teal transition">
          <h2 className="text-4xl font-black text-navy mb-6">Welcoming Seafarers at the Port of Toronto</h2>
          <p className="text-text-mid text-lg leading-relaxed mb-4">
            Toronto is an important gateway within Canada’s maritime network. Every year, seafarers arrive carrying the goods that keep our communities running, yet many spend long periods away from family, facing isolation and difficult working conditions.
          </p>
          <p className="text-text-mid text-lg leading-relaxed">
            Mission to Seafarers Toronto exists to ensure that, when they arrive here, they are welcomed with dignity, kindness, and support. Through the Toronto station, the national leadership of MtS Canada and the regional ministry of MtS Southern Ontario come together to serve seafarers locally.
          </p>
        </div>
        
        <div className="bg-teal rounded-[2rem] p-10 md:p-16 text-navy shadow-card flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
          <h3 className="text-6xl font-black mb-4 relative z-10">200+</h3>
          <p className="font-bold text-lg leading-snug relative z-10">
            We are part of the global Mission to Seafarers network, serving seafarers in more than 200 ports around the world.
          </p>
        </div>
      </section>

      {/* 3. HOW THE STRUCTURE WORKS BENTO (New Section) */}
      <section className="pt-8 pb-4">
        <div className="text-center mb-8 px-4">
          <h2 className="text-4xl font-black text-navy mb-4">How the Structure Works</h2>
          <p className="text-text-mid text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            One mission. Four levels of care.<br/> 
            Local in presence. Connected in purpose. Reaching seafarers from Toronto to ports around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
          
          {/* Step 1 */}
          <div className="bg-coral rounded-[2rem] p-8 md:p-10 shadow-card flex flex-col text-white hover:-translate-y-1 transition duration-300">
            <span className="text-white/80 font-black text-xs uppercase tracking-widest mb-6 block">Step 01 · Local</span>
            <h3 className="text-2xl font-black mb-3 mt-auto">Toronto Station</h3>
            <p className="text-white/90 text-sm leading-relaxed">Where the mission becomes personal at the Port of Toronto.</p>
          </div>
          
          {/* Step 2 */}
          <div className="bg-teal rounded-[2rem] p-8 md:p-10 shadow-card flex flex-col text-navy hover:-translate-y-1 transition duration-300">
            <span className="text-navy/60 font-black text-xs uppercase tracking-widest mb-6 block">Step 02 · Regional</span>
            <h3 className="text-2xl font-black mb-3 mt-auto">MtS Southern Ontario</h3>
            <p className="text-navy/80 text-sm font-bold leading-relaxed">Ministry across Toronto, Hamilton, and Oshawa.</p>
          </div>
          
          {/* Step 3 */}
          <div className="bg-navy rounded-[2rem] p-8 md:p-10 shadow-card flex flex-col text-white hover:-translate-y-1 transition duration-300">
            <span className="text-teal font-black text-xs uppercase tracking-widest mb-6 block">Step 03 · National</span>
            <h3 className="text-2xl font-black mb-3 mt-auto">MtS Canada</h3>
            <p className="text-white/80 text-sm leading-relaxed">Leadership, partnerships, and resources for Canadian stations.</p>
          </div>
          
          {/* Step 4 */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-card flex flex-col text-navy hover:-translate-y-1 transition duration-300 border border-transparent hover:border-coral">
            <span className="text-coral font-black text-xs uppercase tracking-widest mb-6 block">Step 04 · Global</span>
            <h3 className="text-2xl font-black mb-3 mt-auto">The Mission to Seafarers</h3>
            <p className="text-text-mid text-sm font-bold leading-relaxed">Worldwide network in 200+ ports.</p>
          </div>

        </div>
      </section>

      {/* 4. SUPPORT SERVICES BENTO GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[250px] pt-4">
        {/* Intro Block */}
        <div className="lg:col-span-4 bg-white rounded-[2rem] p-10 md:px-16 flex items-center shadow-card">
          <div>
            <h2 className="text-3xl font-black text-navy mb-2">Supporting Seafarers in Toronto</h2>
            <p className="text-text-mid text-lg">At MtS Toronto, we provide a welcoming place where seafarers can rest, recharge, and feel supported away from home.</p>
          </div>
        </div>

        {/* Feature 1 (Large) */}
        <div className="lg:col-span-2 lg:row-span-2 bg-navy rounded-[2rem] p-8 md:p-12 relative overflow-hidden group shadow-card">
          <img src="https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition duration-700" alt="Lounge" />
          <div className="relative z-10 h-full flex flex-col justify-end">
            <h3 className="text-3xl font-bold text-white mb-3">Welcoming Station Space</h3>
            <p className="text-white/80 max-w-md text-lg">Access to a comfortable place to sit, pause, and reconnect with family and friends.</p>
            <Link to="/support" className="mt-6 bg-coral w-fit text-white px-8 py-3 rounded-full font-bold shadow-warm hover:bg-coral-light transition">Learn More</Link>
          </div>
        </div>

        {/* Small Blocks */}
        <div className="bg-white rounded-[2rem] p-8 shadow-card flex flex-col justify-center items-center text-center hover:shadow-card-hover transition border border-transparent hover:border-teal">
          <div className="w-16 h-16 bg-teal-light text-teal rounded-full flex items-center justify-center mb-4 text-3xl">🚐</div>
          <h3 className="font-bold text-navy text-lg">Transportation</h3>
          <p className="text-sm text-text-mid mt-2">Local guidance and safe transit assistance.</p>
        </div>

        <div className="bg-white rounded-[2rem] p-8 shadow-card flex flex-col justify-center items-center text-center hover:shadow-card-hover transition border border-transparent hover:border-coral">
          <div className="w-16 h-16 bg-coral-pale text-coral rounded-full flex items-center justify-center mb-4 text-3xl">💬</div>
          <h3 className="font-bold text-navy text-lg">Emotional Support</h3>
          <p className="text-sm text-text-mid mt-2">Care during times of stress or isolation.</p>
        </div>

        {/* Medium Block */}
        <div className="lg:col-span-2 bg-coral-pale rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col justify-center shadow-card">
          <h3 className="text-2xl font-bold text-coral mb-2">Wi-Fi & Communication</h3>
          <p className="text-navy/80 max-w-sm font-medium">Essential tools to reconnect with loved ones after extended periods at sea.</p>
        </div>
      </section>

      {/* 5. HAIRCUTS BENTO (Split) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-4">
        <div className="lg:col-span-2 bg-coral rounded-[2rem] p-10 md:p-16 text-white shadow-card flex flex-col justify-center">
          <span className="text-white/80 font-bold uppercase tracking-widest text-xs mb-2 block">Special Service</span>
          <h2 className="text-4xl font-black mb-4">A Small Service That Makes a Big Difference</h2>
          <p className="text-white/90 text-lg mb-8 max-w-lg leading-relaxed">
            After weeks or months at sea, a haircut can help a seafarer feel refreshed, confident, and cared for. We offer haircut appointments at the station, scheduled around ship movements and volunteer capacity.
          </p>
          <div className="flex gap-4">
             <Link to="/support#haircuts" className="bg-white text-navy px-8 py-4 rounded-full font-bold hover:bg-warm-gray transition shadow-md">Book a Haircut</Link>
          </div>
        </div>
        <div className="bg-white rounded-[2rem] overflow-hidden relative shadow-card min-h-[300px]">
           <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600" alt="Haircut" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </section>

      {/* 6. LATEST FROM TORONTO BENTO */}
      <section className="pt-12 pb-4">
        <div className="flex items-end justify-between mb-6 px-4">
          <div>
            <h2 className="text-4xl font-black text-navy">Latest from Toronto</h2>
            <p className="text-text-mid mt-2 text-lg">News, events, and updates from the port.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Event 1 (Wide) */}
          <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 md:p-10 shadow-card flex flex-col justify-between border border-transparent hover:border-coral transition">
            <div>
              <span className="text-coral font-bold text-xs uppercase tracking-widest mb-3 block">Upcoming Event</span>
              <h3 className="text-2xl font-black text-navy mb-2">Women in Maritime Leadership Luncheon</h3>
              <p className="text-text-mid font-medium">May 20, 2026</p>
            </div>
            <div className="mt-8">
              <Link to="/contact" className="text-coral font-bold hover:text-navy transition flex items-center gap-2">
                Get Event Details <span className="text-xl">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Event 2 (Square) */}
          <div className="bg-white rounded-[2rem] p-8 shadow-card flex flex-col justify-between border border-transparent hover:border-teal transition">
            <div>
              <span className="text-teal font-bold text-xs uppercase tracking-widest mb-3 block">Upcoming Event</span>
              <h3 className="text-xl font-black text-navy mb-2">Day of the Seafarer Flag Raising</h3>
              <p className="text-text-mid text-sm font-medium">June 25, 2026</p>
            </div>
            <div className="mt-8">
              <Link to="/contact" className="text-teal font-bold hover:text-navy transition flex items-center gap-2">
                Join Us <span className="text-xl">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* News Item (Square dark) */}
          <div className="bg-navy rounded-[2rem] p-8 text-white shadow-card flex flex-col justify-between">
            <div>
              <span className="text-white/60 font-bold text-xs uppercase tracking-widest mb-3 block">Station News</span>
              <h3 className="text-xl font-black mb-2">Toronto Station Opening</h3>
              <p className="text-white/80 text-sm">Community welcome & new haircut service now available.</p>
            </div>
            <div className="mt-8">
              <Link to="/about" className="text-coral font-bold hover:text-white transition flex items-center gap-2">
                Read Story <span className="text-xl">&rarr;</span>
              </Link>
            </div>
          </div>
          
        </div>
      </section>

      {/* 7. GET INVOLVED BENTO */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
        <div className="md:col-span-3 text-center py-6">
          <h2 className="text-4xl font-black text-navy">Help Us Welcome Seafarers</h2>
          <p className="text-text-mid mt-3 max-w-xl mx-auto text-lg">Whether you volunteer, donate, or provide a service, you are part of a connected network of care.</p>
        </div>

        <Link to="/get-involved" className="bg-white rounded-[2rem] p-10 shadow-card hover:-translate-y-1 transition duration-300 border border-transparent hover:border-coral">
          <div className="text-coral text-4xl mb-4">🤝</div>
          <h3 className="text-navy font-black text-2xl mb-3">Volunteer</h3>
          <p className="text-text-mid text-sm">Help at the station, support local events, or assist with practical support.</p>
        </Link>

        <a href="https://missiontoseafarers.ca/donate" target="_blank" rel="noreferrer" className="bg-navy rounded-[2rem] p-10 shadow-card hover:-translate-y-1 transition duration-300 relative overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-coral/20 rounded-full blur-3xl group-hover:bg-coral/40 transition"></div>
          <div className="text-coral text-4xl mb-4 relative z-10">💝</div>
          <h3 className="text-white font-black text-2xl mb-3 relative z-10">Donate</h3>
          <p className="text-white/70 text-sm relative z-10">Support hospitality, Wi-Fi, and station development through MtS Canada.</p>
        </a>

        <Link to="/get-involved" className="bg-teal rounded-[2rem] p-10 shadow-card hover:-translate-y-1 transition duration-300">
          <div className="text-navy text-4xl mb-4">🏢</div>
          <h3 className="text-navy font-black text-2xl mb-3">Partner</h3>
          <p className="text-navy/80 text-sm">Become a community or business partner. Donate snacks, supplies, or services.</p>
        </Link>
      </section>

    </div>
  );
}