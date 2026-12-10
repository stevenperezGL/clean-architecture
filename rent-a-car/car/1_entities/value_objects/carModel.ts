import * as z from "zod";
import { RentACarError } from "../../../shared/exceptions/exceptions.ts";

export class CarModel {
  constructor(private readonly value: string) {
    const carModelResult = z.int().positive().min(4).max(5).safeParse(
      value,
    );

    if (!carModelResult.success) {
      throw RentACarError.fromZodError("Car", "Model", carModelResult?.error);
    }
  }

  get Value(): string {
    return this.value;
  }
}
