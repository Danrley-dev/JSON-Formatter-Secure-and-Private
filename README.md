# Formatador de JSON - Seguro e Privado

Um formatador de JSON 100% client-side, focado em segurança e privacidade, desenvolvido em React.

## 🤝 Contribuição

Este projeto é open source. Qualquer pessoa pode contribuir com melhorias, correções ou novas funcionalidades. 
Nosso objetivo é construir, em conjunto, uma ferramenta confiável e segura para desenvolvedores do mundo todo.


## 🔒 Características de Segurança

- **100% Client-Side**: Todo processamento ocorre localmente no navegador
- **Zero Telemetria**: Nenhum dado é enviado para servidores externos
- **Sem Persistência**: Conteúdo não é salvo em localStorage/sessionStorage
- **Sem Dependências Externas**: Nenhuma requisição de rede durante o uso
- **Conteúdo Efêmero**: Dados são perdidos ao recarregar a página

## ✨ Funcionalidades

### Formatação de JSON
- ✅ **Formatar JSON**: Indentação com 2 espaços (Ctrl + Enter)
- ✅ **Compactar JSON**: Remove espaços em branco desnecessários
- ✅ **Validação com Erro Detalhado**: Mostra linha e coluna do erro
- ✅ **Preservação do Input**: Texto original mantido mesmo com erros
- ✅ **Escape JSON**: Converte caracteres especiais em sequências seguras
- ✅ **Unescape JSON**: Reverte sequências escapadas para texto legível
- ✅ **Compatibilidade**: Suporte a caracteres Unicode e sequências comuns

### Buscar e Substituir (Ctrl + F)
- ✅ **Busca Simples**: Texto literal
- ✅ **Expressões Regulares**: Suporte completo a regex
- ✅ **Opções de Busca**:
  - Diferenciar maiúsc./minúsc.
  - Somente palavras inteiras
- ✅ **Navegação**: Anterior/Próximo resultado
- ✅ **Substituição**: Individual ou todas as ocorrências
- ✅ **Contador de Resultados**: "X de Y" resultados

### Interface e Usabilidade
- ✅ **Layout Responsivo**: 3 colunas no desktop, empilhado no mobile
- ✅ **Tema Claro/Escuro**: Alternância automática
- ✅ **Ações Auxiliares**: Copiar, Colar, Limpar
- ✅ **Atalhos de Teclado**: Navegação completa por teclado
- ✅ **Fonte Monoespaçada**: Editor otimizado para código
- ✅ **Contador de Caracteres**: Feedback visual

## ⌨️ Atalhos de Teclado

### Globais
- `Ctrl + F`: Abrir buscar/substituir
- `Ctrl + Enter`: Formatar JSON
- `Esc`: Fechar modais

### No Modal de Buscar/Substituir
- `Enter`: Próximo resultado
- `Shift + Enter`: Resultado anterior
- `Alt + R`: Substituir atual
- `Alt + A`: Substituir tudo
- `Esc`: Fechar modal

## 🚀 Como Usar

### Instalação e Desenvolvimento

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

### Uso Básico

1. **Cole ou digite JSON** no painel esquerdo
2. **Clique em "Formatar JSON"** ou pressione `Ctrl + Enter`
3. **JSON formatado aparece** no painel direito
4. **Use os botões auxiliares** para copiar, colar ou limpar

### Buscar e Substituir

1. **Pressione `Ctrl + F`** para abrir o modal
2. **Digite o termo** a buscar
3. **Configure opções** (regex, case-sensitive, etc.)
4. **Navegue pelos resultados** com Enter/Shift+Enter
5. **Substitua individual** (`Alt + R`) ou **todas** (`Alt + A`)

## 🛡️ Implementação de Segurança

### Headers de Segurança Recomendados

Para deploy em produção, configure os seguintes headers:

```nginx
# Nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none';" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer" always;
add_header Permissions-Policy "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()" always;
```

### Vercel (vercel.json)

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none';"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "no-referrer"
        }
      ]
    }
  ]
}
```

### Netlify (_headers)

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none';
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()
```

## 📊 Limites e Performance

- **Tamanho máximo recomendado**: ~5MB de texto JSON
- **Formatação instantânea**: Para arquivos pequenos/médios
- **Memory usage**: Otimizado com React.memo e useCallback
- **Bundle size**: ~400KB comprimido (shadcn/ui + dependências)

## 🏗️ Arquitetura

### Estrutura de Componentes

```
src/
├── components/
│   ├── Header.tsx              # Cabeçalho com navegação
│   ├── JsonEditor.tsx          # Editor de entrada
│   ├── JsonOutput.tsx          # Saída formatada
│   ├── CenterActions.tsx       # Botões centrais
│   └── FindReplaceDialog.tsx   # Modal de buscar/substituir
├── hooks/
│   ├── useJsonFormatter.ts     # Lógica de formatação
│   ├── useFindReplace.ts       # Lógica de busca/substituição
│   ├── useTheme.ts             # Gerenciamento de tema
│   └── useKeyboardShortcuts.ts # Atalhos globais
└── pages/
    └── Index.tsx               # Página principal
```

### Hooks Principais

- **`useJsonFormatter`**: Parse/stringify com tratamento de erros
- **`useFindReplace`**: Busca com regex, navegação e substituição
- **`useTheme`**: Tema claro/escuro com persistência mínima
- **`useKeyboardShortcuts`**: Atalhos globais da aplicação

## 🧪 Testes

### Testes Unitários (hooks)

```bash
# Executar testes
npm test

# Coverage
npm run test:coverage
```

### Casos de Teste Cobertos

- ✅ **useJsonFormatter**: Parse válido/inválido, formatação, compactação
- ✅ **useFindReplace**: Busca simples, regex, case-sensitive, replace/replaceAll
- ✅ **Acessibilidade**: Tab order, aria-labels, contraste

## 🔧 Tecnologias Utilizadas

- **React 18** + **TypeScript**
- **shadcn/ui** (componentes)
- **Tailwind CSS** (estilização)
- **Vite** (build tool)
- **Lucide React** (ícones)

## 📝 Licença

Este projeto foi desenvolvido com foco em segurança e privacidade. Use livremente respeitando os princípios de não-telemetria e processamento local.

---

**⚠️ Aviso Importante**: Este formatador não faz nenhuma requisição de rede durante o uso normal. Todo processamento é local e nenhum dado é armazenado permanentemente.
