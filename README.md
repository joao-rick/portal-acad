# Portal Acadêmico

Protótipo didático em TypeScript. Estudantes e conexões são fictícios; o grafo não representa o campus real.

## Executar

Requer Node.js 20 ou superior.

```sh
npm install
npm run dev
npm test
npm run typecheck
npm run build
```

As regras ficam em `src/services`, `src/domain`, coleções e estruturas de dados; a apresentação DOM fica em `src/ui`. Erros de domínio esperados são apresentados ao usuário. Falhas inesperadas são registradas no console (`console.error`) e recebem uma mensagem genérica na interface, nunca um resultado de sucesso.

O cadastro valida todos os campos antes de modificar estruturas. O serviço coordena repositório, índice e invalidação de cache em memória; isso não constitui transação de banco de dados. A matrícula textual é a identidade oficial; a BST converte para `number`, índice experimental que pode perder zeros iniciais e não deve decidir identidade ou duplicidade.

O grafo retorna `null` tanto para vértices inexistentes quanto para ausência de rota; o serviço verifica vértices antes de chamar BFS e lança `SectorNotFoundError` para distinguir setor desconhecido de setor existente desconectado.

Os testes unitários estão em `tests/unit`. Cada caso cria estado local independente. Contagem: 11 casos `it` explícitos em sete grupos; sem testes parametrizados.
