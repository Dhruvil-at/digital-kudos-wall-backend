import { Request } from "express";
import { CreateKudosUseCase } from "../../application/use-cases/create-kudos/create-kudos.use-case";
import { HttpResponse } from "../../../../shared/presentation/http-response";

export class KudosController {
  constructor(private readonly createKudosUseCase: CreateKudosUseCase) {}

  async handle(req: Request): Promise<HttpResponse> {
    try {
      const { teamName, category, recipientName, message } = req.body;

      // For now, we'll get the senderId from the request body
      // In a real application, this would come from the authenticated user's session
      const senderId = req.body.senderId;

      const result = await this.createKudosUseCase.execute({
        teamName,
        category,
        recipientName,
        message,
        senderId,
      });

      if (result.isFailure) {
        return {
          statusCode: 400,
          body: {
            success: false,
            error: result.error(),
          },
        };
      }

      const kudos = result.getValue();

      return {
        statusCode: 201,
        body: {
          success: true,
          data: {
            id: kudos.id.toString(),
            teamName: kudos.teamName,
            category: kudos.category,
            recipientName: kudos.recipientName,
            message: kudos.message,
            senderId: kudos.senderId.toString(),
          },
        },
      };
    } catch (error) {
      return {
        statusCode: 500,
        body: {
          success: false,
          error: "Internal server error",
        },
      };
    }
  }
}
