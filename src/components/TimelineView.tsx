import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, ShieldAlert, Anchor, Droplets, Flame, Ship, RefreshCw } from 'lucide-react';
import { textbookChapters } from '../data';

export default function TimelineView() {
  const chapter = textbookChapters[0];
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  // Map icons to timeline items
  const getIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('garbage') || t.includes('мусор')) return <Droplets className="w-5 h-5 text-emerald-500" />;
    if (t.includes('eca') || t.includes('средиземномор')) return <Droplets className="w-5 h-5 text-sky-500" />;
    if (t.includes('гонконг') || t.includes('recycling') || t.includes('утилизац')) return <RefreshCw className="w-5 h-5 text-amber-500" />;
    if (t.includes('stcw') || t.includes('пднв') || t.includes('резолюц')) return <ShieldAlert className="w-5 h-5 text-rose-500" />;
    if (t.includes('контейнер') || t.includes('loss')) return <Anchor className="w-5 h-5 text-indigo-500" />;
    if (t.includes('solas') || t.includes('топлив') || t.includes('вспышк')) return <Flame className="w-5 h-5 text-amber-600" />;
    return <Ship className="w-5 h-5 text-purple-500" />;
  };

  return (
    <div className="space-y-8" id="timeline-view-container">
      <div className="text-center md:text-left space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b pb-2 flex items-center gap-2">
          <Calendar className="text-indigo-600 w-6 h-6" />
          {chapter.title}
        </h2>
        <p className="text-sm text-slate-600">
          {chapter.description} Нажмите на контрольные точки времени, чтобы изучить подробные сведения об изменениях.
        </p>
      </div>

      {/* Visual Timeline Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Interactive Milestone Selector */}
        <div className="lg:col-span-5 space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
          {chapter.items.map((item, idx) => {
            const isSelected = selectedIdx === idx;
            const is2025 = item.date.includes('2025');
            
            return (
              <button
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                  isSelected
                    ? 'bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-950/20 translate-x-1'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                }`}
                id={`timeline-item-btn-${idx}`}
              >
                <div className={`p-2 rounded-lg flex-shrink-0 ${
                  isSelected ? 'bg-slate-800 text-white' : is2025 ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {getIcon(item.title)}
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isSelected 
                        ? 'bg-slate-800 text-slate-300' 
                        : is2025 ? 'bg-emerald-100/70 text-emerald-800' : 'bg-indigo-100/70 text-indigo-800'
                    }`}>
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm leading-tight">{item.title}</h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Deep Dive Animated Card */}
        <div className="lg:col-span-7">
          <motion.div
            key={selectedIdx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-radial from-slate-50 to-slate-100/50 border border-slate-200/85 rounded-2xl p-6 md:p-8 shadow-sm h-full flex flex-col justify-between"
            id="timeline-detail-panel"
          >
            <div className="space-y-6">
              <div className="flex justify-between items-start border-b border-slate-200/60 pb-4">
                <div className="space-y-2">
                  <span className="text-sm font-mono font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    {chapter.items[selectedIdx].date}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 leading-snug">
                    {chapter.items[selectedIdx].title}
                  </h3>
                </div>
                <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm text-indigo-600 flex-shrink-0">
                  {getIcon(chapter.items[selectedIdx].title)}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
                  Суть нововведения ИМО:
                </h4>
                <p className="text-slate-700 leading-relaxed text-base md:text-lg">
                  {chapter.items[selectedIdx].detail}
                </p>
              </div>

              {/* Enhanced Context Visualizers depending on selected item */}
              {chapter.items[selectedIdx].title.includes('мусор') && (
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 space-y-2">
                  <h5 className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                    Ключевой параметр контроля:
                  </h5>
                  <p className="text-xs text-emerald-700 leading-normal">
                    <strong>До 1 января 2025:</strong> только суда от 400 GT обязаны вести Garbage Record Book. <br />
                    <strong>С 1 января 2025:</strong> планка снижается до <strong>100 GT</strong>. Это охватывает тысячи рыболовецких судов и яхт по всему миру.
                  </p>
                </div>
              )}

              {chapter.items[selectedIdx].title.includes('Средиземномор') && (
                <div className="bg-sky-50 border border-sky-100 rounded-xl p-4 space-y-2">
                  <h5 className="text-xs font-semibold text-sky-800 uppercase tracking-wide">
                    Лимит по оксидам серы (SOx):
                  </h5>
                  <p className="text-xs text-sky-700 leading-normal">
                    Вход в Средиземное море требует переключения на ультра-низкосернистое дизельное топливо или запуск скрубберов. Содержание серы должно снизиться до <strong>0.10%</strong> по массе.
                  </p>
                </div>
              )}

              {chapter.items[selectedIdx].title.includes('STCW') && (
                <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 space-y-2">
                  <h5 className="text-xs font-semibold text-rose-800 uppercase tracking-wide">
                    Психосоциальный стандарт (SASH):
                  </h5>
                  <p className="text-xs text-rose-700 leading-normal">
                    Контролирующие органы Port State Control (PSC) уполномочены проверять наличие сертификатов с отметкой о прохождении курса по предупреждению домогательств и издевательств.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>Справочник по СКУ / IMO</span>
              <span>Материал изучен • OK</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
