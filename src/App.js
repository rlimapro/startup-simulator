import React, { useState, useMemo } from 'react';
import { Trophy, TrendingUp, Users, DollarSign, Star, Award } from 'lucide-react';

const StartupSimulator = () => {
  const [teams] = useState([
    { id: 1, name: 'Livo', color: 'bg-blue-500' },
    { id: 2, name: 'Atlas', color: 'bg-green-500' },
    { id: 3, name: 'Roomiê', color: 'bg-purple-500' },
    { id: 4, name: 'Plano Z', color: 'bg-orange-500' },
    { id: 5, name: 'PM404', color: 'bg-pink-500' },
    { id: 6, name: 'Inovadores', color: 'bg-indigo-500' },
    { id: 7, name: 'Alunos sem equipe', color: 'bg-red-500' }
  ]);

  const [trimester1Choices, setTrimester1Choices] = useState({});
  const [trimester2Choices, setTrimester2Choices] = useState({});
  const [trimester3Choices, setTrimester3Choices] = useState({});
  const [swotScores, setSwotScores] = useState({});
  const [activeTab, setActiveTab] = useState('dashboard');

  // Configuração dos eventos e pontuações
  const events = {
    trimester1: {
      title: "T1 - Boom de Investimentos",
      description: "O mercado de tecnologia educacional está aquecido. Investidores estão injetando capital em startups do setor, mas a concorrência também cresceu 40%!",
      options: {
        A: { label: "Buscar investimento agressivo", points: 15, orçamento: 60, reputation: -10, market: 0, team: 0 },
        B: { label: "Crescimento orgânico", points: 30, orçamento: -30, reputation: 5, market: 20, team: 0 },
        C: { label: "Investir em tecnologia defensiva", points: 20, orçamento: -40, reputation: 30, market: 0, team: 0 },
        D: { label: "Formar parceria estratégica", points: 25, orçamento: -20, reputation: 15, market: 10, team: 0 },
        E: { label: "Não fazer nada", points: -40, orçamento: 0, reputation: -15, market: -10, team: 0 }
      }
    },
    trimester2: {
      title: "T2 - Crise de Talentos",
      description: "Grandes empresas de tecnologia estão recrutando profissionais com salários 50% maiores. Sua equipe está desmotivada e a produtividade caiu 20%.",
      options: {
        A: { label: "Aumentar salários da equipe", points: 10, orçamento: -50, reputation: 10, market: 0, team: 0 },
        B: { label: "Oferecer equity e flexibilidade", points: 30, orçamento: -20, reputation: 15, market: 0, team: 0 },
        C: { label: "Recrutar estagiários", points: 15, orçamento: -10, reputation: 0, market: 0, team: -20 },
        D: { label: "Automatizar processos", points: 20, orçamento: -40, reputation: 0, market: 0, team: 10 },
        E: { label: "Ignorar o problema", points: -40, orçamento: 0, reputation: -20, market: 0, team: -30 }
      }
    },
    trimester3: {
      title: "T3 - Disrupção do Mercado",
      description: "Um concorrente lançou uma tecnologia inovadora baseada em IA. Clientes estão exigindo modernização imediata da plataforma!",
      options: {
        A: { label: "Pivô completo do produto", points: 25, orçamento: -60, reputation: 20, market: 25, team: -15 },
        B: { label: "Melhorias incrementais rápidas", points: 30, orçamento: -35, reputation: 10, market: 15, team: 0 },
        C: { label: "Focar em nicho específico", points: 20, orçamento: -25, reputation: 15, market: -5, team: 0 },
        D: { label: "Campanha de marketing agressiva", points: 10, orçamento: -45, reputation: -5, market: 20, team: 0 },
        E: { label: "Manter curso atual", points: -30, orçamento: 0, reputation: -25, market: -20, team: 0 }
      }
    }
  };

  // Cálculo de recursos e pontuação
  const calculateTeamStats = (teamId) => {
    const t1Choice = trimester1Choices[teamId];
    const t2Choice = trimester2Choices[teamId];
    const t3Choice = trimester3Choices[teamId];

    let totalPoints = 0;
    let orçamento = 100;
    let reputation = 50;
    let marketShare = 20;
    let teamCapacity = 50;

    if (t1Choice) {
      const option = events.trimester1.options[t1Choice];
      totalPoints += option.points;
      orçamento += option.orçamento;
      reputation += option.reputation;
      marketShare += option.market;
      teamCapacity += option.team;
    }

    if (t2Choice) {
      const option = events.trimester2.options[t2Choice];
      totalPoints += option.points;
      orçamento += option.orçamento;
      reputation += option.reputation;
      marketShare += option.market;
      teamCapacity += option.team;
    }

    if (t3Choice) {
      const option = events.trimester3.options[t3Choice];
      totalPoints += option.points;
      orçamento += option.orçamento;
      reputation += option.reputation;
      marketShare += option.market;
      teamCapacity += option.team;
    }

    // Bônus de recursos finais
    const orçamentoBonus = Math.max(0, Math.floor((orçamento - 100) / 10) * 5);
    const marketBonus = Math.max(0, Math.floor((marketShare - 20) / 10) * 10);
    const reputationBonus = Math.max(0, Math.floor((reputation - 50) / 10) * 8);
    const teamBonus = Math.max(0, Math.floor((teamCapacity - 50) / 10) * 5);

    const resourceBonus = orçamentoBonus + marketBonus + reputationBonus + teamBonus;

    // Bônus de SWOT
    const swotBonus = swotScores[teamId] || 0;

    // Multiplicador de sobrevivente
    const survivorMultiplier = orçamento >= 0 && reputation >= 0 && teamCapacity >= 0 && marketShare >= 0 ? 1.1 : 1.0;

    const finalScore = Math.round((totalPoints + resourceBonus + swotBonus) * survivorMultiplier);

    return {
      totalPoints,
      orçamento: Math.round(orçamento),
      reputation: Math.round(reputation),
      marketShare: Math.round(marketShare),
      teamCapacity: Math.round(teamCapacity),
      resourceBonus,
      swotBonus,
      survivorMultiplier,
      finalScore
    };
  };

  const rankings = useMemo(() => {
    return teams
      .map(team => ({
        ...team,
        stats: calculateTeamStats(team.id)
      }))
      .sort((a, b) => b.stats.finalScore - a.stats.finalScore);
  }, [teams, trimester1Choices, trimester2Choices, trimester3Choices, swotScores]);

  const handleChoiceChange = (trimester, teamId, choice) => {
    if (trimester === 1) {
      setTrimester1Choices(prev => ({ ...prev, [teamId]: choice }));
    } else if (trimester === 2) {
      setTrimester2Choices(prev => ({ ...prev, [teamId]: choice }));
    } else if (trimester === 3) {
      setTrimester3Choices(prev => ({ ...prev, [teamId]: choice }));
    }
  };

  const handleSwotScoreChange = (teamId, score) => {
    setSwotScores(prev => ({ ...prev, [teamId]: parseInt(score) || 0 }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-start mb-8">
          <div></div> {/* espaço vazio para alinhar */}
          <div className="text-right">
            <p className="text-sm text-purple-300 italic">made by <a href="http://github.com/rlimapro" target="_blank">Rian Lima</a></p>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <Trophy className="text-yellow-400" size={48} />
            Simulador de Startup
          </h1>
          <p className="text-purple-200 text-lg">Gestão de Incertezas - Domínio PMBoK - Método SWOT</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['dashboard', 'trimester1', 'trimester2', 'trimester3', 'swot'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-white text-purple-900 shadow-lg'
                  : 'bg-purple-800/50 text-white hover:bg-purple-700/50'
              }`}
            >
              {tab === 'dashboard' && '📊 Dashboard'}
              {tab === 'trimester1' && '🚀 Trimestre 1'}
              {tab === 'trimester2' && '👥 Trimestre 2'}
              {tab === 'trimester3' && '💡 Trimestre 3'}
              {tab === 'swot' && '⭐ Avaliação SWOT'}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Ranking */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Trophy className="text-yellow-400" />
                Ranking 
              </h2>
              <div className="space-y-3">
                {rankings.map((team, index) => (
                  <div
                    key={team.id}
                    className={`bg-white/5 backdrop-blur rounded-xl p-5 border-2 ${
                      index === 0 ? 'border-yellow-400' : index === 1 ? 'border-gray-400' : index === 2 ? 'border-orange-600' : 'border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`text-3xl font-bold ${
                          index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-300' : index === 2 ? 'text-orange-500' : 'text-white'
                        }`}>
                          #{index + 1}
                        </div>
                        <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{team.name}</h3>
                          <div className="flex gap-4 text-sm text-purple-200 mt-1">
                            <span>💰 {team.stats.orçamento}</span>
                            <span>📊 {team.stats.marketShare}%</span>
                            <span>⭐ {team.stats.reputation}</span>
                            <span>👥 {team.stats.teamCapacity}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-4xl font-bold text-white">
                          {team.stats.finalScore}
                        </div>
                        <div className="text-sm text-purple-200">pontos</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detalhes dos Grupos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rankings.map(team => (
                <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-3 h-3 rounded-full ${team.color}`}></div>
                    <h3 className="text-xl font-bold text-white">{team.name}</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-purple-200">
                      <span>Pontos Base:</span>
                      <span className="text-white font-semibold">{team.stats.totalPoints}</span>
                    </div>
                    <div className="flex justify-between text-purple-200">
                      <span>Bônus Recursos:</span>
                      <span className="text-green-400 font-semibold">+{team.stats.resourceBonus}</span>
                    </div>
                    <div className="flex justify-between text-purple-200">
                      <span>Bônus SWOT:</span>
                      <span className="text-blue-400 font-semibold">+{team.stats.swotBonus}</span>
                    </div>
                    <div className="flex justify-between text-purple-200">
                      <span>Multiplicador:</span>
                      <span className="text-yellow-400 font-semibold">x{team.stats.survivorMultiplier.toFixed(1)}</span>
                    </div>
                    <div className="border-t border-white/20 pt-2 mt-2 flex justify-between">
                      <span className="text-white font-bold">TOTAL:</span>
                      <span className="text-2xl text-white font-bold">{team.stats.finalScore}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trimestre 1 */}
        {activeTab === 'trimester1' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-2">{events.trimester1.title}</h2>
              <p className="text-blue-100 text-lg">{events.trimester1.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {teams.map(team => (
                <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                      <h3 className="text-xl font-bold text-white">{team.name}</h3>
                    </div>
                    <select
                      value={trimester1Choices[team.id] || ''}
                      onChange={(e) => handleChoiceChange(1, team.id, e.target.value)}
                      className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="">Selecione...</option>
                      {Object.entries(events.trimester1.options).map(([key, option]) => (
                        <option key={key} value={key} className="bg-slate-800">
                          {key} - {option.label} ({option.points > 0 ? '+' : ''}{option.points} pts)
                        </option>
                      ))}
                    </select>
                  </div>
                  {trimester1Choices[team.id] && (
                    <div className="bg-white/5 rounded-lg p-3 text-sm text-purple-200">
                      <div className="grid grid-cols-2 gap-2">
                        <span>💰 Orçamento: {events.trimester1.options[trimester1Choices[team.id]].orçamento > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].orçamento}</span>
                        <span>⭐ Reputação: {events.trimester1.options[trimester1Choices[team.id]].reputation > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].reputation}</span>
                        <span>📊 Mercado: {events.trimester1.options[trimester1Choices[team.id]].market > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].market}%</span>
                        <span>👥 Equipe: {events.trimester1.options[trimester1Choices[team.id]].team > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].team}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trimestre 2 */}
        {activeTab === 'trimester2' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-2">{events.trimester2.title}</h2>
              <p className="text-purple-100 text-lg">{events.trimester2.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {teams.map(team => (
                <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                      <h3 className="text-xl font-bold text-white">{team.name}</h3>
                    </div>
                    <select
                      value={trimester2Choices[team.id] || ''}
                      onChange={(e) => handleChoiceChange(2, team.id, e.target.value)}
                      className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="">Selecione...</option>
                      {Object.entries(events.trimester2.options).map(([key, option]) => (
                        <option key={key} value={key} className="bg-slate-800">
                          {key} - {option.label} ({option.points > 0 ? '+' : ''}{option.points} pts)
                        </option>
                      ))}
                    </select>
                  </div>
                  {trimester2Choices[team.id] && (
                    <div className="bg-white/5 rounded-lg p-3 text-sm text-purple-200">
                      <div className="grid grid-cols-2 gap-2">
                        <span>💰 Orçamento: {events.trimester2.options[trimester2Choices[team.id]].orçamento > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].orçamento}</span>
                        <span>⭐ Reputação: {events.trimester2.options[trimester2Choices[team.id]].reputation > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].reputation}</span>
                        <span>📊 Mercado: {events.trimester2.options[trimester2Choices[team.id]].market > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].market}%</span>
                        <span>👥 Equipe: {events.trimester2.options[trimester2Choices[team.id]].team > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].team}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trimestre 3 */}
        {activeTab === 'trimester3' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-2">{events.trimester3.title}</h2>
              <p className="text-orange-100 text-lg">{events.trimester3.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {teams.map(team => (
                <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                      <h3 className="text-xl font-bold text-white">{team.name}</h3>
                    </div>
                    <select
                      value={trimester3Choices[team.id] || ''}
                      onChange={(e) => handleChoiceChange(3, team.id, e.target.value)}
                      className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="">Selecione...</option>
                      {Object.entries(events.trimester3.options).map(([key, option]) => (
                        <option key={key} value={key} className="bg-slate-800">
                          {key} - {option.label} ({option.points > 0 ? '+' : ''}{option.points} pts)
                        </option>
                      ))}
                    </select>
                  </div>
                  {trimester3Choices[team.id] && (
                    <div className="bg-white/5 rounded-lg p-3 text-sm text-purple-200">
                      <div className="grid grid-cols-2 gap-2">
                        <span>💰 Orçamento: {events.trimester3.options[trimester3Choices[team.id]].orçamento > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].orçamento}</span>
                        <span>⭐ Reputação: {events.trimester3.options[trimester3Choices[team.id]].reputation > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].reputation}</span>
                        <span>📊 Mercado: {events.trimester3.options[trimester3Choices[team.id]].market > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].market}%</span>
                        <span>👥 Equipe: {events.trimester3.options[trimester3Choices[team.id]].team > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].team}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Avaliação SWOT */}
        {activeTab === 'swot' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-2">⭐ Avaliação da Matriz SWOT</h2>
              <p className="text-green-100 text-lg">Avalie a qualidade do SWOT de cada grupo (0-40 pontos)</p>
              <div className="mt-4 bg-white/10 rounded-lg p-4 text-sm text-white">
                <p className="font-semibold mb-2">Critérios de Avaliação:</p>
                <ul className="space-y-1 text-green-100">
                  <li>✅ Completude (preencheram todos os quadrantes?) - 10 pts</li>
                  <li>✅ Relevância (análises fazem sentido?) - 10 pts</li>
                  <li>✅ Evolução (atualizaram a cada trimestre?) - 10 pts</li>
                  <li>✅ Apresentação (organização visual) - 5 pts</li>
                  <li>✅ Insights estratégicos (conectaram SWOT com decisões?) - 5 pts</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {teams.map(team => (
                <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                    <h3 className="text-xl font-bold text-white">{team.name}</h3>
                  </div>
                  <div className="space-y-3">
                    <label className="block">
                      <span className="text-purple-200 text-sm">Pontuação do SWOT (0-40):</span>
                      <input
                        type="number"
                        min="0"
                        max="40"
                        value={swotScores[team.id] || ''}
                        onChange={(e) => handleSwotScoreChange(team.id, e.target.value)}
                        className="w-full mt-1 bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="0"
                      />
                    </label>
                    {swotScores[team.id] > 0 && (
                      <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3 text-center">
                        <p className="text-green-300 font-semibold text-lg">
                          +{swotScores[team.id]} pontos bônus
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupSimulator;