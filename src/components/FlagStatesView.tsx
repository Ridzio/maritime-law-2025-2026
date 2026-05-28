import { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, ArrowRight, ShieldCheck, Mail, CheckCircle, FileText } from 'lucide-react';
import { textbookChapters } from '../data';

export default function FlagStatesView() {
  const chapter = textbookChapters[4];
  const [selectedFlag, setSelectedFlag] = useState<string>('Либерия (LISCR)');

  const activeStateObj = chapter.states?.find(s => s.flag === selectedFlag);

  return (
    <div className="space-y-8" id="flag-states-view-container">
      <div className="text-center md:text-left space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b pb-2 flex items-center gap-2">
          <Globe className="text-indigo-600 w-6 h-6" />
          {chapter.title}
        </h2>
        <p className="text-sm text-slate-600">
          Ведущие морские регистры автоматизируют надзор за выполнением поправок ИМО 2025–2026 с помощью цифровых инспекций и блокчейн-сертификатов.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Flags List */}
        <div className="lg:col-span-5 space-y-2">
          {chapter.states?.map((st) => {
            const isSelected = selectedFlag === st.flag;
            return (
              <button
                key={st.flag}
                onClick={() => setSelectedFlag(st.flag)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-slate-900 text-white shadow-lg translate-x-1'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                }`}
                id={`flag-btn-${st.flag.replace(/\s+/g, '-')}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    st.flag.includes('Либерия') ? 'bg-red-500' :
                    st.flag.includes('Панама') ? 'bg-blue-500' :
                    st.flag.includes('Маршалловы') ? 'bg-orange-500' :
                    st.flag.includes('Сингапур') ? 'bg-rose-500' : 'bg-indigo-500'
                  }`} />
                  <div>
                    <h4 className="font-bold text-sm leading-tight">{st.flag}</h4>
                    <span className={`text-[10px] font-mono ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                      Система: {st.system}
                    </span>
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${isSelected ? 'text-indigo-400 translate-x-1' : 'text-slate-300'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Details Panel */}
        {activeStateObj && (
          <div className="lg:col-span-7">
            <motion.div
              key={selectedFlag}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between h-full"
              id="flag-detail-panel"
            >
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest font-mono font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                      FLAG STATE REQUIREMENTS
                    </span>
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
                      {activeStateObj.flag}
                    </h3>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-800">
                    <ShieldCheck className="w-6 h-6 text-indigo-600" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      Электронная платформа контроля:
                    </span>
                    <p className="text-lg font-bold text-slate-800 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                      {activeStateObj.system}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block">
                      Реализация норм 2025–2026:
                    </span>
                    <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl font-sans text-slate-700 leading-relaxed text-sm md:text-base">
                      {activeStateObj.implementation}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom PSC Check warning */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span>
                  Инспекторы Port State Control (PSC) используют базы данных государств флага для удаленной верификации перед заходом судна в территориальные воды.
                </span>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </div>
  );
}
