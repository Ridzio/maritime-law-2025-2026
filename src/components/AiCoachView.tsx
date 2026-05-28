import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Cpu, User, AlertCircle, Trash2, Anchor, Sparkles } from 'lucide-react';
import { Message } from '../types';

export default function AiCoachView() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Приветствую! Я ваш интерактивный ИИ-коуч по международному морскому праву ИМО.\n\nЯ подробно проанализировал поправки 2025–2026 годов (STCW, SOLAS, MARPOL, Кодекс MASS). Вы можете задать мне любой уточняющий вопрос или использовать один из быстрых запросов ниже.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: "Что такое SASH в STCW 2026?", query: "Расскажи подробно, что такое требования SASH (Sexual Assault and Sexual Harassment) в поправках к STCW/ПДНВ, вступающих в силу 1 января 2026 года? Каковы требования к Gap Training?" },
    { label: "Поправки по мусору MARPOL 100 GT", query: "Какие именно поправки вступают в силу 1 января 2025 года в отношении Приложения V к конвенции MARPOL? Для каких судов теперь обязателен Журнал операций с мусором (Garbage Record Book)?" },
    { label: "В чем парадокс Кодекса MASS?", query: "Объясни, какие 4 уровня автономности установлены в Кодексе MASS для автономных судов и в чем заключаются ключевые юридические парадоксы (например, кто несет ответственность при столкновении по МППСС-72)?" },
    { label: "Средиземное море ECA 0.10%", query: "Почему Средиземное море становится зоной контроля выбросов ECA с 1 мая 2025 года? Каковы ограничения серы в топливе и как это отразится на судах?" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: trimmed,
          history: messages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Не удалось получить ответ от ИИ');
      }

      const data = await response.json();
      
      const aiMessage: Message = {
        id: Math.random().toString(),
        sender: 'ai',
        text: data.reply || "К сожалению, не удалось сформулировать ответ. Пожалуйста, попробуйте еще раз.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: Math.random().toString(),
        sender: 'ai',
        text: "🚨 Произошла ошибка связи с сервером ИИ. Убедитесь, что GEMINI_API_KEY настроен в Secrets, или попробуйте заново.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        text: "Приветствую! Чат очищен. Я готов ответить на ваши новые вопросы по морскому законодательству 2025–2026 годов.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="bg-slate-950 text-slate-100 border border-slate-800 rounded-3xl h-[650px] flex flex-col overflow-hidden shadow-2xl relative" id="ai-coach-chat-view">
      
      {/* Decorative radar lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(51,65,85,0.08)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Terminal Title Bar Header */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400">
            <Anchor className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-mono tracking-tight text-white flex items-center gap-1.5">
              MARITIME ADVANCED AI COACH
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-bounce" />
            </h3>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
              ONLINE • Core Gemini LLM
            </span>
          </div>
        </div>

        <button
          onClick={handleClear}
          title="Очистить терминал"
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 rounded-lg transition-colors cursor-pointer"
          id="clear-chat-btn"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Message Screen Deck */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 font-sans scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent z-10">
        <AnimatePresence initial={false}>
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
                className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar icon */}
                <div className={`p-2 h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                  isUser 
                    ? 'bg-indigo-600 border-indigo-500 text-white' 
                    : m.text.startsWith('🚨') ? 'bg-rose-950 border-rose-900 text-rose-400' : 'bg-slate-800 border-slate-700 text-indigo-400'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                </div>

                {/* Bubble Container */}
                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-950/20'
                      : m.text.startsWith('🚨') 
                        ? 'bg-rose-950/50 border border-rose-900 text-rose-200 rounded-tl-none' 
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                  <div className={`text-[10px] font-mono text-slate-500 ${isUser ? 'text-right' : 'text-left'}`}>
                    {m.timestamp}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Typing indicator loader */}
        {isLoading && (
          <div className="flex gap-3 mr-auto max-w-[85%]">
            <div className="p-2 h-9 w-9 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-indigo-400">
              <Cpu className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-600 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-slate-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-slate-600 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Panel */}
      {messages.length === 1 && (
        <div className="px-6 pb-2 pt-1 z-10 space-y-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
            Быстрый запуск (Рекомендуемые вопросы):
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p.query)}
                className="text-left text-xs bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/40 p-2.5 rounded-xl text-slate-300 transition-all cursor-pointer truncate"
              >
                💡 {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Enter Chat Box Footer Panel */}
      <div className="bg-slate-900 border-t border-slate-800 p-4 z-10 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
          disabled={isLoading}
          placeholder="Наберите штурманский вопрос по законодательству..."
          className="flex-1 bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500/80 rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-white placeholder-slate-500 focus:ring-1 focus:ring-indigo-500/40"
          id="chat-user-input"
        />
        <button
          onClick={() => handleSend(input)}
          disabled={isLoading || !input.trim()}
          className={`p-3 rounded-xl transition-all cursor-pointer ${
            input.trim() && !isLoading
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg active:scale-95'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
          id="chat-send-btn"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
