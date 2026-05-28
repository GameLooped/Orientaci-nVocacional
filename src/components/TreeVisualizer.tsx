import React, { useState } from 'react';
import { arbolVocacional, DecisionNode, QuestionHistory } from '../types';
import { Network, HelpCircle, Check, Map, ArrowRight, CornerDownRight, Compass } from 'lucide-react';
import * as Icons from 'lucide-react';

interface TreeVisualizerProps {
  currentPath: string[]; // List of traversed node IDs, e.g. ["root", "tech_vs_nat"]
  history: QuestionHistory[]; // The full question answer stack
  onSelectNodePreview?: (node: DecisionNode) => void;
}

export default function TreeVisualizer({ currentPath, history }: TreeVisualizerProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [nodeDetailsModal, setNodeDetailsModal] = useState<DecisionNode | null>(null);

  // Flatten the vocational tree nodes to compute a level-by-level map for diagram lookup
  const getAllNodes = () => {
    const nodes: { [id: string]: DecisionNode & { level: number; parentId: string | null; branch: 'si' | 'no' | null } } = {};
    
    const recurse = (node: DecisionNode, level: number = 0, parentId: string | null = null, branch: 'si' | 'no' | null = null) => {
      nodes[node.id] = { ...node, level, parentId, branch };
      if (node.si) recurse(node.si, level + 1, node.id, 'si');
      if (node.no) recurse(node.no, level + 1, node.id, 'no');
    };
    
    recurse(arbolVocacional);
    return nodes;
  };

  const allFlatNodes = getAllNodes();

  // Helper to check if a specific node is on the current path
  const isNodeOnTraversedPath = (nodeId: string) => {
    return currentPath.includes(nodeId) || history.some(h => h.nodeId === nodeId) || history.some(h => {
      // Also highlight the final target career node if it is reached
      const flat = allFlatNodes[h.nodeId];
      if (!flat) return false;
      if (h.respuesta === 'SI' && flat.si?.id === nodeId) return true;
      if (h.respuesta === 'NO' && flat.no?.id === nodeId) return true;
      return false;
    });
  };

  // Helper to open node detail preview modal
  const openNodePreview = (nodeId: string) => {
    const node = allFlatNodes[nodeId];
    if (node) {
      setNodeDetailsModal(node);
      setSelectedNodeId(nodeId);
    }
  };

  // Render the path breadcrumbs (the history of decisions)
  return (
    <div id="tree-visualizer-container" className="w-full space-y-5">
      {/* 1. Visual Active Path Trace */}
      <div id="active-path-trace" className="bg-[#F5F5F0] border border-black/10 rounded-2xl p-4 shadow-inner relative overflow-hidden">
        {/* Decorative Grid Backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(90,90,64,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(90,90,64,0.06)_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-75"></div>
        
        <div className="relative z-10 flex items-center justify-between border-b border-black/5 pb-2 mb-3">
          <div className="flex items-center gap-1.5">
            <Network className="w-4 h-4 text-[#5A5A40]" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2D2D2A]/80">Ruta de Inferencia Actual</h3>
          </div>
          <span className="text-[10px] bg-[#5A5A40]/10 text-[#5A5A40] border border-[#5A5A40]/15 px-2 py-0.5 rounded-full font-mono">
            Nivel {history.length} / 4
          </span>
        </div>

        {history.length === 0 ? (
          <div className="relative z-10 py-4 text-center text-[#2D2D2A]/50 text-xs flex flex-col items-center justify-center gap-1">
            <HelpCircle className="w-5 h-5 text-[#2D2D2A]/30" />
            <p>Comienza el test para trazar tu mapa de decisiones lógicas en tiempo real.</p>
          </div>
        ) : (
          <div className="relative z-10 space-y-2.5">
            {history.map((step, index) => {
              const node = allFlatNodes[step.nodeId];
              return (
                <div 
                  key={step.nodeId} 
                  id={`trace-step-${index}`} 
                  className="flex items-start gap-2.5 text-xs group"
                >
                  <div className="flex flex-col items-center h-full mt-1.5">
                    <div className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center transition-all ${
                      step.respuesta === 'SI' 
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-600' 
                        : 'bg-rose-500/20 border-rose-500 text-rose-600'
                    }`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
                    </div>
                    {index < history.length - 1 && (
                      <div className="w-[1.5px] h-8 bg-black/5 group-hover:bg-[#5A5A40]/30 transition-colors"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 bg-white border border-black/10 rounded-xl p-2.5 hover:border-[#5A5A40]/30 transition-colors shadow-sm">
                    <div className="flex justify-between items-center gap-2">
                      <span className="font-mono text-[10px] text-[#2D2D2A]/40">Nodo: {node?.id}</span>
                      <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        step.respuesta === 'SI' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                          : 'bg-rose-50 text-rose-700 border border-rose-100'
                      }`}>
                        {step.respuesta === 'SI' ? '✅ Sí' : '❌ No'}
                      </span>
                    </div>
                    <p className="text-[#2D2D2A] font-medium text-[11px] mt-1 leading-snug line-clamp-2 font-serif">
                      {step.nodePregunta}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1 text-[10px] text-[#2D2D2A]/60 font-mono">
                      <CornerDownRight className="w-3 h-3 text-[#E68A5C]" />
                      <span>Ruta: {step.caminoA}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Symmetrical Interactive SVG Flowchart (Collapsible section to preview the full system binary tree) */}
      <div id="decision-tree-symmetrical-schema" className="bg-[#F5F5F0]/40 border border-black/10 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-black/5 mb-3">
          <div className="flex items-center gap-1.5">
            <Map className="w-4 h-4 text-[#5A5A40]" />
            <h4 id="flowchart-title" className="text-xs font-bold uppercase tracking-wider text-[#2D2D2A]/80">Estructura del Sistema Experto</h4>
          </div>
          <span className="text-[10px] text-[#2D2D2A]/50 font-mono">15 Nodos • 16 Carreras</span>
        </div>

        {/* Compact Hierarchical Layout representing the depths */}
        <p className="text-[#2D2D2A]/70 text-[10px] leading-relaxed mb-4 font-sans">
          Cada respuesta bifurca el camino hacia un nodo hijo. Toca un nivel para explorar su pregunta asociada:
        </p>

        {/* Level List */}
        <div className="space-y-3">
          {/* Level 0 */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-4 h-4 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-mono text-[9px] flex items-center justify-center border border-[#5A5A40]/20">0</span>
              <span className="text-[9.5px] uppercase font-bold text-[#2D2D2A]/60 tracking-wider">Nivel Principal (Nodo Raíz)</span>
            </div>
            <div className="grid grid-cols-1 gap-2 pl-6">
              <button
                id="preview-node-root-btn"
                onClick={() => openNodePreview('root')}
                className={`text-left p-2 rounded-xl border text-xs transition-all relative overflow-hidden cursor-pointer ${
                  isNodeOnTraversedPath('root')
                    ? 'bg-[#5A5A40]/10 border-[#5A5A40] text-[#2D2D2A] font-semibold shadow-sm'
                    : 'bg-white border-black/10 hover:border-[#5A5A40]/40 text-[#2D2D2A]/75 hover:text-[#2D2D2A]'
                }`}
              >
                <div className="flex justify-between items-center pr-4">
                  <span className="font-mono text-[9px] text-[#E68A5C]">#root • Decision Principal</span>
                  {isNodeOnTraversedPath('root') && <Check className="w-3 h-3 text-[#5A5A40]" />}
                </div>
                <p className="font-medium mt-1 truncate font-serif italic text-xs">¿Te motivan las ciencias exactas o lo social?</p>
              </button>
            </div>
          </div>

          {/* Level 1 */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-4 h-4 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-mono text-[9px] flex items-center justify-center border border-[#5A5A40]/20">1</span>
              <span className="text-[9.5px] uppercase font-bold text-[#2D2D2A]/60 tracking-wider">Segundo Nivel (Bifurcaciones de Enfoque)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pl-6">
              {['tech_vs_nat', 'social_vs_creative'].map((nodeId) => {
                const node = allFlatNodes[nodeId];
                if (!node) return null;
                const pathActive = isNodeOnTraversedPath(nodeId);
                return (
                  <button
                    id={`preview-node-${nodeId}-btn`}
                    key={nodeId}
                    onClick={() => openNodePreview(nodeId)}
                    className={`text-left p-2 rounded-xl border text-[10px] transition-all cursor-pointer ${
                      pathActive
                        ? 'bg-[#5A5A40]/10 border-[#5A5A40] text-[#2D2D2A] font-semibold'
                        : 'bg-white border-black/10 hover:border-[#5A5A40]/40 text-[#2D2D2A]/70'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[8px] text-[#E68A5C]">#{nodeId.substring(0, 8)}</span>
                      {pathActive && <Check className="w-2.5 h-2.5 text-[#5A5A40]" />}
                    </div>
                    <p className="font-medium mt-0.5 truncate font-serif italic text-[10px]">{node.pregunta?.substring(0, 30)}...</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Level 2 */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-4 h-4 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-mono text-[9px] flex items-center justify-center border border-[#5A5A40]/20">2</span>
              <span className="text-[9.5px] uppercase font-bold text-[#2D2D2A]/60 tracking-wider">Tercer Nivel (Delimitación Áreas)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pl-6">
              {['bytes_vs_ai', 'infra_vs_bio', 'mente_vs_medicina', 'negocios_vs_arte'].map((nodeId) => {
                const node = allFlatNodes[nodeId];
                if (!node) return null;
                const pathActive = isNodeOnTraversedPath(nodeId);
                return (
                  <button
                    id={`preview-node-${nodeId}-btn`}
                    key={nodeId}
                    onClick={() => openNodePreview(nodeId)}
                    className={`text-left p-2 rounded-xl border text-[10px] transition-all cursor-pointer ${
                      pathActive
                        ? 'bg-[#5A5A40]/10 border-[#5A5A40] text-[#2D2D2A] font-semibold'
                        : 'bg-white border-black/10 hover:border-[#5A5A40]/40 text-[#2D2D2A]/70'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[8px] text-[#E68A5C]">#{nodeId.substring(0, 8)}</span>
                      {pathActive && <Check className="w-2.5 h-2.5 text-[#5A5A40]" />}
                    </div>
                    <p className="font-medium mt-0.5 truncate font-serif italic text-[10px]">{node.pregunta?.substring(0, 25)}...</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Level 3 */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-4 h-4 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] font-mono text-[9px] flex items-center justify-center border border-[#5A5A40]/20">3</span>
              <span className="text-[9.5px] uppercase font-bold text-[#2D2D2A]/60 tracking-wider">Nivel Decisivo (Bifurcaciones Finales)</span>
            </div>
            
            {/* Scrollable grid to avoid clamping */}
            <div className="overflow-x-auto pl-6 styled-scrollbar pb-1">
              <div className="flex gap-2 w-max">
                {['software_vs_cyber', 'data_vs_ux', 'arq_vs_meca', 'biotec_vs_ambiental', 'psico_vs_pedago', 'med_vs_odonto', 'admin_vs_mkt', 'grafico_vs_periodismo'].map((nodeId) => {
                  const node = allFlatNodes[nodeId];
                  if (!node) return null;
                  const pathActive = isNodeOnTraversedPath(nodeId);
                  return (
                    <button
                      id={`preview-node-${nodeId}-btn`}
                      key={nodeId}
                      onClick={() => openNodePreview(nodeId)}
                      className={`text-left p-2 rounded-xl border text-[10px] transition-all w-32 shrink-0 cursor-pointer ${
                        pathActive
                          ? 'bg-[#5A5A40]/15 border-[#5A5A40] text-[#2D2D2A] font-semibold'
                          : 'bg-white border-black/10 hover:border-[#5A5A40]/40 text-[#2D2D2A]/70'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[8.5px] text-[#E68A5C]">#{nodeId.substring(0, 8)}</span>
                        {pathActive && <Check className="w-2 h-2 text-[#5A5A40]" />}
                      </div>
                      <p className="font-medium mt-0.5 truncate font-serif italic text-[9.5px]">{node.pregunta?.substring(0, 20)}...</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Active Node details modal-like box shown directly in the UI instead of a disrupting blocking popup */}
        {nodeDetailsModal && (
          <div id="inspector-node-details" className="mt-4 bg-white border border-black/15 rounded-xl p-3.5 text-xs flex flex-col justify-between shadow-md animation-fade">
            <div className="flex items-center justify-between border-b border-black/5 pb-2 mb-2.5">
              <span className="font-semibold text-[#5A5A40] font-mono tracking-wide text-[10px]">INSPECTOR DE LOGICA DE NODO</span>
              <button 
                id="close-node-inspector-btn"
                onClick={() => { setNodeDetailsModal(null); setSelectedNodeId(null); }}
                className="text-[#2D2D2A]/50 hover:text-[#2D2D2A]/90 cursor-pointer text-[10px] font-bold"
              >
                ✕ Cerrar
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex gap-2 text-[11px]">
                <span className="text-[#2D2D2A]/50 font-mono">ID Nodo:</span>
                <span className="font-mono text-[#2D2D2A] font-semibold">{nodeDetailsModal.id}</span>
              </div>
              
              {nodeDetailsModal.pregunta ? (
                <>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[#2D2D2A]/50 font-mono text-[10px]">Pregunta del Sistema:</span>
                    <span className="text-[#2D2D2A] font-medium leading-relaxed bg-[#F5F5F0]/60 p-2.5 rounded-lg border border-black/5 font-serif italic">{nodeDetailsModal.pregunta}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-black/5">
                    <div className="bg-emerald-50/50 hover:bg-emerald-50 rounded-lg p-2 border border-emerald-100 transition-colors">
                      <span className="text-emerald-700 font-extrabold text-[9px] block">➔ RESPUESTA LÓGICA [SÍ]</span>
                      <span className="text-[#2D2D2A]/50 font-mono text-[9px] block mt-0.5 leading-tight">Transiciona a:</span>
                      <span className="font-semibold text-emerald-800 text-[10px] truncate block mt-0.5">{nodeDetailsModal.si?.pregunta ? 'Hijo Pregunta' : `🎓 ${nodeDetailsModal.si?.carrera}`}</span>
                    </div>
                    <div className="bg-rose-50/50 hover:bg-rose-50 rounded-lg p-2 border border-rose-100 transition-colors">
                      <span className="text-rose-700 font-extrabold text-[9px] block">➔ RESPUESTA LÓGICA [NO]</span>
                      <span className="text-[#2D2D2A]/50 font-mono text-[9px] block mt-0.5 leading-tight">Transiciona a:</span>
                      <span className="font-semibold text-rose-800 text-[10px] truncate block mt-0.5">{nodeDetailsModal.no?.pregunta ? 'Hijo Pregunta' : `🎓 ${nodeDetailsModal.no?.carrera}`}</span>
                    </div>
                  </div>
                </>
              ) : (
                /* Career Leaf details inspect option */
                <div className="p-3 bg-[#5A5A40]/5 border border-[#5A5A40]/15 rounded-lg">
                  <span className="text-[#5A5A40] font-bold block text-[9px] uppercase tracking-wide">Nodo Final (Nodo Hoja)</span>
                  <p className="font-semibold text-[#2D2D2A] text-xs mt-1">🎓 {nodeDetailsModal.carrera}</p>
                  <p className="text-[#2D2D2A]/70 text-[10.5px] leading-relaxed mt-1 font-sans">{nodeDetailsModal.descripcion}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
