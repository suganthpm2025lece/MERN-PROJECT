
import { useState } from 'react';
import axios from 'axios';
import './AIChat.css';

const AIChat = () => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [model, setModel] = useState('openrouter');

    const API = 'http://localhost:3000';

    const getAnswer = async (e) => {
        e.preventDefault();

        if (!question.trim()) {
            setAnswer('Please enter a question.');
            return;
        }

        setAnswer('Loading...');

        try {
            const response = await axios.post(
                `${API}/ai/${model}`,
                { question }
            );

            setAnswer(
                response.data.message ||
                response.data.answer ||
                'Response received successfully.'
            );
        } catch (err) {
            console.log(err);

            setAnswer(
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Something went wrong.'
            );
        }

        setQuestion('');
    };

    return (
        <main className="ai-chat">
            <form onSubmit={getAnswer}>
                <h1>AI Chat</h1>

                <div className="ai-chat-controls">
                    <textarea
                        placeholder="Enter your question..."
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        rows={2}
                    />

                    <select
                        aria-label="AI provider"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                    >
                        <option value="openrouter">OpenRouter</option>
                        <option value="gemini">Gemini</option>
                    </select>

                    <button className="ai-chat-submit" type="submit">
                        Send
                    </button>
                </div>
            </form>

            <section className="ai-chat-response">
                <p>Response:</p>
                {answer && <p>{answer}</p>}
            </section>
        </main>
    );
};

export default AIChat;
