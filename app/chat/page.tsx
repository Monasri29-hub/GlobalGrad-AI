'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Send, Sparkles, MessageCircle, Lightbulb } from 'lucide-react';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Hello! I'm your AI Admissions Concierge. I'm here to help you find the perfect scholarship and guide you through the application process. How can I assist you today?",
            timestamp: new Date('2024-01-01') // Fixed date to prevent hydration issues
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const suggestedPrompts = [
        "Find me scholarships for Computer Science in Germany",
        "What documents do I need for Fulbright?",
        "Show me scholarships with high stipends",
        "Help me check my eligibility for Chevening"
    ];

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Call the OpenAI API
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    messages: [...messages, userMessage].map(m => ({
                        role: m.role,
                        content: m.content,
                    })),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to get response');
            }

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.message,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error: any) {
            console.error('Chat error:', error);

            // Show error message to user
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `⚠️ ${error.message || 'Sorry, I encountered an error. Please make sure your OpenAI API key is configured in the .env file.'}`,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePromptClick = (prompt: string) => {
        setInput(prompt);
    };

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                            <Sparkles className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-display font-bold mb-1">AI Admissions Concierge</h1>
                            <p className="text-indigo-100">Your personal scholarship assistant</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Chat Container */}
                <div className="bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 h-[600px] flex flex-col overflow-hidden">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-5 py-3 ${message.role === 'user'
                                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                                        : 'bg-slate-700 text-slate-100 border border-slate-600'
                                        }`}
                                >
                                    {message.role === 'assistant' && (
                                        <div className="flex items-center gap-2 mb-2">
                                            <MessageCircle className="w-4 h-4 text-indigo-400" />
                                            <span className="text-xs font-semibold text-indigo-400">AI Concierge</span>
                                        </div>
                                    )}
                                    <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-700 border border-slate-600 rounded-2xl px-5 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Suggested Prompts */}
                    {messages.length === 1 && (
                        <div className="px-6 pb-4 border-t border-slate-700 pt-4">
                            <div className="flex items-center gap-2 mb-3">
                                <Lightbulb className="w-4 h-4 text-indigo-400" />
                                <span className="text-sm font-medium text-slate-300">Suggested questions:</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {suggestedPrompts.map((prompt, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handlePromptClick(prompt)}
                                        className="text-left px-4 py-3 bg-slate-700 hover:bg-slate-600 border border-slate-600 hover:border-indigo-500 rounded-lg text-sm text-slate-300 transition-all"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Input */}
                    <div className="p-6 border-t border-slate-700 bg-slate-900">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask me anything about scholarships..."
                                className="flex-1 px-4 py-3 bg-slate-800 border border-slate-600 text-white placeholder-slate-400 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-md focus:shadow-lg transition-smooth outline-none"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isLoading}
                                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
                            >
                                <Send className="w-4 h-4" />
                                Send
                            </button>
                        </div>
                        <p className="text-xs text-slate-500 mt-3 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Note: This is a demo interface. In production, this would connect to OpenAI's API for intelligent responses.
                        </p>
                    </div>
                </div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-3 gap-4 mt-8">
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center hover:border-indigo-500 transition-all">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <MessageCircle className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-semibold text-white mb-2">Conversational Search</h3>
                        <p className="text-sm text-slate-400">Ask in natural language</p>
                    </div>
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center hover:border-indigo-500 transition-all">
                        <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-semibold text-white mb-2">Smart Recommendations</h3>
                        <p className="text-sm text-slate-400">Personalized matches</p>
                    </div>
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center hover:border-indigo-500 transition-all">
                        <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <Lightbulb className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-semibold text-white mb-2">Application Guidance</h3>
                        <p className="text-sm text-slate-400">Step-by-step help</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
