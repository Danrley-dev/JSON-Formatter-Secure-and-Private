import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

interface JsonOutputProps {
  value: string;
  label?: string;
  isEmpty?: boolean;
}

export const JsonOutput = ({ value, label = "JSON formatado (somente leitura)", isEmpty = false }: JsonOutputProps) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast({
        title: "Copiado!",
        description: "JSON formatado copiado para a área de transferência",
        variant: "default"
      });
      
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Erro ao copiar",
        description: "Não foi possível copiar o conteúdo",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium text-foreground">{label}</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          disabled={!value}
          className="flex items-center gap-2"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-success" />
              Copiado
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copiar
            </>
          )}
        </Button>
      </div>

      <div className="flex-1 relative">
        <div 
          className="json-output rounded-md border p-4 h-full min-h-[400px] overflow-auto scrollbar-thin"
          style={{ 
            fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, monospace',
            fontSize: '14px',
            lineHeight: '1.5'
          }}
        >
          {isEmpty ? (
            <div className="text-muted-foreground italic text-center mt-8">
              O JSON formatado aparecerá aqui...
            </div>
          ) : (
            <pre className="whitespace-pre-wrap break-words text-foreground">
              {value}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};