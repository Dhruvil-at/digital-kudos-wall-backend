import { Kudos, KudosSnapshot } from "../../../../domain/kudos.entity";
import { UniqueEntityID } from "../../../../../../shared/domain/unique-entity-id";
import { Prisma } from "@prisma/client";

export class KudosMapper {
  static toDomain(raw: any): Kudos {
    const kudosSnapshot: KudosSnapshot = {
      id: new UniqueEntityID(raw.id),
      teamName: raw.teamName,
      category: raw.category,
      recipientName: raw.recipientName,
      message: raw.message,
      senderId: new UniqueEntityID(raw.senderId),
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    };

    const kudosOrError = Kudos.reconstitute(kudosSnapshot);

    if (kudosOrError.isFailure) {
      throw new Error(`Failed to reconstitute Kudos: ${kudosOrError.error()}`);
    }

    return kudosOrError.getValue();
  }

  static toPersistence(kudos: Kudos): Prisma.KudosCreateInput {
    return {
      id: kudos.id.toString(),
      teamName: kudos.teamName,
      category: kudos.category,
      recipientName: kudos.recipientName,
      message: kudos.message,
      senderId: kudos.senderId.toString(),
    };
  }
}
