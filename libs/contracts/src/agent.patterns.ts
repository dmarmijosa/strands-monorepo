// Nombre del servicio (token de inyección) y patrones de mensaje compartidos
export const AGENT_SERVICE = 'AGENT_SERVICE';

export const AGENT_PATTERNS = {
  ASK: { cmd: 'agent.ask' },
} as const;
