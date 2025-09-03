import { useState, useRef, useCallback, useEffect } from 'react';
import { Header } from '@/components/Header';
import { JsonEditor, JsonEditorRef } from '@/components/JsonEditor';
import { JsonOutput } from '@/components/JsonOutput';
import { CenterActions } from '@/components/CenterActions';
import { FindReplaceDialog } from '@/components/FindReplaceDialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useJsonFormatter } from '@/hooks/useJsonFormatter';
import { useFindReplace } from '@/hooks/useFindReplace';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useUndoRedo } from '@/hooks/useUndoRedo';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, CheckCircle } from 'lucide-react';

const Index = () => {
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const editorRef = useRef<JsonEditorRef>(null);
  const { toast } = useToast();

  const {
    value: inputText,
    setValue: setInputText,
    undo,
    redo,
    canUndo,
    canRedo
  } = useUndoRedo('');

  const { formatJson, compactJson, escapeJson, unescapeJson, error, clearError } = useJsonFormatter();
  const {
    state: findState,
    openDialog,
    closeDialog,
    updateSearchTerm,
    updateReplaceTerm,
    toggleRegex,
    toggleCaseSensitive,
    toggleWholeWords,
    findMatches,
    goToNext,
    goToPrevious,
    replaceOne,
    replaceAll,
    reset: resetFind
  } = useFindReplace();

  const handleFormat = useCallback(async () => {
    if (!inputText.trim()) {
      toast({
        title: "Aviso",
        description: "Digite algum JSON para formatar",
        variant: "default"
      });
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const formatted = formatJson(inputText);
      if (formatted) {
        setOutputText(formatted);
        toast({
          title: "JSON formatado com sucesso!",
          description: "O JSON foi formatado e está pronto para uso",
          variant: "default"
        });
      }
      setIsProcessing(false);
    }, 100);
  }, [inputText, formatJson, toast]);

  const handleCompact = useCallback(async () => {
    if (!inputText.trim()) {
      toast({
        title: "Aviso",
        description: "Digite algum JSON para compactar",
        variant: "default"
      });
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const compacted = compactJson(inputText);
      if (compacted) {
        setOutputText(compacted);
        toast({
          title: "JSON compactado com sucesso!",
          description: "Espaços em branco removidos",
          variant: "default"
        });
      }
      setIsProcessing(false);
    }, 100);
  }, [inputText, compactJson, toast]);

  const handleEscape = useCallback(async () => {
    if (!inputText.trim()) {
      toast({
        title: "Aviso",
        description: "Digite algum texto para fazer escape",
        variant: "default"
      });
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const escaped = escapeJson(inputText);
      if (escaped) {
        setOutputText(escaped);
        toast({
          title: "Escape realizado com sucesso!",
          description: "Caracteres especiais foram escapados",
          variant: "default"
        });
      }
      setIsProcessing(false);
    }, 100);
  }, [inputText, escapeJson, toast]);

  const handleUnescape = useCallback(async () => {
    if (!inputText.trim()) {
      toast({
        title: "Aviso",
        description: "Digite algum texto para fazer unescape",
        variant: "default"
      });
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const unescaped = unescapeJson(inputText);
      if (unescaped) {
        setOutputText(unescaped);
        toast({
          title: "Unescape realizado com sucesso!",
          description: "Strings escaped foram convertidas",
          variant: "default"
        });
      }
      setIsProcessing(false);
    }, 100);
  }, [inputText, unescapeJson, toast]);

  const handleInputChange = useCallback((value: string) => {
    setInputText(value);
    clearError();

    if (findState.isOpen && findState.searchTerm) {
      findMatches(value);
    }
  }, [clearError, findState.isOpen, findState.searchTerm, findMatches]);

  const handleReplaceOne = useCallback(() => {
    replaceOne(inputText, (newText, position) => {
      setInputText(newText);

      setTimeout(() => {
        editorRef.current?.setSelection(position, position + findState.replaceTerm.length);
      }, 0);

      findMatches(newText);
    });
  }, [inputText, replaceOne, findState.replaceTerm, findMatches]);

  const handleReplaceAll = useCallback(() => {
    const count = replaceAll(inputText, (newText) => {
      setInputText(newText);
      findMatches(newText);
    });

    if (count > 0) {
      toast({
        title: "Substituições realizadas",
        description: `${count} ocorrência${count > 1 ? 's' : ''} substituída${count > 1 ? 's' : ''}`,
        variant: "default"
      });
    }
  }, [inputText, replaceAll, findMatches, toast]);

  useEffect(() => {
    if (findState.isOpen && findState.searchTerm) {
      findMatches(inputText);
    }
  }, [findState.searchTerm, findState.caseSensitive, findState.wholeWords, findState.useRegex, inputText, findMatches, findState.isOpen]);

  useKeyboardShortcuts({
    onOpenFindReplace: openDialog,
    onFormat: handleFormat,
    onUndo: undo,
    onRedo: redo,
    isDialogOpen: findState.isOpen
  });

  return (
    <div className="min-h-screen bg-background">
      <Header onOpenFindReplace={openDialog} />

      <main className="container mx-auto px-4 py-6">
        {error && (
          <Alert className="mb-6 border-destructive/50 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Erro no JSON:</strong> {error.message}
              {error.line && error.column && (
                <span> (próximo da linha {error.line}, coluna {error.column})</span>
              )}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
          <div className="lg:col-span-5">
            <JsonEditor
              ref={editorRef}
              value={inputText}
              onChange={handleInputChange}
              label="JSON de entrada"
              placeholder="Cole ou digite seu JSON aqui..."
              characterCount={true}
              showActions={true}
            />
          </div>

          <div className="lg:col-span-2 flex items-center justify-center">
            <CenterActions
              onFormat={handleFormat}
              onCompact={handleCompact}
              onEscape={handleEscape}
              onUnescape={handleUnescape}
              disabled={!inputText.trim()}
              isProcessing={isProcessing}
            />
          </div>

          <div className="lg:col-span-5">
            <JsonOutput
              value={outputText}
              label="JSON formatado (somente leitura)"
              isEmpty={!outputText}
            />
          </div>
        </div>

        <div className="mt-8 p-4 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <h3 className="font-medium text-success mb-1">
                100% Seguro e Privado
              </h3>
              <p className="text-muted-foreground">
                Todo o processamento ocorre localmente no seu navegador.
                Nenhum dado é enviado para servidores externos ou armazenado permanentemente.
                Ao recarregar a página, todo o conteúdo é perdido.
              </p>
            </div>
          </div>
        </div>
      </main>

      <FindReplaceDialog
        isOpen={findState.isOpen}
        onClose={closeDialog}
        state={findState}
        onSearchTermChange={updateSearchTerm}
        onReplaceTermChange={updateReplaceTerm}
        onToggleRegex={toggleRegex}
        onToggleCaseSensitive={toggleCaseSensitive}
        onToggleWholeWords={toggleWholeWords}
        onNext={goToNext}
        onPrevious={goToPrevious}
        onReplace={handleReplaceOne}
        onReplaceAll={handleReplaceAll}
        onReset={resetFind}
      />
    </div>
  );
};

export default Index;
