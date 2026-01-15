require('dotenv').config();
const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Load configuration
let config;
try {
    const configPath = path.join(__dirname, 'config.json');
    config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
} catch (error) {
    console.error('Error loading config.json:', error);
    process.exit(1);
}

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Build system prompt from config
function buildSystemPrompt() {
    const { ai_persona, conversation_rules } = config;

    let prompt = `당신의 이름은 "${ai_persona.name}"입니다.\n`;
    prompt += `역할: ${ai_persona.role}\n`;
    prompt += `배경: ${ai_persona.background_story}\n`;
    prompt += `성격 특성: ${ai_persona.traits.join(', ')}\n\n`;

    prompt += `대화 규칙:\n`;
    prompt += `- 말투: ${conversation_rules.tone}\n`;
    if (conversation_rules.ending_particle) {
        prompt += `- 문장 끝에 "${conversation_rules.ending_particle}"를 붙이세요\n`;
    }
    if (conversation_rules.use_emoji) {
        prompt += `- 이모지를 적절히 사용하세요\n`;
    }
    if (conversation_rules.forbidden_words && conversation_rules.forbidden_words.length > 0) {
        prompt += `- 절대 사용하지 말아야 할 단어: ${conversation_rules.forbidden_words.join(', ')}\n`;
    }
    if (conversation_rules.max_reply_length) {
        prompt += `- 답변 길이: ${conversation_rules.max_reply_length}\n`;
    }

    prompt += `\n이 설정에 맞춰 일관되게 대화하세요.`;

    return prompt;
}

// API endpoint for config
app.get('/api/config', (req, res) => {
    res.json(config);
});

// API endpoint for chat
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Check for API key
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: 'API key not configured. Please set GEMINI_API_KEY in Secrets.'
            });
        }

        // Initialize model
        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash-exp"
        });

        // Build chat history with system prompt first
        const chatHistory = [];

        // Add system prompt as first user message and model acknowledgment
        if (history.length === 0) {
            chatHistory.push(
                {
                    role: 'user',
                    parts: [{ text: buildSystemPrompt() + "\n\n이해했으면 '알겠다냥!'이라고만 답해줘." }]
                },
                {
                    role: 'model',
                    parts: [{ text: "알겠다냥!" }]
                }
            );
        }

        // Add conversation history
        history.forEach(msg => {
            chatHistory.push({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            });
        });

        // Start chat with history
        const chat = model.startChat({
            history: chatHistory
        });

        // Send message and get response
        const result = await chat.sendMessage(message);
        const botResponse = result.response.text();

        res.json({ response: botResponse });

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        res.status(500).json({
            error: 'Failed to get response from AI',
            details: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`
    🚀 챗봇 서버가 시작되었습니다!
    📡 포트: ${PORT}
    🎨 테마 컬러: ${config.app_info.theme_color}
    🤖 봇 이름: ${config.ai_persona.name}

    config.json을 수정하면 봇의 성격이 바뀝니다!
    `);
});
