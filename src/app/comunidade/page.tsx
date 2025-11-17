'use client';

import { useState } from 'react';
import Navbar from '@/components/custom/navbar';
import { Users, MessageSquare, Heart, Send, TrendingUp } from 'lucide-react';

interface Post {
  id: string;
  author: string;
  avatar: string;
  content: string;
  likes: number;
  comments: number;
  timestamp: Date;
  group?: string;
}

const groups = [
  { id: 'recem-nascidos', name: 'Mães de Recém-Nascidos', members: 1234, color: 'from-pink-400 to-rose-400' },
  { id: 'amamentacao', name: 'Amamentação', members: 892, color: 'from-blue-400 to-cyan-400' },
  { id: 'sono', name: 'Sono do Bebê', members: 756, color: 'from-purple-400 to-indigo-400' },
  { id: 'primeira-viagem', name: 'Primeira Viagem', members: 2103, color: 'from-green-400 to-emerald-400' },
];

const samplePosts: Post[] = [
  {
    id: '1',
    author: 'Ana Paula',
    avatar: '👩',
    content: 'Meu bebê finalmente dormiu a noite toda! 🎉 Depois de 3 meses, conseguimos estabelecer uma rotina. Não desistam, mamães!',
    likes: 45,
    comments: 12,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    group: 'sono',
  },
  {
    id: '2',
    author: 'Mariana Silva',
    avatar: '👩‍🦰',
    content: 'Alguém mais está tendo dificuldade com a amamentação? Meu bebê não pega direito e estou me sentindo frustrada 😢',
    likes: 23,
    comments: 18,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    group: 'amamentacao',
  },
  {
    id: '3',
    author: 'Juliana Costa',
    avatar: '👱‍♀️',
    content: 'Dica: o banho morno antes de dormir ajudou muito com as cólicas do meu bebê! 💙',
    likes: 67,
    comments: 8,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    group: 'recem-nascidos',
  },
];

export default function ComunidadePage() {
  const [posts, setPosts] = useState<Post[]>(samplePosts);
  const [newPost, setNewPost] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);

  const handlePost = () => {
    if (!newPost.trim()) return;

    const post: Post = {
      id: Date.now().toString(),
      author: 'Você',
      avatar: '😊',
      content: newPost,
      likes: 0,
      comments: 0,
      timestamp: new Date(),
      group: selectedGroup || undefined,
    };

    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const getTimeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Agora há pouco';
    if (hours === 1) return 'Há 1 hora';
    if (hours < 24) return `Há ${hours} horas`;
    return `Há ${Math.floor(hours / 24)} dias`;
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-32 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-pink-100 px-4 py-2 rounded-full mb-4">
              <Users className="w-4 h-4 text-pink-600" />
              <span className="text-sm font-medium text-pink-600">Comunidade</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Você não está sozinha
            </h1>
            <p className="text-lg text-gray-600">
              Conecte-se com outras mães, compartilhe experiências e receba apoio
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-6">
              {/* New Post */}
              <div className="bg-white rounded-3xl shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Compartilhe com a comunidade</h2>
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="Como você está se sentindo hoje? Compartilhe sua experiência..."
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-pink-300 mb-4"
                />
                <div className="flex items-center justify-between">
                  <select
                    value={selectedGroup || ''}
                    onChange={(e) => setSelectedGroup(e.target.value || null)}
                    className="px-4 py-2 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
                  >
                    <option value="">Geral</option>
                    {groups.map(group => (
                      <option key={group.id} value={group.id}>{group.name}</option>
                    ))}
                  </select>
                  <button
                    onClick={handlePost}
                    disabled={!newPost.trim()}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    <span>Publicar</span>
                  </button>
                </div>
              </div>

              {/* Posts Feed */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-2xl">
                        {post.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-gray-800">{post.author}</h3>
                            <p className="text-xs text-gray-500">{getTimeAgo(post.timestamp)}</p>
                          </div>
                          {post.group && (
                            <span className="text-xs font-semibold px-3 py-1 bg-pink-100 text-pink-600 rounded-full">
                              {groups.find(g => g.id === post.group)?.name}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-700 mb-4">{post.content}</p>
                        <div className="flex items-center space-x-6">
                          <button
                            onClick={() => handleLike(post.id)}
                            className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 transition-colors"
                          >
                            <Heart className="w-5 h-5" />
                            <span className="text-sm font-semibold">{post.likes}</span>
                          </button>
                          <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                            <MessageSquare className="w-5 h-5" />
                            <span className="text-sm font-semibold">{post.comments}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Groups */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-pink-600" />
                  Grupos Populares
                </h2>
                <div className="space-y-3">
                  {groups.map((group) => (
                    <div
                      key={group.id}
                      className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl hover:shadow-md transition-all cursor-pointer"
                    >
                      <h3 className="font-bold text-gray-800 text-sm mb-1">{group.name}</h3>
                      <p className="text-xs text-gray-600">{group.members.toLocaleString()} membros</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending Topics */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-pink-600" />
                  Tópicos em Alta
                </h2>
                <div className="space-y-2">
                  {['#AmamentaçãoNoturna', '#SonoDoRecémNascido', '#CólicasDosBebês', '#PrimeiroMês'].map((topic) => (
                    <button
                      key={topic}
                      className="block w-full text-left px-4 py-2 bg-gray-50 hover:bg-pink-50 rounded-xl text-sm font-semibold text-gray-700 hover:text-pink-600 transition-all"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Community Guidelines */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                <h3 className="font-bold text-gray-800 mb-3">💜 Diretrizes da Comunidade</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500">✓</span>
                    <span>Seja gentil e empática</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500">✓</span>
                    <span>Respeite opiniões diferentes</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500">✓</span>
                    <span>Compartilhe experiências positivas</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-red-500">✗</span>
                    <span>Sem julgamentos ou críticas</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
