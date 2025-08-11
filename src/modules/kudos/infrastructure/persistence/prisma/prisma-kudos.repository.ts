import { Kudos } from "../../../domain/kudos.entity";
import { KudosRepository } from "../../../domain/kudos.repository";
import { UniqueEntityID } from "../../../../../shared/domain/unique-entity-id";
import { KudosMapper } from "./mappers/kudos.mapper";
import { PrismaClient } from "@prisma/client";

export class PrismaKudosRepository implements KudosRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async save(kudos: Kudos): Promise<void> {
    const data = KudosMapper.toPersistence(kudos);

    await this.prisma.kudos.upsert({
      where: { id: data.id },
      update: data,
      create: data,
    });
  }

  async findById(id: UniqueEntityID): Promise<Kudos | null> {
    const kudos = await this.prisma.kudos.findUnique({
      where: { id: id.toString() },
    });

    if (!kudos) {
      return null;
    }

    return KudosMapper.toDomain(kudos);
  }

  async findBySenderId(senderId: UniqueEntityID): Promise<Kudos[]> {
    const kudosList = await this.prisma.kudos.findMany({
      where: { senderId: senderId.toString() },
      orderBy: { createdAt: "desc" },
    });

    return kudosList.map(KudosMapper.toDomain);
  }

  async findByRecipientName(recipientName: string): Promise<Kudos[]> {
    const kudosList = await this.prisma.kudos.findMany({
      where: { recipientName: recipientName },
      orderBy: { createdAt: "desc" },
    });

    return kudosList.map(KudosMapper.toDomain);
  }

  async findAll(): Promise<Kudos[]> {
    const kudosList = await this.prisma.kudos.findMany({
      orderBy: { createdAt: "desc" },
    });

    return kudosList.map(KudosMapper.toDomain);
  }

  async deleteAll(): Promise<void> {
    await this.prisma.kudos.deleteMany();
  }
}
