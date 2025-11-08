// Sorting Component Types
export type SortDirection = 'asc' | 'desc' | null;

export interface SortOption {
  label: string;
  value: string;
  description?: string;
}

export interface SortState {
  sortBy: string | null;
  direction: SortDirection;
}

// Simplified Sorting Props
export interface SimpleSortingProps {
    options: SortOption[];
    currentSort: SortState;
    onSortChange: (sortBy: string, direction: SortDirection) => void;
    className?: string;
    placeholder?: string;
    disabled?: boolean;
}

export const sortOptions: SortOption[] = [
  {
    label: "Name",
    value: "mission_name",
    description: "Sort alphabetically by name",
  },
  {
    label: "Date",
    value: "launch_date_utc",
    description: "Sort by date (newest/oldest)",
  },
  {
    label: "Rocket Type",
    value: "rocket_type",
    description: "Sort by rocket type",
  },
];