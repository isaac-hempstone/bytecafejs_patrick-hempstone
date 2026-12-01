export function formatPrice(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

export function greeting(hour) {
  if (hour < 12) {
    return 'Good morning';
  } else if (hour < 17) {
    return 'Good afternoon';
  }
  return 'Good evening';
}

export function isOpen(day, hour) {
  return day >= 1 && day <= 6 && hour >= 7 && hour < 21;
}

export function filterByCategory(items, category) {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function searchItems(items, text) {
  const query = text.trim().toLowerCase();
  return items.filter((item) =>
    item.name.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query));
}

export function orderTotal(order) {
  return order.reduce((sum, line) => sum + line.price * line.qty, 0);
}

export function countItems(order) {
  return order.reduce((sum, line) => sum + line.qty, 0);
}

export function addToOrder(order, item) {
  const existing = order.find((line) => line.id === item.id);
  if (existing) {
    return order.map((line) =>
      (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
  }
  return [...order, { id: item.id, name: item.name, price: item.price, qty: 1 }];
}

export function removeFromOrder(order, id) {
  return order.filter((line) => line.id !== id);
}
" filePath">
/home/flynn-red/bytecafejs_patrick-hempstone/logic.js