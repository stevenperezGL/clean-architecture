import { RawCustomer } from "rent-a-car";

export const customerDB: Array<RawCustomer> = [];

export class InMemoryCustomerDB {
	async insert(id: string, name: string, age: number): Promise<void> {
		customerDB.push({ id, name, age });
	}
}