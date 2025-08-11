import { UseCase } from "../../../../../shared/core/use-case";
import { Result } from "../../../../../shared/core/result";
import { Kudos } from "../../../domain/kudos.entity";
import { KudosRepository } from "../../../domain/kudos.repository";
import { UniqueEntityID } from "../../../../../shared/domain/unique-entity-id";

export interface CreateKudosDTO {
  teamName: string;
  category: string;
  recipientName: string;
  message: string;
  senderId: string;
}

export type CreateKudosResponse = Result<Kudos, string>;

export class CreateKudosUseCase
  implements UseCase<CreateKudosDTO, CreateKudosResponse>
{
  constructor(private readonly kudosRepository: KudosRepository) {}

  async execute(request: CreateKudosDTO): Promise<CreateKudosResponse> {
    if (!request.teamName || request.teamName.trim() === "") {
      return Result.fail("Team name is required.");
    }

    if (!request.category || request.category.trim() === "") {
      return Result.fail("Category is required.");
    }

    if (!request.recipientName || request.recipientName.trim() === "") {
      return Result.fail("Recipient name is required.");
    }

    if (!request.message || request.message.trim() === "") {
      return Result.fail("Message is required.");
    }

    if (!request.senderId || request.senderId.trim() === "") {
      return Result.fail("Sender ID is required.");
    }

    const senderId = new UniqueEntityID(request.senderId);

    const kudosOrError = Kudos.create({
      teamName: request.teamName,
      category: request.category,
      recipientName: request.recipientName,
      message: request.message,
      senderId,
    });

    if (kudosOrError.isFailure) {
      return Result.fail(kudosOrError.error());
    }

    const kudos = kudosOrError.getValue();

    await this.kudosRepository.save(kudos);

    return Result.ok<Kudos>(kudos);
  }
}
