import * as z from "zod";

export class CarBrand {
  constructor(private readonly value: string) {
    const carBrandResult = z.string().trim().min(1).max(50).safeParse(
      value,
    );

    if (!carBrandResult.success) {
      throw new Error("Invalid car brand");
    }
  }

  get Value(): string {
    return this.value;
  }
}
