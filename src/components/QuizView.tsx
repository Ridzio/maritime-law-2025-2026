import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, AlertCircle, CheckCircle2, XCircle, ArrowLeft, ArrowRight, RotateCcw, Award, Lightbulb } from 'lucide-react';
import { questions } from '../data';

interface QuizViewProps {
  onRestartWholeApp: () => void;
}

export default function QuizView({ onRestartWholeApp }: QuizViewProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [confirmedQuestions, setConfirmedQuestions] = useState<{ [key: number]: boolean }>({});
  const [showHint, setShowHint] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const currentQuestion = questions[currentIdx];
  const isCorrectAnswer = (qIdx: number) => {
    return selectedAnswers[qIdx] === questions[qIdx].correctOption;
  };

  // Dedicated feedbacks for Question 9 options
  const getQuestion9OptionFeedback = (optionLetter: string) => {
    switch (optionLetter) {
      case 'A':
        return "Правильно! Четвертым столпом является Конвенция о труде в морском судоходстве (MLC), но STCW также входит в этот основной перечень.";
      case 'B':
        return "Несмотря на исключительную важность правил предупреждения столкновений, они обычно не перечисляются в составе «четырех столпов».";
      case 'C':
        return "Конвенция по облегчению международного морского судоходства (FAL) является вспомогательной по отношению к основным техническим конвенциям.";
      case 'D':
        return "Конвенция о поиске и спасании на море регулирует специфическую область и не относится к фундаментальному регуляторному «базису».";
      default:
        return "";
    }
  };

  const handleSelectOption = (optionLetter: string) => {
    if (confirmedQuestions[currentIdx]) return;
    setSelectedAnswers({ ...selectedAnswers, [currentIdx]: optionLetter });
  };

  const handleConfirm = () => {
    if (!selectedAnswers[currentIdx]) return;
    setConfirmedQuestions({ ...confirmedQuestions, [currentIdx]: true });
    setShowHint(false);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setShowHint(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      setShowHint(false);
    }
  };

  const totalCorrect = Object.keys(confirmedQuestions).filter((key) => {
    const idx = parseInt(key);
    return selectedAnswers[idx] === questions[idx].correctOption;
  }).length;

  const handleReset = () => {
    setSelectedAnswers({});
    setConfirmedQuestions({});
    setCurrentIdx(0);
    setShowHint(false);
    setQuizFinished(false);
  };

  const progressPercentage = ((currentIdx + 1) / questions.length) * 100;

  if (quizFinished) {
    const percent = Math.round((totalCorrect / questions.length) * 100);
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 text-center space-y-8 max-w-2xl mx-auto shadow-sm" id="quiz-finished-screen">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-inner border border-indigo-100">
            <Award className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Тестирование Завершено!</h2>
            <p className="text-slate-500 font-mono text-sm uppercase tracking-wider">
              Сертификационный Профиль Знаний (2025–2026)
            </p>
          </div>

          {/* Large circular/badge score indicator */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 max-w-sm mx-auto space-y-2">
            <div className="text-5xl font-black text-slate-900 font-mono">
              {totalCorrect} / {questions.length}
            </div>
            <div className="text-sm font-semibold text-indigo-600 font-mono">
              Успешность: {percent}%
            </div>
            
            {/* Progress Bar inside Score */}
            <div className="w-full bg-slate-200 rounded-full h-2 mt-2 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  percent >= 80 ? 'bg-emerald-500' : percent >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                }`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Assessment recommendations feedback */}
          <div className="text-sm text-slate-600 leading-relaxed font-sans max-w-md mx-auto bgy-50 p-4 border border-indigo-100/30 rounded-xl bg-indigo-50/20">
            {percent >= 85 ? (
              <p>🥇 <strong>Отличный офицерский уровень!</strong> Вы досконально ориентируетесь в поправках к MARPOL Annex V, тонкостях Кодекса MASS, SASH требованиях STCW и пожарном регламенте SOLAS. Полностью готовы к Портовой Инспекции PSC.</p>
            ) : percent >= 60 ? (
              <p>🥈 <strong>Хороший результат.</strong> Вы успешно освоили ключевые реформы права 2025–2026 гг. Рекомендуем повторить разделы об автономных судах (MASS) и психологической безопасности для закрепления материала.</p>
            ) : (
              <p>⚠️ <strong>Требуется глубокое повторение.</strong> Вы набрали менее 60% верных ответов. Для предотвращения замечаний при квалификации и проверках Port State Control, уделите время детальному разбору коллизий в интерактивном учебнике.</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
            <button
              onClick={handleReset}
              className="w-full sm:w-auto cursor-pointer bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-6 py-3 font-medium flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
              id="quiz-reset-btn"
            >
              <RotateCcw className="w-4 h-4" />
              Пройти Заново
            </button>
            <button
              onClick={onRestartWholeApp}
              className="w-full sm:w-auto cursor-pointer bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-6 py-3 font-medium flex items-center justify-center gap-2 transition-all active:scale-95"
              id="quiz-study-btn"
            >
              Вернуться в Учебник
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const isConfirmed = confirmedQuestions[currentIdx] === true;
  const chosenAnswer = selectedAnswers[currentIdx];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm max-w-3xl mx-auto" id="quiz-active-screen">
      
      {/* ProgressBar and Current Quest Index Header */}
      <div className="flex flex-col gap-2 border-b border-slate-100 pb-4">
        <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
          <span className="font-semibold text-slate-600">КВАЛИФИКАЦИОННЫЙ ТЕСТ</span>
          <span>Вопрос {currentIdx + 1} из {questions.length}</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-indigo-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Question Header Card */}
      <div className="space-y-4">
        <h3 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 font-sans leading-snug">
          {currentQuestion.question}
        </h3>
      </div>

      {/* Options Selection Deck */}
      <div className="space-y-3 pt-2">
        {currentQuestion.options.map((option, idx) => {
          const letter = String.fromCharCode(65 + idx); // 'A', 'B', 'C', 'D'
          const isSelected = chosenAnswer === letter;
          const isCorrect = currentQuestion.correctOption === letter;
          
          let btnClass = "border-slate-200 bg-white hover:bg-slate-50 text-slate-800";
          let badgeClass = "bg-slate-100 text-slate-500 border-slate-200";

          if (isConfirmed) {
            if (isCorrect) {
              btnClass = "border-emerald-500 bg-emerald-50/60 text-emerald-900 shadow-sm";
              badgeClass = "bg-emerald-500 text-white border-emerald-600";
            } else if (isSelected) {
              btnClass = "border-rose-400 bg-rose-50/60 text-rose-900";
              badgeClass = "bg-rose-500 text-white border-rose-600";
            } else {
              btnClass = "border-slate-100 bg-white text-slate-400 opacity-60";
              badgeClass = "bg-slate-50 text-slate-400 border-slate-100";
            }
          } else {
            if (isSelected) {
              btnClass = "border-slate-900 bg-slate-900 text-white shadow-md";
              badgeClass = "bg-slate-800 text-white border-slate-700";
            }
          }

          return (
            <div key={idx} className="space-y-1">
              <button
                disabled={isConfirmed}
                onClick={() => handleSelectOption(letter)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between text-sm md:text-base ${btnClass} ${!isConfirmed ? 'cursor-pointer' : ''}`}
                id={`option-btn-${letter}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-xs font-mono mr-1 ${badgeClass}`}>
                    {letter}
                  </span>
                  <span className="font-medium pr-4 leading-tight">{option}</span>
                </div>

                {isConfirmed && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
                {isConfirmed && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />}
              </button>

              {/* Show dedicated feedback on click for Question 9 options when confirmed! */}
              {isConfirmed && currentQuestion.id === 9 && (isSelected || isCorrect) && (
                <div className={`text-xs pl-14 pr-4 leading-normal ${isCorrect ? 'text-emerald-700 font-medium' : 'text-slate-500'}`} id={`info-q9-option-${letter}`}>
                  {getQuestion9OptionFeedback(letter)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Accordion Panels for Hint and Explanations */}
      <AnimatePresence>
        {/* Hint accordion */}
        {showHint && !isConfirmed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-amber-50 border border-amber-100 rounded-xl"
            id="hint-panel"
          >
            <div className="p-4 flex gap-2 text-sm text-amber-800 font-sans">
              <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Подсказка:</span> <p className="mt-0.5">{currentQuestion.hint}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Post-confirmation explanation panel */}
        {isConfirmed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="overflow-hidden bg-slate-50 border border-slate-100 rounded-xl"
            id="explanation-panel"
          >
            <div className="p-4 md:p-5 flex gap-3 text-sm text-slate-700 font-sans">
              {isCorrectAnswer(currentIdx) ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <span className="font-bold text-slate-800">
                  {isCorrectAnswer(currentIdx) ? 'Правильно!' : 'Разбор требования:'}
                </span>
                <p className="leading-relaxed text-slate-600">{currentQuestion.explanation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Control Buttons Footer panel */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-2">
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className={`cursor-pointer px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 text-sm font-semibold flex items-center gap-1.5 transition-all ${
              currentIdx === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-slate-50 active:scale-95'
            }`}
            id="quiz-prev-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Назад
          </button>

          {!isConfirmed && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="cursor-pointer px-4 py-2.5 bg-amber-50 hover:bg-amber-100/70 border border-amber-200/60 rounded-xl text-amber-800 text-sm font-semibold flex items-center gap-1.5 transition-all active:scale-95"
              id="quiz-hint-btn"
            >
              <Lightbulb className="w-4 h-4 text-amber-600" />
              Подсказка
            </button>
          )}
        </div>

        {isConfirmed ? (
          <button
            onClick={handleNext}
            className="cursor-pointer px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all active:scale-95 shadow-sm"
            id="quiz-next-btn"
          >
            {currentIdx === questions.length - 1 ? 'Готово (Результаты)' : 'Далее'}
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleConfirm}
            disabled={!chosenAnswer}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
              chosenAnswer
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer active:scale-95'
                : 'bg-slate-100 border border-slate-200 text-slate-300 cursor-not-allowed'
            }`}
            id="quiz-confirm-btn"
          >
            Проверить
            <CheckCircle2 className="w-4 h-4" />
          </button>
        )}
      </div>

    </div>
  );
}
