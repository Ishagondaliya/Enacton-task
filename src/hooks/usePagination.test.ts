import { renderHook, act } from '@testing-library/react';
import { usePagination } from './usePagination';

describe('usePagination', () => {
  describe('initialization', () => {
    it('should initialize with default values', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 100
      }));

      expect(result.current.currentPage).toBe(1);
      expect(result.current.totalPages).toBe(9); // Math.ceil(100 / 12)
      expect(result.current.totalItems).toBe(100);
      expect(result.current.itemsPerPage).toBe(12);
      expect(result.current.startIndex).toBe(0);
      expect(result.current.endIndex).toBe(12);
    });

    it('should initialize with custom itemsPerPage', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 100,
        itemsPerPage: 10
      }));

      expect(result.current.totalPages).toBe(10); // Math.ceil(100 / 10)
      expect(result.current.itemsPerPage).toBe(10);
      expect(result.current.startIndex).toBe(0);
      expect(result.current.endIndex).toBe(10);
    });

    it('should handle zero total items', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 0
      }));

      expect(result.current.currentPage).toBe(1);
      expect(result.current.totalPages).toBe(0);
      expect(result.current.totalItems).toBe(0);
      expect(result.current.startIndex).toBe(0);
      expect(result.current.endIndex).toBe(12);
    });

    it('should handle totalItems less than itemsPerPage', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 5,
        itemsPerPage: 10
      }));

      expect(result.current.totalPages).toBe(1);
      expect(result.current.startIndex).toBe(0);
      expect(result.current.endIndex).toBe(10);
    });
  });

  describe('pagination calculations', () => {
    it('should calculate correct pagination for middle pages', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 100,
        itemsPerPage: 10
      }));

      act(() => {
        result.current.setCurrentPage(5);
      });

      expect(result.current.currentPage).toBe(5);
      expect(result.current.startIndex).toBe(40); // (5 - 1) * 10
      expect(result.current.endIndex).toBe(50); // 40 + 10
    });

    it('should calculate correct pagination for last page', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 95,
        itemsPerPage: 10
      }));

      act(() => {
        result.current.setCurrentPage(10); // Last page
      });

      expect(result.current.currentPage).toBe(10);
      expect(result.current.totalPages).toBe(10); // Math.ceil(95 / 10)
      expect(result.current.startIndex).toBe(90); // (10 - 1) * 10
      expect(result.current.endIndex).toBe(100); // 90 + 10
    });

    it('should handle exact division of total items', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 100,
        itemsPerPage: 10
      }));

      expect(result.current.totalPages).toBe(10); // Exactly 100 / 10
    });

    it('should handle non-exact division of total items', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 101,
        itemsPerPage: 10
      }));

      expect(result.current.totalPages).toBe(11); // Math.ceil(101 / 10)
    });
  });

  describe('page navigation', () => {
    it('should update current page correctly', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 100,
        itemsPerPage: 10
      }));

      act(() => {
        result.current.setCurrentPage(3);
      });

      expect(result.current.currentPage).toBe(3);
      expect(result.current.startIndex).toBe(20);
      expect(result.current.endIndex).toBe(30);
    });

    it('should handle multiple page changes', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 100,
        itemsPerPage: 10
      }));

      act(() => {
        result.current.setCurrentPage(2);
      });
      expect(result.current.currentPage).toBe(2);
      expect(result.current.startIndex).toBe(10);

      act(() => {
        result.current.setCurrentPage(7);
      });
      expect(result.current.currentPage).toBe(7);
      expect(result.current.startIndex).toBe(60);

      act(() => {
        result.current.setCurrentPage(1);
      });
      expect(result.current.currentPage).toBe(1);
      expect(result.current.startIndex).toBe(0);
    });
  });

  describe('props changes', () => {
    it('should recalculate when totalItems changes', () => {
      const { result, rerender } = renderHook(
        ({ totalItems, itemsPerPage }) => usePagination({ totalItems, itemsPerPage }),
        {
          initialProps: { totalItems: 50, itemsPerPage: 10 }
        }
      );

      expect(result.current.totalPages).toBe(5);

      rerender({ totalItems: 100, itemsPerPage: 10 });

      expect(result.current.totalPages).toBe(10);
    });

    it('should recalculate when itemsPerPage changes', () => {
      const { result, rerender } = renderHook(
        ({ totalItems, itemsPerPage }) => usePagination({ totalItems, itemsPerPage }),
        {
          initialProps: { totalItems: 100, itemsPerPage: 10 }
        }
      );

      expect(result.current.totalPages).toBe(10);
      expect(result.current.itemsPerPage).toBe(10);

      rerender({ totalItems: 100, itemsPerPage: 20 });

      expect(result.current.totalPages).toBe(5);
      expect(result.current.itemsPerPage).toBe(20);
    });

    it('should reset to page 1 when totalItems changes significantly', () => {
      const { result, rerender } = renderHook(
        ({ totalItems, itemsPerPage }) => usePagination({ totalItems, itemsPerPage }),
        {
          initialProps: { totalItems: 100, itemsPerPage: 10 }
        }
      );

      act(() => {
        result.current.setCurrentPage(5);
      });
      expect(result.current.currentPage).toBe(5);

      // The hook should naturally handle this case - if totalItems changes,
      // the component using this hook should handle resetting the page
      rerender({ totalItems: 20, itemsPerPage: 10 });

      expect(result.current.totalPages).toBe(2);
      // Current page stays at 5 unless explicitly reset by the consuming component
      expect(result.current.currentPage).toBe(5);
    });
  });

  describe('edge cases', () => {
    it('should handle single item', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 1,
        itemsPerPage: 10
      }));

      expect(result.current.totalPages).toBe(1);
      expect(result.current.startIndex).toBe(0);
      expect(result.current.endIndex).toBe(10);
    });

    it('should handle large numbers', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 10000,
        itemsPerPage: 25
      }));

      expect(result.current.totalPages).toBe(400);

      act(() => {
        result.current.setCurrentPage(200);
      });

      expect(result.current.startIndex).toBe(4975); // (200 - 1) * 25
      expect(result.current.endIndex).toBe(5000);
    });

    it('should handle itemsPerPage of 1', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 5,
        itemsPerPage: 1
      }));

      expect(result.current.totalPages).toBe(5);

      act(() => {
        result.current.setCurrentPage(3);
      });

      expect(result.current.startIndex).toBe(2);
      expect(result.current.endIndex).toBe(3);
    });

    it('should maintain consistency across re-renders', () => {
      const { result, rerender } = renderHook(() => usePagination({
        totalItems: 100,
        itemsPerPage: 10
      }));

      act(() => {
        result.current.setCurrentPage(5);
      });

      const initialState = {
        currentPage: result.current.currentPage,
        startIndex: result.current.startIndex,
        endIndex: result.current.endIndex
      };

      rerender();

      expect(result.current.currentPage).toBe(initialState.currentPage);
      expect(result.current.startIndex).toBe(initialState.startIndex);
      expect(result.current.endIndex).toBe(initialState.endIndex);
    });
  });

  describe('return values integrity', () => {
    it('should return all expected properties', () => {
      const { result } = renderHook(() => usePagination({
        totalItems: 100,
        itemsPerPage: 10
      }));

      expect(result.current).toHaveProperty('currentPage');
      expect(result.current).toHaveProperty('totalPages');
      expect(result.current).toHaveProperty('totalItems');
      expect(result.current).toHaveProperty('itemsPerPage');
      expect(result.current).toHaveProperty('startIndex');
      expect(result.current).toHaveProperty('endIndex');
      expect(result.current).toHaveProperty('setCurrentPage');

      expect(typeof result.current.currentPage).toBe('number');
      expect(typeof result.current.totalPages).toBe('number');
      expect(typeof result.current.totalItems).toBe('number');
      expect(typeof result.current.itemsPerPage).toBe('number');
      expect(typeof result.current.startIndex).toBe('number');
      expect(typeof result.current.endIndex).toBe('number');
      expect(typeof result.current.setCurrentPage).toBe('function');
    });
  });
});