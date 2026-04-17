const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config(); // load .env

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Prompt Tool server is running.');
});

app.post('/api', async (req, res) => {
    const { prompt, history } = req.body;

    const messages = (history && history.length > 0)
        ? history
        : [{ role: 'user', content: prompt }];

    try {
        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'meta-llama/llama-3-8b-instruct',
                messages: messages
            },
            {
                headers: {
                        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`, // 🔐 from .env
                    'Content-Type': 'application/json'
                }
            }
        );
        console.log('SUCCESS');
        res.json(response.data);
    } catch (error) {
        console.error('FULL ERROR:', error.response?.data || error.message);
        res.json({ error: error.response?.data || error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
