'use client';

import { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/custom/navbar';
import { MessageCircle, Send, Loader2, Heart } from 'lucide-react';
import { CHAT_WELCOME_MESSAGES, CHAT_EMPATHY_PHRASES } from '@/lib/constants';
import type { ChatMessage } from '@/lib/types';

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: CHAT_WELCOME_MESSAGES[0],
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulação de resposta da IA (em produção, chamaria API OpenAI)
    setTimeout(() => {
      const empathyPhrase = CHAT_EMPATHY_PHRASES[Math.floor(Math.random() * CHAT_EMPATHY_PHRASES.length)];
      
      const responses = [
        `${empathyPhrase}\n\nVou te ajudar com isso. Primeiro, é importante manter a calma. Cada bebê é único e tem seu próprio ritmo.`,
        `Entendo sua preocupação, mamãe. ${empathyPhrase}\n\nVamos pensar juntas em algumas soluções práticas para essa situação.`,
        `${empathyPhrase}\n\nIsso que você está sentindo é completamente normal. Vou te dar algumas dicas que podem ajudar.`,
      ];

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    'Meu bebê não para de chorar',
    'Como saber se está mamando bem?',
    'Dicas para cólicas',
    'Rotina de sono',
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full mb-4">
              <MessageCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">Chat com IA</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Converse com nossa assistente
            </h1>
            <p className="text-lg text-gray-600">
              Suporte empático e orientações práticas 24/7
            </p>
          </div>

          {/* Chat Container */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-purple-50/30 to-white">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-6 py-4 shadow-md ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                        : 'bg-white text-gray-800 border-2 border-purple-100'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                    <span className={`text-xs mt-2 block ${
                      message.role === 'user' ? 'text-purple-100' : 'text-gray-400'
                    }`}>
                      {message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl px-6 py-4 shadow-md border-2 border-purple-100">
                    <Loader2 className="w-5 h-5 text-purple-600 animate-spin" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length <= 2 && (
              <div className="px-6 py-4 bg-purple-50 border-t border-purple-100">
                <p className="text-sm font-semibold text-gray-700 mb-3">Perguntas rápidas:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => setInput(question)}
                      className="px-4 py-2 bg-white text-gray-700 rounded-xl text-sm hover:bg-purple-100 transition-all shadow-sm"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-6 bg-white border-t border-purple-100">
              <div className="flex items-end space-x-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Digite sua dúvida ou preocupação..."
                  rows={2}
                  className="flex-1 px-4 py-3 bg-gray-50 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-300 transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-3 text-center">
                <Heart className="w-3 h-3 inline text-pink-500" /> Estamos aqui para te apoiar, mamãe
              </p>
            </div>
          </div>

          {/* Info Card */}
          <div className="mt-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-100">
            <h3 className="font-bold text-gray-800 mb-2">💜 Sobre nossa assistente</h3>
            <p className="text-sm text-gray-700">
              Nossa IA foi treinada com conhecimento de especialistas em pediatria e maternidade. 
              Ela oferece suporte empático e orientações práticas, mas lembre-se: em caso de emergência 
              ou dúvidas médicas sérias, sempre consulte seu pediatra.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
