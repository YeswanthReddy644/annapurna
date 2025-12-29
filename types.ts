
export type Role = 'ADMIN' | 'USER' | 'GUEST';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  available: boolean;
  category: string;
  imageUrl: string;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  altPhone?: string;
  address: string;
  paymentMode: 'CASH' | 'ONLINE';
  items: OrderItem[];
  totalAmount: number;
  timestamp: string;
  status: 'PENDING' | 'COMPLETED';
}

export interface User {
  id: string;
  username: string;
  role: Role;
}
