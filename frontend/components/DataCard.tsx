import React, { memo } from "react"; // Importe memo
import { LucideIcon } from "lucide-react";

// Props do Componente Cartão de Dados
interface DataCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  iconColor: string;
}
// Componente Cartão de Dados
// Envolvemos o componente em memo(...)
// para evitar re-renderizações desnecessárias
// quando as props não mudam
const DataCard: React.FC<DataCardProps> = memo(
  ({ title, value, unit, icon: Icon, iconColor }) => {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg hover:border-slate-600 transition-all">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">
            {title}
          </h3>
          <div className={`p-2 rounded-lg bg-slate-700/50 ${iconColor}`}>
            <Icon size={24} />
          </div>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-white">{value}</span>
          {unit && (
            <span className="text-sm text-slate-500 font-medium">{unit}</span>
          )}
        </div>
      </div>
    );
  }
);

export default DataCard;
