# SECURITY-CHECKLIST.md — FFR do Brasil Technology

## Antes do desenvolvimento

- Verificar `git status`.
- Criar commit antes de grandes mudanças.
- Não apagar arquivos sem justificativa.
- Não expor dados sensíveis.
- Não colocar tokens, senhas ou chaves no código.

## Código

Verificar:

- Sem `console.log` desnecessário.
- Sem imports mortos.
- Sem componentes não usados.
- Sem erros TypeScript.
- Sem dependências suspeitas.
- Sem código copiado sem revisão.
- Sem links externos inseguros.

## Links

Todos os links externos devem usar, quando aplicável:

```html
rel="noopener noreferrer"
target="_blank"