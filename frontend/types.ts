export interface GasReading {
  timestamp: number;
  value: number;
}

export type ConnectionStatus = "Conectando" | "Conectado" | "Desconectado";
