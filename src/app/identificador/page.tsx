'use client';

import { useState, useRef } from 'react';
import Navbar from '@/components/custom/navbar';
import { Mic, StopCircle, Loader2, AlertCircle, Crown } from 'lucide-react';
import { CRY_TYPES } from '@/lib/constants';
import type { CryType } from '@/lib/types';

export default function IdentificadorPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<CryType | null>(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Erro ao acessar microfone:', error);
      alert('Não foi possível acessar o microfone. Verifique as permissões.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      analyzeAudio();
    }
  };

  const analyzeAudio = () => {
    setIsAnalyzing(true);
    
    // Simulação de análise de IA (em produção, enviaria para API)
    setTimeout(() => {
      // Para demonstração, mostra modal premium
      // Em produção, verificaria se usuário é premium
      setIsAnalyzing(false);
      setShowPremiumModal(true);
      
      // Simulação de resultado (descomente para testar sem premium)
      // const types: CryType[] = ['fome', 'sono', 'desconforto', 'colica', 'fralda', 'aconchego'];
      // const randomType = types[Math.floor(Math.random() * types.length)];
      // setResult(randomType);
    }, 2000);
  };

  const cryInfo = result ? CRY_TYPES[result] : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
              <Mic className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-600">Identificador de Choro</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Entenda o que seu bebê precisa
            </h1>
            <p className="text-lg text-gray-600">
              Nossa IA analisa o choro e indica possíveis causas com dicas práticas
            </p>
          </div>

          {/* Recording Interface */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
            <div className="flex flex-col items-center space-y-6">
              {/* Recording Button */}
              <div className="relative">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={isAnalyzing}
                  className={`w-32 h-32 rounded-full flex items-center justify-center transition-all shadow-2xl ${
                    isRecording
                      ? 'bg-gradient-to-br from-red-400 to-pink-500 animate-pulse'
                      : isAnalyzing
                      ? 'bg-gradient-to-br from-purple-300 to-pink-300'
                      : 'bg-gradient-to-br from-purple-500 to-pink-500 hover:scale-110'
                  }`}
                >
                  {isAnalyzing ? (
                    <Loader2 className="w-12 h-12 text-white animate-spin" />
                  ) : isRecording ? (
                    <StopCircle className="w-12 h-12 text-white" />
                  ) : (
                    <Mic className="w-12 h-12 text-white" />
                  )}
                </button>
                {isRecording && (
                  <div className="absolute -inset-4 border-4 border-red-400 rounded-full animate-ping opacity-75" />
                )}
              </div>

              {/* Status Text */}
              <div className="text-center">
                {isRecording ? (
                  <p className="text-lg font-semibold text-red-500">Gravando... Toque para parar</p>
                ) : isAnalyzing ? (
                  <p className="text-lg font-semibold text-purple-600">Analisando o choro...</p>
                ) : (
                  <p className="text-lg font-semibold text-gray-700">Toque para gravar o choro</p>
                )}
                <p className="text-sm text-gray-500 mt-2">
                  {isRecording ? 'Mantenha o celular próximo ao bebê' : 'Grave por pelo menos 5 segundos'}
                </p>
              </div>
            </div>
          </div>

          {/* Result Display */}
          {result && cryInfo && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-lg border-2 border-purple-200">
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-5xl">{cryInfo.icon}</span>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{cryInfo.name}</h2>
                  <p className="text-gray-600">{cryInfo.description}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 text-purple-600" />
                  O que fazer:
                </h3>
                <ul className="space-y-3">
                  {cryInfo.tips.map((tip, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 p-4 bg-purple-100 rounded-xl">
                <p className="text-sm text-purple-800 text-center">
                  💜 <strong>Lembre-se:</strong> Cada bebê é único. Se as dicas não funcionarem, consulte seu pediatra.
                </p>
              </div>
            </div>
          )}

          {/* Premium Modal */}
          {showPremiumModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Crown className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    Recurso Premium
                  </h2>
                  <p className="text-gray-600">
                    O identificador de choro com IA está disponível apenas para assinantes Premium
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-6">
                  <h3 className="font-bold text-gray-800 mb-3">Com o Premium você tem:</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-center space-x-2">
                      <span className="text-green-500">✓</span>
                      <span>Identificador de choro ilimitado</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="text-green-500">✓</span>
                      <span>Chat inteligente com IA avançada</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="text-green-500">✓</span>
                      <span>Vídeos exclusivos</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="text-green-500">✓</span>
                      <span>Relatórios personalizados</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col space-y-3">
                  <button
                    onClick={() => window.location.href = '/premium'}
                    className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  >
                    Ver Planos Premium
                  </button>
                  <button
                    onClick={() => setShowPremiumModal(false)}
                    className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                  >
                    Voltar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* How it Works */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Como funciona?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-purple-600">1</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Grave o choro</h3>
                <p className="text-sm text-gray-600">
                  Mantenha o celular próximo ao bebê por alguns segundos
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-purple-600">2</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">IA analisa</h3>
                <p className="text-sm text-gray-600">
                  Nossa inteligência artificial identifica padrões no áudio
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Receba dicas</h3>
                <p className="text-sm text-gray-600">
                  Veja a causa provável e o que fazer para acalmar
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
