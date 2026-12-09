import { InMemoryCustomerDB } from "./db/in-memory-customer-db.ts";
import { DBGatewayNewCustomer, NewCustomerController } from "rent-a-car";

const newCustomerDB: DBGatewayNewCustomer = new InMemoryCustomerDB();
export const newCustomerController = new NewCustomerController(newCustomerDB);