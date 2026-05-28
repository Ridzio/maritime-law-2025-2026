import { useState } from 'react';
import { motion } from 'motion/react';
import { Columns, Shield, Waves, Award, Heart, HelpCircle } from 'lucide-react';
import { textbookChapters } from '../data';

export default function PillarsView() {
  const chapter = textbookChapters[1];
  const [activePillar, setActivePillar] = useState<string>('SOLAS');

  const getPillarColor = (id: string, isLight = false) => {
    switch (id) {
      case 'SOLAS': return isLight ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-amber-600 text-white';
      case 'MARPOL': return isLight ? 'bg-sky-50 text-sky-700 border-sky-200' : 'bg-sky-600 text-white';
      case 'STCW': return isLight ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-indigo-600 text-white';
      case 'MLC': return isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-600 text-white';
      default: return 'bg-slate-600 text-white';
    }
  };

  const getIcon = (id: string, sizeClass = "w-6 h-6") => {
    switch (id) {
      case 'SOLAS': return <Shield className={sizeClass} />;
      case 'MARPOL': return <Waves className={sizeClass} />;
      case 'STCW': return <Award className={sizeClass} />;
      case 'MLC': return <Heart className={sizeClass} />;
      default: return <HelpCircle className={sizeClass} />;
    }
  };

  const selectedPillarObj = chapter.pillars?.find(p => p.id === activePillar);

  return (
    <div className="space-y-8" id="pillars-view-container">
      <div className="text-center md:text-left space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b pb-2 flex items-center gap-2">
          <Columns className="text-indigo-600 w-6 h-6" />
          {chapter.title}
        </h2>
        <p className="text-sm text-slate-600">
          Эти четыре международные конвенции составляют фундамент мирового морского законодательства. Выберите столп для изучения его направленности.
        </p>
      </div>

      {/* Grid of the Four Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {chapter.pillars?.map((pillar) => {
          const isActive = activePillar === pillar.id;
          return (
            <button
              key={pillar.id}
              onClick={() => setActivePillar(pillar.id)}
              className={`text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between h-44 ${
                isActive
                  ? 'bg-gradient-to-br from-slate-900 to-slate-800 border-slate-950 text-white shadow-xl translate-y-[-4px]'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
              }`}
              id={`pillar-card-btn-${pillar.id}`}
            >
              <div className="flex justify-between items-start w-full">
                <span className="font-mono text-xs font-semibold tracking-wide text-slate-400">
                  Столп {pillar.id === 'SOLAS' ? '1' : pillar.id === 'MARPOL' ? '2' : pillar.id === 'STCW' ? '3' : '4'}
                </span>
                <div className={`p-2.5 rounded-xl ${
                  isActive ? 'bg-white/10 text-white' : getPillarColor(pillar.id, true)
                }`}>
                  {getIcon(pillar.id)}
                </div>
              </div>

              <div>
                <div className="flex items-baseline gap-1.5">
                  <h3 className="text-xl font-bold font-mono tracking-tight">{pillar.id}</h3>
                  <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                    isActive ? 'bg-white/15 text-slate-200' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {pillar.rustName}
                  </span>
                </div>
                <p className={`text-xs mt-1 line-clamp-2 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                  {pillar.focus}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Pillar Detailed Panel */}
      {selectedPillarObj && (
        <motion.div
          key={activePillar}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm"
          id="pillar-detail-card"
        >
          {/* Header banner */}
          <div className="bg-slate-950 text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium">
                  CONVENTION CORE
                </span>
                <span className="text-slate-400 text-xs">•</span>
                <span className="text-slate-300 text-xs font-mono">{selectedPillarObj.fullName}</span>
              </div>
              <h4 className="text-2xl font-black font-mono tracking-tight flex items-center gap-3">
                {selectedPillarObj.id} ({selectedPillarObj.rustName})
              </h4>
            </div>

            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${getPillarColor(activePillar, true)} border-0`}>
              {getIcon(activePillar, "w-5 h-5")}
              <span>{selectedPillarObj.focus}</span>
            </div>
          </div>

          {/* Details body */}
          <div className="p-6 md:p-8 space-y-6">
            <div className="space-y-3">
              <h5 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                Сфера технического регулирования:
              </h5>
              <p className="text-slate-700 leading-relaxed text-base md:text-lg">
                {selectedPillarObj.details}
              </p>
            </div>

            {/* Custom updates summary matching the 2025-2026 scope */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-3">
              <h5 className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                Влияние последних поправок 2025–2026 годов:
              </h5>
              <div className="text-sm text-slate-600 leading-normal space-y-2">
                {selectedPillarObj.id === 'SOLAS' && (
                  <p>Обязательное декларирование температуры вспышки судового топлива на пороге не ниже <strong>60°C</strong> и автоматическое выстраивание стандартов безопасности для автономных судов (будущая интеграция Кодекса MASS начиная с 2026 года).</p>
                )}
                {selectedPillarObj.id === 'MARPOL' && (
                  <p>Ужесточение контроля за пластиковым мусором (Журналы учета с <strong>100 GT</strong>), предел содержания серы в Средиземноморской зоне ECA <strong>0.10%</strong>, а также обязательные сообщения о смыве контейнеров за борт.</p>
                )}
                {selectedPillarObj.id === 'STCW' && (
                  <p>Ключевой сдвиг концепции к психологическому климату. Полное реформирование Таблицы A-VI/1-4 с упором на деэскалацию буллинга, харассмента и психологического травматизма (SASH) к <strong>1 января 2026 года</strong> со сдачей Gap Training.</p>
                )}
                {selectedPillarObj.id === 'MLC' && (
                  <p>Волновое влияние поправок по правам моряков: учет часов сна, отдыха и гарантированности выплат при утерях судовладельцев, синхронизированные со штурманскими сертификатами.</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
