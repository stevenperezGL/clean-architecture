import * as z from "zod";

export class CustomerId {
  constructor(private readonly value: string) {
    const customerIdResult = z.uuid().safeParse(value);
    if (!customerIdResult.success) {
      throw new Error("Invalid Customer Id");
    }
  }

  get Value(): string {
    return this.value;
  }
}
