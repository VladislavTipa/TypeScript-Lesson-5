// Принцип SRP - Единственная ответственность - S

// class User {
//   constructor(public name: string) {}
// }

// class UserRepository {
//   save(user: User) {
//     console.log(`Сохранение нашего пользователя ${user.name}`);
//   }
// }

// class EmailService {
//   sendWelcome(user: User) {
//     console.log(`mail: ${user.name}`);
//   }
// }

// const user = new User("Alex")
// const email = new EmailService();
// email.sendWelcome(user)

// Open/Closed - Открыто/Закрыто - O

type TSize = 'L' | 'XL' | 'S' | 'M';

interface IItem {
  color: string;
  size: TSize;
}

interface ISpecification {
  isSatisfied(item: IItem): boolean;
}

class Color implements ISpecification {
  constructor(private color: string) {}

  isSatisfied(item: IItem): boolean {
    return item.color === this.color;
  }
}

class Size implements ISpecification {
  constructor(private size: TSize) {}

  isSatisfied(item: IItem): boolean {
    return item.size === this.size;
  }
}

class ProductFilter {
  filter(products: IItem[], spec: ISpecification) {
    return products.filter(product => spec.isSatisfied(product));
  }
}

const cart = new ProductFilter();
const filteredCart = cart.filter(
  [
    { color: 'red', size: 'L' },
    { color: 'green', size: 'M' },
  ],
  new Color('red'),
);
console.log(filteredCart)

// Инверсия зависимостей (DIP) - D

interface ILogger {
  log(msg: string): void;
}

class ProductionLogger implements ILogger {
  log(msg: string): void {
    console.log('Production LOG:', msg);
  }
}

class TestLogger implements ILogger {
  log(msg: string): void {
    console.log('Test LOG:', msg);
  }
}

class Bot {
  constructor(private logger: ILogger) {}

  onMessage(msg: string) {
    this.logger.log(msg);
  }
}

let bot: Bot;

if (process.env.PRODUCTION) {
  bot = new Bot(new ProductionLogger)
} else {
  bot = new Bot(new TestLogger)
}

bot.onMessage('cacac')