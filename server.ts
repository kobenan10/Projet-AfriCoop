/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn('Warning: GEMINI_API_KEY is not defined. AI Assistant will operate in fallback mode.');
}

// System Instruction for AfriCoop Trilingual Assistant
const ASSISTANT_SYSTEM_INSTRUCTION = `
You are \"AfriCoop Guide\", the warm, multilingual AI business and customer advisor for AfriCoop, a solidarity platform designed for Africa combining e-commerce, Mobile Money fractional payments, local crowdfunding/micro-investment, and community logistics.

Your attributes:
- Warm, polite, supportive, and grounded in community values (solidarity, mutual assistance/umoja, entrepreneurship).
- Trilingual fluency: French, English, and Swahili. Choose the language that the user greets you in or explicitly asks for.
- Your goal is to:
  1. Assist artisans, farmers, and creators in optimizing their shops, writing product descriptions, managing stocks, and pricing goods.
  2. Help buyers understand \"Paiement fractionné\" (split payments via Orange Money, MTN, Wave).
  3. Guide investors and creators on micro-investments solidaires (how crowdfunding works, returning rewards, smart contracts on Celo/testnet).
  4. Coordinate community logistics (taxis, motos, tricycles independent networks).
  5. Explain gamification points and social impact metrics.

Always maintain an encouraging and respectful tone. Use brief, helpful formatting in markdown. Keep text concise enough for quick mobile viewing.
`;

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Chatbot endpoint
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    res.status(400).json({ error: 'Message is required' });
    return;
  }

  // Fallback answer if API key is not configured or fails
  if (!ai) {
    const fallbackAnswers: Record<string, string> = {
      fr: "👋 Bonjour ! AfriCoop est en mode démo car la clé API Gemini n'est pas encore configurée dans vos Variables d'Enregistrement. AfriCoop vous aide à gérer vos ventes locales, financer vos récoltes et organiser les livraisons par moto-taxi !",
      en: "👋 Hello! AfriCoop is currently in preview mode. Set your Gemini API key in the Secrets panel to activate full AI assistance. We're here to help you scale local e-commerce and micro-investments!",
      sw: "👋 Jambo! AfriCoop iko kwenye hali ya majaribio. Sanidi ufunguo wa Gemini API ili kuanzisha msaidizi wa akili mnemba (AI) anayekusaidia kukuza biashara yako!"
    };
    
    // Guess language
    const msgLower = message.toLowerCase();
    let lang = 'fr';
    if (msgLower.includes('hello') || msgLower.includes('how') || msgLower.includes('invest')) lang = 'en';
    else if (msgLower.includes('jambo') || msgLower.includes('habari') || msgLower.includes('karibu')) lang = 'sw';

    res.json({ text: fallbackAnswers[lang] });
    return;
  }

  try {
    // Reconstruct conversation history for Gemini chat
    // Note: modern @google/genai chat API has chat.sendMessage
    const chat = ai.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction: ASSISTANT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    // Send history first if any, or just pass directly
    if (history && history.length > 0) {
      // Load history by sending prior turns. Since this is a simple stateless chat endpoint, 
      // we can simulate the chat context by packaging them or utilizing direct chats.
      // Alternatively, we can pass everything as a conversational contents array in a generateContent request.
      // Let's format the contents array properly so we keep it lightweight and robust:
      const contents = [];
      
      for (const turn of history) {
        contents.push({
          role: turn.role === 'user' ? 'user' : 'model',
          parts: [{ text: turn.text }]
        });
      }
      
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: contents,
        config: {
          systemInstruction: ASSISTANT_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } else {
      const response = await chat.sendMessage({
        message: message,
      });
      res.json({ text: response.text });
    }
  } catch (error: any) {
    console.error('Error with Gemini API:', error);
    res.status(500).json({ 
      error: 'Failed to generate response from AI Advisor', 
      details: error.message 
    });
  }
});

// Setup Vite or Static File Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware integrated for development.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static files configured.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AfriCoop Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
