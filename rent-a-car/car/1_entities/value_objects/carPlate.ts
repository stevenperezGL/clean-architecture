import * as z from "zod";
import { RentACarError } from "../../../shared/exceptions/exceptions.ts";

export class CarPlate {
  constructor(private readonly value: string) {
    const carPlateResult = z.string().trim().regex(/^[A-Z]{3}-[0-9]{5}$/)
      .safeParse(
        value,
      );

    if (!carPlateResult.success) {
      throw RentACarError.fromZodError("Car", "Plate", carPlateResult?.error);
    }
  }

  get Value(): string {
    return this.value;
  }
}
