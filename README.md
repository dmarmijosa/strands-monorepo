# Strands Agents + API Gateway en un monorepo NestJS

[![NestJS 12](https://img.shields.io/badge/NestJS-12-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Strands Agents](https://img.shields.io/badge/Strands_Agents-1-2B2F36)](https://strandsagents.com/)

Ejemplo de un **agente de IA como microservicio**: un API Gateway HTTP que reenvía las peticiones por TCP a un microservicio que ejecuta un agente de [Strands Agents](https://strandsagents.com/) (SDK de TypeScript). Todo vive en un monorepo oficial de NestJS generado con la CLI.

```
Cliente ──HTTP──▶ apps/api-gateway (:3000) ──TCP──▶ apps/agent-service (:3001) ──▶ Strands Agent + tool ──▶ Amazon Bedrock
                                  libs/contracts (patrones y tipos compartidos)
```

## Estructura

| Carpeta | Qué hace |
| --- | --- |
| `apps/api-gateway` | Única entrada HTTP. Expone `POST /api/agent/ask`, valida, aplica timeout y traduce errores RPC a HTTP. |
| `apps/agent-service` | Microservicio TCP. Crea un `Agent` de Strands por petición con una tool tipada con Zod. |
| `libs/contracts` | Patrones de mensaje (`agent.ask`) y DTOs compartidos (`@app/contracts`). |

## Requisitos

- Node.js **22+** (lo exige `@strands-agents/sdk`)
- Credenciales de AWS con acceso a un modelo de Claude en Amazon Bedrock

## Puesta en marcha

```bash
npm install

# Credenciales (una de las dos)
export AWS_PROFILE=mi-perfil
# export AWS_BEARER_TOKEN_BEDROCK=...
export AWS_REGION=eu-west-1
# Opcional: export BEDROCK_MODEL_ID=global.anthropic.claude-sonnet-4-6

# Dos terminales
npm run start:agent
npm run start:gateway
```

## Probar

```bash
curl -X POST http://localhost:3000/api/agent/ask \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"Hoy hay tramontana, ¿a qué playa voy?"}'
```

| Situación | Respuesta |
| --- | --- |
| Falta `prompt` | `400` |
| agent-service apagado | `504` |
| Fallo del modelo o sin credenciales | `502` |

## Detalles a tener en cuenta

1. Strands es un paquete **solo ESM**: Nest 12 ya genera proyectos ESM (`"type": "module"`), por eso los imports relativos llevan `.js`.
2. `@modelcontextprotocol/client` es una peer dependency que el SDK carga al arrancar.
3. Se crea un `Agent` nuevo por petición para no mezclar el historial de conversaciones entre usuarios.

## Licencia

MIT
