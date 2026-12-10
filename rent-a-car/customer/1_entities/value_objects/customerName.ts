import * as z from "zod";
import { RentACarError } from "../../../shared/exceptions/exceptions.ts";

export class CustomerName {
  constructor(private readonly value: string) {
    const customerNameResult: z.ZodSafeParseResult<string> = z.string().trim().min(2).max(120).safeParse(
      value,
    );

    if (!customerNameResult.success) {
      throw RentACarError.fromZodError("Customer", "Name", customerNameResult?.error);
    }
  }

  get Value(): string {
    return this.value;
  }
}
