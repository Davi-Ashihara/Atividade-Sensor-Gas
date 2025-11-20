import React from "react";
import { ConnectionStatus } from "../types";

interface StatusIndicatorProps {
  status: ConnectionStatus;
}

// Componente Indicador de Status de Conexão
// Mostra um ponto colorido e texto baseado no status
// Usa Tailwind CSS para estilos responsivos e modernos
// Cores indicam estado: amarelo para conectando, verde para conectado, vermelho para desconectado
const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status }) => {
  const statusConfig = {
    Connecting: { color: "bg-yellow-500", text: "Connecting..." },
    Connected: { color: "bg-green-500", text: "Connected" },
    Disconnected: { color: "bg-red-500", text: "Disconnected" },
  };

  const { color, text } = statusConfig[status];

  // Renderização do Indicador
  return (
    <div className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-full mt-4 sm:mt-0">
      <span className={`h-3 w-3 rounded-full ${color} animate-pulse`}></span>
      <span className="text-sm font-medium text-gray-300">{text}</span>
    </div>
  );
};

export default StatusIndicator;
