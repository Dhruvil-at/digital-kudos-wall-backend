import { Kudos } from "./kudos.entity";
import { UniqueEntityID } from "../../../shared/domain/unique-entity-id";

export interface KudosRepository {
  save(kudos: Kudos): Promise<void>;
  findById(id: UniqueEntityID): Promise<Kudos | null>;
  findBySenderId(senderId: UniqueEntityID): Promise<Kudos[]>;
  findByRecipientName(recipientName: string): Promise<Kudos[]>;
  findAll(): Promise<Kudos[]>;
  deleteAll(): Promise<void>;
}
