import { CustomerId } from "../../shared/customer/1_entities/value_objects/customerId.ts";
import { CustomerAge } from "../1_entities/value_objects/customerAge.ts";
import { CustomerName } from "../1_entities/value_objects/customerName.ts";
import {
  DBGatewayNewCustomer,
  NewCustomer,
} from "../2_use-cases/new-customer/new-customer.ts";

export class NewCustomerInput {
  constructor(
    public readonly name: string,
    public readonly age: number,
  ) {}
}

export class NewCustomerOutput {
  constructor(
    public readonly id: string,
  ) {}
}

export class NewCustomerController {
  constructor(private readonly newCustomerDbGateway: DBGatewayNewCustomer) {}

  async execute(input: NewCustomerInput): Promise<NewCustomerOutput> {
    const newCustomerUseCase = new NewCustomer(this.newCustomerDbGateway);

    const customerName = new CustomerName(input.name);
    const customerAge = new CustomerAge(input.age);

    const customerId: CustomerId = await newCustomerUseCase.execute(
      customerName,
      customerAge,
    );

    return {
      id: customerId.Value,
    };
  }
}
