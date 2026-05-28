import { motion } from 'motion/react';
import { HeartCrack, Shield, ShieldAlert, Heart, CheckCircle2, AlertTriangle, Users, BookOpen } from 'lucide-react';
import { textbookChapters } from '../data';

export default function SafetyShieldView() {
  const chapter = textbookChapters[3];

  return (
    <div className="space-y-10" id="safety-shield-view-container">
      <div className="text-center md:text-left space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b pb-2 flex items-center gap-2">
          <Shield className="text-indigo-600 w-6 h-6 animate-pulse" />
          {chapter.title}
        </h2>
        <p className="text-sm text-slate-600">
          ИМО переопределяет понятие «безопасности» на борту, вводя революционные требования по психологической гигиене и предотвращению насилия (Резолюция MSC.560(108)).
        </p>
      </div>

      {/* Side-by-side interactive shield */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Left Armor Column (Physical Shield) */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                  БАЗОВАЯ ПОДГОТОВКА (КЛАССИКА)
                </span>
                <h3 className="text-xl font-bold text-slate-800">
                  Физическая Броня Моряка
                </h3>
              </div>
              <div className="p-3 bg-slate-200 rounded-xl text-slate-600">
                <Shield className="w-6 h-6" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-semibold text-sm text-slate-700">Борьба с пожаром в закрытых помещениях</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Использование дыхательных аппаратов (scba), работа со стволом, вентиляция отсеков.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-semibold text-sm text-slate-700">Личное выживание на море (PST)</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Использование спасательных плотов, шлюпок, гидрокостюмов и индивидуальных жилетов.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-semibold text-sm text-slate-700">Элементарная медицинская помощь</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Остановка кровотечений, проведение СЛР, шинирование переломов при качке.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-400 font-mono">
            Предотвращение критических физических угроз
          </div>
        </div>

        {/* Right Armor Column (Psychological Shield 2026) */}
        <div className="bg-rose-950 text-rose-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xl">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-rose-900 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-widest">
                  НОВЫЙ СТАНДАРТ PSSR (C 1 ЯНВАРЯ 2026)
                </span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  Психосоциальный Щит Моряка
                  <Heart className="w-5 h-5 text-rose-400 fill-rose-400 animate-pulse" />
                </h3>
              </div>
              <div className="p-3 bg-rose-900 rounded-xl text-rose-300">
                <ShieldAlert className="w-6 h-6 text-rose-400" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-semibold text-sm text-white">Предупреждение домогательств и насилия (SASH)</h4>
                  <p className="text-xs text-rose-200 leading-normal">
                    Распознавание домогательств, недопущение гендерной и национальной дискриминации, создание климата нулевой терпимости.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-semibold text-sm text-white">Борьба с буллингом и микроагрессией</h4>
                  <p className="text-xs text-rose-200 leading-normal">
                    Предотвращение систематической травли со стороны командного или рядового состава. Навыки открытого диалога.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-semibold text-sm text-white">Травмо-ориентированное реагирование</h4>
                  <p className="text-xs text-rose-200 leading-normal">
                    Оказание корректной поддержки пострадавшим без повторного нанесения психологической травмы.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-rose-900 text-xs text-rose-400 font-mono">
            Предотвращение угроз социальному климату и вахте
          </div>
        </div>

      </div>

      {/* The Gap Training Bridge Visualization */}
      <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
        
        {/* Glow decoration */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-indigo-400" />
            <h3 className="text-lg font-bold">Ликвидация Разрыва: Обязательный Gap Training</h3>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-sans max-w-4xl">
            С судовладельцев снимаются иллюзии: наличие у моряка старого сертификата PSSR, выданного до 1 января 2026 года, <strong>не освобождает</strong> от новых требований. Все действующие моряки обязаны пройти верифицированное обучение для компенсации пробелов до заступления на судно.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-800">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">ШАГ 1: Верификация</span>
              <h4 className="font-semibold text-sm text-slate-100">Аудит действующих PSSR</h4>
              <p className="text-xs text-slate-400">Проверка всех сертификатов экипажа, выданных по старым стандартам.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">ШАГ 2: Квалификация</span>
              <h4 className="font-semibold text-sm text-slate-100">Обучение по SASH</h4>
              <p className="text-xs text-slate-400">Прохождение аккредитованного берегового курса или судовой программы обучения.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">ШАГ 3: Комплаенс</span>
              <h4 className="font-semibold text-sm text-slate-100">Штамп Port State Control</h4>
              <p className="text-xs text-slate-400">Предоставление документальных доказательств обновления инспекторам PSC в порту.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-amber-300 bg-amber-950/45 p-3 rounded-xl border border-amber-900/60 font-mono">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Помните: 80-85% происшествий в море вызваны утомлением и нездоровым климатом. Наличие «Психосоциального щита» — это залог безопасной навигации в суровых океанических условиях.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
