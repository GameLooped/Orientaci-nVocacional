import React, { useState } from 'react';
import { DecisionNode, QuestionHistory, arbolVocacional } from '../types';
import { 
  RotateCcw, Share2, Check, Award, Copy,
  TrendingUp, Compass, Cpu, Briefcase, Sparkles, BookOpen, Heart, Activity, Map, Network, Eye, Smartphone
} from 'lucide-react';
import * as Icons from 'lucide-react';

interface ResultsViewProps {
  resultNode: DecisionNode;
  history: QuestionHistory[];
  onReset: () => void;
  onOpenApkModal?: () => void;
}

export default function ResultsView({ resultNode, history, onReset, onOpenApkModal }: ResultsViewProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'pathway' | 'fulltree'>('profile');
  const [inspectNodeId, setInspectNodeId] = useState<string | null>(null);

  // Helper to render lucide icon dynamically
  const renderCareerIcon = (iconName?: string) => {
    const LucideIcon = (Icons as any)[iconName || "Award"] || Award;
    return <LucideIcon className="w-12 h-12 text-[#5A5A40] stroke-[1.5]" />;
  };

  // Helper to get matching icons for standard tags
  const getSubIcon = (tabName: string) => {
    switch (tabName) {
      case 'habilidades': return <Cpu className="w-4 h-4 text-[#5A5A40]" />;
      case 'valores': return <Sparkles className="w-4 h-4 text-[#E68A5C]" />;
      case 'campos': return <Briefcase className="w-4 h-4 text-[#5A5A40]" />;
      default: return <Award className="w-4 h-4 text-[#5A5A40]" />;
    }
  };

  // Build the message to share on clipboard
  const handleShareResult = async () => {
    const textToCopy = `✨ ¡Descubrí mi carrera ideal con Vocatio! ✨\n\n🎯 Mi recomendación vocacional: ${resultNode.carrera}\n📝 ${resultNode.subtitulo}\n\n🔍 Lógica de la decisión: Recorrí un Sistema Experto de de IA Simbólica de 4 niveles.\n\nPrueba tu orientación en la plataforma: ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn("Could not copy:", err);
    }
  };

  // Gather all careers under the tree recursively for the Full Tree Explorer
  const getCareersList = () => {
    const careers: DecisionNode[] = [];
    const traverse = (node: DecisionNode) => {
      if (node.carrera) {
        careers.push(node);
      }
      if (node.si) traverse(node.si);
      if (node.no) traverse(node.no);
    };
    traverse(arbolVocacional);
    return careers;
  };

  const allPossibleCareersList = getCareersList();

  return (
    <div id="results-screen-root" className="px-5 py-6 space-y-6 animate-fade select-none text-[#2D2D2A]">
      
      {/* Dynamic Celebration Header Card */}
      <div id="results-headline-card" className="text-center space-y-3 bg-[#F5F5F0] p-5 rounded-3xl border border-black/10 relative overflow-hidden shadow-sm">
        {/* Glow accents */}
        <div className="absolute top-[-40px] left-1/4 w-[160px] h-[160px] rounded-full bg-[#E68A5C]/5 blur-[50px] pointer-events-none"></div>
        <div className="absolute bottom-[-40px] right-1/4 w-[120px] h-[120px] rounded-full bg-[#5A5A40]/5 blur-[40px] pointer-events-none"></div>

        <div className="mx-auto w-20 h-20 bg-white border border-black/10 rounded-2xl flex items-center justify-center p-3 shadow-sm hover:scale-105 transition-transform duration-300">
          {renderCareerIcon(resultNode.icono)}
        </div>

        <div className="space-y-1">
          <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] rounded-full font-mono border border-emerald-100 uppercase tracking-widest font-bold shadow-xs inline-block">
            🎯 Afinidad Identificada 100%
          </span>
          <h2 id="final-recommended-career" className="text-xl md:text-2xl font-bold font-serif tracking-tight text-[#2D2D2A] leading-tight">
            {resultNode.carrera}
          </h2>
          <p className="text-[#2D2D2A]/75 text-[11px] font-medium leading-normal italic px-2 font-serif">
            "{resultNode.subtitulo}"
          </p>
        </div>
      </div>

      {/* Navigation Tabs for results detail */}
      <div id="results-navigation-tabs" className="grid grid-cols-3 gap-1 bg-[#F5F5F0] border border-black/10 p-1 rounded-xl">
        <button
          id="tab-profile-trigger"
          onClick={() => setActiveTab('profile')}
          className={`py-2 text-[10px] md:text-xs font-bold rounded-lg transition-all cursor-pointer flex flex-col md:flex-row items-center justify-center gap-1.5 ${
            activeTab === 'profile'
              ? 'bg-[#5A5A40] text-white shadow-sm'
              : 'text-[#2D2D2A]/60 hover:text-[#5A5A40] hover:bg-white/40'
          }`}
        >
          <Award className="w-3.5 h-3.5 shrink-0" />
          <span>Perfil</span>
        </button>

        <button
          id="tab-pathway-trigger"
          onClick={() => setActiveTab('pathway')}
          className={`py-2 text-[10px] md:text-xs font-bold rounded-lg transition-all cursor-pointer flex flex-col md:flex-row items-center justify-center gap-1.5 ${
            activeTab === 'pathway'
              ? 'bg-[#5A5A40] text-white shadow-sm'
              : 'text-[#2D2D2A]/60 hover:text-[#5A5A40] hover:bg-white/40'
          }`}
        >
          <Network className="w-3.5 h-3.5 shrink-0" />
          <span>Historial</span>
        </button>

        <button
          id="tab-fulltree-trigger"
          onClick={() => setActiveTab('fulltree')}
          className={`py-2 text-[10px] md:text-xs font-bold rounded-lg transition-all cursor-pointer flex flex-col md:flex-row items-center justify-center gap-1.5 ${
            activeTab === 'fulltree'
              ? 'bg-[#5A5A40] text-white shadow-sm'
              : 'text-[#2D2D2A]/60 hover:text-[#5A5A40] hover:bg-white/40'
          }`}
        >
          <Map className="w-3.5 h-3.5 shrink-0" />
          <span>Mapa</span>
        </button>
      </div>

      {/* Rendered active tab content area */}
      <div id="results-tab-content-container" className="animation-fade min-h-[300px]">
        {activeTab === 'profile' && (
          <div id="results-profile-tab" className="space-y-5">
            {/* Main description biography card */}
            <div className="bg-[#F5F5F0]/40 border border-black/10 rounded-2xl p-4.5 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#5A5A40] font-mono flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-[#5A5A40]" />
                <span>Sobre esta Especialidad</span>
              </h3>
              <p className="text-[#2D2D2A] text-xs leading-relaxed font-sans first-letter:text-2xl first-letter:font-bold first-letter:text-[#E68A5C] first-letter:font-serif first-letter:mr-1">
                {resultNode.descripcion}
              </p>
            </div>

            {/* Grid for Skills and Values */}
            <div className="space-y-4">
              {/* Skills Card */}
              <div className="bg-[#F5F5F0]/30 border border-black/10 rounded-2xl p-4.5">
                <h4 className="text-xs font-bold text-[#2D2D2A] uppercase tracking-widest font-mono flex items-center gap-2 mb-3.5 border-b border-black/5 pb-2">
                  {getSubIcon('habilidades')}
                  <span>Habilidades Clave</span>
                </h4>
                <div id="skills-pill-holder" className="flex flex-wrap gap-2">
                  {resultNode.perfilAfinidad?.habilidades.map((habilidad, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1.5 bg-white border border-black/10 text-[#2D2D2A]/85 text-[10.5px] rounded-xl font-medium flex items-center gap-1"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#5A5A40]"></div>
                      <span>{habilidad}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Values Card */}
              <div className="bg-[#F5F5F0]/30 border border-black/10 rounded-2xl p-4.5">
                <h4 className="text-xs font-bold text-[#2D2D2A] uppercase tracking-widest font-mono flex items-center gap-2 mb-3.5 border-b border-black/5 pb-2">
                  {getSubIcon('valores')}
                  <span>Valores Esenciales</span>
                </h4>
                <div id="values-pill-holder" className="flex flex-wrap gap-2">
                  {resultNode.perfilAfinidad?.valores.map((valor, idx) => (
                    <span 
                      key={idx} 
                      className="px-2.5 py-1.5 bg-white border border-black/10 text-[#2D2D2A]/85 text-[10.5px] rounded-xl font-medium flex items-center gap-1"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E68A5C]"></div>
                      <span>{valor}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Labor Fields Card */}
              <div className="bg-[#F5F5F0]/30 border border-black/10 rounded-2xl p-4.5">
                <h4 className="text-xs font-bold text-[#2D2D2A] uppercase tracking-widest font-mono flex items-center gap-2 mb-3 border-b border-black/5 pb-2">
                  {getSubIcon('campos')}
                  <span>Mercado Laboral & Salidas</span>
                </h4>
                <ul id="laboral-fields-bullets" className="space-y-2.5 pt-1">
                  {resultNode.perfilAfinidad?.campoLaboral.map((campo, idx) => (
                    <li 
                      key={idx} 
                      className="text-xs text-[#2D2D2A]/90 flex items-start gap-2 bg-white p-2.5 rounded-xl border border-black/10 shadow-xs"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#E68A5C]/10 text-[#E68A5C] font-mono text-[10px] flex items-center justify-center border border-[#E68A5C]/15 shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-normal">{campo}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Pathway Diagnostic timeline explaining the binary algorithm */}
        {activeTab === 'pathway' && (
          <div id="results-pathway-tab" className="space-y-4">
            <div className="bg-[#F5F5F0]/40 border border-black/10 rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#5A5A40] font-mono mb-2">
                ¿Por qué sugerimos esto?
              </h3>
              <p className="text-[#2D2D2A]/70 text-[11px] leading-relaxed">
                Este diagnóstico se fundamenta exclusivamente en la teoría de IA Simbólica estructurada en un Árbol Binario de decisión. Cada nodo representa una compuerta clasificadora pura. A continuación, el desglose exacto de tus 4 respuestas:
              </p>
            </div>

            <div className="relative pl-6 space-y-4">
              {/* Connecting vertical timeline line */}
              <div className="absolute top-2 left-[11px] w-[2px] bottom-14 bg-gradient-to-b from-[#5A5A40] to-[#E68A5C]"></div>

              {history.map((step, index) => (
                <div 
                  key={index}
                  id={`diagnostic-step-${index}`} 
                  className="relative flex flex-col gap-1.5 animation-fade"
                >
                  {/* Timeline dot */}
                  <span className={`absolute -left-6 z-10 w-6 h-6 rounded-full border bg-white flex items-center justify-center font-mono text-[9px] font-bold shadow-sm ${
                    step.respuesta === 'SI' 
                      ? 'border-emerald-500 text-emerald-700' 
                      : 'border-rose-500 text-rose-700'
                  }`}>
                    {index + 1}
                  </span>

                  <div className="bg-white border border-black/10 rounded-xl p-3 shadow-sm">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-[9px] font-mono text-[#2D2D2A]/40 uppercase tracking-widest font-bold">Nivel {index} • Decisión</span>
                      <span className={`px-2 py-0.5 rounded text-[9.5px] font-extrabold uppercase ${
                        step.respuesta === 'SI' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                          : 'bg-rose-50 text-rose-700 border border-rose-100'
                      }`}>
                        {step.respuesta === 'SI' ? '✅ SÍ' : '❌ NO'}
                      </span>
                    </div>

                    <p className="text-xs text-[#2D2D2A]/90 font-medium leading-relaxed mt-1.5 font-serif italic">
                      "{step.nodePregunta}"
                    </p>

                    <div className="mt-2 pt-2 border-t border-black/5 flex items-center gap-1 text-[10px] text-[#2D2D2A]/60 italic">
                      <span className="text-[#5A5A40] font-semibold font-mono not-italic uppercase text-[9px] bg-[#5A5A40]/10 border border-[#5A5A40]/10 px-1.5 py-0.5 rounded mr-1">Ruta elegida</span>
                      {step.caminoA}
                    </div>
                  </div>
                </div>
              ))}

              {/* Target Suggestion Node end card */}
              <div className="relative flex flex-col gap-1 pr-1 pb-4">
                <span className="absolute -left-6 z-10 w-6 h-6 rounded-full bg-white border border-[#5A5A40] text-sm flex items-center justify-center font-mono font-bold shadow-sm">
                  🏁
                </span>
                <div className="bg-[#5A5A40]/10 border border-[#5A5A40]/20 rounded-xl p-3">
                  <p className="text-[10px] font-mono text-[#5A5A40] uppercase font-bold tracking-widest">Fin de Navegación Recursiva</p>
                  <p className="text-xs text-[#2D2D2A] font-bold font-serif mt-1">Recomendación Final: {resultNode.carrera}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full-Map Vocational Explorer */}
        {activeTab === 'fulltree' && (
          <div id="results-fulltree-tab" className="space-y-4">
            <div className="bg-[#F5F5F0]/40 border border-black/10 rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#5A5A40] font-mono mb-1.5">
                Explorador de Resultados Posibles
              </h3>
              <p className="text-[#2D2D2A]/70 text-[11px] leading-relaxed">
                El Árbol Vocacional contiene un total de 16 destinos de carrera mapeados de forma simétrica. Selecciona cualquiera para consultar su ficha técnica e investigar qué caminos hubieras tenido que tomar:
              </p>
            </div>

            {/* List of all careers */}
            <div id="potential-careers-list" className="grid grid-cols-1 gap-2">
              {allPossibleCareersList.map((career) => {
                const isCurrent = career.id === resultNode.id;
                const isInspected = inspectNodeId === career.id;
                
                return (
                  <div 
                    key={career.id} 
                    id={`potential-career-${career.id}`}
                    className={`rounded-xl border transition-all ${
                      isCurrent 
                        ? 'bg-[#5A5A40]/5 border-[#5A5A40] shadow-xs' 
                        : isInspected
                          ? 'bg-[#F5F5F0] border-black/15 shadow-xs'
                          : 'bg-white border-black/10 hover:border-[#5A5A40]/30 shadow-xs'
                    }`}
                  >
                    <button
                      id={`inspect-trigger-${career.id}`}
                      onClick={() => setInspectNodeId(isInspected ? null : career.id)}
                      className="w-full text-left p-3 flex items-center justify-between gap-3 text-xs cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                          isCurrent 
                            ? 'bg-white border-[#5A5A40]/30 text-[#5A5A40]' 
                            : 'bg-[#F5F5F0] border-black/5 text-[#2D2D2A]/50'
                        }`}>
                          {renderCareerIcon(career.icono)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-[#2D2D2A] font-serif truncate">{career.carrera}</span>
                            {isCurrent && (
                              <span className="bg-emerald-100 text-emerald-800 text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase">Mi Test</span>
                            )}
                          </div>
                          <span className="text-[#2D2D2A]/50 text-[10px] truncate block mt-0.5">{career.subtitulo}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 shrink-0 text-[#2D2D2A]/40 hover:text-[#5A5A40] transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-mono">{isInspected ? 'Ocultar' : 'Ver'}</span>
                      </div>
                    </button>

                    {/* Collapsible Inspection Panel */}
                    {isInspected && (
                      <div className="px-3 pb-3 pt-1 border-t border-black/5 bg-[#F5F5F0]/30 text-[11.5px] space-y-2.5 animation-fade text-[#2D2D2A]/85">
                        <p className="leading-relaxed text-[#2D2D2A]/85">{career.descripcion}</p>
                        
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/5">
                          <div>
                            <span className="block text-[8.5px] font-bold uppercase text-[#5A5A40] tracking-wider mb-1">🛠 Habilidades</span>
                            <div className="flex flex-wrap gap-1">
                              {career.perfilAfinidad?.habilidades.map((h, i) => (
                                <span key={i} className="text-[9px] bg-white border border-black/10 text-[#2D2D2A] px-1.5 py-0.5 rounded">{h}</span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="block text-[8.5px] font-bold uppercase text-[#E68A5C] tracking-wider mb-1">🌟 Valores</span>
                            <div className="flex flex-wrap gap-1">
                              {career.perfilAfinidad?.valores.map((v, i) => (
                                <span key={i} className="text-[9px] bg-white border border-black/10 text-[#2D2D2A] px-1.5 py-0.5 rounded">{v}</span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="bg-white p-2 rounded-lg border border-black/5 flex justify-between items-center text-[10px] text-[#2D2D2A]/50">
                          <span className="font-mono">ID de referencia:</span>
                          <span className="font-mono text-[#E68A5C] font-bold">{career.id}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Primary Bottom Action Buttons */}
      <div id="results-footer-actions" className="flex flex-col gap-2.5 pt-4 border-t border-black/5">
        
        {/* Share Button representing client side logic */}
        <button
          id="btn-share-vocational-result"
          onClick={handleShareResult}
          className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer border transition-all duration-200 ${
            copied 
              ? 'bg-emerald-700 border-emerald-600 text-white shadow-xs' 
              : 'bg-[#5A5A40] hover:bg-[#5A5A40]/90 text-white border-transparent shadow'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-100" />
              <span>¡Copiado al Portapapeles! 🚀</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              <span>Compartir mi Diagnóstico</span>
            </>
          )}
        </button>

        {onOpenApkModal && (
          <button
            id="btn-download-apk-result"
            onClick={onOpenApkModal}
            className="w-full py-3 px-4 bg-[#5A5A40]/10 hover:bg-[#5A5A40]/15 text-[#5A5A40] rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all duration-200"
          >
            <Smartphone className="w-4 h-4" />
            <span>Descargar como App para Celular (.APK)</span>
          </button>
        )}

        {/* Restart Button */}
        <button
          id="btn-restart-vocational-test"
          onClick={onReset}
          className="w-full py-3 px-4 bg-white hover:bg-[#F5F5F0] border border-black/15 rounded-xl text-[#2D2D2A] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 shadow-xs"
        >
          <RotateCcw className="w-4 h-4 text-[#5A5A40]" />
          <span>Realizar el Cuestionario de Nuevo</span>
        </button>
      </div>
    </div>
  );
}
