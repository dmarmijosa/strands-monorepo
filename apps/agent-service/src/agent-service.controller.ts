import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  AGENT_PATTERNS,
  type AskAgentRequest,
  type AskAgentResponse,
} from '@app/contracts';
import { AgentService } from './agent.service.js';

@Controller()
export class AgentServiceController {
  constructor(private readonly agentService: AgentService) {}

  @MessagePattern(AGENT_PATTERNS.ASK)
  ask(@Payload() data: AskAgentRequest): Promise<AskAgentResponse> {
    return this.agentService.ask(data.prompt);
  }
}
