import { useState, useEffect, useRef, useCallback } from "react";
import { GasReading, ConnectionStatus } from "../types";

const WEBSOCKET_URL = "ws://127.0.0.1:8080/data"; // <-- Substitua pelo IP do servidor WebSocket, server do Java backend
const MAX_CHART_POINTS = 50; // 50 pontos é suficiente para um gráfico fluido
const TOP_READINGS_COUNT = 10;

// Hook personalizado para gerenciar dados de gás em tempo real
export const useGasData = () => {
  const [chartReadings, setChartReadings] = useState<GasReading[]>([]);
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("Connecting");
  const [generalAverage, setGeneralAverage] = useState(0);
  const [topAverage, setTopAverage] = useState(0);
  const [currentReading, setCurrentReading] = useState(0);

  const totalSum = useRef(0);
  const totalCount = useRef(0);
  const topReadings = useRef<number[]>([]);

  const handleNewReading = useCallback((newValue: number) => {
    // Atualiza leitura atual
    setCurrentReading(newValue);

    // Atualiza dados do gráfico
    const newReading: GasReading = {
      timestamp: Date.now(),
      value: newValue,
    };

    setChartReadings((prev) => [...prev, newReading].slice(-MAX_CHART_POINTS));

    // Atualiza média geral
    totalSum.current += newValue;
    totalCount.current += 1;
    setGeneralAverage(totalSum.current / totalCount.current);

    // Atualiza média dos picos
    if (topReadings.current.length < TOP_READINGS_COUNT) {
      topReadings.current.push(newValue);
    } else {
      const minTopValue = Math.min(...topReadings.current);
      if (newValue > minTopValue) {
        const minIndex = topReadings.current.indexOf(minTopValue);
        if (minIndex > -1) {
          topReadings.current.splice(minIndex, 1, newValue);
        }
      }
    }

    // Recalcula a média dos picos
    const currentTopSum = topReadings.current.reduce(
      (sum, val) => sum + val,
      0
    );
    if (topReadings.current.length > 0) {
      setTopAverage(currentTopSum / topReadings.current.length);
    }
  }, []);

  // Configuração do WebSocket para receber dados em tempo real
  useEffect(() => {
    let ws: WebSocket | null = null;
    let timeoutId: number | null = null;

    const connect = () => {
      console.log("Tentando conectar...");
      ws = new WebSocket(WEBSOCKET_URL);

      ws.onopen = () => {
        console.log("✅ WebSocket Conectado");
        setConnectionStatus("Connected");
      };

      ws.onmessage = (event) => {
        try {
          // Esperamos que o servidor envie dados no formato JSON
          const data = JSON.parse(event.data);
          // O Java manda { "gasDensity": 123.45 } por exemplo
          // Garantimos que é um número válido
          const newValue = parseFloat(data.gasDensity);

          if (!isNaN(newValue)) {
            handleNewReading(newValue);
          }
        } catch (error) {
          console.error("Erro ao ler mensagem:", error);
        }
      };

      // Tratamento de erros e reconexão
      ws.onclose = () => {
        console.log("WebSocket Desconectado. Tentando reconectar...");
        setConnectionStatus("Disconnected");
        ws = null;
        timeoutId = window.setTimeout(connect, 3000);
      };
    };

    connect();

    // Cleanup na desmontagem do hook
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (ws) ws.close();
    };
  }, [handleNewReading]);

  // Retorna os dados e status para o componente que usa o hook
  return {
    chartReadings,
    connectionStatus,
    generalAverage,
    topAverage,
    currentReading,
  };
};
