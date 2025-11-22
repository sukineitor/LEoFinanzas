
import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Briefcase, 
  TrendingUp, 
  Bitcoin, 
  ChevronRight, 
  PieChart, 
  Activity, 
  Menu, 
  X, 
  Search,
  Info,
  Building,
  Brain,
  Cpu,
  Megaphone,
  Zap,
  GraduationCap,
  CheckCircle,
  XCircle,
  RefreshCw,
  Trophy
} from 'lucide-react';
import { 
  PieChart as RePieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { appData, quizBank } from './data';
import { Section, Subsection, QuizQuestion, TableData, CaseStudy } from './types';

// --- Sub-components ---

const Header = ({ title, subtitle, toggleSidebar, toggleQuiz }: { title: string; subtitle: string; toggleSidebar: () => void, toggleQuiz: () => void }) => (
  <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-5 bg-black/80 backdrop-blur-xl border-b border-white/10 transition-all duration-300">
    <div className="flex items-center gap-4">
      <button onClick={toggleSidebar} className="p-2 -ml-2 rounded-full hover:bg-[#1C1C1E] md:hidden text-gray-300 transition-colors">
        <Menu size={24} />
      </button>
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
        <p className="text-xs font-medium text-[#8E8E93] uppercase tracking-wider mt-0.5">{subtitle}</p>
      </div>
    </div>
    <div className="flex gap-3">
      <button 
        onClick={toggleQuiz}
        className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-bold text-xs tracking-wide uppercase hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all"
      >
        <GraduationCap size={16} />
        Modo Examen
      </button>
      <div className="p-2.5 rounded-full bg-[#1C1C1E] text-gray-400 hover:bg-[#2C2C2E] hover:text-white transition-all cursor-pointer border border-white/5">
        <Search size={20} />
      </div>
    </div>
  </header>
);

interface NavItemProps {
  item: Section;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ 
  item, 
  isActive, 
  onClick 
}) => {
  const getIcon = () => {
    switch(item.icon) {
      case 'briefcase': return Briefcase;
      case 'wallet': return TrendingUp;
      case 'bitcoin': return Bitcoin;
      case 'building': return Building;
      case 'brain': return Brain;
      case 'cpu': return Cpu;
      case 'megaphone': return Megaphone;
      case 'activity': return Zap;
      case 'trending-up': return PieChart;
      default: return BookOpen;
    }
  };
  
  const Icon = getIcon();
  
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-4 mb-2 rounded-2xl transition-all duration-300 group ${
        isActive 
          ? 'bg-[#1C1C1E] shadow-lg shadow-black/50 scale-100 border border-white/10' 
          : 'hover:bg-[#1C1C1E]/50 text-[#8E8E93] hover:text-white scale-95 hover:scale-100 border border-transparent'
      }`}
    >
      <div className={`p-3 rounded-xl ${isActive ? item.color : 'bg-[#2C2C2E]'} text-white shadow-inner transition-colors duration-300`}>
        <Icon size={20} />
      </div>
      <div className="text-left">
        <span className={`block font-semibold text-base ${isActive ? 'text-white' : 'text-[#8E8E93] group-hover:text-gray-300'}`}>
          {item.title}
        </span>
      </div>
      {isActive && (
        <motion.div layoutId="activeIndicator" className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
      )}
    </button>
  );
};

const DataTableView: React.FC<{ data: TableData }> = ({ data }) => (
  <div className="my-6 overflow-hidden rounded-2xl border border-white/10 shadow-lg">
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#2C2C2E] text-white uppercase font-bold tracking-wider">
          <tr>
            {data.headers.map((header, idx) => (
              <th key={idx} className="px-6 py-4 border-b border-white/10">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-[#1C1C1E] divide-y divide-white/5">
          {data.rows.map((row, rowIdx) => (
            <tr key={rowIdx} className="hover:bg-white/5 transition-colors">
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className={`px-6 py-4 text-gray-300 ${cellIdx === 0 ? 'font-semibold text-white' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const CaseStudyCard: React.FC<{ study: CaseStudy }> = ({ study }) => (
  <div className="my-6 bg-gradient-to-br from-[#1C1C1E] to-[#000000] p-6 rounded-2xl border border-l-4 border-white/10 border-l-emerald-500 shadow-xl">
    <div className="flex items-center gap-2 mb-4">
      <div className="bg-emerald-500/20 p-1.5 rounded text-emerald-400">
        <TrendingUp size={16} />
      </div>
      <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Caso de Estudio Real</span>
    </div>
    <h4 className="text-lg font-bold text-white mb-2">{study.title}</h4>
    <div className="space-y-3 text-sm text-gray-300">
      <p><strong className="text-white">Escenario:</strong> {study.scenario}</p>
      <p><strong className="text-white">Resultado:</strong> {study.result}</p>
    </div>
    <div className="mt-4 pt-3 border-t border-white/10 flex justify-end">
      <span className="text-xs font-mono text-gray-500 bg-black/50 px-2 py-1 rounded">Métrica: {study.metric}</span>
    </div>
  </div>
);

interface ContentCardProps {
  subsection: Subsection;
  index: number;
}

const ContentCard: React.FC<ContentCardProps> = ({ subsection, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-[#1C1C1E] rounded-3xl shadow-lg border border-white/5 overflow-hidden mb-4 group hover:border-white/10 transition-colors"
    >
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="p-6 cursor-pointer flex justify-between items-center hover:bg-[#2C2C2E]/30 transition-colors min-h-[100px]"
      >
        <div className="flex-1 pr-4">
          <div className="flex items-center gap-3 mb-3">
             <span className="text-[10px] font-bold text-black bg-white/90 px-2 py-0.5 rounded-full inline-block shadow-sm">
              {subsection.id}
            </span>
          </div>
         
          <h3 className="text-xl font-bold text-white mb-2">{subsection.title}</h3>
          <p className="text-sm text-[#9CA3AF] leading-relaxed line-clamp-2">{subsection.description}</p>
        </div>
        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-90 bg-white text-black' : 'bg-[#2C2C2E] text-gray-400'} w-10 h-10 rounded-full flex items-center justify-center shadow-inner`}>
          <ChevronRight size={20} />
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-white/5 bg-[#000000]/20"
          >
            <div className="p-6 md:p-8 space-y-10">
              {subsection.points.map((point, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-[#38383A] hover:border-white/30 transition-colors">
                  <h4 className="font-semibold text-white text-xl mb-3 tracking-tight">{point.title}</h4>
                  <p className="text-[#C7C7CC] text-base leading-relaxed mb-5 font-light text-justify">{point.content}</p>
                  
                  {point.table && <DataTableView data={point.table} />}
                  {point.caseStudy && <CaseStudyCard study={point.caseStudy} />}

                  {point.recommendation && (
                    <div className="flex gap-4 items-start bg-[#151516] p-5 rounded-2xl border border-white/5 shadow-sm hover:bg-[#1c1c1e] transition-colors">
                      <div className="bg-blue-500/20 p-2 rounded-xl text-blue-400 mt-0.5">
                        <Info size={18} className="flex-shrink-0" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1.5">Recomendación Accionable</span>
                        <span className="text-gray-200 text-sm font-medium leading-relaxed">{point.recommendation}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Quiz Components ---

const QuizModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Initialize Quiz
  useEffect(() => {
    if (isOpen) {
      // Shuffle and pick 20 questions
      const shuffled = [...quizBank].sort(() => 0.5 - Math.random());
      setQuestions(shuffled.slice(0, 20));
      setCurrentIndex(0);
      setScore(0);
      setShowResult(false);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  }, [isOpen]);

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);
    if (optionIdx === questions[currentIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-2xl bg-[#1C1C1E] rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
             <GraduationCap className="text-blue-500" />
             <span className="font-bold text-white tracking-wider">MODO EXAMEN</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {!showResult ? (
            <>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between text-xs font-medium text-gray-500 mb-2">
                  <span>Pregunta {currentIndex + 1} de {questions.length}</span>
                  <span>{Math.round(((currentIndex) / questions.length) * 100)}% Completado</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="mb-8">
                <span className="inline-block px-3 py-1 bg-white/5 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
                  {questions[currentIndex]?.category}
                </span>
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {questions[currentIndex]?.question}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {questions[currentIndex]?.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === questions[currentIndex].correctAnswer;
                  
                  let borderClass = "border-white/5";
                  let bgClass = "bg-[#2C2C2E] hover:bg-[#3A3A3C]";
                  let textClass = "text-gray-200";
                  let icon = null;

                  if (isAnswered) {
                    if (isCorrect) {
                      borderClass = "border-emerald-500";
                      bgClass = "bg-emerald-500/20";
                      textClass = "text-emerald-400";
                      icon = <CheckCircle size={20} className="text-emerald-500" />;
                    } else if (isSelected && !isCorrect) {
                      borderClass = "border-red-500";
                      bgClass = "bg-red-500/20";
                      textClass = "text-red-400";
                      icon = <XCircle size={20} className="text-red-500" />;
                    } else {
                      bgClass = "opacity-50 bg-[#2C2C2E]";
                    }
                  } else if (isSelected) {
                    borderClass = "border-blue-500";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(idx)}
                      disabled={isAnswered}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between ${borderClass} ${bgClass}`}
                    >
                      <span className={`font-medium ${textClass}`}>{option}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {isAnswered && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl"
                  >
                    <p className="text-sm text-blue-300">
                      <span className="font-bold uppercase mr-2">Explicación:</span>
                      {questions[currentIndex].explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-10">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl mb-6"
              >
                <Trophy size={40} className="text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-2">¡Examen Completado!</h2>
              <p className="text-gray-400 mb-8">Aquí están tus resultados finales.</p>
              
              <div className="text-6xl font-black text-white mb-2">
                {Math.round((score / questions.length) * 100)}%
              </div>
              <p className="text-sm text-gray-500 uppercase tracking-widest mb-10">
                {score} Correctas de {questions.length}
              </p>

              <button 
                onClick={onClose}
                className="flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
              >
                <RefreshCw size={20} />
                Volver al Inicio
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {!showResult && (
          <div className="p-6 border-t border-white/5 flex justify-end">
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
                isAnswered 
                  ? 'bg-white text-black hover:scale-105' 
                  : 'bg-[#2C2C2E] text-gray-500 cursor-not-allowed'
              }`}
            >
              {currentIndex === questions.length - 1 ? 'Ver Resultados' : 'Siguiente Pregunta'}
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

// --- Data Visualization Components ---

const CryptoChart = () => {
  const data = [
    { name: 'Bitcoin', value: 50, color: '#F7931A' }, 
    { name: 'Ethereum', value: 30, color: '#627EEA' },
    { name: 'Altcoins', value: 15, color: '#10B981' }, 
    { name: 'Stablecoins', value: 5, color: '#6B7280' },
  ];

  return (
    <div className="bg-[#1C1C1E] p-6 rounded-3xl shadow-lg border border-white/5 mb-8">
      <h4 className="text-sm font-semibold text-white mb-6 flex items-center gap-2">
        <PieChart size={16} className="text-gray-400" /> Distribución Ideal de Portafolio Cripto
      </h4>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RePieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#2C2C2E', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
              itemStyle={{ fontSize: '12px', fontWeight: 600, color: '#fff' }}
            />
          </RePieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-4">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)]" style={{ backgroundColor: item.color }} />
            <span className="text-xs font-medium text-gray-400">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const FinanceChart = () => {
  const data = [
    { name: 'Gastos', amount: 50 },
    { name: 'Ocio', amount: 30 },
    { name: 'Futuro', amount: 20 },
  ];

  return (
    <div className="bg-[#1C1C1E] p-6 rounded-3xl shadow-lg border border-white/5 mb-8">
      <h4 className="text-sm font-semibold text-white mb-6 flex items-center gap-2">
        <Activity size={16} className="text-gray-400" /> Regla 50/30/20
      </h4>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#38383A" />
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9CA3AF', fontWeight: 500}} width={60} />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)'}} 
              contentStyle={{ backgroundColor: '#2C2C2E', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
              itemStyle={{color: '#fff'}}
            />
            <Bar dataKey="amount" radius={[0, 6, 6, 0]} barSize={28} animationDuration={1500}>
                {
                  data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#EF4444' : index === 1 ? '#F59E0B' : '#10B981'} />
                  ))
                }
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  const [activeSectionId, setActiveSectionId] = useState<string>('business');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isQuizOpen, setQuizOpen] = useState(false);

  const activeSection = appData.find(s => s.id === activeSectionId) || appData[0];

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden selection:bg-blue-500/30 selection:text-blue-200 font-sans">
      
      <QuizModal isOpen={isQuizOpen} onClose={() => setQuizOpen(false)} />

      {/* Overlay for Mobile Sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-80 bg-black md:bg-transparent 
        transform transition-transform duration-300 ease-out border-r border-white/10 md:border-none
        ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="h-full flex flex-col p-6 md:pr-2">
          <div className="flex items-center gap-3 mb-8 px-2 pt-2">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              <BookOpen size={22} strokeWidth={2.5} />
            </div>
            <div>
              <span className="block text-xl font-bold tracking-tight text-white leading-none">WealthLib</span>
              <span className="text-[10px] tracking-[0.2em] text-gray-500 uppercase font-bold">Operating System</span>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto pr-2 custom-scrollbar pb-6">
            <h3 className="text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-4 px-4">Base de Conocimiento</h3>
            {appData.map((item) => (
              <NavItem
                key={item.id}
                item={item}
                isActive={activeSectionId === item.id}
                onClick={() => {
                  setActiveSectionId(item.id);
                  setSidebarOpen(false);
                }}
              />
            ))}
          </nav>
          
          <div className="mt-auto pt-6 border-t border-white/10 px-2">
            <button 
              onClick={() => { setSidebarOpen(false); setQuizOpen(true); }}
              className="w-full mb-4 flex md:hidden items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold text-xs tracking-wide uppercase"
            >
              <GraduationCap size={16} />
              Modo Examen
            </button>

             <div className="mb-4 px-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Nivel de Maestría</span>
                  <span className="text-xs font-bold text-white">85%</span>
                </div>
                <div className="h-1 w-full bg-[#2C2C2E] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-[85%] rounded-full"></div>
                </div>
             </div>

            <div className="bg-[#111111] rounded-2xl p-4 border border-white/5 flex items-center justify-between group hover:bg-[#1C1C1E] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                 <div className="relative">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Sistema Online</span>
                    <span className="text-[10px] text-gray-500">v2.4.0 Stable</span>
                 </div>
              </div>
              <Activity size={14} className="text-gray-600" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full flex flex-col min-w-0 relative bg-black">
        <Header 
          title={activeSection.title} 
          subtitle={activeSection.subtitle}
          toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} 
          toggleQuiz={() => setQuizOpen(true)}
        />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-32 scroll-smooth">
          <div className="max-w-5xl mx-auto">
            
            {/* Hero for Section */}
            <motion.div 
              key={activeSection.id}
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-12 relative overflow-hidden rounded-[2.5rem] bg-[#0A0A0A] border border-white/5 p-8 md:p-12 shadow-2xl"
            >
              {/* Ambient Background Glow */}
              <div className={`absolute top-0 right-0 w-[400px] h-[400px] ${activeSection.color} opacity-[0.15] blur-[100px] rounded-full translate-x-1/4 -translate-y-1/4 pointer-events-none`}></div>
              
              <div className="relative z-10 flex flex-col md:flex-row gap-8 md:items-center">
                <div className={`w-20 h-20 rounded-3xl ${activeSection.color} bg-opacity-10 flex items-center justify-center border border-white/10 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex-shrink-0`}>
                  {(() => {
                    const Icon = 
                      activeSection.icon === 'briefcase' ? Briefcase : 
                      activeSection.icon === 'wallet' ? TrendingUp : 
                      activeSection.icon === 'bitcoin' ? Bitcoin : 
                      activeSection.icon === 'building' ? Building : 
                      activeSection.icon === 'brain' ? Brain : 
                      activeSection.icon === 'megaphone' ? Megaphone :
                      activeSection.icon === 'activity' ? Zap :
                      activeSection.icon === 'trending-up' ? PieChart : Cpu;
                    return <Icon size={36} className="text-white" strokeWidth={1.5} />;
                  })()}
                </div>
                
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
                    {activeSection.subtitle}
                  </h2>
                  <p className="text-lg md:text-xl text-[#9CA3AF] max-w-2xl leading-relaxed font-light">
                    {activeSection.description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Dynamic Widgets */}
            {activeSection.id === 'crypto' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <CryptoChart />
              </motion.div>
            )}

            {activeSection.id === 'finance' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <FinanceChart />
              </motion.div>
            )}

            {/* Section Title */}
            <div className="mb-6 flex items-center gap-4">
              <h3 className="text-2xl font-bold text-white">Módulos de Aprendizaje</h3>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>

            {/* Content Cards */}
            <div className="space-y-6">
              {activeSection.subsections.map((subsection, index) => (
                <ContentCard key={subsection.id} subsection={subsection} index={index} />
              ))}
            </div>
            
            <div className="mt-24 text-center">
               <p className="text-[#3A3A3C] text-sm font-medium uppercase tracking-widest">LeoJhonV — v2.4</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
