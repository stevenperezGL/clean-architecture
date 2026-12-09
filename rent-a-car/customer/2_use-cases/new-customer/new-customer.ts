import { CustomerId } from "../../../shared/customer/1_entities/value_objects/customerId.ts";
import { CustomerName } from "../../1_entities/value_objects/customerName.ts";
import { CustomerAge } from "../../1_entities/value_objects/customerAge.ts";

export interface DBGatewayNewCustomer {
  insert: (
    id: string,
    name: string,
    age: number,
  ) => Promise<void>;
}

export class NewCustomer {
  constructor(private readonly dbGatewayNewCustomer: DBGatewayNewCustomer) {
  }

  async execute(name: CustomerName, age: CustomerAge): Promise<CustomerId> {
    const customerId = new CustomerId(crypto.randomUUID());
    await this.dbGatewayNewCustomer.insert(customerId.Value, name.Value, age.Value);

    return customerId;
  }
}
