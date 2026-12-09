import * as z from "zod";

export class CustomerAge {
  constructor(private readonly value: number) {
    const customerAgeResult = z.int().positive().min(18).max(200).safeParse(
      value,
    );
    if (!customerAgeResult.success) {
      throw new Error("Invalid Customer Age");
    }
  }

  get Value(): number {
    return this.value;
  }
}
