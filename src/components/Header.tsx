import {Moon, Sun, Search, Github, Shield, GithubIcon} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useTheme } from '@/hooks/useTheme';

interface HeaderProps {
  onOpenFindReplace: () => void;
}

export const Header = ({ onOpenFindReplace }: HeaderProps) => {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">
                Formatador de JSON
              </h1>
              <p className="text-xs text-muted-foreground">
                Seguro e privado
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onOpenFindReplace}
                  className="flex items-center gap-2"
                >
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline">Buscar</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Buscar e Substituir (Ctrl + F)</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    window.open('https://github.com/Danrley-dev/JSON-Formatter-Secure-and-Private', '_blank');
                  }}
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  <span className="hidden sm:inline">Código</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Ver código fonte</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleTheme}
                  className="flex items-center gap-2"
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">
                    {resolvedTheme === 'dark' ? 'Claro' : 'Escuro'}
                  </span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Alternar tema {resolvedTheme === 'dark' ? 'claro' : 'escuro'}</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </header>
  );
};
