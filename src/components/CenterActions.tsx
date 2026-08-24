import { Button } from '@/components/ui/button';
import { ArrowRight, Minimize2, Settings, Link, Unlink } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface CenterActionsProps {
  onFormat: () => void;
  onCompact: () => void;
  onEscape: () => void;
  onUnescape: () => void;
  onSettings?: () => void;
  disabled?: boolean;
  isProcessing?: boolean;
}

export const CenterActions = ({
  onFormat,
  onCompact,
  onEscape,
  onUnescape,
  onSettings,
  disabled = false,
  isProcessing = false
}: CenterActionsProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-4 lg:sticky lg:top-24">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            onClick={onFormat}
            disabled={disabled || isProcessing}
            size="lg"
            className="relative h-12 px-6 min-w-[180px] bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-medium shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <ArrowRight className="h-5 w-5 mr-2" />
            {isProcessing ? 'Formatando...' : 'Formatar JSON'}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Formatar JSON (Ctrl + Enter)</p>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            onClick={onCompact}
            disabled={disabled || isProcessing}
            variant="outline"
            size="sm"
            className="min-w-[140px]"
          >
            <Minimize2 className="h-4 w-4 mr-2" />
            Compactar
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Remover espaços em branco</p>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            onClick={onEscape}
            disabled={disabled || isProcessing}
            variant="outline"
            size="sm"
            className="min-w-[140px]"
          >
            <Link className="h-4 w-4 mr-2" />
            Escape
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Escapar caracteres especiais</p>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            onClick={onUnescape}
            disabled={disabled || isProcessing}
            variant="outline"
            size="sm"
            className="min-w-[140px]"
          >
            <Unlink className="h-4 w-4 mr-2" />
            Unescape
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Converter strings escaped</p>
        </TooltipContent>
      </Tooltip>

      <div className="text-center mt-4">
        <p className="text-xs text-muted-foreground max-w-[200px] leading-relaxed">
          🔒 Processamento local
        </p>
        <p className="text-xs text-muted-foreground max-w-[200px] leading-relaxed">
          Nada é enviado para servidores
        </p>
      </div>

      <div className="text-center mt-2">
        <p className="text-xs text-muted-foreground">
          <kbd className="px-1.5 py-0.5 text-xs bg-muted rounded border">Ctrl</kbd> +
          <kbd className="px-1.5 py-0.5 text-xs bg-muted rounded border ml-1">F</kbd> = Busca do navegador
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          <kbd className="px-1.5 py-0.5 text-xs bg-muted rounded border">Ctrl</kbd> +
          <kbd className="px-1.5 py-0.5 text-xs bg-muted rounded border ml-1">Enter</kbd> = Formatar
        </p>
      </div>
    </div>
  );
};
