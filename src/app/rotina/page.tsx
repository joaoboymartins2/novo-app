'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import { Calendar, Plus, Milk, Baby, Moon, Bath, Smile, Meh, Frown, Angry } from 'lucide-react';
import type { BabyRoutine, RoutineType } from '@/lib/types';

const routineTypes = [
  { id: 'mamada', label: 'Mamada', icon: Milk, color: 'from-blue-400 to-cyan-400' },
  { id: 'troca', label: 'Troca', icon: Baby, color: 'from-green-400 to-emerald-400' },
  { id: 'sono', label: 'Sono', icon: Moon, color: 'from-purple-400 to-indigo-400' },
  { id: 'banho', label: 'Banho', icon: Bath, color: 'from-pink-400 to-rose-400' },
];

const moods = [
  { id: 'feliz', label: 'Feliz', icon: Smile, color: 'text-green-500' },
  { id: 'calmo', label: 'Calmo', icon: Meh, color: 'text-blue-500' },
  { id: 'irritado', label: 'Irritado', icon: Frown, color: 'text-orange-500' },
  { id: 'chorando', label: 'Chorando', icon: Angry, color: 'text-red-500' },
];

export default function RotinaPage() {
  const [routines, setRoutines] = useState<BabyRoutine[]>([
    {
      id: '1',
      date: new Date(),
      type: 'mamada',
      time: '08:00',
      mood: 'feliz',
      notes: 'Mamou bem',
    },
    {
      id: '2',
      date: new Date(),
      type: 'troca',
      time: '09:30',
      mood: 'calmo',
    },
  ]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newRoutine, setNewRoutine] = useState<Partial<BabyRoutine>>({
    type: 'mamada',
    time: new Date().toTimeString().slice(0, 5),
    date: new Date(),
  });

  const handleAddRoutine = () => {
    const routine: BabyRoutine = {
      id: Date.now().toString(),
      date: newRoutine.date || new Date(),
      type: newRoutine.type as RoutineType,
      time: newRoutine.time || '',
      notes: newRoutine.notes,
      mood: newRoutine.mood as any,
    };
    setRoutines([routine, ...routines]);
    setShowAddModal(false);
    setNewRoutine({
      type: 'mamada',
      time: new Date().toTimeString().slice(0, 5),
      date: new Date(),
    });
  };

  const todayRoutines = routines.filter(r => 
    r.date.toDateString() === new Date().toDateString()
  );

  const getRoutineIcon = (type: RoutineType) => {
    const routine = routineTypes.find(r => r.id === type);
    return routine ? routine.icon : Milk;
  };

  const getRoutineColor = (type: RoutineType) => {
    const routine = routineTypes.find(r => r.id === type);
    return routine ? routine.color : 'from-gray-400 to-gray-500';
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-indigo-100 px-4 py-2 rounded-full mb-4">
              <Calendar className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-600">Rotina Inteligente</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Organize o dia do bebê
            </h1>
            <p className="text-lg text-gray-600">
              Registre mamadas, trocas, sono e receba lembretes personalizados
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {routineTypes.map((type) => {
              const Icon = type.icon;
              const count = todayRoutines.filter(r => r.type === type.id).length;
              return (
                <div key={type.id} className="bg-white rounded-2xl p-4 shadow-lg text-center">
                  <div className={`w-12 h-12 bg-gradient-to-br ${type.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{count}</p>
                  <p className="text-sm text-gray-600">{type.label}</p>
                </div>
              );
            })}
          </div>

          {/* Add Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full mb-6 flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 font-semibold"
          >
            <Plus className="w-5 h-5" />
            <span>Adicionar Registro</span>
          </button>

          {/* Today's Timeline */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Hoje</h2>
            
            {todayRoutines.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Nenhum registro hoje</p>
                <p className="text-sm text-gray-400 mt-2">Adicione o primeiro registro acima</p>
              </div>
            ) : (
              <div className="space-y-4">
                {todayRoutines.map((routine) => {
                  const Icon = getRoutineIcon(routine.type);
                  const color = getRoutineColor(routine.type);
                  const MoodIcon = moods.find(m => m.id === routine.mood)?.icon;
                  const moodColor = moods.find(m => m.id === routine.mood)?.color;

                  return (
                    <div key={routine.id} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl">
                      <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-bold text-gray-800 capitalize">{routine.type}</h3>
                          <span className="text-sm font-semibold text-purple-600">{routine.time}</span>
                        </div>
                        {routine.notes && (
                          <p className="text-sm text-gray-600 mb-2">{routine.notes}</p>
                        )}
                        {routine.mood && MoodIcon && (
                          <div className="flex items-center space-x-2">
                            <MoodIcon className={`w-4 h-4 ${moodColor}`} />
                            <span className="text-xs text-gray-500 capitalize">{routine.mood}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Weekly Summary */}
          <div className="mt-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
            <h3 className="font-bold text-gray-800 mb-3">📊 Resumo Semanal</h3>
            <p className="text-sm text-gray-700 mb-4">
              Acompanhe padrões e tendências na rotina do seu bebê. Relatórios detalhados disponíveis no plano Premium.
            </p>
            <button
              onClick={() => window.location.href = '/premium'}
              className="px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Desbloquear Relatórios
            </button>
          </div>
        </div>
      </main>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Novo Registro</h2>

            <div className="space-y-4">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo</label>
                <div className="grid grid-cols-2 gap-2">
                  {routineTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setNewRoutine({ ...newRoutine, type: type.id as RoutineType })}
                        className={`flex items-center space-x-2 p-3 rounded-xl transition-all ${
                          newRoutine.type === type.id
                            ? `bg-gradient-to-br ${type.color} text-white shadow-lg`
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{type.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Horário</label>
                <input
                  type="time"
                  value={newRoutine.time}
                  onChange={(e) => setNewRoutine({ ...newRoutine, time: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
              </div>

              {/* Mood */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Humor (opcional)</label>
                <div className="grid grid-cols-4 gap-2">
                  {moods.map((mood) => {
                    const Icon = mood.icon;
                    return (
                      <button
                        key={mood.id}
                        onClick={() => setNewRoutine({ ...newRoutine, mood: mood.id as any })}
                        className={`flex flex-col items-center p-2 rounded-xl transition-all ${
                          newRoutine.mood === mood.id
                            ? 'bg-purple-100 border-2 border-purple-400'
                            : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <Icon className={`w-6 h-6 ${mood.color}`} />
                        <span className="text-xs mt-1">{mood.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Observações (opcional)</label>
                <textarea
                  value={newRoutine.notes || ''}
                  onChange={(e) => setNewRoutine({ ...newRoutine, notes: e.target.value })}
                  placeholder="Ex: Mamou bem, dormiu rápido..."
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddRoutine}
                className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
