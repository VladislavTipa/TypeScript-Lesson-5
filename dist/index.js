"use strict";
// Принцип SRP - Единственная ответственность - S
Object.defineProperty(exports, "__esModule", { value: true });
class Color {
    color;
    constructor(color) {
        this.color = color;
    }
    isSatisfied(item) {
        return item.color === this.color;
    }
}
class Size {
    size;
    constructor(size) {
        this.size = size;
    }
    isSatisfied(item) {
        return item.size === this.size;
    }
}
class ProductFilter {
    filter(products, spec) {
        return products.filter(product => spec.isSatisfied(product));
    }
}
const cart = new ProductFilter();
const filteredCart = cart.filter([
    { color: 'red', size: 'L' },
    { color: 'green', size: 'M' },
], new Color('red'));
console.log(filteredCart);
class ProductionLogger {
    log(msg) {
        console.log('Production LOG:', msg);
    }
}
class TestLogger {
    log(msg) {
        console.log('Test LOG:', msg);
    }
}
class Bot {
    logger;
    constructor(logger) {
        this.logger = logger;
    }
    onMessage(msg) {
        this.logger.log(msg);
    }
}
let bot;
if (process.env.PRODUCTION) {
    bot = new Bot(new ProductionLogger);
}
else {
    bot = new Bot(new TestLogger);
}
bot.onMessage('cacac');
