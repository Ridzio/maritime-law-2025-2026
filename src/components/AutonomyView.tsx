import { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, UserCheck, ShieldAlert, Zap, AlertTriangle, Scale } from 'lucide-react';
import { textbookChapters } from '../data';

export default function AutonomyView() {
  const chapter = textbookChapters[2];
  const [selectedLevel, setSelectedLevel] = useState<number>(1);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'from-teal-500 to-teal-400';
      case 2: return 'from-sky-500 to-sky-400';
      case 3: return 'from-indigo-500 to-indigo-400';
      case 4: return 'from-rose-500 to-rose-400';
      default: return 'from-slate-500 to-slate-400';
    }
  };

  const activeLevelObj = chapter.levels?.find(l => l.level === selectedLevel);

  return (
    <div className="space-y-8" id="autonomy-view-container">
      <div className="text-center md:text-left space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b pb-2 flex items-center gap-2">
          <Cpu className="text-indigo-600 w-6 h-6 animate-pulse" />
          {chapter.title}
        </h2>
        <p className="text-sm text-slate-600">
          С Кодексом MASS судовождение адаптируется к роботизации. Нажмите на класс автономности, чтобы понять роли человека, роли ИИ и юридические препятствия.
        </p>
      </div>

      {/* Autonomy Level Steps Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {chapter.levels?.map((lvl) => {
          const isActive = selectedLevel === lvl.level;
          return (
            <button
              key={lvl.level}
              onClick={() => setSelectedLevel(lvl.level)}
              className={`text-center p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-3 cursor-pointer ${
                isActive
                  ? 'bg-slate-900 border-slate-900 text-white shadow-xl translate-y-[-2px]'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
              }`}
              id={`autonomy-lvl-btn-${lvl.level}`}
            >
              <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${getLevelColor(lvl.level)} text-white flex items-center justify-center font-bold text-lg shadow-sm`}>
                L{lvl.level}
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-tight">Уровень {lvl.level}</h3>
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                  {lvl.level === 4 ? 'Полный ИИ' : lvl.level === 3 ? 'Дистанционно без экипажа' : lvl.level === 2 ? 'Дистанционно с экипажем' : 'Автоматизация'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Level Detailed Card */}
      {activeLevelObj && (
        <motion.div
          key={selectedLevel}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
          id="autonomy-detail-grid"
        >
          {/* Visual Bar Side */}
          <div className={`lg:col-span-4 bg-gradient-to-br ${getLevelColor(selectedLevel)} p-8 text-white flex flex-col justify-between`}>
            <div className="space-y-4">
              <span className="bg-white/20 text-white border border-white/10 px-3 py-1 rounded-full text-xs font-mono font-medium inline-block">
                MASS CODE RATIO
              </span>
              <h3 className="text-3xl font-black font-mono leading-none">
                L{activeLevelObj.level}
              </h3>
              <p className="font-semibold text-lg leading-snug">
                {activeLevelObj.title}
              </p>
            </div>

            <div className="pt-8 border-t border-white/20 text-sm font-mono flex items-center gap-2">
              <Scale className="w-5 h-5 opacity-80" />
              <span>Коллизии Кодекса MASS</span>
            </div>
          </div>

          {/* Details Content Side */}
          <div className="lg:col-span-8 p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Human Role */}
              <div className="space-y-2 border-l-2 border-slate-300 pl-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">Роль экипажа (Человек):</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-sans">
                  {activeLevelObj.crewRole}
                </p>
              </div>

              {/* System Role */}
              <div className="space-y-2 border-l-2 border-slate-300 pl-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Zap className="w-4 h-4 text-indigo-600 animate-pulse" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">Роль системы (Машина):</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-sans">
                  {activeLevelObj.systemRole}
                </p>
              </div>

            </div>

            {/* Legal Paradox Spot */}
            <div className="bg-rose-50/75 border border-rose-100 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-rose-800">
                <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0" />
                <h4 className="font-bold text-sm">Юридический парадокс и коллизия ответственности:</h4>
              </div>
              <p className="text-sm text-rose-700 leading-relaxed font-medium">
                {activeLevelObj.paradox}
              </p>
            </div>

            {/* Standard Compliance Info */}
            <div className="flex items-start gap-3 text-xs text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-semibold text-slate-700">Траектория ИМО:</span>
                <p>
                  Внедрение MASS требует глубокой перестройки систем SOLAS и правил расхождения МППСС-72. Конкретные обязательные правила планируются к голосованию в <strong>2030 году</strong> и вступят в силу к <strong>2032 году</strong>.
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </div>
  );
}
