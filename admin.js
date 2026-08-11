document.addEventListener('DOMContentLoaded', () => {
  const orderListContainer = document.getElementById('order-list');
  const refreshBtn = document.getElementById('refresh-btn');
  let orders = [];

  async function fetchAndRenderOrders() {
    try {
      const response = await fetch('http://127.0.0.1:3000/orders');
      if (!response.ok) {
        throw new Error('Failed to fetch orders from the server.');
      }
      orders = await response.json();

      if (orders.length === 0) {
        orderListContainer.innerHTML = '<p>No orders have been placed yet.</p>';
        return;
      }

      // Reverse the orders to show the newest ones first
      orderListContainer.innerHTML = orders.reverse().map(order => `
        <div class="order-card ${order.status === 'read' ? 'is-read' : ''}">
          <h3>Order for ${order.customerName}</h3>
          <p><strong>Contact:</strong> ${order.phone} | ${order.email}</p>
          <p><strong>Address:</strong> ${order.address}</p>
          <p><strong>Total:</strong> Ksh ${order.total}</p>
          <p><em>Placed on: ${new Date(order.createdAt).toLocaleString()}</em></p>
          <ul class="item-list">
            ${order.items.map(item => `<li>${item.quantity}x ${item.name} (${item.style}, ${item.size}) ${item.badge ? '(w/ Badge)' : ''}${item.sockPreference ? ` • ${item.sockPreference}` : ''}</li>`).join('')}
          </ul>
          <div class="order-actions">
            ${order.id && order.status !== 'read' ? `<button class="button mark-as-read-btn" data-order-id="${order.id}">Mark as Read</button>` : ''}
          </div>
        </div>
      `).join('');
    } catch (error) {
      orderListContainer.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
  }

  async function handleMarkAsRead(event) {
    const button = event.target.closest('.mark-as-read-btn');
    if (!button) return;

    const orderId = button.dataset.orderId;
    button.disabled = true;
    button.textContent = 'Marking...';

    try {
      const response = await fetch(`http://127.0.0.1:3000/orders/${orderId}/mark-as-read`, {
        method: 'POST',
      });
      if (!response.ok) {
        throw new Error('Server failed to update order.');
      }
      // Refresh the order list to show the visual change
      await fetchAndRenderOrders();
    } catch (error) {
      alert(`Error: Could not mark order as read. ${error.message}`);
    } finally {
      // This ensures the button is always re-enabled, even if an error occurs.
      if (button) {
        button.disabled = false;
        button.textContent = 'Mark as Read';
      }
    }
  }

  refreshBtn.addEventListener('click', fetchAndRenderOrders);
  orderListContainer.addEventListener('click', handleMarkAsRead);
  fetchAndRenderOrders();
});