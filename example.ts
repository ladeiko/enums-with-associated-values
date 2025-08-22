import { createEnumValue, EnumValue } from './index';

// Example 1: Simple enum with single associated value type
namespace Result {
  export type Success = EnumValue<'success', string>;
  export type Failure = EnumValue<'failure', Error>;
  export type Result = Success | Failure;
  export const success = (message: string): Success => createEnumValue('success', message);
  export const failure = (error: Error): Failure => createEnumValue('failure', error);

  // Result-specific handler
  export function handle(result: Result): string {
    switch (result.type) {
      case 'success':
        return `Success: ${result.value}`;
      case 'failure':
        return `Error: ${result.value.message}`;
    }
  }
}

// Example 2: Complex enum with different value types
namespace NetworkResponse {
  export type Data = EnumValue<'data', { content: any; timestamp: number }>;
  export type Error = EnumValue<'error', { code: number; message: string }>;
  export type Loading = EnumValue<'loading', number>; // progress percentage
  export type Offline = EnumValue<'offline', undefined>;

  export type NetworkResponse = Data | Error | Loading | Offline;

  export const data = (content: any): Data => createEnumValue('data', { content, timestamp: Date.now() });

  export const error = (code: number, message: string): Error => createEnumValue('error', { code, message });

  export const loading = (progress: number): Loading => createEnumValue('loading', progress);

  export const offline = (): Offline => createEnumValue('offline', undefined);
}

// Example 3: Payment method enum
namespace PaymentMethod {
  export type CreditCard = EnumValue<
    'creditCard',
    {
      number: string;
      expiry: string;
      cvv: string;
    }
  >;

  export type PayPal = EnumValue<
    'paypal',
    {
      email: string;
    }
  >;

  export type BankTransfer = EnumValue<
    'bankTransfer',
    {
      accountNumber: string;
      routingNumber: string;
    }
  >;

  export type Cash = EnumValue<'cash', undefined>;

  export type PaymentMethod = CreditCard | PayPal | BankTransfer | Cash;

  export const creditCard = (number: string, expiry: string, cvv: string): CreditCard =>
    createEnumValue('creditCard', { number, expiry, cvv });

  export const paypal = (email: string): PayPal => createEnumValue('paypal', { email });

  export const bankTransfer = (accountNumber: string, routingNumber: string): BankTransfer =>
    createEnumValue('bankTransfer', { accountNumber, routingNumber });

  export const cash = (): Cash => createEnumValue('cash', undefined);
}

// Example usage with type guards and pattern matching

// Type guard function
function isSuccess(result: Result.Result): result is Result.Success {
  return result.type === 'success';
}

// Pattern matching function
function handleNetworkResponse(response: NetworkResponse.NetworkResponse): string {
  switch (response.type) {
    case 'data':
      return `Received data: ${JSON.stringify(response.value.content)} at ${response.value.timestamp}`;
    case 'error':
      return `Error ${response.value.code}: ${response.value.message}`;
    case 'loading':
      return `Loading: ${response.value}%`;
    case 'offline':
      return 'Device is offline';
  }
}

// Process payment function with pattern matching
function processPayment(method: PaymentMethod.PaymentMethod, amount: number): string {
  switch (method.type) {
    case 'creditCard':
      return `Processing $${amount} with credit card ending in ${method.value.number.slice(-4)}`;
    case 'paypal':
      return `Processing $${amount} with PayPal account ${method.value.email}`;
    case 'bankTransfer':
      return `Processing $${amount} with bank transfer from account ${method.value.accountNumber}`;
    case 'cash':
      return `Processing $${amount} in cash`;
  }
}

// Usage examples:

// Example 1: Result handling
function divideNumbers(a: number, b: number): Result.Result {
  try {
    if (b === 0) throw new Error('Division by zero');
    return Result.success(`Result is ${a / b}`);
  } catch (error) {
    return Result.failure(error instanceof Error ? error : new Error('Unknown error'));
  }
}

// Example 2: Network response handling
function fetchData(): NetworkResponse.NetworkResponse {
  // Simulate different responses
  const random = Math.random();
  if (random < 0.25) {
    return NetworkResponse.data({ name: 'John' });
  } else if (random < 0.5) {
    return NetworkResponse.error(404, 'Not found');
  } else if (random < 0.75) {
    return NetworkResponse.loading(50);
  } else {
    return NetworkResponse.offline();
  }
}

// Example 3: Payment processing
function handlePayment(amount: number, method: PaymentMethod.PaymentMethod) {
  console.log(processPayment(method, amount));
}

// Demo
function demo() {
  // Result demo
  console.log('Division results:');
  console.log(Result.handle(divideNumbers(10, 2)));
  console.log(Result.handle(divideNumbers(10, 0)));

  // Network response demo
  console.log('\nNetwork responses:');
  for (let i = 0; i < 4; i++) {
    console.log(handleNetworkResponse(fetchData()));
  }

  // Payment processing demo
  console.log('\nPayment processing:');
  handlePayment(100, PaymentMethod.creditCard('4111111111111111', '12/24', '123'));
  handlePayment(50, PaymentMethod.paypal('john@example.com'));
  handlePayment(75, PaymentMethod.bankTransfer('12345678', '87654321'));
  handlePayment(25, PaymentMethod.cash());
}

demo();
