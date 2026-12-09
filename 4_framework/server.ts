import express from 'express';
// Customer
import { NewCustomerInput } from 'rent-a-car';
import { newCustomerController } from './domains/customer/new-customer.ts';
import { customerDB } from "./domains/customer/db/in-memory-customer-db.ts";
// -----

const app = express()
app.use(express.json());
const port = 3000

app.post('/customer', async (req, res) => {
  const { name, age } = req.body ?? {};

  const result = await newCustomerController.execute(new NewCustomerInput(name, age));

  return res.status(201).json({
    id: result.id,
  });
});

app.get('/customer', async (req, res) => {
  return res.status(200).json(customerDB);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});