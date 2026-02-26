"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Оплата картой
class CardPayment {
    paymentType(payment) {
        if (payment === 'card') {
            return `Оплата прошла через кредитку`;
        }
        else {
            return 'Ошибка оплаты';
        }
    }
}
// Оплата через PayPal
class PayPalPayment {
    paymentType(payment) {
        if (payment === 'paypal') {
            return `Оплата прошла через PayPal`;
        }
        else {
            return 'Ошибка оплаты';
        }
    }
}
// Абстрактный сервис для обработки платежей
class PaymentService {
    paymentProcessor;
    constructor(paymentProcessor) {
        this.paymentProcessor = paymentProcessor;
    }
    processPayment(payment) {
        return this.paymentProcessor.paymentType(payment);
    }
}
const Test = new PaymentService(new CardPayment());
console.log(Test.processPayment('card'));
class InvertoryService {
    orderId;
    constructor(orderId) {
        this.orderId = orderId;
    }
}
class NotificationService {
}
class OrderHandler {
}
