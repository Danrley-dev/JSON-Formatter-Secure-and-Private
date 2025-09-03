import { useState, useCallback } from 'react';

interface JsonError {
  message: string;
  line?: number;
  column?: number;
}

interface UseJsonFormatterReturn {
  formatJson: (input: string) => string;
  compactJson: (input: string) => string;
  escapeJson: (input: string) => string;
  unescapeJson: (input: string) => string;
  error: JsonError | null;
  clearError: () => void;
}

export const useJsonFormatter = (): UseJsonFormatterReturn => {
  const [error, setError] = useState<JsonError | null>(null);

  const parseJsonWithErrorInfo = useCallback((input: string) => {
    try {
      return JSON.parse(input);
    } catch (err) {
      if (err instanceof SyntaxError) {
        const match = err.message.match(/position (\d+)/);
        let line = 1;
        let column = 1;

        if (match) {
          const position = parseInt(match[1], 10);
          const lines = input.substring(0, position).split('\n');
          line = lines.length;
          column = lines[lines.length - 1].length + 1;
        }

        throw {
          message: `Erro de sintaxe JSON: ${err.message}`,
          line,
          column
        };
      }
      throw { message: `Erro desconhecido: ${err}` };
    }
  }, []);

  const formatJson = useCallback((input: string): string => {
    setError(null);

    if (!input.trim()) {
      return '';
    }

    try {
      const parsed = parseJsonWithErrorInfo(input);
      return JSON.stringify(parsed, null, 2);
    } catch (err) {
      setError(err as JsonError);
      return '';
    }
  }, [parseJsonWithErrorInfo]);

  const compactJson = useCallback((input: string): string => {
    setError(null);

    if (!input.trim()) {
      return '';
    }

    try {
      const parsed = parseJsonWithErrorInfo(input);
      return JSON.stringify(parsed);
    } catch (err) {
      setError(err as JsonError);
      return '';
    }
  }, [parseJsonWithErrorInfo]);

  const escapeJson = useCallback((input: string): string => {
    setError(null);

    if (!input.trim()) {
      return '';
    }

    try {
      const escapeString = (str: string, type: 'json' | 'html' | 'url' = 'json'): string => {
        let result = str;

        if (type === 'json') {
          result = result
            .replace(/\\/g, '\\\\')
            .replace(/"/g, '\\"')
            .replace(/\n/g, '\\n')
            .replace(/\r/g, '\\r')
            .replace(/\t/g, '\\t')
            .replace(/\f/g, '\\f')
            .replace(/\//g, '\\/')
            .replace(/[\u0000-\u001F\u007F-\u009F]/g, (char) => {
              const code = char.charCodeAt(0);
              if (code === 8) return '\\b';
              return '\\u' + ('0000' + code.toString(16)).slice(-4);
            })
            .replace(/[^\x00-\x7F]/g, (char) => {
              return '\\u' + ('0000' + char.charCodeAt(0).toString(16)).slice(-4);
            });
        } else if (type === 'html') {
          result = result
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;')
            .replace(/[^\x00-\x7F]/g, (char) => {
              return '&#' + char.charCodeAt(0) + ';';
            });
        } else if (type === 'url') {
          result = encodeURIComponent(result);
        }

        return result;
      };

      try {
        const parsed = parseJsonWithErrorInfo(input);

        const escapeValue = (value: any): any => {
          if (typeof value === 'string') {
            if (value.includes('<') && value.includes('>')) {
              return escapeString(value, 'html');
            } else if (value.includes('://')) {
              return escapeString(value, 'url');
            } else {
              return escapeString(value, 'json');
            }
          } else if (Array.isArray(value)) {
            return value.map(escapeValue);
          } else if (value && typeof value === 'object') {
            const escapedObj: any = {};
            for (const [key, val] of Object.entries(value)) {
              escapedObj[key] = escapeValue(val);
            }
            return escapedObj;
          }
          return value;
        };

        const escapedData = escapeValue(parsed);
        return JSON.stringify(escapedData, null, 2);

      } catch {
        return escapeString(input, 'json');
      }
    } catch (err) {
      setError(err as JsonError);
      return '';
    }
  }, [parseJsonWithErrorInfo]);

  const unescapeJson = useCallback((input: string): string => {
    setError(null);

    if (!input.trim()) {
      return '';
    }

    try {
      const unescapeString = (str: string): string => {
        let result = str;

        result = result
          .replace(/\\"/g, '"')
          .replace(/\\\\/g, '\\')
          .replace(/\\n/g, '\n')
          .replace(/\\r/g, '\r')
          .replace(/\\t/g, '\t')
          .replace(/\\b/g, '\b')
          .replace(/\\f/g, '\f')
          .replace(/\\\//g, '/')
          .replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
            return String.fromCharCode(parseInt(hex, 16));
          });

        result = result
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&nbsp;/g, ' ')
          .replace(/&#(\d+);/g, (match, dec) => {
            return String.fromCharCode(parseInt(dec, 10));
          })
          .replace(/&#x([0-9a-fA-F]+);/g, (match, hex) => {
            return String.fromCharCode(parseInt(hex, 16));
          });

        try {
          result = decodeURIComponent(result);
        } catch {
        }

        return result;
      };

      let result = input;

      try {
        const parsed = parseJsonWithErrorInfo(input);

        const unescapeValue = (value: any): any => {
          if (typeof value === 'string') {
            return unescapeString(value);
          } else if (Array.isArray(value)) {
            return value.map(unescapeValue);
          } else if (value && typeof value === 'object') {
            const unescapedObj: any = {};
            for (const [key, val] of Object.entries(value)) {
              unescapedObj[key] = unescapeValue(val);
            }
            return unescapedObj;
          }
          return value;
        };

        const unescapedData = unescapeValue(parsed);
        result = JSON.stringify(unescapedData, null, 2);

      } catch {
        result = unescapeString(input);
      }

      return result;
    } catch (err) {
      setError(err as JsonError);
      return '';
    }
  }, [parseJsonWithErrorInfo]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    formatJson,
    compactJson,
    escapeJson,
    unescapeJson,
    error,
    clearError
  };
};
