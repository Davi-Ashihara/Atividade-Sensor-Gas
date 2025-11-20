import React from 'react';
import { Activity, Wifi, WifiOff, Wind, AlertTriangle, TrendingUp } from 'lucide-react';
import { useGasData } from './hooks/useGasData';
import DataCard from './components/DataCard';
import LiveChart from './components/LiveChart';

const App: React.FC = () => {
  const { chartReadings, connectionStatus, generalAverage, topAverage, currentReading } = useGasData();

  // PROTEÇÃO: Garante que são números antes de comparar
  const safeReading = Number(currentReading) || 0;
  const isDanger = safeReading > 300;

  // FUNÇÃO AUXILIAR: Evita erro de .toFixed() em valores nulos
  const formatValue = (val: number) => {
    return (Number(val) || 0).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Cabeçalho */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-900/20">
              <Activity size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Monitoramento de Gás</h1>
              <p className="text-slate-400 text-sm">Painel de Controle Arduino IoT</p>
            </div>
          </div>

          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            connectionStatus === 'Connected' 
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
              : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
          }`}>
            {connectionStatus === 'Connected' ? <Wifi size={18} /> : <WifiOff size={18} />}
            <span>{connectionStatus === 'Connected' ? 'Conectado' : 'Desconectado'}</span>
          </div>
        </header>

        {/* Alerta de Perigo */}
        {isDanger && (
          <div className="bg-rose-500/20 border border-rose-500/50 rounded-xl p-4 flex items-center gap-3 text-rose-200 animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.5)]">
            <AlertTriangle size={24} />
            <span className="font-bold text-lg">ALERTA: Níveis de gás elevados detectados!</span>
          </div>
        )}

        {/* Cartões de Dados - Agora usando a função segura formatValue */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DataCard 
            title="Leitura Atual" 
            value={formatValue(safeReading)} 
            unit="PPM"
            icon={Wind}
            iconColor={isDanger ? "text-rose-400" : "text-blue-400"}
          />
          <DataCard 
            title="Média Geral" 
            value={formatValue(generalAverage)} 
            unit="PPM"
            icon={Activity}
            iconColor="text-purple-400"
          />
          <DataCard 
            title="Média dos Picos" 
            value={formatValue(topAverage)} 
            unit="PPM"
            icon={TrendingUp}
            iconColor="text-amber-400"
          />
        </div>

        {/* Área do Gráfico */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-xl h-[450px]">
          <div className="flex justify-between items-center mb-4 pl-2">
             <h3 className="text-slate-200 font-semibold">Histórico em Tempo Real</h3>
             <span className="text-xs text-slate-500">Atualização: 500ms</span>
          </div>
          <div className="h-[380px] w-full">
            {/* Só renderiza o gráfico se tiver dados para evitar erros de cálculo do Recharts */}
            {chartReadings.length > 0 ? (
              <LiveChart data={chartReadings} />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-slate-500">
                Aguardando dados do sensor...
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;