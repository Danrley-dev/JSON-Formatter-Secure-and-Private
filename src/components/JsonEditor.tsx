import { useState, useRef, forwardRef, useImperativeHandle } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Trash2, Clipboard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface JsonEditorProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  placeholder?: string;
  readOnly?: boolean;
  showActions?: boolean;
  label?: string;
  characterCount?: boolean;
}

export interface JsonEditorRef {
  focus: () => void;
  setSelection: (start: number, end: number, focus?: boolean) => void;
  getSelection: () => { start: number; end: number; };
}

export const JsonEditor = forwardRef<JsonEditorRef, JsonEditorProps>(({
  value,
  onChange,
  onKeyDown,
  placeholder = "Cole ou digite seu JSON aqui...",
  readOnly = false,
  showActions = true,
  label,
  characterCount = false
}, ref) => {
  const { toast } = useToast();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useImperativeHandle(ref, () => ({
    focus: () => textareaRef.current?.focus(),
    setSelection: (start: number, end: number, focus = true) => {
      if (textareaRef.current) {
        textareaRef.current.setSelectionRange(start, end);
        if (focus) {
          textareaRef.current.focus();
        }
      }
    },
    getSelection: () => {
      if (textareaRef.current) {
        return {
          start: textareaRef.current.selectionStart,
          end: textareaRef.current.selectionEnd
        };
      }
      return { start: 0, end: 0 };
    }
  }), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast({
        title: "Copiado!",
        description: "Conteúdo copiado para a área de transferência",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Erro ao copiar",
        description: "Não foi possível copiar o conteúdo",
        variant: "destructive"
      });
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      toast({
        title: "Colado!",
        description: "Conteúdo colado com sucesso",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Erro ao colar",
        description: "Não foi possível acessar a área de transferência",
        variant: "destructive"
      });
    }
  };

  const handleClear = () => {
    onChange('');
    textareaRef.current?.focus();
    toast({
      title: "Limpo!",
      description: "Conteúdo removido",
      variant: "default"
    });
  };

  return (
    <div className="flex flex-col h-full">
      {label && (
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-medium text-foreground">{label}</h3>
          {characterCount && (
            <span className="text-xs text-muted-foreground">
              {value.length} caracteres
            </span>
          )}
        </div>
      )}

      <div className="flex-1 relative">
        <div className="rounded-md border h-full min-h-[400px] bg-code-background">
          <Textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            readOnly={readOnly}
            className="json-editor resize-none h-full min-h-[400px] scrollbar-thin border-0 bg-transparent p-4"
            style={{ 
              fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, monospace',
              fontSize: '14px',
              lineHeight: '1.5'
            }}
          />
        </div>
      </div>

      {showActions && (
        <div className="flex gap-2 mt-3 pt-3 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            disabled={!value}
            className="flex items-center gap-2"
          >
            <Copy className="h-4 w-4" />
            Copiar
          </Button>
          
          {!readOnly && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handlePaste}
                className="flex items-center gap-2"
              >
                <Clipboard className="h-4 w-4" />
                Colar
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                disabled={!value}
                className="flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Limpar
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
});
