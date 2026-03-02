"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Оплата картой
class CardPayment {
    paymentType(payment) {
        if (payment === 'card') {
            console.log(`Оплата прошла через кредитку`);
        }
        else {
            console.log('Ошибка оплаты кредиткой');
        }
    }
}
// Оплата через PayPal
class PayPalPayment {
    paymentType(payment) {
        if (payment === 'paypal') {
            console.log(`Оплата прошла через PayPal`);
        }
        else {
            console.log('Ошибка оплаты PayPal');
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
// Проверка наличия
class InventoryService {
    constructor() {
        console.log(`Проверка наличия...`);
    }
}
// Отправка уведомления по emil  с ID
class NotificationService {
    orderId;
    constructor(orderId) {
        this.orderId = orderId;
        console.log(`Отправка email с номером заказа ${orderId}...`);
    }
}
// Сборка всех классов в один
class OrderHandler {
    inventoryService;
    notificationService;
    paymentService;
    constructor(inventoryService, notificationService, paymentService) {
        this.inventoryService = inventoryService;
        this.notificationService = notificationService;
        this.paymentService = paymentService;
    }
    handlerOrder(orderId, payment) {
        this.inventoryService;
        this.notificationService;
        this.paymentService.processPayment(payment);
    }
}
const order = new OrderHandler(new InventoryService(), new NotificationService(123), new PaymentService(new PayPalPayment()));
order.handlerOrder(123, 'paypal');
