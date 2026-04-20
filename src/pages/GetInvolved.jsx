import React from 'react';
import { Link } from 'react-router-dom';

export default function GetInvolved() {
  return (
    <div className="pb-24 space-y-4 pt-8 max-w-[1400px] mx-auto px-4 sm:px-6">
      
      {/* Intro Header */}
      <div className="bg-white rounded-[2rem] p-10 shadow-card text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-navy mb-4">Get Involved with MtS Toronto</h1>
        <p className="text-lg text-text-mid max-w-3xl mx-auto">
          Whether you choose to volunteer, donate, provide in-kind support, or partner with us, your support helps ensure that seafarers feel cared for, connected, and welcomed while they are far from home.
        </p>
      </div>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Donate Section (Span 2) */}
        <div className="md:col-span-2 bg-navy rounded-[2rem] p-10 md:p-12 text-white shadow-card flex flex-col justify-center">
          <div className="text-coral text-4xl mb-4">💝</div>
          <h2 className="text-3xl font-black mb-4">Help Care for Seafarers</h2>
          <p className="text-white/80 mb-8 max-w-xl">
            Every gift helps us provide hospitality, practical support, transportation, Wi-Fi, refreshments, haircuts, and a welcoming place for seafarers visiting Toronto.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
              <h3 className="font-bold text-xl mb-2">Monthly Giving</h3>
              <p className="text-sm text-white/70 mb-4">Help us plan ahead. <br/>$25/mo supports transportation.<br/>$50/mo provides care & comfort.</p>
              <a href="#" className="bg-coral w-full block text-center py-2.5 rounded-full font-bold text-sm shadow-warm hover:bg-coral-light transition">Become a Monthly Donor</a>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
              <h3 className="font-bold text-xl mb-2">One-Time Gift</h3>
              <p className="text-sm text-white/70 mb-4">Create a welcoming station space, support local programs, and care for arriving seafarers.</p>
              <a href="#" className="bg-white text-navy w-full block text-center py-2.5 rounded-full font-bold text-sm hover:bg-gray-100 transition mt-auto">Make a One-Time Gift</a>
            </div>
          </div>
          <p className="text-xs text-white/50 text-center mt-6">All donations are processed through Mission to Seafarers Canada in support of the Toronto station.</p>
        </div>

        {/* Volunteer */}
        <div className="bg-teal rounded-[2rem] p-10 shadow-card flex flex-col items-start justify-center">
          <div className="text-navy text-4xl mb-4">🤝</div>
          <h2 className="text-3xl font-black text-navy mb-4">Volunteer with Us</h2>
          <p className="text-navy/80 mb-8">
            Volunteers are at the heart of Mission to Seafarers Toronto. Help at the station, support local events, visit ships, or share professional skills.
          </p>
          <Link to="/contact" className="bg-navy text-white px-8 py-3 rounded-full font-bold mt-auto hover:bg-navy-dark transition">Become a Volunteer</Link>
        </div>

        {/* Goods / Services */}
        <div className="bg-white rounded-[2rem] p-10 shadow-card border border-transparent hover:border-coral transition">
          <h2 className="text-2xl font-black text-navy mb-3">Donate Goods or Services</h2>
          <p className="text-text-mid text-sm mb-6">We are always grateful for snacks, gift cards, Wi-Fi support, office supplies, furniture, and professional services to create a welcoming space.</p>
          <div className="flex flex-col gap-3">
             <Link to="/contact" className="text-coral font-bold text-sm hover:underline">Contact Us About In-Kind Support &rarr;</Link>
             <Link to="/contact" className="text-teal font-bold text-sm hover:underline">Donate a gift from our wish list &rarr;</Link>
          </div>
        </div>

        {/* Community Partners */}
        <div className="md:col-span-2 bg-white rounded-[2rem] p-10 shadow-card flex flex-col justify-center">
           <h2 className="text-2xl font-black text-navy mb-3">Community and Business Partners</h2>
           <p className="text-text-mid mb-6 max-w-2xl">
             We welcome support from local businesses, organizations, schools, faith communities, and groups. For larger corporate partnerships, sponsorships, and national giving, please visit MtS Canada.
           </p>
           <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-warm-gray text-navy px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-200 transition">Partner Locally</Link>
              <a href="#" className="border border-navy text-navy px-6 py-2.5 rounded-full font-bold text-sm hover:bg-navy hover:text-white transition">Explore National Partnerships</a>
           </div>
        </div>

      </div>
    </div>
  );
}