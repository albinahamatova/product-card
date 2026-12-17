class Drink {
  #temperature;
  constructor(name, size, price, temperature) {
    if (new.target === Drink) {
      throw new Error(
        "Drink — абстрактный класс, нельзя создать его экземпляр напрямую",
      );
    }
    this.name = name;
    this.size = size;
    this.price = price;
    this.#temperature = temperature;
  }

  getInfo() {
    return `${this.name} (${this.size}) — ${this.price}₽`;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemp) {
    this.#temperature = newTemp;
    console.log(`[Drink] Температура "${this.name}" изменена на ${newTemp}°C`);
  }

  // Приготовить напиток (приватный) — вызывается только внутри класса
  #prepare() {
    console.log(`[Drink] Приготовление: ${this.name}...`);
    // Имитация изменения температуры в процессе приготовления
    this.setTemperature(this.#temperature + 10);
  }

  serve() {
    console.log(`[Drink] Подача: ${this.name}`);
    this.#prepare(); // вызов приватного метода
    console.log(
      `[Drink] "${this.name}" готов к подаче, температура: ${this.#temperature}°C`,
    );
  }
}

export { Drink };

class Coffee extends Drink {
  constructor(name, size, price, temperature, beanType, milkType) {
    super(name, size, price, temperature); // обязательно сначала
    this.beanType = beanType; // вид зёрен
    this.milkType = milkType; // вид молока
  }

  getInfo() {
    return `${super.getInfo()} | зёрна: ${this.beanType}, молоко: ${this.milkType}`;
  }
}

class Tea extends Drink {
  constructor(name, size, price, temperature, teaType, hasSugar) {
    super(name, size, price, temperature);
    this.teaType = teaType;
    this.hasSugar = hasSugar;
  }

  getInfo() {
    return `${super.getInfo()} | сорт: ${this.teaType}, сахар: ${this.hasSugar ? "да" : "нет"}`;
  }
}

class Lemonade extends Drink {
  constructor(name, size, price, temperature, flavor, isSparkling) {
    super(name, size, price, temperature);
    this.flavor = flavor;
    this.isSparkling = isSparkling;
  }

  getInfo() {
    return `${super.getInfo()} | вкус: ${this.flavor}, газированный: ${this.isSparkling ? "да" : "нет"}`;
  }
}

class Cocoa extends Drink {
  constructor(name, size, price, temperature, chocolateType, hasMarshmallow) {
    super(name, size, price, temperature);
    this.chocolateType = chocolateType;
    this.hasMarshmallow = hasMarshmallow;
  }

  getInfo() {
    return `${super.getInfo()} | шоколад: ${this.chocolateType}, зефирки: ${this.hasMarshmallow ? "да" : "нет"}`;
  }
}

export { Coffee, Tea, Lemonade, Cocoa };
