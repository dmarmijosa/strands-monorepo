import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AgentServiceModule } from './agent-service.module.js';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AgentServiceModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.AGENT_HOST ?? '0.0.0.0',
        port: Number(process.env.AGENT_PORT ?? 3001),
      },
    },
  );
  await app.listen();
  console.log(`🤖 agent-service escuchando por TCP en el puerto ${process.env.AGENT_PORT ?? 3001}`);
}
await bootstrap();
