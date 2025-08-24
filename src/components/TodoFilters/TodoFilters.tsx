import { useState } from "react";
import SearchIcon from "../Icons/SearchIcon";
import FilterIcon from "../Icons/FilterIcon";


export type FilterType = "all" | "completed" | "pending";

interface TodoFiltersProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  totalCount: number;
  filteredCount: number;
}

const TodoFilters = ({
  activeFilter,
  onFilterChange,
  searchTerm,
  onSearchChange,
  totalCount,
  filteredCount,
}: TodoFiltersProps) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filters = [
    { key: "all" as FilterType, label: "All Tasks", color: "text-gray-600" },
    {
      key: "pending" as FilterType,
      label: "Pending",
      color: "text-yellow-600",
    },
    {
      key: "completed" as FilterType,
      label: "Completed",
      color: "text-green-600",
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Search */}
          <div className="relative flex-grow max-w-md">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search todos..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <FilterIcon />
                <span className="hidden sm:inline">Filter</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isFilterOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isFilterOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {filters.map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => {
                        onFilterChange(filter.key);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                        activeFilter === filter.key
                          ? "bg-blue-50 border-r-2 border-blue-500"
                          : ""
                      }`}
                    >
                      <span
                        className={`font-medium ${
                          activeFilter === filter.key
                            ? "text-blue-600"
                            : filter.color
                        }`}
                      >
                        {filter.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick filter buttons */}
            <div className="hidden md:flex gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => onFilterChange(filter.key)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeFilter === filter.key
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        {(searchTerm || activeFilter !== "all") && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Showing {filteredCount} of {totalCount} todos
              {searchTerm && (
                <span>
                  {" "}
                  for "<span className="font-medium">{searchTerm}</span>"
                </span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoFilters;
