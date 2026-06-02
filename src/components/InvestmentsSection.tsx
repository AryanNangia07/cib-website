import { useState } from 'react';
import { staticPitches } from '../data/defaultData';
import { Pitch } from '../types';

export default function InvestmentsSection() {
  const [selectedPitch, setSelectedPitch] = useState<Pitch | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12" id="investments-section">
      <h1 className="text-4xl sm:text-5xl font-serif font-light text-white mb-6">Our Investment Pitches</h1>
      <p className="text-stone-400 text-base sm:text-lg max-w-3xl leading-relaxed mb-16 font-sans font-light">
        Our members conduct institutional-quality equity research across all major sectors. Each pitch undergoes rigorous peer review and presents a clear investment thesis with detailed financial analysis, valuation, and risk assessment.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {staticPitches.map((pitch, index) => (
          <div 
            key={index} 
            className="border border-stone-900 bg-stone-950 p-8 rounded-lg flex flex-col justify-between hover:border-stone-800 transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-serif text-white mb-1">{pitch.company}</h3>
                  <div className="text-sm font-mono text-stone-500">{pitch.ticker}</div>
                </div>
                <div className={`px-3 py-1 text-xs font-mono tracking-wider uppercase rounded ${
                  pitch.position === 'Long' 
                    ? 'bg-white text-black' 
                    : 'bg-stone-900 text-stone-300 border border-stone-800'
                }`}>
                  {pitch.position}
                </div>
              </div>
              
              <div className="text-stone-500 text-xs font-mono uppercase tracking-wider mb-2">{pitch.sector}</div>
              <div className="text-stone-500 text-xs mb-6 font-sans">
                {pitch.date} &bull; Analyst: {pitch.analyst}
              </div>
              
              <p className="text-stone-350 text-sm leading-relaxed mb-8 font-sans font-light">
                {pitch.thesis}
              </p>
            </div>
            
            <button 
              onClick={() => setSelectedPitch(selectedPitch?.ticker === pitch.ticker ? null : pitch)}
              className="bg-transparent text-white hover:bg-stone-900 border border-stone-800 hover:border-stone-700 py-3 text-xs font-serif tracking-wider uppercase cursor-pointer rounded transition-all w-full text-center"
            >
              {selectedPitch?.ticker === pitch.ticker ? 'Hide Technical Notes' : 'View Full Pitch'}
            </button>
          </div>
        ))}
      </div>

      {/* Expanded Pitch Viewer with precise presentation data */}
      {selectedPitch && (
        <div className="mt-12 p-8 bg-stone-900/50 border border-stone-800 rounded-lg space-y-6 animate-fade-in text-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
            <div>
              <h2 className="text-2xl font-serif font-light text-white">{selectedPitch.company} Full Analysis</h2>
              <p className="text-xs font-mono text-stone-500">
                Ticker: {selectedPitch.ticker} | Sector: {selectedPitch.sector} | Status: Covered holding
              </p>
            </div>
            <span className="text-xs font-mono text-stone-400 bg-black border border-stone-800 px-3 py-1 rounded">
              Expected Horizon: 18-24 Months
            </span>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest">Macro Thesis & Narrative Catalyst</h4>
            <p className="text-sm leading-relaxed text-stone-300 font-sans font-light">
              {selectedPitch.thesis} In CIB's dynamic ledger, we assume a premium valuation approach testing the competitive moats, barrier-to-entry strength, regulatory margin-of-safeties, and macro headwinds of the asset.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 font-mono text-xs">
            <div className="p-4 bg-black rounded border border-stone-850">
              <span className="text-stone-500 block mb-1">ANALYST RESEARCH TEAM</span>
              <span className="text-white text-sm font-semibold">{selectedPitch.analyst}</span>
            </div>
            <div className="p-4 bg-black rounded border border-stone-850">
              <span className="text-stone-500 block mb-1">COMMITTEE DEFENSE TARGET</span>
              <span className="text-white text-sm font-semibold">CIB high conviction</span>
            </div>
            <div className="p-4 bg-black rounded border border-stone-850">
              <span className="text-stone-500 block mb-1">PORTFOLIO MANDATE STAGED</span>
              <span className="text-white text-sm font-semibold">{selectedPitch.position === 'Long' ? 'Buy allocation' : 'Index hedge short'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
