import { Module } from '@nestjs/common';
import { AgentServiceController } from './agent-service.controller.js';
import { AgentService } from './agent.service.js';

@Module({
  controllers: [AgentServiceController],
  providers: [AgentService],
})
export class AgentServiceModule {}
