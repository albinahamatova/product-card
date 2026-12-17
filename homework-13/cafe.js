class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }

  getInfo() {
    return `Кафе "${this.name}", адрес: ${this.location}`;
  }

  orderDrink(drink) {
    console.log(`\n[Cafe] "${this.name}" получило заказ: ${drink.getInfo()}`);
    console.log(`[Cafe] Текущая температура: ${drink.getTemperature()}°C`);

    drink.serve();

    console.log(`[Cafe] Заказ выполнен.\n`);
  }
}

export { Cafe };
