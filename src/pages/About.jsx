import React from 'react';

export default function About() {
  return (
    <div className="pb-24 space-y-8 pt-8 max-w-[1400px] mx-auto px-4 sm:px-6">
      
      {/* Header Bento */}
      <div className="bg-white rounded-[2rem] p-10 md:p-16 shadow-card text-center">
        <h1 className="text-5xl font-black text-navy mb-6">About Mission to Seafarers Toronto</h1>
        <p className="text-xl text-text-mid max-w-3xl mx-auto">
          Mission to Seafarers Toronto operates at the Port of Toronto as part of Mission to Seafarers Southern Ontario and Mission to Seafarers Canada.
        </p>
      </div>

      {/* Structure Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
        
        {/* National Level */}
        <div className="bg-navy text-white rounded-[2rem] p-10 shadow-card flex flex-col">
          <h3 className="text-sm font-bold tracking-widest text-coral uppercase mb-2">National</h3>
          <h2 className="text-3xl font-black mb-4">MtS Canada</h2>
          <p className="text-white/80 leading-relaxed mt-auto">
            Provides national leadership, fund development, partnerships, and resources that help make local ministry possible across Canada.
          </p>
        </div>

        {/* Regional Level */}
        <div className="bg-teal text-navy rounded-[2rem] p-10 shadow-card flex flex-col">
          <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-2">Regional</h3>
          <h2 className="text-3xl font-black mb-4">MtS Southern Ontario</h2>
          <p className="text-navy/80 leading-relaxed mt-auto">
            Leads and supports the work taking place across the Southern Ontario ports, including Toronto, Hamilton, and Oshawa.
          </p>
        </div>

        {/* Local Level */}
        <div className="bg-coral text-white rounded-[2rem] p-10 shadow-card flex flex-col lg:col-span-1 md:col-span-2">
          <h3 className="text-sm font-bold tracking-widest text-white/80 uppercase mb-2">Local</h3>
          <h2 className="text-3xl font-black mb-4">MtS Toronto</h2>
          <p className="text-white/90 leading-relaxed mt-auto">
            Where the mission becomes personal. At the Port of Toronto, we welcome seafarers with a friendly face, practical help, and a place to belong.
          </p>
        </div>

      </div>

      {/* "How it Works" Bottom Section */}
      <div className="bg-white rounded-[2rem] p-10 md:p-16 shadow-card grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-black text-navy mb-6">One Mission. Many Hands. Shared Care.</h2>
          <p className="text-text-mid text-lg mb-4">
            Together, each level plays a distinct role to ensure that every seafarer who comes through Toronto is not only seen, but cared for.
          </p>
          <p className="text-text-mid text-lg">
            Whether it is offering Wi-Fi, a haircut, transportation, a warm drink, a listening ear, or simply a place to rest, each act of support is part of something much larger: a connected network of care reaching from Toronto to ports across Canada and around the world.
          </p>
        </div>
        <div className="bg-warm-gray rounded-3xl p-8 border border-gray-200">
           <h3 className="font-bold text-navy text-xl mb-4">The Global Network</h3>
           <p className="text-text-mid">
             A seafarer who is welcomed in Toronto is connected to the same care and compassion offered by <strong>The Mission to Seafarers</strong> in more than 200 ports worldwide.
           </p>
        </div>
      </div>

    </div>
  );
}