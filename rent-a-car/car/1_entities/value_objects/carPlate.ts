import * as z from "zod";

export class CarPlate {
  constructor(private readonly value: string) {
    const carPlateResult = z.string().trim().regex(/^[A-Z]{3}-[0-9]{5}$/)
      .safeParse(
        value,
      );

    if (!carPlateResult.success) {
      throw new Error("Invalid car plate");
    }
  }

  get Value(): string {
    return this.value;
  }
}
