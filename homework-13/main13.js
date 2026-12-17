import { Drink, Coffee, Tea, Lemonade, Cocoa } from "./drink.js";
import { Cafe } from "./cafe.js";

const myCafe = new Cafe("Уютный уголок", "ул. Примерная, 42");

console.log(myCafe.getInfo());

const coffee = new Coffee("Латте", "L", 320, 70, "Арабика", "Овсяное");
const tea = new Tea("Зелёный чай", "M", 180, 80, "Сенча", false);
const lemonade = new Lemonade("Лимонад", "M", 150, 5, "Мохито", true);
const cocoa = new Cocoa("Какао", "S", 200, 75, "Тёмный", true);

console.log(coffee.getInfo());
console.log(tea.getInfo());
console.log(lemonade.getInfo());
console.log(cocoa.getInfo());

myCafe.orderDrink(coffee);
myCafe.orderDrink(tea);
myCafe.orderDrink(lemonade);

coffee.setTemperature(65);
console.log(`Температура кофе после изменения: ${coffee.getTemperature()}°C`);

try {
  const badDrink = new Drink("Тест", "S", 100, 50);
} catch (e) {
  console.log("Ожидаемая ошибка:", e.message);
}
