import {
  BadRequestException,
  Body,
  Controller,
  HttpException,
  Inject,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError, firstValueFrom, throwError, timeout } from 'rxjs';
import {
  AGENT_PATTERNS,
  AGENT_SERVICE,
  type AskAgentRequest,
  type AskAgentResponse,
} from '@app/contracts';

@Controller('agent')
export class AgentController {
  constructor(@Inject(AGENT_SERVICE) private readonly agentClient: ClientProxy) {}

  @Post('ask')
  async ask(@Body() body: AskAgentRequest): Promise<AskAgentResponse> {
    if (!body?.prompt?.trim()) {
      throw new BadRequestException('El campo "prompt" es obligatorio');
    }

    return firstValueFrom(
      this.agentClient
        .send<AskAgentResponse, AskAgentRequest>(AGENT_PATTERNS.ASK, {
          prompt: body.prompt,
        })
        .pipe(
          timeout(60_000),
          catchError((err) =>
            throwError(
              () =>
                new HttpException(
                  err?.message ?? 'Error en agent-service',
                  err?.statusCode ?? 504,
                ),
            ),
          ),
        ),
    );
  }
}
