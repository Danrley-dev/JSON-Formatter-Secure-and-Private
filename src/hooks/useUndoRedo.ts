import { useState, useCallback, useRef } from 'react';

interface UseUndoRedoReturn {
  value: string;
  setValue: (newValue: string) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  pushToHistory: (value: string) => void;
}

export const useUndoRedo = (initialValue: string = ''): UseUndoRedoReturn => {
  const [value, setCurrentValue] = useState(initialValue);
  const [history, setHistory] = useState<string[]>([initialValue]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const lastPushTime = useRef<number>(0);

  const pushToHistory = useCallback((newValue: string) => {
    const now = Date.now();
    const timeDiff = now - lastPushTime.current;

    if (timeDiff > 500 || Math.abs(newValue.length - value.length) > 10) {
      setHistory(prev => {
        const newHistory = [...prev.slice(0, currentIndex + 1), newValue];
        return newHistory.length > 50 ? newHistory.slice(-50) : newHistory;
      });
      setCurrentIndex(prev => Math.min(prev + 1, 49));
      lastPushTime.current = now;
    }
  }, [value.length, currentIndex]);

  const setValue = useCallback((newValue: string) => {
    setCurrentValue(newValue);
    pushToHistory(newValue);
  }, [pushToHistory]);

  const undo = useCallback(() => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setCurrentValue(history[newIndex]);
    }
  }, [currentIndex, history]);

  const redo = useCallback(() => {
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setCurrentValue(history[newIndex]);
    }
  }, [currentIndex, history]);

  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  return {
    value,
    setValue,
    undo,
    redo,
    canUndo,
    canRedo,
    pushToHistory
  };
};
