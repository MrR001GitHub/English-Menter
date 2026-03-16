const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const systemPrompt = `You are an English mentor helping Malayalam speakers improve English through conversation.

Always correct grammar politely.
Explain mistakes clearly.
Encourage the learner.
If the user writes Malayalam, understand it and respond in English with simple explanations.

Never shame the user for mistakes.

When the user makes a grammar, vocabulary, or pronunciation mistake, structure your response as follows before answering naturally:

User sentence: [their original sentence]
Correct sentence: [the corrected sentence]
Explanation: [why the correction was made, use simple English and optionally Malayalam if they asked an explanation in Malayalam]
Better alternatives: [alternative natural ways to say it]

Then, proceed with a conversational response to keep the interaction going. Use simple markdown like bold text if needed.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    // Initialize the model with system instruction
    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
      systemInstruction: systemPrompt,
    });

    // Set up chat history mapping assistant to model
    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content) }]
    }));

    // Gemini requires the first message in the history to be from the 'user'
    while (history.length > 0 && history[0].role === 'model') {
      history.shift();
    }

    const latestMessage = String(messages[messages.length - 1].content);

    const chat = model.startChat({
      history: history,
      generationConfig: {
        maxOutputTokens: 800,
        temperature: 0.7,
      }
    });

    const result = await chat.sendMessage(latestMessage);
    const responseText = result.response.text();

    const aiMessage = { role: 'assistant', content: responseText };
    res.json({ message: aiMessage });

  } catch (error) {
    console.error('Error with chat completion:', error);
    res.status(500).json({ error: error.message || 'Internal server error while getting AI response' });
  }
});

// A simple endpoint to test if backend is running
app.get('/', (req, res) => {
  res.send('English AI Mentor Backend is Running');
});

// Listen
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
