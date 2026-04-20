import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Support() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="pb-24 space-y-8 pt-8 max-w-[1400px] mx-auto px-4 sm:px-6">
      
      {/* Sticky Sidebar + Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        
        {/* LEFT: Sticky "Need Help" Bento Card */}
        <div className="lg:col-span-1 sticky top-28 bg-navy text-white rounded-[2rem] p-10 shadow-card">
          <h2 className="text-3xl font-black mb-4">Need Help?</h2>
          <p className="text-white/80 mb-8">
            Are you a seafarer visiting Toronto? If you are arriving and need support, we encourage you to contact us before or during your visit. We will do our best to assist you.
          </p>
          <div className="flex flex-col gap-3">
            <a href="/contact" className="bg-coral text-white text-center py-3.5 rounded-full font-bold hover:bg-coral-light transition">Contact Toronto Station</a>
            <a href="#haircuts" className="bg-white/10 text-white border border-white/20 text-center py-3.5 rounded-full font-bold hover:bg-white hover:text-navy transition">Book a Haircut</a>
          </div>
        </div>

        {/* RIGHT: Content Area */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Main Services Card */}
          <div className="bg-white rounded-[2rem] p-10 md:p-16 shadow-card">
            <h1 className="text-4xl md:text-5xl font-black text-navy mb-4">Support for Seafarers</h1>
            <p className="text-lg text-text-mid mb-10 pb-10 border-b border-gray-100">
              At Mission to Seafarers Toronto, we are here to make sure every seafarer arriving at the Port of Toronto has a place of welcome, care, and connection.
            </p>
            
            <h2 className="text-2xl font-black text-navy mb-6">How We Support Seafarers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {[
                "Friendly visits to ships and crews",
                "Transportation assistance and local guidance",
                "Access to a welcoming station space",
                "Wi-Fi and communication support",
                "Refreshments and hospitality",
                "Listening, encouragement, and emotional support",
                "Spiritual care for those who request it",
                "Help connecting with local services"
              ].map((service, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="bg-teal-light text-teal rounded-full p-1 mt-0.5"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></div>
                  <span className="text-navy font-semibold">{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Place to Rest Card */}
          <div className="bg-teal rounded-[2rem] p-10 md:p-16 shadow-card">
            <h2 className="text-3xl font-black text-navy mb-4">A Place to Rest and Recharge</h2>
            <p className="text-navy/80 text-lg mb-6">
              The Toronto station is being developed as a welcoming place where seafarers can relax, recharge, and feel at home while they are far from family and friends.
            </p>
            <ul className="list-disc pl-5 text-navy font-semibold space-y-2 mb-6">
              <li>Sit and relax in a comfortable lounge area</li>
              <li>Access Wi-Fi and connect with loved ones</li>
              <li>Meet other seafarers and volunteers</li>
              <li>Take a break in a safe and welcoming environment</li>
            </ul>
            <p className="bg-white/40 inline-block px-4 py-2 rounded-lg text-navy text-sm font-bold">Services will expand over time as the station grows.</p>
          </div>

          {/* Haircuts Card (Form) */}
          <div id="haircuts" className="bg-white rounded-[2rem] p-10 md:p-16 shadow-card border-2 border-coral-pale">
            <h2 className="text-3xl font-black text-navy mb-4">Haircuts for Seafarers</h2>
            <p className="text-text-mid mb-8">
              A haircut may seem simple, but after weeks or months at sea, it can make a meaningful difference. This service is intended to help seafarers feel refreshed, confident, and cared for.
            </p>
            
            <form className="bg-warm-gray p-8 rounded-3xl space-y-4">
              <h3 className="font-bold text-navy text-xl mb-4">Request an Appointment</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="w-full p-3.5 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-coral" />
                <input type="text" placeholder="Ship Name" className="w-full p-3.5 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-coral" />
                <input type="text" placeholder="Shipping Company or Agent" className="w-full p-3.5 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-coral" />
                <input type="text" placeholder="Expected Date in Port" className="w-full p-3.5 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-coral" />
                <input type="text" placeholder="Email or WhatsApp Contact" className="w-full p-3.5 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-coral md:col-span-2" />
                <input type="number" placeholder="Number of Crew Requiring Haircuts" className="w-full p-3.5 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-coral md:col-span-2" />
              </div>
              <textarea placeholder="Special Notes / Preferred Time" rows="3" className="w-full p-3.5 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-coral"></textarea>
              <button type="button" className="bg-coral text-white w-full py-4 rounded-xl font-bold hover:bg-coral-light transition shadow-warm mt-2">
                Book a Haircut Appointment
              </button>
              <p className="text-xs text-center text-text-mid mt-4">Appointment requests are not confirmed until you receive a response from the Toronto station team.</p>
            </form>
          </div>

        </div>
      </div>

    </div>
  );
}