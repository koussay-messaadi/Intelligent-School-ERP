import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * Reusable StatsCard component for ERP Dashboards
 * @param {Object} props
 * @param {string} props.title - Card header title (e.g. "Total Élèves")
 * @param {string|number} props.value - Primary stat value (e.g. "842", "14.8 / 20")
 * @param {React.ComponentType|React.ReactNode} props.icon - Lucide icon component or React element
 * @param {string|number} [props.change] - Change percentage or text (e.g. "+5.4%", "-1.2%")
 * @param {'increase'|'decrease'|'neutral'} [props.changeType] - Trend direction
 * @param {'blue'|'green'|'orange'|'red'|'purple'|'gold'} [props.color='blue'] - Color theme
 * @param {string} [props.subtitle] - Additional explanatory label (e.g. "vs mois dernier")
 * @param {Function} [props.onClick] - Optional click handler
 */
export const StatsCard = ({
  title,
  value,
  icon: Icon,
  change,
  changeType,
  color = 'blue',
  subtitle = 'vs mois dernier',
  onClick
}) => {
  // Déterminer la couleur du thème pour la pastille d'icône et l'accent
  const colorStyles = {
    blue: {
      bgIcon: 'bg-blue-50 text-blue-600 border-blue-100',
      badge: 'bg-blue-500/10 text-blue-700',
      accentGlow: 'hover:border-blue-300',
      accentBar: 'bg-blue-600'
    },
    green: {
      bgIcon: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      badge: 'bg-emerald-500/10 text-emerald-700',
      accentGlow: 'hover:border-emerald-300',
      accentBar: 'bg-emerald-600'
    },
    orange: {
      bgIcon: 'bg-amber-50 text-amber-600 border-amber-100',
      badge: 'bg-amber-500/10 text-amber-700',
      accentGlow: 'hover:border-amber-300',
      accentBar: 'bg-amber-500'
    },
    gold: {
      bgIcon: 'bg-amber-50 text-amber-600 border-amber-200',
      badge: 'bg-amber-500/10 text-amber-700',
      accentGlow: 'hover:border-amber-300',
      accentBar: 'bg-amber-500'
    },
    red: {
      bgIcon: 'bg-rose-50 text-rose-600 border-rose-100',
      badge: 'bg-rose-500/10 text-rose-700',
      accentGlow: 'hover:border-rose-300',
      accentBar: 'bg-rose-600'
    },
    purple: {
      bgIcon: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      badge: 'bg-indigo-500/10 text-indigo-700',
      accentGlow: 'hover:border-indigo-300',
      accentBar: 'bg-indigo-600'
    }
  };

  const activeColor = colorStyles[color] || colorStyles.blue;

  // Calcul du changeType automatique si non fourni
  const resolvedChangeType = changeType || (
    typeof change === 'string'
      ? change.startsWith('-') ? 'decrease' : change.startsWith('+') ? 'increase' : 'neutral'
      : 'neutral'
  );

  return (
    <div
      onClick={onClick}
      className={`group relative bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs transition-all duration-200 hover:shadow-md ${
        activeColor.accentGlow
      } ${onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''}`}
    >
      {/* Barre d'accentuation discrète en haut */}
      <div className={`absolute top-0 left-6 right-6 h-1 rounded-t-full ${activeColor.accentBar} opacity-80`} />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 tracking-wide">{title}</p>
          <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>

        {Icon && (
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl border p-2.5 transition-transform duration-200 group-hover:scale-105 ${activeColor.bgIcon}`}
          >
            {React.isValidElement(Icon) ? Icon : <Icon className="h-6 w-6 stroke-[2]" />}
          </div>
        )}
      </div>

      {(change !== undefined || subtitle) && (
        <div className="mt-4 flex items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          {change !== undefined && (
            <span
              className={`inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-full ${
                resolvedChangeType === 'increase'
                  ? 'bg-emerald-50 text-emerald-700'
                  : resolvedChangeType === 'decrease'
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {resolvedChangeType === 'increase' && <TrendingUp className="h-3 w-3 stroke-[2.5]" />}
              {resolvedChangeType === 'decrease' && <TrendingDown className="h-3 w-3 stroke-[2.5]" />}
              {resolvedChangeType === 'neutral' && <Minus className="h-3 w-3 stroke-[2.5]" />}
              {change}
            </span>
          )}

          {subtitle && (
            <span className="text-slate-500 font-medium truncate">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
