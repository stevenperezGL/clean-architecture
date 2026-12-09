import * as z from "zod";

export class CarModel {
  constructor(private readonly value: string) {
    const carModelResult = z.int().positive().min(4).max(5).safeParse(
      value,
    );

    if (!carModelResult.success) {
      throw new Error("Invalid car model");
    }
  }

  get Value(): string {
    return this.value;
  }
}
