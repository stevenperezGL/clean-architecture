import * as z from "zod";
import { RentACarError } from "../../../shared/exceptions/exceptions.ts";

export class CustomerAge {
  constructor(private readonly value: number) {
    const customerAgeResult = z.int().positive().min(18).max(200).safeParse(
      value,
    );
    if (!customerAgeResult.success) {
      throw RentACarError.fromZodError("Customer", "Age", customerAgeResult?.error);
    }
  }

  get Value(): number {
    return this.value;
  }
}
