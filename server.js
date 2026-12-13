require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = Number(process.env.PORT || 3000);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '32kb' }));
app.use('/api/', rateLimit({ windowMs: 60_000, limit: 12, standardHeaders: 'draft-7', legacyHeaders: false }));
app.use(express.static(path.join(__dirname)));

const systemPrompt = `You are a senior web designer and conversion copywriter. Return only valid JSON with these fields: preset (modern|warm|dark|pastel), primaryColor (#RRGGBB), heroLayout (centered|split), brand, badge, headline, subheadline, cta, heroEmoji, heroCaption, featuresTitle, features (3 or 4 objects with icon,title,desc), aboutTitle, aboutText, contactTitle, contactSubtitle. Create realistic, specific copy. Do not invent awards, customer counts, reviews, certifications, addresses, prices, guarantees or claims. Use placeholders when business facts are missing.`;

app.post('/api/generate', async (req, res) => {
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  if (!prompt || prompt.length > 1200) return res.status(400).json({ error: 'Prompt must be 1–1200 characters.' });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: 'Gemini backend is not configured. Built-in generation remains available.' });
  try {
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.75 }
      }),
      signal: AbortSignal.timeout(45_000)
    });
    if (!upstream.ok) {
      const detail = await upstream.text();
      console.error('Gemini upstream error:', upstream.status, detail.slice(0, 500));
      return res.status(502).json({ error: 'The AI provider could not complete this request.' });
    }
    const data = await upstream.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('');
    if (!raw) return res.status(502).json({ error: 'The AI provider returned an empty response.' });
    const site = JSON.parse(raw);
    if (!site || typeof site !== 'object' || !site.brand || !site.headline) throw new Error('Unexpected model output');
    res.json({ site });
  } catch (error) {
    console.error('Generation error:', error.message);
    res.status(502).json({ error: 'AI generation failed. Try again or use built-in generation.' });
  }
});

app.get('/api/health', (_req, res) => res.json({ ok: true, aiConfigured: Boolean(process.env.GEMINI_API_KEY) }));
app.listen(PORT, () => console.log(`SiteCraft AI running at http://localhost:${PORT}`));
