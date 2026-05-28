import React, { useState } from 'react';
import PhoneSimulator from './components/PhoneSimulator';
import TreeVisualizer from './components/TreeVisualizer';
import TTSReader from './components/TTSReader';
import ResultsView from './components/ResultsView';
import ApkDownloadModal from './components/ApkDownloadModal';
import { arbolVocacional, DecisionNode, QuestionHistory } from './types';
import { 
  Compass, GraduationCap, ArrowRight, Network, HelpCircle, 
  ArrowLeft, RotateCcw, Sparkles, Trophy, ListChecks, CheckCircle2, Smartphone 
} from 'lucide-react';

export default function App() {
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [currentNode, setCurrentNode] = useState<DecisionNode>(arbolVocacional);
  const [history, setHistory] = useState<QuestionHistory[]>([]);
  const [showFullSchemaLive, setShowFullSchemaLive] = useState(false);
  const [isApkModalOpen, setIsApkModalOpen] = useState(false);

  // Transition helper when user chooses Yes/No
  const handleAnswer = (respuesta: 'SI' | 'NO') => {
    if (!currentNode.pregunta) return; // Already on a leaf node

    const nextNode = respuesta === 'SI' ? currentNode.si : currentNode.no;
    if (!nextNode) return;

    // Record decision history trace
    const historyItem: QuestionHistory = {
      nodeId: currentNode.id,
      nodePregunta: currentNode.pregunta,
      respuesta: respuesta,
      caminoA: nextNode.pregunta 
        ? `Pregunta: "${nextNode.pregunta.substring(0, 40)}..."` 
        : `Resultado: Carrera "${nextNode.carrera}"`
    };

    setHistory([...history, historyItem]);
    setCurrentNode(nextNode);
  };

  // Backwards Backtracking Assist (re-walks the tree from root deterministically)
  const handleUndo = () => {
    if (history.length === 0) return;
    
    const newHistory = history.slice(0, -1);
    let walkNode = arbolVocacional;
    
    for (const step of newHistory) {
      if (step.respuesta === 'SI' && walkNode.si) {
        walkNode = walkNode.si;
      } else if (step.respuesta === 'NO' && walkNode.no) {
        walkNode = walkNode.no;
      }
    }
    
    setHistory(newHistory);
    setCurrentNode(walkNode);
  };

  // Reset core states to rerun test
  const handleReset = () => {
    setCurrentNode(arbolVocacional);
    setHistory([]);
    setIsQuizStarted(false);
    setShowFullSchemaLive(false);
  };

  // Check if current state qualifies as Leaf (career output suggestion)
  const isResultScreen = !currentNode.pregunta && !!currentNode.carrera;

  // Active question depth tracker
  const totalSteps = 4;
  const currentStepNum = history.length + 1;
  const progressPercent = Math.min((history.length / totalSteps) * 100, 100);

  return (
    <PhoneSimulator>
      {/* 1. WELCOME ONBOARDING WINDOW */}
      {!isQuizStarted && (
        <div id="home-onboarding-screen" className="flex-1 flex flex-col justify-between p-5 space-y-6 text-[#2D2D2A] select-none animate-fade">
          
          {/* Top Hero / Vector Emblem branding */}
          <div className="flex flex-col items-center text-center space-y-4 pt-6">
            <div className="relative">
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 rounded-3xl bg-[#5A5A40]/10 blur-xl animate-pulse"></div>
              
              <div className="relative w-16 h-16 bg-white border border-[#5A5A40]/30 rounded-2xl flex items-center justify-center shadow-sm">
                <Compass className="w-9 h-9 text-[#5A5A40] rotate-12" />
              </div>
            </div>

            <div className="space-y-1">
              <span className="px-2.5 py-0.5 bg-[#5A5A40]/10 text-[#5A5A40] text-[10px] rounded-full font-mono border border-[#5A5A40]/25 uppercase tracking-widest font-bold">
                Ecosistema Vocatio
              </span>
              <h2 className="text-2xl font-bold font-serif tracking-tight text-[#2D2D2A] mt-1">
                Vocatio App
              </h2>
              <p className="text-[#2D2D2A]/70 text-xs md:text-sm px-6 leading-relaxed">
                Herramienta avanzada de consejería profesional con Inteligencia Artificial Simbólica.
              </p>
            </div>
          </div>

          {/* Quick Statistics Micro-Panel */}
          <div className="grid grid-cols-3 gap-2 bg-[#F5F5F0] border border-black/5 rounded-2xl p-3 shadow-inner">
            <div className="text-center">
              <span className="text-[9px] text-[#2D2D2A]/50 block uppercase font-bold tracking-wider">Profundidad</span>
              <span className="font-mono font-bold text-[#2D2D2A] text-sm mt-0.5 block">4 Niveles</span>
            </div>
            <div className="text-center border-x border-[#2D2D2A]/10">
              <span className="text-[9px] text-[#2D2D2A]/50 block uppercase font-bold tracking-wider">Flujo Lógico</span>
              <span className="font-mono font-bold text-[#2D2D2A] text-sm mt-0.5 block">Binario</span>
            </div>
            <div className="text-center">
              <span className="text-[9px] text-[#2D2D2A]/50 block uppercase font-bold tracking-wider">Resultados</span>
              <span className="font-mono font-bold text-[#2D2D2A] text-sm mt-0.5 block">16 Carreras</span>
            </div>
          </div>

          {/* Educational Concept Card */}
          <div className="bg-[#F5F5F0]/50 border border-black/10 p-4 rounded-2xl space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#5A5A40] font-mono flex items-center gap-1.5">
              <Network className="w-4 h-4 text-[#5A5A40]" />
              <span>¿Cómo funciona el test?</span>
            </h3>
            <p className="text-[11px] text-[#2D2D2A]/80 leading-relaxed font-sans">
              A diferencia de tests genéricos o aburridos, <strong>Vocatio</strong> implementa un <strong>Sistema Experto</strong> basado en una estructura jerárquica de árbol. Al responder sencillas preguntas dicotómicas (Sí o No), navegarás de forma recursiva por las ramas de interés, deduciendo tu perfil idóneo con absoluta transparencia matemática.
            </p>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-1.5 text-[10px] text-[#2D2D2A]/70">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Análisis deductivo sin datos sesgados</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-[#2D2D2A]/70">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% interactivo y veloz</span>
              </div>
            </div>
          </div>

          {/* Primary CTA Buttons block */}
          <div className="space-y-2 pt-4">
            <button
              id="begin-vocational-test-btn"
              onClick={() => setIsQuizStarted(true)}
              className="w-full py-3.5 bg-[#5A5A40] hover:bg-[#5A5A40]/90 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95 transition-all duration-200"
            >
              <span>Comenzar Test Vocacional</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="download-apk-onboarding-btn"
              onClick={() => setIsApkModalOpen(true)}
              className="w-full py-3 bg-[#F5F5F0] hover:bg-black/5 text-[#2D2D2A] border border-black/10 font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 font-sans"
            >
              <Smartphone className="w-4 h-4 text-[#5A5A40]" />
              <span>Instalar como App Móvil (.APK)</span>
            </button>

            <p className="text-center text-[10px] text-[#2D2D2A]/50 italic">
              *Toma menos de 2 minutos completarlo.
            </p>
          </div>
        </div>
      )}

      {/* 2. LIVE QUESTION CUESTIONARIO WINDOW */}
      {isQuizStarted && !isResultScreen && (
        <div id="quiz-questionnaire-screen" className="flex-1 flex flex-col justify-between p-5 space-y-6 select-none animate-fade text-[#2D2D2A]">
          
          {/* Header Progress indicator block */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px] font-mono text-[#2D2D2A]/60 font-bold uppercase tracking-wider">
              <span>Nivel del Diagnóstico</span>
              <span>Pregunta {currentStepNum} de {totalSteps}</span>
            </div>
            
            {/* Visual Progress Bar */}
            <div className="w-full h-2.5 bg-[#F5F5F0] rounded-full overflow-hidden border border-black/5 p-[1px]">
              <div 
                id="active-progress-indicator-bar"
                className="h-full bg-[#5A5A40] rounded-full transition-all duration-500 shadow-xs"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-[#2D2D2A]/40 font-mono">
              <span>Nodo Inicial: #root</span>
              <span>Progreso: {Math.round(progressPercent)}%</span>
            </div>
          </div>

          {/* The Active Question Card Display Box */}
          <div id="quiz-focal-card" className="flex-grow flex flex-col justify-center py-4">
            <div className="bg-[#F5F5F0]/40 border border-black/10 rounded-3xl p-5 shadow-inner text-center space-y-4 relative overflow-hidden min-h-[180px] flex flex-col justify-center items-center">
              
              {/* Question bubble icon accent */}
              <div className="w-10 h-10 bg-[#5A5A40]/10 border border-[#5A5A40]/20 rounded-full flex items-center justify-center text-[#5A5A40] mb-1 z-10">
                <HelpCircle className="w-5 h-5" />
              </div>
              
              {/* Actual Question Text */}
              <h3 id="current-question-text" className="text-[#2D2D2A] font-medium text-sm leading-relaxed px-2 z-10 font-serif italic text-sm md:text-base">
                {currentNode.pregunta}
              </h3>
            </div>
          </div>

          {/* Speech synthesis TTS Control panel block */}
          {currentNode.pregunta && (
            <TTSReader textToSay={currentNode.pregunta} />
          )}

          {/* YES / NO Giant decision buttons block */}
          <div className="grid grid-cols-2 gap-3 font-mono">
            {/* NO CHOICE BUTTON */}
            <button
              id="quiz-btn-answer-no"
              onClick={() => handleAnswer('NO')}
              className="py-4 bg-[#F5F5F0]/40 hover:bg-rose-50 border border-rose-200 hover:border-rose-400 rounded-2xl flex flex-col items-center justify-center gap-1.5 focus:outline-none transition-all duration-200 cursor-pointer shadow-xs active:scale-95 text-rose-800"
            >
              <span className="w-9 h-9 rounded-full bg-rose-50 border border-rose-300 text-rose-700 flex items-center justify-center font-bold text-sm">
                ✕
              </span>
              <span className="text-xs font-bold uppercase text-rose-700 tracking-wider">No</span>
            </button>

            {/* YES CHOICE BUTTON */}
            <button
              id="quiz-btn-answer-yes"
              onClick={() => handleAnswer('SI')}
              className="py-4 bg-[#5A5A40] hover:bg-[#5A5A40]/90 text-white rounded-2xl flex flex-col items-center justify-center gap-1.5 focus:outline-none transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
            >
              <span className="w-9 h-9 rounded-full bg-white/20 border border-white/20 text-white flex items-center justify-center font-bold text-sm">
                ✓
              </span>
              <span className="text-xs font-bold uppercase text-white tracking-wider">Sí</span>
            </button>
          </div>

          {/* Footer Back/Undo Panel and Live Scheme Drawer */}
          <div className="flex items-center justify-between pt-2 border-t border-black/5">
            {/* Back Arrow button */}
            <button
              id="quiz-btn-retroceder-back"
              onClick={handleUndo}
              disabled={history.length === 0}
              className={`flex items-center gap-1 text-[10px] font-bold uppercase transition-all select-none cursor-pointer ${
                history.length === 0 
                  ? 'text-[#2D2D2A]/20 pointer-events-none' 
                  : 'text-[#2D2D2A]/60 hover:text-[#5A5A40]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Retroceder Paso</span>
            </button>

            {/* Live Schema Toggler */}
            <button
              id="toggle-live-tree-visualizer-btn"
              onClick={() => setShowFullSchemaLive(!showFullSchemaLive)}
              className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#5A5A40] hover:text-[#5A5A40]/80 select-none cursor-pointer"
            >
              <Network className="w-3.5 h-3.5" />
              <span>{showFullSchemaLive ? 'Ocultar Mapa' : 'Ver Mapa en Vivo'}</span>
            </button>
          </div>

          {/* Live schematic view of decision tree as they answer */}
          {showFullSchemaLive && (
            <div id="live-traversing-viewer" className="mt-2 animation-slide">
              <TreeVisualizer currentPath={history.map(h => h.nodeId)} history={history} />
            </div>
          )}
        </div>
      )}

      {/* 3. DIAGNOSTIC RESULTS REPORT WINDOW */}
      {isQuizStarted && isResultScreen && (
        <ResultsView 
          resultNode={currentNode} 
          history={history} 
          onReset={handleReset} 
          onOpenApkModal={() => setIsApkModalOpen(true)}
        />
      )}

      {/* 4. APK/PWA MOBILE EXPORT OVERLAY MODAL */}
      <ApkDownloadModal 
        isOpen={isApkModalOpen} 
        onClose={() => setIsApkModalOpen(false)} 
      />
    </PhoneSimulator>
  );
}
