import React from 'react';

export default function Contact() {
  return (
    <div className="pb-24 space-y-4 pt-8 max-w-[1400px] mx-auto px-4 sm:px-6">
      
      {/* Contact Grid: Two Large Bento Boxes Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* LEFT BOX: Contact Info & Messaging */}
        <div className="bg-navy text-white rounded-[2rem] p-10 md:p-16 shadow-card flex flex-col justify-between min-h-[500px]">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-6">Contact MtS Toronto</h1>
            <p className="text-white/80 text-lg mb-12 max-w-md">
              We would love to hear from you. Whether you are a seafarer, volunteer, supporter, or community partner, we welcome your questions and inquiries.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="bg-coral p-3 rounded-2xl text-xl mt-1">📍</div>
                <div>
                  <h3 className="font-bold text-coral-pale uppercase tracking-widest text-xs mb-1">Toronto Station</h3>
                  <p className="text-xl font-bold">Port of Toronto, Toronto, Ontario</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="bg-teal p-3 rounded-2xl text-xl mt-1">✉️</div>
                <div>
                  <h3 className="font-bold text-teal-light uppercase tracking-widest text-xs mb-1">Email & Phone</h3>
                  <p className="text-xl font-bold">[Toronto station email]</p>
                  <p className="text-xl font-bold">[Phone number]</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white/10 p-3 rounded-2xl text-xl mt-1 border border-white/20">🕒</div>
                <div>
                  <h3 className="font-bold text-white/60 uppercase tracking-widest text-xs mb-1">Hours</h3>
                  <p className="text-xl font-bold">By appointment and during ship visits</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-sm text-white/60 leading-relaxed">
              <strong>Mission to Seafarers Toronto is part of Mission to Seafarers Canada.</strong><br />
              Local volunteer opportunities, station engagement, and community support are coordinated through the Toronto station. Donations, major gifts, and national corporate partnerships are managed through Mission to Seafarers Canada.
            </p>
          </div>
        </div>

        {/* RIGHT BOX: Contact Form */}
        <div className="bg-white rounded-[2rem] p-10 md:p-16 shadow-card">
          <h2 className="text-3xl font-black text-navy mb-8">Send Us a Message</h2>
          
          <form className="space-y-5">
            {/* Name and Email side-by-side on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-sm font-bold text-navy">Name</label>
                <input 
                  type="text" 
                  placeholder="Your full name"
                  className="w-full p-4 rounded-xl bg-warm-gray border border-transparent focus:border-coral focus:ring-2 focus:ring-coral/20 outline-none transition" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-navy">Email</label>
                <input 
                  type="email" 
                  placeholder="you@email.com"
                  className="w-full p-4 rounded-xl bg-warm-gray border border-transparent focus:border-coral focus:ring-2 focus:ring-coral/20 outline-none transition" 
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-navy">Phone</label>
              <input 
                type="tel" 
                placeholder="Your phone number"
                className="w-full p-4 rounded-xl bg-warm-gray border border-transparent focus:border-coral focus:ring-2 focus:ring-coral/20 outline-none transition" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-navy">I am interested in:</label>
              <div className="relative">
                <select className="w-full p-4 rounded-xl bg-warm-gray border border-transparent focus:border-coral focus:ring-2 focus:ring-coral/20 outline-none transition text-navy appearance-none font-medium">
                  <option>Seafarer support</option>
                  <option>Volunteering</option>
                  <option>Donating goods or services</option>
                  <option>Local partnership</option>
                  <option>Media inquiry</option>
                  <option>Other</option>
                </select>
                {/* Custom dropdown arrow to match theme */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-coral">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-navy">Message</label>
              <textarea 
                rows="5" 
                placeholder="How can we help you?"
                className="w-full p-4 rounded-xl bg-warm-gray border border-transparent focus:border-coral focus:ring-2 focus:ring-coral/20 outline-none transition resize-none"
              ></textarea>
            </div>

            <button 
              type="button" 
              className="bg-coral text-white w-full py-4 rounded-xl font-bold hover:bg-coral-light transition shadow-warm mt-4 text-lg"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}