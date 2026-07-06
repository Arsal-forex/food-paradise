export const RESTAURANT = {
  name: 'Food Paradise',
  tagline: 'Smoky flavors. Bold BBQ. Made fresh daily.',
  phone: '+92 300 1234567',
  email: 'info@foodparadise.com',
  address: '123 BBQ Street, Lahore, Pakistan',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.0!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEzLjQiTiA3NMKwMjEnMzEuMyJF!5e0!3m2!1sen!2s!4v1',
  hours: 'Daily: 12:00 PM – 11:00 PM',
}

export const ORDER_STATUS = {
  PENDING: 'pending',
  PREPARING: 'preparing',
  READY: 'ready',
  DELIVERED: 'delivered',
}

export const ORDER_STATUS_FLOW = ['pending', 'preparing', 'ready', 'delivered']

export const ORDER_STATUS_LABELS = {
  pending: 'Pending',
  preparing: 'Preparing',
  ready: 'Ready',
  delivered: 'Delivered',
}

export const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery' },
  { id: 'easypaisa', label: 'EasyPaisa' },
  { id: 'jazzcash', label: 'JazzCash' },
]

export const ORDER_TYPES = [
  { id: 'delivery', label: 'Delivery' },
  { id: 'pickup', label: 'Pickup' },
]
