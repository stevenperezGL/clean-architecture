import { CustomerId } from "../../shared/customer/1_entities/value_objects/customerId.ts";
import { CustomerName } from "./value_objects/customerName.ts";
import { CustomerAge } from "./value_objects/customerAge.ts";

export class RawCustomer {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly age: number,
  ) {}
}

export class Customer {
  constructor(
    private readonly id: CustomerId,
    private readonly name: CustomerName,
    private readonly age: CustomerAge,
  ) {
  }

  parseToObject(): RawCustomer {
    return new RawCustomer(
      this.id.Value,
      this.name.Value,
      this.age.Value,
    );
  }
}
