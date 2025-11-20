import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { GasReading } from "../types";

// Props do Componente
interface LiveChartProps {
  data: GasReading[];
}

// Componente de Gráfico ao Vivo
const LiveChart: React.FC<LiveChartProps> = ({ data }) => {
  // Formata timestamp para exibição no eixo X e tooltip
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString("pt-BR", { hour12: false });
  };

  // Adicionei margem ao YAxis para evitar colapso em linha reta
  // Restaurei o estilo da legenda alinhada à esquerda
  // Mantive a animação desativada para evitar piscar
  // e garantir que a linha não quebre em dados ausentes
  // Essas mudanças melhoram a legibilidade do gráfico
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#334155"
          vertical={false}
        />

        {/* EIXO X: Formatação de timestamp e estilo aprimorado */}
        {/* CORREÇÃO: dataMin - 10 é bom, mas travamos em 0 se for negativo */}
        <YAxis
          stroke="#94a3b8"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          domain={[
            (dataMin: number) => Math.max(0, dataMin - 10),
            "dataMax + 10",
          ]}
          width={40}
        />

        {/* CORREÇÃO DO EIXO Y: Adicionada margem para evitar colapso em linha reta */}
        <YAxis
          stroke="#94a3b8"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          domain={["dataMin - 10", "dataMax + 10"]}
          width={40}
        />

        {/* EIXO X: Formatação de timestamp e estilo aprimorado */}
        <Tooltip
          contentStyle={{
            backgroundColor: "#1e293b",
            borderColor: "#334155",
            color: "#f8fafc",
          }}
          labelFormatter={formatTimestamp}
          formatter={(value: number) => [
            `${value.toFixed(1)} PPM`,
            "Densidade",
          ]}
        />

        {/* Restaurei o estilo de legenda alinhado à esquerda */}
        <Legend
          verticalAlign="bottom"
          align="left"
          height={36}
          wrapperStyle={{ paddingLeft: "10px", paddingTop: "10px" }}
          formatter={(value) => (
            <span className="text-blue-400 font-bold pl-2">{value}</span>
          )}
        />

        <Line
          type="monotone"
          dataKey="value"
          name="Densidade de Gás"
          stroke="#0ea5e9"
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: "#0ea5e9", stroke: "#fff", strokeWidth: 2 }}
          isAnimationActive={false} // Mantém sem piscar
          connectNulls={true} // Garante que a linha não quebra
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LiveChart;
