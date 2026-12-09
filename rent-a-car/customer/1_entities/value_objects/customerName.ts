import * as z from "zod";

export class CustomerName {
  constructor(private readonly value: string) {
    const customerNameResult = z.string().trim().min(2).max(120).safeParse(
      value,
    );
    if (!customerNameResult.success) {
      throw new Error("Invalid Customer Name");
    }
  }

  get Value(): string {
    return this.value;
  }
}
