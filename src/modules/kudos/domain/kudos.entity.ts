import { Entity } from "../../../shared/domain/entity";
import { UniqueEntityID } from "../../../shared/domain/unique-entity-id";
import { Result } from "../../../shared/core/result";

export interface KudosProps {
  teamName: string;
  category: string;
  recipientName: string;
  message: string;
  senderId: UniqueEntityID;
}

export interface KudosSnapshot extends KudosProps {
  id: UniqueEntityID;
  createdAt: Date;
  updatedAt: Date;
}

export class Kudos extends Entity<KudosProps> {
  private constructor(props: KudosProps, id?: UniqueEntityID) {
    super(props, id);
  }

  get teamName(): string {
    return this.props.teamName;
  }

  get category(): string {
    return this.props.category;
  }

  get recipientName(): string {
    return this.props.recipientName;
  }

  get message(): string {
    return this.props.message;
  }

  get senderId(): UniqueEntityID {
    return this.props.senderId;
  }

  public static create(props: KudosProps, id?: UniqueEntityID): Result<Kudos> {
    if (!props.teamName || props.teamName.trim() === "") {
      return Result.fail("Team name is required.");
    }

    if (!props.category || props.category.trim() === "") {
      return Result.fail("Category is required.");
    }

    if (!props.recipientName || props.recipientName.trim() === "") {
      return Result.fail("Recipient name is required.");
    }

    if (!props.message || props.message.trim() === "") {
      return Result.fail("Message is required.");
    }

    return Result.ok(new Kudos(props, id));
  }

  public static reconstitute(snapshot: KudosSnapshot): Result<Kudos, string> {
    const kudos = new Kudos(
      {
        teamName: snapshot.teamName,
        category: snapshot.category,
        recipientName: snapshot.recipientName,
        message: snapshot.message,
        senderId: snapshot.senderId,
      },
      snapshot.id
    );

    return Result.ok<Kudos>(kudos);
  }
}
