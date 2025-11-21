import React, { useState, useMemo } from 'react';
import { 
  Trophy, 
  Users, 
  UserPlus, 
  Trash2, 
  FileText, // Ícone para Regras
  RefreshCcw, // Ícone para Reset
  AlertTriangle, // Ícone para Perigo
  Eye, // NOVO: Ícone para visualizar pontos
  EyeOff, // NOVO: Ícone para ocultar pontos
  BarChart2, // Ícone para Dashboard
  Rocket, // Ícone para Trimestre 1
  Lightbulb, // Ícone para Trimestre 3
  Star, // Ícone para Avaliação SWOT e Reputação
  Wallet, // Ícone para Orçamento
  TrendingUp, // Ícone para Participação de Mercado
  CheckCircle
} from 'lucide-react';

const StartupSimulator = () => {
  // A lista de equipes agora começa vazia e é gerenciada pelo setTeams
  const [teams, setTeams] = useState([]);
  
  const [trimester1Choices, setTrimester1Choices] = useState({});
  const [trimester2Choices, setTrimester2Choices] = useState({});
  const [trimester3Choices, setTrimester3Choices] = useState({});
  const [swotScores, setSwotScores] = useState({});
  
  // A nova aba 'teams' é a primeira
  const [activeTab, setActiveTab] = useState('teams');

  // NOVOS ESTADOS PARA CONTROLAR A VISIBILIDADE DAS CONSEQUÊNCIAS
  const [showT1Points, setShowT1Points] = useState(false);
  const [showT2Points, setShowT2Points] = useState(false);
  const [showT3Points, setShowT3Points] = useState(false);

  // Estados para o formulário de nova equipe
  const [newTeamName, setNewTeamName] = useState('');
  const availableColors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 
    'bg-pink-500', 'bg-indigo-500', 'bg-red-500', 'bg-yellow-500', 
    'bg-teal-500', 'bg-cyan-500'
  ];
  const [newTeamColor, setNewTeamColor] = useState(availableColors[0]);

  // Configuração dos eventos e pontuações (sem alteração)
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

  // Cálculo de recursos e pontuação (sem alteração)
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

  // O ranking agora depende do 'teams' dinâmico
  const rankings = useMemo(() => {
    return teams
      .map(team => ({
        ...team,
        stats: calculateTeamStats(team.id)
      }))
      .sort((a, b) => b.stats.finalScore - a.stats.finalScore);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teams, trimester1Choices, trimester2Choices, trimester3Choices, swotScores]);

  // Funções de manipulação de escolhas (sem alteração)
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

  // --- FUNÇÕES DE MANIPULAÇÃO DE EQUIPES/RESET (SEM ALTERAÇÃO) ---

  // Adiciona uma nova equipe
  const handleAddTeam = (e) => {
    e.preventDefault();
    if (newTeamName.trim() === '') {
      // Substituído alert por console.warn ou uma UI de notificação (mantendo simples por enquanto)
      console.warn("Por favor, insira um nome para a equipe.");
      return;
    }

    const newTeam = {
      id: crypto.randomUUID(), // Gera um ID único
      name: newTeamName.trim(),
      color: newTeamColor
    };

    setTeams(prevTeams => [...prevTeams, newTeam]);

    // Limpa o formulário
    setNewTeamName('');
    setNewTeamColor(availableColors[0]);
  };

  // Remove uma equipe
  const handleRemoveTeam = (idToRemove) => {
    const teamToRemove = teams.find(t => t.id === idToRemove);
    // Usando window.confirm, mas idealmente seria um modal customizado
    if (window.confirm(`Tem certeza que deseja remover a equipe "${teamToRemove?.name}"? Toda a pontuação será perdida.`)) {
      
      // Remove a equipe da lista principal
      setTeams(prev => prev.filter(team => team.id !== idToRemove));

      // Limpa os dados de pontuação e escolhas dessa equipe
      setTrimester1Choices(prev => {
        const newState = { ...prev };
        delete newState[idToRemove];
        return newState;
      });
      setTrimester2Choices(prev => {
        const newState = { ...prev };
        delete newState[idToRemove];
        return newState;
      });
      setTrimester3Choices(prev => {
        const newState = { ...prev };
        delete newState[idToRemove];
        return newState;
      });
      setSwotScores(prev => {
        const newState = { ...prev };
        delete newState[idToRemove];
        return newState;
      });
    }
  };

  // Reseta o jogo inteiro
  const handleResetGame = () => {
    if (window.confirm("Tem certeza que deseja resetar o jogo? TODAS as equipes e pontuações serão permanentemente apagadas.")) {
      setTeams([]);
      setTrimester1Choices({});
      setTrimester2Choices({});
      setTrimester3Choices({});
      setSwotScores({});
      setNewTeamName('');
      setNewTeamColor(availableColors[0]);
      setActiveTab('teams'); // Volta para a aba de gerenciamento
      // Zera os estados de visibilidade
      setShowT1Points(false);
      setShowT2Points(false);
      setShowT3Points(false);
    }
  };

  // --- FIM DAS FUNÇÕES DE MANIPULAÇÃO DE EQUIPES/RESET ---


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 text-white">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-start mb-8">
          <div></div> {/* espaço vazio para alinhar */}
          <div className="text-right">
            <p className="text-sm text-purple-300 italic">made by <a href="http://github.com/rlimapro" target="_blank" rel="noopener noreferrer">Rian Lima</a></p>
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

        {/* Tabs - Adicionada a nova aba 'rules' */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['teams', 'rules', 'dashboard', 'trimester1', 'trimester2', 'trimester3', 'swot'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-white text-purple-900 shadow-lg'
                  : 'bg-purple-800/50 text-white hover:bg-purple-700/50'
              }`}
            >
              {tab === 'teams' && <><Users size={18} className="inline-block mr-2" /> Gerenciar Equipes</>}
              {tab === 'rules' && <><FileText size={18} className="inline-block mr-2" /> Regras</>}
              {tab === 'dashboard' && <><BarChart2 size={18} className="inline-block mr-2" /> Dashboard</>}
              {tab === 'trimester1' && <><Rocket size={18} className="inline-block mr-2" /> Trimestre 1</>}
              {tab === 'trimester2' && <><Users size={18} className="inline-block mr-2" /> Trimestre 2</>}
              {tab === 'trimester3' && <><Lightbulb size={18} className="inline-block mr-2" /> Trimestre 3</>}
              {tab === 'swot' && <><Star size={18} className="inline-block mr-2" /> Avaliação SWOT</>}
            </button>
          ))}
        </div>

        {/* --- ABA DE GERENCIAMENTO DE EQUIPES --- (Sem alteração) */}
        {activeTab === 'teams' && (
          <div className="space-y-6">
            
            {/* Formulário de Adição */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <UserPlus className="text-green-400" />
                Adicionar Nova Equipe
              </h2>
              <form onSubmit={handleAddTeam} className="space-y-4">
                {/* Input do Nome */}
                <div>
                  <label htmlFor="teamName" className="block text-sm font-medium text-purple-200 mb-1">
                    Nome da Equipe
                  </label>
                  <input
                    type="text"
                    id="teamName"
                    value={newTeamName}
                    onChange={(e) => setNewTeamName(e.target.value)}
                    className="w-full bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Ex: Livo, Atlas, Roomiê..."
                  />
                </div>
                
                {/* Seletor de Cor */}
                <div>
                  <label className="block text-sm font-medium text-purple-200 mb-2">
                    Selecione uma Cor
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {availableColors.map(color => (
                      <button
                        type="button"
                        key={color}
                        onClick={() => setNewTeamColor(color)}
                        className={`w-10 h-10 rounded-full transition-all ${color} ${
                          newTeamColor === color
                            ? 'ring-4 ring-offset-2 ring-offset-slate-900 ring-white'
                            : 'ring-1 ring-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Botão de Submissão */}
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <UserPlus size={18} />
                  Criar Equipe
                </button>
              </form>
            </div>

            {/* Lista de Equipes Atuais */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Users className="text-purple-400" />
                Equipes Atuais
              </h2>
              <div className="space-y-3">
                {teams.length === 0 && (
                  <p className="text-purple-200 text-center py-4">
                    Nenhuma equipe criada ainda. Adicione uma acima.
                  </p>
                )}
                {teams.map(team => (
                  <div
                    key={team.id}
                    className="flex items-center justify-between bg-white/5 p-4 rounded-lg border border-white/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full ${team.color}`}></div>
                      <h3 className="text-xl font-semibold text-white">{team.name}</h3>
                    </div>
                    <button
                      onClick={() => handleRemoveTeam(team.id)}
                      className="text-red-400 hover:text-red-300 transition-colors p-1 rounded-full hover:bg-red-500/20"
                      title="Remover Equipe"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* --- ZONA DE PERIGO --- */}
            <div className="bg-red-900/20 backdrop-blur-lg rounded-2xl p-6 border border-red-500/30">
              <h2 className="text-3xl font-bold text-red-400 mb-4 flex items-center gap-2">
                <AlertTriangle className="text-red-400" />
                Zona de Perigo
              </h2>
              <p className="text-red-200 mb-4">
                A ação abaixo é irreversível e apagará todos os dados do simulador.
              </p>
              <button
                onClick={handleResetGame}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <RefreshCcw size={18} />
                Resetar Jogo Completo
              </button>
            </div>
          </div>
        )}

        {/* --- ABA DE REGRAS --- (Sem alteração) */}
        {activeTab === 'rules' && (
          <div className="space-y-6 text-purple-200">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <FileText className="text-blue-400" />
                Contexto e Objetivos da Atividade
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Título da Atividade</h3>
                  <p>"Simulador de Startup: Gestão de Incertezas com Análise SWOT".</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Cenário Inicial da Startup</h3>
                  <p>Desenvolvimento de uma Plataforma de Educação Digital.</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Objetivo do Jogo</h3>
                  <p>Proporcionar uma experiência prática sobre gestão de incertezas, utilizando a análise SWOT como ferramenta estratégica para tomar as melhores decisões e maximizar a pontuação final da startup, garantindo sua sobrevivência.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">Recursos Iniciais (por Equipe)</h3>
                <ul className="space-y-2 list-disc list-inside text-lg">
                  <li><span className="font-semibold text-white">Orçamento:</span> 100 pontos</li>
                  <li><span className="font-semibold text-white">Capacidade da Equipe:</span> 50 pontos</li>
                  <li><span className="font-semibold text-white">Participação de Mercado:</span> 20%</li>
                  <li><span className="font-semibold text-white">Reputação:</span> 50 pontos</li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">Resumo da Pontuação</h3>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <span className="font-semibold text-white">Pontos Base:</span> Ganhos ou perdidos em cada decisão trimestral.
                  </li>
                  <li>
                    <span className="font-semibold text-white">Bônus de Recursos:</span> Pontos extras por terminar com recursos acima do valor inicial.
                    <ul className="list-['▹'] list-inside ml-4 text-sm text-purple-300">
                      <li>+5 pts / 10 Orçamento (acima de 100)</li>
                      <li>+10 pts / 10% Mercado (acima de 20%)</li>
                      <li>+8 pts / 10 Reputação (acima de 50)</li>
                      <li>+5 pts / 10 Equipe (acima de 50)</li>
                    </ul>
                  </li>
                  <li>
                    <span className="font-semibold text-white">Bônus SWOT:</span> Até 40 pontos pela qualidade (detalhes na aba SWOT).
                  </li>
                  <li>
                    <span className="font-semibold text-white">Multiplicador de Sobrevivência (x1.1):</span> Bônus de 10% na pontuação final se TODOS os recursos terminarem positivos (&gt;= 0).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard (Recursos Iconizados) */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Ranking */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Trophy className="text-yellow-400" />
                Ranking
              </h2>
              {teams.length === 0 ? (
                  <p className="text-purple-200 text-center py-4">
                    Nenhuma equipe criada. Adicione equipes na aba "Gerenciar Equipes".
                  </p>
                ) : (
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
                            <div className="flex flex-wrap gap-4 text-sm text-purple-200 mt-1">
                              <span><Wallet size={16} className="inline-block mr-1 text-green-400" /> {team.stats.orçamento}</span>
                              <span><TrendingUp size={16} className="inline-block mr-1 text-blue-400" /> {team.stats.marketShare}%</span>
                              <span><Star size={16} className="inline-block mr-1 text-yellow-400" /> {team.stats.reputation}</span>
                              <span><Users size={16} className="inline-block mr-1 text-purple-400" /> {team.stats.teamCapacity}</span>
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
              )}
            </div>

            {/* Detalhes dos Grupos */}
            {teams.length > 0 && (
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
            )}
          </div>
        )}

        {/* --------------------------- Trimestre 1 (MODIFICADO) --------------------------- */}
        {activeTab === 'trimester1' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 border border-white/20">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{events.trimester1.title}</h2>
                  <p className="text-blue-100 text-lg">{events.trimester1.description}</p>
                </div>
                {/* NOVO BOTÃO DE EXIBIR/OCULTAR PONTOS */}
                <button
                  onClick={() => setShowT1Points(!showT1Points)}
                  className="p-2 ml-4 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  title={showT1Points ? "Ocultar Pontos" : "Exibir Pontos"}
                >
                  {showT1Points ? <EyeOff size={24} className="text-white" /> : <Eye size={24} className="text-white" />}
                </button>
              </div>
            </div>

            {teams.length === 0 ? (
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20 text-center">
                  <p className="text-purple-200 py-4">
                    Nenhuma equipe criada. Adicione equipes na aba "Gerenciar Equipes".
                  </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {teams.map(team => (
                  <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                    <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                        <h3 className="text-xl font-bold text-white">{team.name}</h3>
                      </div>
                      <select
                        value={trimester1Choices[team.id] || ''}
                        onChange={(e) => handleChoiceChange(1, team.id, e.target.value)}
                        className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 w-full sm:w-auto"
                      >
                        <option value="">Selecione...</option>
                        {/* OPÇÕES AGORA SÓ MOSTRAM O LABEL, SEM PONTOS */}
                        {Object.entries(events.trimester1.options).map(([key, option]) => (
                          <option key={key} value={key} className="bg-slate-800">
                            {key} - {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {/* EXIBIÇÃO CONDICIONAL DA PONTUAÇÃO E EFEITOS (ATUALIZADO) */}
                    {trimester1Choices[team.id] && showT1Points && (
                      <div className="bg-white/5 rounded-lg p-3 text-sm text-purple-200 mt-4">
                        <div className="flex justify-between mb-2 pb-2 border-b border-white/10">
                          <span className="font-semibold text-white">Pontuação Base:</span>
                          <span className="font-bold text-lg text-yellow-300">
                            {events.trimester1.options[trimester1Choices[team.id]].points > 0 ? '+' : ''}
                            {events.trimester1.options[trimester1Choices[team.id]].points} pts
                          </span>
                        </div>
                        <p className="font-semibold text-purple-100 mb-2">Efeitos nos Recursos:</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          <span><Wallet size={16} className="inline-block mr-1 text-green-300" /> Orçamento: {events.trimester1.options[trimester1Choices[team.id]].orçamento > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].orçamento}</span>
                          <span><Star size={16} className="inline-block mr-1 text-yellow-300" /> Reputação: {events.trimester1.options[trimester1Choices[team.id]].reputation > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].reputation}</span>
                          <span><TrendingUp size={16} className="inline-block mr-1 text-blue-300" /> Mercado: {events.trimester1.options[trimester1Choices[team.id]].market > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].market}%</span>
                          <span><Users size={16} className="inline-block mr-1 text-purple-300" /> Equipe: {events.trimester1.options[trimester1Choices[team.id]].team > 0 ? '+' : ''}{events.trimester1.options[trimester1Choices[team.id]].team}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --------------------------- Trimestre 2 (MODIFICADO) --------------------------- */}
        {activeTab === 'trimester2' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 border border-white/20">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{events.trimester2.title}</h2>
                  <p className="text-purple-100 text-lg">{events.trimester2.description}</p>
                </div>
                {/* NOVO BOTÃO DE EXIBIR/OCULTAR PONTOS */}
                <button
                  onClick={() => setShowT2Points(!showT2Points)}
                  className="p-2 ml-4 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  title={showT2Points ? "Ocultar Pontos" : "Exibir Pontos"}
                >
                  {showT2Points ? <EyeOff size={24} className="text-white" /> : <Eye size={24} className="text-white" />}
                </button>
              </div>
            </div>

            {teams.length === 0 ? (
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20 text-center">
                  <p className="text-purple-200 py-4">
                    Nenhuma equipe criada. Adicione equipes na aba "Gerenciar Equipes".
                  </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {teams.map(team => (
                  <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                    <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                        <h3 className="text-xl font-bold text-white">{team.name}</h3>
                      </div>
                      <select
                        value={trimester2Choices[team.id] || ''}
                        onChange={(e) => handleChoiceChange(2, team.id, e.target.value)}
                        className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 w-full sm:w-auto"
                      >
                        <option value="">Selecione...</option>
                        {/* OPÇÕES AGORA SÓ MOSTRAM O LABEL, SEM PONTOS */}
                        {Object.entries(events.trimester2.options).map(([key, option]) => (
                          <option key={key} value={key} className="bg-slate-800">
                            {key} - {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {/* EXIBIÇÃO CONDICIONAL DA PONTUAÇÃO E EFEITOS (ATUALIZADO) */}
                    {trimester2Choices[team.id] && showT2Points && (
                      <div className="bg-white/5 rounded-lg p-3 text-sm text-purple-200 mt-4">
                        <div className="flex justify-between mb-2 pb-2 border-b border-white/10">
                          <span className="font-semibold text-white">Pontuação Base:</span>
                          <span className="font-bold text-lg text-yellow-300">
                            {events.trimester2.options[trimester2Choices[team.id]].points > 0 ? '+' : ''}
                            {events.trimester2.options[trimester2Choices[team.id]].points} pts
                          </span>
                        </div>
                        <p className="font-semibold text-purple-100 mb-2">Efeitos nos Recursos:</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          <span><Wallet size={16} className="inline-block mr-1 text-green-300" /> Orçamento: {events.trimester2.options[trimester2Choices[team.id]].orçamento > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].orçamento}</span>
                          <span><Star size={16} className="inline-block mr-1 text-yellow-300" /> Reputação: {events.trimester2.options[trimester2Choices[team.id]].reputation > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].reputation}</span>
                          <span><TrendingUp size={16} className="inline-block mr-1 text-blue-300" /> Mercado: {events.trimester2.options[trimester2Choices[team.id]].market > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].market}%</span>
                          <span><Users size={16} className="inline-block mr-1 text-purple-300" /> Equipe: {events.trimester2.options[trimester2Choices[team.id]].team > 0 ? '+' : ''}{events.trimester2.options[trimester2Choices[team.id]].team}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --------------------------- Trimestre 3 (MODIFICADO) --------------------------- */}
        {activeTab === 'trimester3' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-6 border border-white/20">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{events.trimester3.title}</h2>
                  <p className="text-orange-100 text-lg">{events.trimester3.description}</p>
                </div>
                {/* NOVO BOTÃO DE EXIBIR/OCULTAR PONTOS */}
                <button
                  onClick={() => setShowT3Points(!showT3Points)}
                  className="p-2 ml-4 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  title={showT3Points ? "Ocultar Pontos" : "Exibir Pontos"}
                >
                  {showT3Points ? <EyeOff size={24} className="text-white" /> : <Eye size={24} className="text-white" />}
                </button>
              </div>
            </div>

            {teams.length === 0 ? (
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20 text-center">
                  <p className="text-purple-200 py-4">
                    Nenhuma equipe criada. Adicione equipes na aba "Gerenciar Equipes".
                  </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {teams.map(team => (
                  <div key={team.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                    <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${team.color}`}></div>
                        <h3 className="text-xl font-bold text-white">{team.name}</h3>
                      </div>
                      <select
                        value={trimester3Choices[team.id] || ''}
                        onChange={(e) => handleChoiceChange(3, team.id, e.target.value)}
                        className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 w-full sm:w-auto"
                      >
                        <option value="">Selecione...</option>
                        {/* OPÇÕES AGORA SÓ MOSTRAM O LABEL, SEM PONTOS */}
                        {Object.entries(events.trimester3.options).map(([key, option]) => (
                          <option key={key} value={key} className="bg-slate-800">
                            {key} - {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {/* EXIBIÇÃO CONDICIONAL DA PONTUAÇÃO E EFEITOS (ATUALIZADO) */}
                    {trimester3Choices[team.id] && showT3Points && (
                      <div className="bg-white/5 rounded-lg p-3 text-sm text-purple-200 mt-4">
                        <div className="flex justify-between mb-2 pb-2 border-b border-white/10">
                          <span className="font-semibold text-white">Pontuação Base:</span>
                          <span className="font-bold text-lg text-yellow-300">
                            {events.trimester3.options[trimester3Choices[team.id]].points > 0 ? '+' : ''}
                            {events.trimester3.options[trimester3Choices[team.id]].points} pts
                          </span>
                        </div>
                        <p className="font-semibold text-purple-100 mb-2">Efeitos nos Recursos:</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          <span><Wallet size={16} className="inline-block mr-1 text-green-300" /> Orçamento: {events.trimester3.options[trimester3Choices[team.id]].orçamento > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].orçamento}</span>
                          <span><Star size={16} className="inline-block mr-1 text-yellow-300" /> Reputação: {events.trimester3.options[trimester3Choices[team.id]].reputation > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].reputation}</span>
                          <span><TrendingUp size={16} className="inline-block mr-1 text-blue-300" /> Mercado: {events.trimester3.options[trimester3Choices[team.id]].market > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].market}%</span>
                          <span><Users size={16} className="inline-block mr-1 text-purple-300" /> Equipe: {events.trimester3.options[trimester3Choices[team.id]].team > 0 ? '+' : ''}{events.trimester3.options[trimester3Choices[team.id]].team}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Avaliação SWOT (Ícone atualizado) */}
        {activeTab === 'swot' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-6 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-2"><Star className="inline-block mr-2" /> Avaliação da Matriz SWOT</h2>
              <p className="text-green-100 text-lg">Avalie a qualidade do SWOT de cada grupo (0-40 pontos)</p>
              <div className="mt-4 bg-white/10 rounded-lg p-4 text-sm text-white">
                <p className="font-semibold mb-2">Critérios de Avaliação:</p>
                <ul className="space-y-1 text-green-100">
                  <li className="flex items-start">
                    <CheckCircle size={16} className="mr-2 mt-1 text-green-300 flex-shrink-0" />
                    Completude (preencheram todos os quadrantes?) - 10 pts
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={16} className="mr-2 mt-1 text-green-300 flex-shrink-0" />
                    Relevância (análises fazem sentido?) - 10 pts
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={16} className="mr-2 mt-1 text-green-300 flex-shrink-0" />
                    Evolução (atualizaram a cada trimestre?) - 10 pts
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={16} className="mr-2 mt-1 text-green-300 flex-shrink-0" />
                    Apresentação (organização visual) - 5 pts
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={16} className="mr-2 mt-1 text-green-300 flex-shrink-0" />
                    Insights estratégicos (conectaram SWOT com decisões?) - 5 pts
                  </li>
                </ul>
              </div>
            </div>

            {teams.length === 0 ? (
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20 text-center">
                  <p className="text-purple-200 py-4">
                    Nenhuma equipe criada. Adicione equipes na aba "Gerenciar Equipes".
                  </p>
              </div>
            ) : (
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
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupSimulator;