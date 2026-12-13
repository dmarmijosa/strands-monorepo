import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AGENT_SERVICE } from '@app/contracts';
import { AgentController } from './agent.controller.js';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: AGENT_SERVICE,
        transport: Transport.TCP,
        options: {
          host: process.env.AGENT_HOST ?? 'localhost',
          port: Number(process.env.AGENT_PORT ?? 3001),
        },
      },
    ]),
  ],
  controllers: [AgentController],
})
export class ApiGatewayModule {}
