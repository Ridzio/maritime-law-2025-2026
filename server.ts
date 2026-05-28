import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

let aiClient: GoogleGenAI | null = null;

// Lazy initialization of the Gemini SDK Client
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      throw new Error('GEMINI_API_KEY is not defined or configured under Secrets.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for JSON parsing
  app.use(express.json());

  // API Health Endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Chat Route
  app.post('/api/chat', async (req, res) => {
    try {
      const { prompt, history } = req.body;
      
      if (!prompt) {
        res.status(400).json({ error: 'Промпт не пустой' });
        return;
      }

      // 1. Safe access check to avoid startup crashes
      let ai;
      try {
        ai = getAiClient();
      } catch (err: any) {
        res.status(403).json({
          reply: `⚠️ ИИ-Помощник временно не настроен.\n\nПожалуйста, откройте вкладку **Settings** в боковой панели, выберите раздел **Secrets** и добавьте переменную **GEMINI_API_KEY** с вашим рабочим API ключом Gemini.`,
          error: err.message
        });
        return;
      }

      // 2. Prepare structured context to anchor model facts
      const systemInstruction = 
        `Вы — профессиональный морской юрист, инспектор Port State Control и преподаватель шурманских дисциплин.\n` +
        `Отвечайте на русском языке (clear, authoritative and polite Russian).\n` +
        `Помогайте морякам разобраться во всех деталях новых поправок ИМО 2025–2026 годов.\n` +
        `Опирайтесь строго на следующие истинные факты:\n` +
        `- 1 января 2025: Поправки к MARPOL Приложение V (Мусор) снижают планку наличия Журнала операций с мусором (Garbage Record Book) с 400 GT до 100 GT.\n` +
        `- 1 мая 2025: Средиземное море становится Районом контроля выбросов SOx (ECA), лимит серы в судовом топливе падает до строгого 0.10%.\n` +
        `- 6 июня 2025: Вступает в силу Гонконгская конвенция о безопасной утилизации судов.\n` +
        `- 1 января 2026: Поправки Резолюции MSC.560(108) к главе VI Кодекса ПДНВ (STCW) заменяют требования курса PSSR. Профилактика харассмента, домогательств и издевательств (SASH) становится обязательной компетенцией. Действующие моряки должны пройти дополнительное обучение (Gap Training).\n` +
        `- 1 января 2026: Поправки к SOLAS глава II-2 обязывают поставщиков подтверждать температуру вспышки топлива (минимальный порог 60 °C) в письменной декларации.\n` +
        `- 1 января 2026: Поправки к Протоколу I MARPOL вводят обязательное немедленное сообщение о любого рода утерях контейнеров за борт.\n` +
        `- Май 2026: IMO принимает добровольный Кодекс MASS (Maritime Autonomous Surface Ships), имеющий 4 уровня автономности (L1: штурманский советник, L2: удаленный оператор + экипаж, L3: удаленный оператор без экипажа, L4: полностью ИИ).\n` +
        `- 2030: Плановое окончательное утверждение по Кодексу MASS. С 1 января 2032 он планируется стать строго обязательным.\n\n` +
        `Форматируйте ответы красиво, с абзацами, списками и жирным шрифтом, чтобы их было удобно читать на темном фоне.`;

      // 3. Invoke Gemini
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text });
    } catch (err: any) {
      console.error('Gemini error:', err);
      res.status(500).json({ reply: `Произошла ошибка при обработке запроса: ${err.message}` });
    }
  });

  // Setup Vite & Static Content handling
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static files mounted from:', distPath);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
