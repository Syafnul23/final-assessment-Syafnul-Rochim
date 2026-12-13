const orders = [];

function generateUniqueId() {
  return `_${Math.random().toString(36).substring(2, 9)}${Date.now().toString(36)}`;
}

function addOrder(customerName, items) {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  const newOrder = {
    id: generateUniqueId(),
    customerName,
    items,
    totalPrice,
    status: 'Menunggu',
  };

  orders.push(newOrder);
  return newOrder;
}

function updateOrderStatus(orderId, newStatus) {
  const order = orders.find((item) => item.id === orderId);
  if (order) {
    order.status = newStatus;
  }
}

function calculateTotalRevenue() {
  return orders
    .filter((order) => order.status === 'Selesai')
    .reduce((total, order) => total + order.totalPrice, 0);
}

function deleteOrder(orderId) {
  const index = orders.findIndex((item) => item.id === orderId);
  if (index !== -1) {
    orders.splice(index, 1);
  }
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };