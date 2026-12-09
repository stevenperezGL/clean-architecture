import { CarBrand } from "./value_objects/carBrand.ts";
import { CarModel } from "./value_objects/carModel.ts";
import { CarPlate } from "./value_objects/carPlate.ts";

export class RawCar {
  constructor(
    public readonly plate: string,
    public readonly brand: string,
    public readonly model: string,
  ) {}
}

export class Car {
  constructor(
    private readonly plate: CarPlate,
    private readonly brand: CarBrand,
    private readonly model: CarModel,
  ) {}

  parseToObject(): RawCar {
    return {
      plate: this.plate.Value,
      brand: this.brand.Value,
      model: this.model.Value,
    };
  }
}
