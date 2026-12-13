import { Injectable, Logger } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Agent, BedrockModel } from '@strands-agents/sdk';
import type { AskAgentResponse } from '@app/contracts';
import { menorcaBeachTool } from './tools/menorca-beach.tool.js';

@Injectable()
export class AgentService {
  private readonly logger = new Logger(AgentService.name);

  // Un modelo compartido; un Agent nuevo por petición para no mezclar conversaciones
  private readonly model = new BedrockModel({
    region: process.env.AWS_REGION ?? 'eu-west-1',
    modelId: process.env.BEDROCK_MODEL_ID ?? 'global.anthropic.claude-sonnet-4-6',
  });

  async ask(prompt: string): Promise<AskAgentResponse> {
    const start = Date.now();

    const agent = new Agent({
      model: this.model,
      systemPrompt:
        'Eres un guía local de Menorca. Responde en español, breve y útil. ' +
        'Usa la herramienta de playas cuando te pregunten adónde ir a bañarse.',
      tools: [menorcaBeachTool],
      printer: false,
    });

    try {
      const result = await agent.invoke(prompt);
      return {
        answer: result.toString(),
        stopReason: result.stopReason,
        durationMs: Date.now() - start,
      };
    } catch (error) {
      this.logger.error(error);
      throw new RpcException({
        statusCode: 502,
        message: 'El agente no pudo responder',
      });
    }
  }
}
