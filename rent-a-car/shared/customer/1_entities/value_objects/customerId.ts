import * as z from "zod";
import { RentACarError } from "../../../exceptions/exceptions.ts";

export class CustomerId {
  constructor(private readonly value: string) {
    const customerIdResult = z.uuid().safeParse(value);
    if (!customerIdResult.success) {
      throw RentACarError.fromZodError("Customer", "Id", customerIdResult?.error);
    }
  }

  get Value(): string {
    return this.value;
  }
}
