import AsyncStorage from '@react-native-async-storage/async-storage';

const CART_KEY = '@solar_shop_cart';
const ORDERS_KEY = '@solar_shop_orders';

// --- Cart Operations ---

export async function getCart() {
  try {
    const data = await AsyncStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading cart', e);
    return [];
  }
}

export async function addToCart(product) {
  try {
    const cart = await getCart();
    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    return cart;
  } catch (e) {
    console.error('Error adding to cart', e);
    throw e;
  }
}

export async function removeFromCart(productId) {
  try {
    let cart = await getCart();
    cart = cart.filter(item => item.id !== productId);
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    return cart;
  } catch (e) {
    console.error('Error removing from cart', e);
    throw e;
  }
}

export async function updateCartQuantity(productId, quantity) {
  try {
    let cart = await getCart();
    const index = cart.findIndex(item => item.id === productId);
    if (index > -1) {
      if (quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
      } else {
        cart[index].quantity = quantity;
      }
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    }
    return cart;
  } catch (e) {
    console.error('Error updating cart quantity', e);
    throw e;
  }
}

export async function clearCart() {
  try {
    await AsyncStorage.removeItem(CART_KEY);
  } catch (e) {
    console.error('Error clearing cart', e);
  }
}

// --- Orders Operations ---

export async function getOrders() {
  try {
    const data = await AsyncStorage.getItem(ORDERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading orders', e);
    return [];
  }
}

export async function checkoutCart() {
  try {
    const cart = await getCart();
    if (cart.length === 0) throw new Error('Cart is empty');

    const total = cart.reduce((sum, item) => {
      // Parse price (e.g. "PKR 25,000" -> 25000)
      const numericPrice = parseInt(item.price.replace(/[^0-9]/g, ''), 10);
      return sum + (numericPrice * item.quantity);
    }, 0);

    const newOrder = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: cart,
      total: `PKR ${total.toLocaleString()}`
    };

    const orders = await getOrders();
    orders.unshift(newOrder); // Add to the top of order history
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    await clearCart();
    return newOrder;
  } catch (e) {
    console.error('Error during checkout', e);
    throw e;
  }
}
