
import { MenuItem, Order } from '../types';
import { INITIAL_MENU } from '../constants';

const MENU_KEY = 'annapurna_menu';
const ORDERS_KEY = 'annapurna_orders';

export const storage = {
  getMenu: (): MenuItem[] => {
    const data = localStorage.getItem(MENU_KEY);
    return data ? JSON.parse(data) : INITIAL_MENU;
  },
  saveMenu: (menu: MenuItem[]) => {
    localStorage.setItem(MENU_KEY, JSON.stringify(menu));
  },
  getOrders: (): Order[] => {
    const data = localStorage.getItem(ORDERS_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveOrder: (order: Order) => {
    const orders = storage.getOrders();
    orders.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  },
  updateOrder: (updatedOrder: Order) => {
    const orders = storage.getOrders();
    const index = orders.findIndex(o => o.id === updatedOrder.id);
    if (index !== -1) {
      orders[index] = updatedOrder;
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    }
  }
};
