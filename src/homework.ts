// Типы платежей
type TPayment = 'card' | 'paypal';

// Абстракный интерфейс для обработки платежей
interface IPaymentProcessor {
  paymentType(payment: TPayment): void;
}

// Оплата картой
class CardPayment implements IPaymentProcessor {
  paymentType(payment: TPayment) {
    if (payment === 'card') {
      console.log(`Оплата прошла через кредитку`);
    } else {
      console.log('Ошибка оплаты кредиткой');
    }
  }
}

// Оплата через PayPal
class PayPalPayment implements IPaymentProcessor {
  paymentType(payment: TPayment) {
    if (payment === 'paypal') {
      console.log(`Оплата прошла через PayPal`);
    } else {
      console.log('Ошибка оплаты PayPal');
    }
  }
}

// Абстрактный сервис для обработки платежей
class PaymentService {
  constructor(private paymentProcessor: IPaymentProcessor) {}
  processPayment(payment: TPayment) {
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
  constructor(private orderId: number) {
    console.log(`Отправка email с номером заказа ${orderId}...`);
  }
}

// Сборка всех классов в один
class OrderHandler {
  constructor(
    private inventoryService: InventoryService,
    private notificationService: NotificationService,
    private paymentService: PaymentService,
  ) {}

  handlerOrder(orderId: number, payment: TPayment) {
    this.inventoryService;
    this.notificationService;
    this.paymentService.processPayment(payment);
  }
}

const order = new OrderHandler(
  new InventoryService(),
  new NotificationService(123),
  new PaymentService(new PayPalPayment()),
);

order.handlerOrder(123, 'paypal');
