import * as z from "zod";
import { RentACarError } from "../../../shared/exceptions/exceptions.ts";

export class CarBrand {
  constructor(private readonly value: string) {
    const carBrandResult = z.string().trim().min(1).max(50).safeParse(
      value,
    );

    if (!carBrandResult.success) {
      throw RentACarError.fromZodError("Car", "Brand", carBrandResult?.error);
    }
  }

  get Value(): string {
    return this.value;
  }
}
