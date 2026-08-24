import { useState, useCallback } from 'react';

export interface FindReplaceState {
  searchTerm: string;
  replaceTerm: string;
  useRegex: boolean;
  caseSensitive: boolean;
  wholeWords: boolean;
  isOpen: boolean;
  currentIndex: number;
  totalMatches: number;
  matches: { start: number; end: number; }[];
  regexError: string | null;
}

interface UseFindReplaceReturn {
  state: FindReplaceState;
  openDialog: () => void;
  closeDialog: () => void;
  updateSearchTerm: (term: string) => void;
  updateReplaceTerm: (term: string) => void;
  toggleRegex: () => void;
  toggleCaseSensitive: () => void;
  toggleWholeWords: () => void;
  findMatches: (text: string, startAt?: number) => void;
  goToNext: () => void;
  goToPrevious: () => void;
  replaceOne: (text: string, onReplace: (newText: string, position: number) => void) => void;
  replaceAll: (text: string, onReplace: (newText: string) => void) => number;
  reset: () => void;
}

export const useFindReplace = (): UseFindReplaceReturn => {
  const [state, setState] = useState<FindReplaceState>({
    searchTerm: '',
    replaceTerm: '',
    useRegex: false,
    caseSensitive: false,
    wholeWords: false,
    isOpen: false,
    currentIndex: -1,
    totalMatches: 0,
    matches: [],
    regexError: null
  });

  const createRegexFromTerm = useCallback((term: string, caseSensitive: boolean, wholeWords: boolean, useRegex: boolean) => {
    if (!term) return null;

    try {
      let pattern = term;

      if (!useRegex) {
        pattern = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }

      if (wholeWords && !useRegex) {
        pattern = `\\b${pattern}\\b`;
      }

      const flags = `g${caseSensitive ? '' : 'i'}`;
      return new RegExp(pattern, flags);
    } catch (error) {
      return null;
    }
  }, []);

  const findMatches = useCallback((text: string, startAt = 0) => {
    if (!state.searchTerm) {
      setState(prev => ({
        ...prev,
        matches: [],
        totalMatches: 0,
        currentIndex: -1,
        regexError: null
      }));
      return;
    }

    const regex = createRegexFromTerm(state.searchTerm, state.caseSensitive, state.wholeWords, state.useRegex);

    if (!regex) {
      setState(prev => ({
        ...prev,
        matches: [],
        totalMatches: 0,
        currentIndex: -1,
        regexError: state.useRegex ? 'Expressão regular inválida' : null
      }));
      return;
    }

    if (!text) {
      setState(prev => ({
        ...prev,
        matches: [],
        totalMatches: 0,
        currentIndex: -1,
        regexError: null
      }));
      return;
    }

    const matches: { start: number; end: number; }[] = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      matches.push({
        start: match.index,
        end: match.index + match[0].length
      });

      if (match[0].length === 0) {
        regex.lastIndex++;
      }
    }

    const nextIndex = matches.findIndex(match => match.start >= startAt);

    setState(prev => ({
      ...prev,
      matches,
      totalMatches: matches.length,
      currentIndex: matches.length > 0
        ? nextIndex >= 0 ? nextIndex : 0
        : -1,
      regexError: null
    }));
  }, [state.searchTerm, state.caseSensitive, state.wholeWords, state.useRegex, createRegexFromTerm]);

  const goToNext = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentIndex: prev.totalMatches > 0
        ? (prev.currentIndex + 1) % prev.totalMatches
        : -1
    }));
  }, []);

  const goToPrevious = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentIndex: prev.totalMatches > 0
        ? prev.currentIndex <= 0
          ? prev.totalMatches - 1
          : prev.currentIndex - 1
        : -1
    }));
  }, []);

  const replaceOne = useCallback((text: string, onReplace: (newText: string, position: number) => void) => {
    if (state.currentIndex === -1 || state.matches.length === 0) return;

    const match = state.matches[state.currentIndex];
    const newText = text.substring(0, match.start) +
                   state.replaceTerm +
                   text.substring(match.end);

    onReplace(newText, match.start);
  }, [state.currentIndex, state.matches, state.replaceTerm]);

  const replaceAll = useCallback((text: string, onReplace: (newText: string) => void): number => {
    if (!state.searchTerm || state.matches.length === 0) return 0;

    const regex = createRegexFromTerm(state.searchTerm, state.caseSensitive, state.wholeWords, state.useRegex);

    if (!regex) return 0;

    const newText = text.replace(regex, () => state.replaceTerm);
    const replacementCount = state.matches.length;

    onReplace(newText);
    return replacementCount;
  }, [state.searchTerm, state.replaceTerm, state.caseSensitive, state.wholeWords, state.useRegex, state.matches, createRegexFromTerm]);

  return {
    state,
    openDialog: () => setState(prev => ({ ...prev, isOpen: true })),
    closeDialog: () => setState(prev => ({ ...prev, isOpen: false })),
    updateSearchTerm: (term: string) => setState(prev => ({ ...prev, searchTerm: term })),
    updateReplaceTerm: (term: string) => setState(prev => ({ ...prev, replaceTerm: term })),
    toggleRegex: () => setState(prev => ({ ...prev, useRegex: !prev.useRegex })),
    toggleCaseSensitive: () => setState(prev => ({ ...prev, caseSensitive: !prev.caseSensitive })),
    toggleWholeWords: () => setState(prev => ({ ...prev, wholeWords: !prev.wholeWords })),
    findMatches,
    goToNext,
    goToPrevious,
    replaceOne,
    replaceAll,
    reset: () => setState(prev => ({
      ...prev,
      searchTerm: '',
      replaceTerm: '',
      matches: [],
      totalMatches: 0,
      currentIndex: -1,
      regexError: null
    }))
  };
};
