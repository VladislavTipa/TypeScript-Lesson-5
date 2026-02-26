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
      return `Оплата прошла через кредитку`;
    } else {
      return 'Ошибка оплаты';
    }
  }
}

// Оплата через PayPal
class PayPalPayment implements IPaymentProcessor {
  paymentType(payment: TPayment) {
    if (payment === 'paypal') {
      return `Оплата прошла через PayPal`;
    } else {
      return 'Ошибка оплаты';
    }
    
  }
}

// Абстрактный сервис для обработки платежей
class PaymentService{
  constructor(private paymentProcessor: IPaymentProcessor) {}
  processPayment(payment: TPayment) {
    return this.paymentProcessor.paymentType(payment);
  }
}

const Test = new PaymentService(new CardPayment());
console.log(Test.processPayment('card'))


class InvertoryService {
  constructor(private orderId: number) {}
}


class NotificationService {}


class OrderHandler {
  
}