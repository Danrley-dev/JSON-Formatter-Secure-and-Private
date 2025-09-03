import { useEffect } from 'react';

interface UseKeyboardShortcutsProps {
  onOpenFindReplace: () => void;
  onFormat: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  isDialogOpen?: boolean;
}

export const useKeyboardShortcuts = ({
  onOpenFindReplace,
  onFormat,
  onUndo,
  onRedo,
  isDialogOpen = false
}: UseKeyboardShortcutsProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const isInInput = target.tagName === 'INPUT' ||
                       target.tagName === 'TEXTAREA' ||
                       target.contentEditable === 'true';

      if (event.ctrlKey && event.key === 'f') {
        event.preventDefault();
        onOpenFindReplace();
        return;
      }

      if (event.ctrlKey && event.key === 'Enter' && !isDialogOpen) {
        event.preventDefault();
        onFormat();
        return;
      }

      if (event.ctrlKey && event.key === 'z' && !event.shiftKey && !isDialogOpen && !isInInput && onUndo) {
        event.preventDefault();
        onUndo();
        return;
      }

      if (event.ctrlKey && ((event.key === 'z' && event.shiftKey) || event.key === 'y') && !isDialogOpen && !isInInput && onRedo) {
        event.preventDefault();
        onRedo();
        return;
      }

    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onOpenFindReplace, onFormat, onUndo, onRedo, isDialogOpen]);
};
