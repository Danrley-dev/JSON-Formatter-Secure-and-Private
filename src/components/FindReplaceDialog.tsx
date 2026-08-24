import { useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Search,
  Replace,
  ChevronUp,
  ChevronDown,
  X,
  RotateCcw
} from 'lucide-react';
import { FindReplaceState } from '@/hooks/useFindReplace';

interface FindReplaceDialogProps {
  isOpen: boolean;
  onClose: () => void;
  state: FindReplaceState;
  onSearchTermChange: (term: string) => void;
  onReplaceTermChange: (term: string) => void;
  onToggleRegex: () => void;
  onToggleCaseSensitive: () => void;
  onToggleWholeWords: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReplace: () => void;
  onReplaceAll: () => void;
  onReset: () => void;
}

export const FindReplaceDialog = ({
  isOpen,
  onClose,
  state,
  onSearchTermChange,
  onReplaceTermChange,
  onToggleRegex,
  onToggleCaseSensitive,
  onToggleWholeWords,
  onNext,
  onPrevious,
  onReplace,
  onReplaceAll,
  onReset
}: FindReplaceDialogProps) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
        e.preventDefault();
        if (e.shiftKey) {
          onPrevious();
        } else {
          onNext();
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
    }

    if (e.altKey) {
      switch (e.key.toLowerCase()) {
        case 'r':
          e.preventDefault();
          onReplace();
          break;
        case 'a':
          e.preventDefault();
          onReplaceAll();
          break;
      }
    }
  };

  const displayCount = state.regexError
    ? ''
    : state.totalMatches > 0
    ? `${state.currentIndex + 1} de ${state.totalMatches}`
    : state.searchTerm && !state.totalMatches
      ? 'Nenhum resultado'
      : '';

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="sm:max-w-[500px] max-h-[90vh] overflow-auto"
        onKeyDown={handleKeyDown}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
        }}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Buscar e Substituir
          </DialogTitle>
          <DialogDescription className="sr-only">
            Busque ocorrências no JSON de entrada e substitua uma ou todas elas.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="search-input">Buscar</Label>
            <div className="flex gap-2">
              <Input
                id="search-input"
                ref={searchInputRef}
                value={state.searchTerm}
                onChange={(e) => onSearchTermChange(e.target.value)}
                placeholder="Digite o texto a buscar..."
                className="flex-1"
                aria-invalid={Boolean(state.regexError)}
                aria-describedby={state.regexError ? 'search-error' : undefined}
              />
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onPrevious}
                  disabled={state.totalMatches === 0}
                  title="Anterior (Shift + Enter)"
                >
                  <ChevronUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onNext}
                  disabled={state.totalMatches === 0}
                  title="Próximo (Enter)"
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
            {displayCount && (
              <p className="text-xs text-muted-foreground">{displayCount}</p>
            )}
            {state.regexError && (
              <p id="search-error" className="text-xs text-destructive" role="alert">
                {state.regexError}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="replace-input">Substituir por</Label>
            <div className="flex gap-2">
              <Input
                id="replace-input"
                value={state.replaceTerm}
                onChange={(e) => onReplaceTermChange(e.target.value)}
                placeholder="Digite o texto de substituição..."
                className="flex-1"
              />
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onReplace}
                  disabled={state.currentIndex === -1}
                  title="Substituir (Alt + R)"
                >
                  <Replace className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-3 p-3 bg-muted/50 rounded-md">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="case-sensitive"
                checked={state.caseSensitive}
                onCheckedChange={onToggleCaseSensitive}
              />
              <Label htmlFor="case-sensitive" className="text-sm">
                Diferenciar maiúsc./minúsc.
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="whole-words"
                checked={state.wholeWords}
                onCheckedChange={onToggleWholeWords}
                disabled={state.useRegex}
              />
              <Label htmlFor="whole-words" className="text-sm">
                Somente palavras inteiras
                {state.useRegex && (
                  <span className="text-xs text-muted-foreground ml-1">
                    (desabilitado no modo regex)
                  </span>
                )}
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="use-regex"
                checked={state.useRegex}
                onCheckedChange={onToggleRegex}
              />
              <Label htmlFor="use-regex" className="text-sm">
                Usar expressão regular
              </Label>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <div className="flex gap-2">
              <Button
                variant="default"
                onClick={onReplaceAll}
                disabled={state.totalMatches === 0}
                title="Substituir tudo (Alt + A)"
              >
                Substituir tudo
              </Button>
              <Button
                variant="outline"
                onClick={onReset}
                disabled={!state.searchTerm && !state.replaceTerm}
                title="Limpar campos"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Limpar
              </Button>
            </div>

            <Button variant="outline" onClick={onClose}>
              <X className="h-4 w-4 mr-2" />
              Fechar
            </Button>
          </div>

          <div className="text-xs text-muted-foreground bg-muted/30 p-2 rounded">
            <p><strong>Atalhos:</strong></p>
            <p>Enter = Próximo | Shift+Enter = Anterior | Alt+R = Substituir | Alt+A = Substituir tudo | Esc = Fechar</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
