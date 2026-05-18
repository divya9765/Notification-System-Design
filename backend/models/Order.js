class Order {
  static orders = [];

  constructor({ id, customerName, items, total }) {
    this.id = id;
    this.customerName = customerName;
    this.items = items;
    this.total = total;
    this.createdAt = new Date().toISOString();
  }

  static validate(orderData) {
    const { customerName, items, total } = orderData;

    if (!customerName || typeof customerName !== 'string') {
      return 'customerName is required and must be a string';
    }

    if (!Array.isArray(items) || items.length === 0) {
      return 'items is required and must be a non-empty array';
    }

    if (typeof total !== 'number' || Number.isNaN(total) || total < 0) {
      return 'total is required and must be a non-negative number';
    }

    return null;
  }

  static generateId() {
    return `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  static create(orderData) {
    const error = this.validate(orderData);
    if (error) {
      throw new Error(error);
    }

    const order = new Order({
      id: this.generateId(),
      ...orderData,
    });

    this.orders.push(order);
    return order;
  }

  static getAll() {
    return this.orders;
  }

  static getById(id) {
    return this.orders.find((order) => order.id === id);
  }

  static updateById(id, updates) {
    const order = this.getById(id);
    if (!order) {
      return null;
    }

    const merged = { ...order, ...updates };
    const error = this.validate(merged);
    if (error) {
      throw new Error(error);
    }

    order.customerName = merged.customerName;
    order.items = merged.items;
    order.total = merged.total;
    return order;
  }

  static deleteById(id) {
    const index = this.orders.findIndex((order) => order.id === id);
    if (index === -1) {
      return false;
    }

    this.orders.splice(index, 1);
    return true;
  }
}

export default Order;
