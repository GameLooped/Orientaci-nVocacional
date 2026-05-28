import React from 'react';

interface PhoneSimulatorProps {
  children: React.ReactNode;
}

export default function PhoneSimulator({ children }: PhoneSimulatorProps) {
  return (
    <div id="phone-simulator-viewport" className="min-h-screen bg-[#F5F5F0] text-[#2D2D2A] flex flex-col items-center justify-center p-4 md:p-8 font-sans transition-all duration-300 overflow-x-hidden">
      
      {/* Outer Top Decorative Header Bar */}
      <div className="w-full max-w-xl flex flex-col items-center mb-6 z-10 text-center px-2">
        <div className="flex items-center gap-2 justify-center mb-2">
          <span className="px-2.5 py-0.5 bg-[#5A5A40]/10 text-[#5A5A40] text-xs rounded-full font-mono border border-[#5A5A40]/20 font-semibold">
            ⚡ Sistema Experto de IA Simbólica
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-semibold font-serif tracking-tight mt-1 text-[#2D2D2A]">
          Vocatio <span className="text-[#2D2D2A]/40 font-serif font-light italic">/ Orientación IA</span>
        </h1>
        <p className="text-[#2D2D2A]/70 text-xs md:text-sm mt-1.5 max-w-md">
          Descubre tu propósito real recorriendo un Árbol Binario de Decisión recursivo
        </p>
      </div>

      {/* Main App Content Card */}
      <div 
        id="wide-canvas-container"
        className="w-full max-w-xl bg-white rounded-3xl border border-black/10 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] flex flex-col overflow-hidden transition-all duration-300"
      >
        <div className="flex-1 w-full bg-white flex flex-col overflow-y-auto relative styled-scrollbar">
          {children}
        </div>
      </div>

      {/* Footer Branding text */}
      <div className="mt-6 text-center text-[#2D2D2A]/40 text-xs">
        Vocatio v1.0.0 • Diseñado con Lógica Simbólica de Decisión • 2026
      </div>
    </div>
  );
}
