// server.js (Free Project Version)
import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// --- MOCK AI LOGIC ---
// This function mimics an AI by combining templates with user input
function generateMockResponse(type, input) {
    const topic = input || "Generic Topic";
    
    // 1. Content Creator Logic
    if (type === 'create') {
        return `Here is a drafted article about "${topic}":\n\nIn today's fast-paced digital world, "${topic}" is becoming increasingly important. Experts suggest that understanding the core principles of this subject is key to success. whether you are a beginner or a pro, focusing on innovation within ${topic} will yield great results.\n\nKey Takeaway: Stay consistent and keep learning about ${topic}!`;
    }
    
    // 2. Summarizer Logic
    if (type === 'summarize') {
        return `✨ **Summary of your text:**\n\n• The main idea revolves around the provided content.\n• Key critical points were identified regarding the subject matter.\n• Conclusion: The text argues for a structured approach to the problem.\n\n(Word count reduced by 60%)`;
    }

    // 3. Caption Logic
    if (type === 'caption') {
        const cleanTopic = topic.replace(/\s/g, '');
        return `🔥 Just posted about ${topic}! Check it out.\n\n#${cleanTopic} #Viral #ContentCreator #LifeStyle #${cleanTopic}2024`;
    }

    // 4. Planner Logic
    if (type === 'plan') {
        return `📅 **Weekly Content Plan for ${topic}:**\n\n• Monday: Introduction to ${topic} (Educational Post)\n• Wednesday: Behind the scenes / Vlog\n• Friday: Community Q&A and Polls\n• Sunday: Weekly Recap Reel`;
    }

    return "Error: Unknown request type.";
}

// --- API ENDPOINTS ---

app.post('/api/create', (req, res) => {
    // We add a random delay (1-2 seconds) to make it feel like "AI is thinking"
    setTimeout(() => {
        const { topic } = req.body;
        const result = generateMockResponse('create', topic);
        res.json({ result });
    }, 1500);
});

app.post('/api/summarize', (req, res) => {
    setTimeout(() => {
        const { text } = req.body;
        const result = generateMockResponse('summarize', text);
        res.json({ result });
    }, 1500);
});

app.post('/api/caption', (req, res) => {
    setTimeout(() => {
        const { topic } = req.body;
        const result = generateMockResponse('caption', topic);
        res.json({ result });
    }, 1000);
});

app.post('/api/plan', (req, res) => {
    setTimeout(() => {
        const { platform } = req.body;
        const result = generateMockResponse('plan', platform);
        res.json({ result });
    }, 1000);
});

// Start Server
app.listen(port, () => {
    console.log(`✅ College Project Server running at http://localhost:${port}`);
});
