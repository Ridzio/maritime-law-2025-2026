import { useState } from 'react';
import { BookOpen, Award, Cpu, Anchor, Clock, Compass, ShieldAlert, CheckCircle } from 'lucide-react';
import TimelineView from './components/TimelineView';
import PillarsView from './components/PillarsView';
import AutonomyView from './components/AutonomyView';
import SafetyShieldView from './components/SafetyShieldView';
import FlagStatesView from './components/FlagStatesView';
import QuizView from './components/QuizView';
import AiCoachView from './components/AiCoachView';

type TabType = 'study' | 'quiz' | 'coach';
type StudySubChapter = 'horizon' | 'pillars' | 'autonomy' | 'psychology' | 'flagstates';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('study');
  const [activeSubChapter, setActiveSubChapter] = useState<StudySubChapter>('horizon');

  const renderStudyChapter = () => {
    switch (activeSubChapter) {
      case 'horizon': return <TimelineView />;
      case 'pillars': return <PillarsView />;
      case 'autonomy': return <AutonomyView />;
      case 'psychology': return <SafetyShieldView />;
      case 'flagstates': return <FlagStatesView />;
      default: return <TimelineView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="main-app-container">
      
      {/* Upper Navigation Corporate Header bar */}
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Institution Brand logo-icon and Title */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-slate-800 to-slate-950 p-2.5 rounded-xl border border-slate-700 text-indigo-400">
              <Compass className="w-7 h-7 text-indigo-400 animate-spin-slow" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-lg font-black tracking-tight flex items-center gap-1.5 justify-center md:justify-start font-sans">
                МОРСКОЕ ПРАВО 2025–2026
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/25 px-1.5 py-0.5 rounded uppercase font-mono tracking-wider font-semibold">
                  IMO Реформы
                </span>
              </h1>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                Интерактивный учебник и квалификационные тесты для командного состава
              </p>
            </div>
          </div>

          {/* Master Tabs Menu Selection */}
          <nav className="flex items-center bg-slate-800 border border-slate-700 p-1 rounded-xl shadow-inner w-full md:w-auto overflow-x-auto">
            <button
              onClick={() => setActiveTab('study')}
              className={`flex-1 md:flex-none py-2 px-4 rounded-lg text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'study'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id="tab-btn-study"
            >
              <BookOpen className="w-4 h-4" />
              Интерактивный Учебник
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 md:flex-none py-2 px-4 rounded-lg text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'quiz'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id="tab-btn-quiz"
            >
              <Award className="w-4 h-4" />
              Квалификационный Тест
            </button>
            <button
              onClick={() => setActiveTab('coach')}
              className={`flex-1 md:flex-none py-2 px-4 rounded-lg text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'coach'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id="tab-btn-coach"
            >
              <Cpu className="w-4 h-4" />
              ИИ-Ассистент ИМО
            </button>
          </nav>

        </div>
      </header>

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: STUDY AREA */}
        {activeTab === 'study' && (
          <div className="space-y-6" id="study-tab-root">
            
            {/* Textbook Subchapter Pills Menu */}
            <div className="flex flex-wrap items-center gap-2 bg-white border border-slate-200/90 p-2 rounded-2xl shadow-sm overflow-x-auto justify-center md:justify-start">
              <button
                onClick={() => setActiveSubChapter('horizon')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSubChapter === 'horizon'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
                id="subtab-btn-horizon"
              >
                📅 2025–2026 Хронология
              </button>
              <button
                onClick={() => setActiveSubChapter('pillars')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSubChapter === 'pillars'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
                id="subtab-btn-pillars"
              >
                ⚓ Четыре Столпа ИМО
              </button>
              <button
                onClick={() => setActiveSubChapter('autonomy')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSubChapter === 'autonomy'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
                id="subtab-btn-autonomy"
              >
                🤖 Спектр MASS
              </button>
              <button
                onClick={() => setActiveSubChapter('psychology')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSubChapter === 'psychology'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
                id="subtab-btn-psychology"
              >
                🛡️ Психология STCW 2026
              </button>
              <button
                onClick={() => setActiveSubChapter('flagstates')}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSubChapter === 'flagstates'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
                id="subtab-btn-flagstates"
              >
                🌐 Контроль Государств Флага
              </button>
            </div>

            {/* Dynamic textbook panel rendering */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 md:p-8 shadow-sm">
              {renderStudyChapter()}
            </div>

            {/* Quick transition footer banner */}
            <div className="bg-indigo-900 rounded-3xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-md">
              <div className="relative z-10 space-y-1 text-center md:text-left">
                <h3 className="text-xl font-bold tracking-tight">Изучили теоретический материал?</h3>
                <p className="text-sm text-indigo-200">
                  Проверьте свои знания в симуляторе квалификационного тестирования из 12 экзаменационных вопросов.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('quiz')}
                className="relative z-10 bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-3 rounded-xl text-sm font-black flex items-center gap-2 shadow-lg hover:shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
                id="cta-start-test-btn"
              >
                <Award className="w-5 h-5" />
                Начать Тестирование
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: EXAM QUIZ AREA */}
        {activeTab === 'quiz' && (
          <div className="space-y-6" id="quiz-tab-root">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                EXAMINATION PANEL
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Интерактивное Квалификационное Тестирование
              </h2>
              <p className="text-slate-500 text-sm">
                Вопросы основаны на актуальных изменениях регламентов 2025–2026 годов. Каждая попытка снабжена подробным разбором требований ИМО.
              </p>
            </div>

            <QuizView onRestartWholeApp={() => setActiveTab('study')} />
          </div>
        )}

        {/* TAB 3: CHAT AI COACH AREA */}
        {activeTab === 'coach' && (
          <div className="space-y-6 max-w-4xl mx-auto" id="coach-tab-root">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                INTELLIGENT NAV ASSIST
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Морской ИИ-Консультант ИМО
              </h2>
              <p className="text-slate-500 text-sm">
                Задайте любой интересующий вас вопрос по стандартам безопасности, заполнению журналов, штрафам или коллизиям в международном морском праве.
              </p>
            </div>

            <AiCoachView />
          </div>
        )}

      </main>

      {/* Oceanic Styled Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-8 mt-12 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Anchor className="w-5 h-5 text-indigo-400" />
            <span className="font-semibold text-slate-300">Морская Академия Судоходства ИМО (Учебный симулятор)</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Clock className="w-4 h-4" />
              <span>UTC: 2026-05-28 17:11:15</span>
            </div>
            <span>•</span>
            <span className="text-indigo-400 hover:underline">IMO Compliance standards</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
