import { CartItem } from './cart.model';

export interface Order {

  orderId: string;

  tableNumber: string;

  customerName: string;

  mobileNumber: string;

  items: CartItem[];

  subtotal: number;

  discount: number;

  tax: number;

  totalAmount: number;

  specialInstructions: string;

  orderStatus:
    | 'Pending'
    | 'Accepted'
    | 'Preparing'
    | 'Ready'
    | 'Served'
    | 'Cancelled';

  paymentStatus:
    | 'Pending'
    | 'Demo Paid'
    | 'Paid';

  paymentMethod?: 'UPI' | 'Card' | 'Cash';

  transactionId?: string;

  paymentDate?: string;

  orderDate: string;

}
