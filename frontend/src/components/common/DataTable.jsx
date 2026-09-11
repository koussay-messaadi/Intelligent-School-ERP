import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, Inbox, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react';

/**
 * Reusable DataTable component with pagination, search, sorting, and action buttons.
 *
 * @param {Object} props
 * @param {Array<{key: string, label: string, render?: (value: any, row: any, index: number) => React.ReactNode, align?: 'left'|'center'|'right', sortable?: boolean}>} props.columns
 * @param {Array<Object>} props.data - Array of rows
 * @param {Function} [props.onRowClick] - Callback when row is clicked: (row, index) => void
 * @param {Array<{label: string, icon?: React.ComponentType, onClick: (row: any, index: number) => void, variant?: 'primary'|'danger'|'ghost'|'warning'}>} [props.actions]
 * @param {string} [props.title] - Optional table card title
 * @param {string} [props.subtitle] - Optional subtitle
 * @param {boolean} [props.searchable=true] - Whether to show search box
 * @param {string} [props.searchPlaceholder='Rechercher...']
 * @param {number} [props.pageSize=10] - Items per page
 * @param {string} [props.emptyMessage='Aucune donnée disponible']
 */
export const DataTable = ({
  columns = [],
  data = [],
  onRowClick,
  actions = [],
  title,
  subtitle,
  searchable = true,
  searchPlaceholder = 'Rechercher dans le tableau...',
  pageSize = 10,
  emptyMessage = 'Aucune donnée enregistrée pour le moment'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Filtrage par recherche
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const query = searchQuery.toLowerCase().trim();

    return data.filter((row) => {
      return columns.some((col) => {
        const val = row[col.key];
        if (val === null || val === undefined) return false;
        return String(val).toLowerCase().includes(query);
      });
    });
  }, [data, columns, searchQuery]);

  // Tri
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }

      return sortConfig.direction === 'asc'
        ? String(aVal).localeCompare(String(bVal), 'fr', { numeric: true })
        : String(bVal).localeCompare(String(aVal), 'fr', { numeric: true });
    });
  }, [filteredData, sortConfig]);

  // Pagination
  const totalItems = sortedData.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safeCurrentPage, pageSize]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          direction: prev.direction === 'asc' ? 'desc' : 'asc'
        };
      }
      return { key, direction: 'asc' };
    });
  };

  const getActionBtnClass = (variant) => {
    switch (variant) {
      case 'danger':
        return 'text-rose-600 hover:bg-rose-50 hover:text-rose-700 border-rose-200';
      case 'warning':
        return 'text-amber-600 hover:bg-amber-50 hover:text-amber-700 border-amber-200';
      case 'primary':
        return 'text-blue-600 hover:bg-blue-50 hover:text-blue-700 border-blue-200';
      case 'ghost':
      default:
        return 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* En-tête : Titre & Barre de recherche */}
      {(title || searchable) && (
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between border-b border-slate-100 bg-white">
          {title && (
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">{title}</h3>
              {subtitle && <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
          )}

          {searchable && (
            <div className="relative w-full sm:w-72 ml-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-slate-800 placeholder-slate-400"
              />
            </div>
          )}
        </div>
      )}

      {/* Conteneur Tableau Défilable (Responsive horizontal) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
              {columns.map((column) => {
                const isSortable = column.sortable !== false;
                const isSorted = sortConfig.key === column.key;

                return (
                  <th
                    key={column.key}
                    onClick={() => isSortable && handleSort(column.key)}
                    className={`py-3.5 px-4 sm:px-6 whitespace-nowrap ${
                      column.align === 'center'
                        ? 'text-center'
                        : column.align === 'right'
                        ? 'text-right'
                        : 'text-left'
                    } ${isSortable ? 'cursor-pointer select-none hover:bg-slate-100/70 transition-colors' : ''}`}
                    style={{ width: column.width }}
                  >
                    <div
                      className={`inline-flex items-center gap-1.5 ${
                        column.align === 'center'
                          ? 'justify-center'
                          : column.align === 'right'
                          ? 'justify-end'
                          : 'justify-start'
                      }`}
                    >
                      <span>{column.label}</span>
                      {isSortable && (
                        <span className="text-slate-400">
                          {isSorted ? (
                            sortConfig.direction === 'asc' ? (
                              <ChevronUp className="h-3.5 w-3.5 text-blue-600 stroke-[2.5]" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 text-blue-600 stroke-[2.5]" />
                            )
                          ) : (
                            <ArrowUpDown className="h-3 w-3 opacity-50 hover:opacity-100" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}

              {actions && actions.length > 0 && (
                <th className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIndex) => {
                const globalIndex = (safeCurrentPage - 1) * pageSize + rowIndex;
                return (
                  <tr
                    key={row.id || globalIndex}
                    onClick={() => onRowClick && onRowClick(row, globalIndex)}
                    className={`transition-colors duration-150 ${
                      rowIndex % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'
                    } hover:bg-blue-50/40 ${onRowClick ? 'cursor-pointer' : ''}`}
                  >
                    {columns.map((column) => {
                      const cellValue = row[column.key];
                      return (
                        <td
                          key={column.key}
                          className={`py-3.5 px-4 sm:px-6 whitespace-nowrap ${
                            column.align === 'center'
                              ? 'text-center'
                              : column.align === 'right'
                              ? 'text-right'
                              : 'text-left'
                          }`}
                        >
                          {column.render
                            ? column.render(cellValue, row, globalIndex)
                            : cellValue !== undefined && cellValue !== null
                            ? String(cellValue)
                            : <span className="text-slate-300">-</span>}
                        </td>
                      );
                    })}

                    {actions && actions.length > 0 && (
                      <td className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                          {actions.map((act, actIdx) => {
                            const ActionIcon = act.icon;
                            return (
                              <button
                                key={actIdx}
                                type="button"
                                title={act.label}
                                onClick={() => act.onClick(row, globalIndex)}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${getActionBtnClass(
                                  act.variant
                                )}`}
                              >
                                {ActionIcon && <ActionIcon className="h-3.5 w-3.5" />}
                                <span className="hidden md:inline">{act.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (actions?.length > 0 ? 1 : 0)}
                  className="py-12 text-center text-slate-400"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Inbox className="h-10 w-10 text-slate-300 stroke-[1.5]" />
                    <p className="text-sm font-medium text-slate-600">{emptyMessage}</p>
                    {searchQuery && (
                      <p className="text-xs text-slate-400">
                        Aucun résultat correspondant à « {searchQuery} »
                      </p>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalItems > 0 && (
        <div className="p-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/50 text-xs sm:text-sm text-slate-600">
          <div>
            Affichage de <span className="font-semibold text-slate-800">{Math.min((safeCurrentPage - 1) * pageSize + 1, totalItems)}</span> à{' '}
            <span className="font-semibold text-slate-800">{Math.min(safeCurrentPage * pageSize, totalItems)}</span> sur{' '}
            <span className="font-semibold text-slate-800">{totalItems}</span> éléments
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safeCurrentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                title="Page précédente"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    return (
                      page === 1 ||
                      page === totalPages ||
                      Math.abs(page - safeCurrentPage) <= 1
                    );
                  })
                  .map((page, idx, array) => {
                    const prev = array[idx - 1];
                    return (
                      <React.Fragment key={page}>
                        {prev && page - prev > 1 && (
                          <span className="px-1 text-slate-400">...</span>
                        )}
                        <button
                          type="button"
                          onClick={() => setCurrentPage(page)}
                          className={`h-8 w-8 rounded-lg text-xs font-semibold transition-colors ${
                            safeCurrentPage === page
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    );
                  })}
              </div>

              <button
                type="button"
                disabled={safeCurrentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                title="Page suivante"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DataTable;
