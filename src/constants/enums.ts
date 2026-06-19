export enum ProductCategory {
  FreshFruits = 'fresh_fruits',
  FreshVegetables = 'fresh_vegetables',
  Dairy = 'dairy',
  Bakery = 'bakery',
  Beverages = 'beverages',
  Meat = 'meat',
  Snacks = 'snacks',
  Frozen = 'frozen',
  Pantry = 'pantry',
  PersonalCare = 'personal_care',
  Household = 'household',
  BabyProducts = 'baby_products',
}

export enum ProductUnit {
  Kg = 'kg',
  Gram = 'g',
  Liter = 'L',
  Ml = 'ml',
  Piece = 'pcs',
  Dozen = 'doz',
  Pack = 'pack',
  Bunch = 'bunch',
}

export enum OrderStatusLabel {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  Processing = 'Processing',
  OutForDelivery = 'Out for Delivery',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled',
}

export enum AppScreen {
  Splash = 'splash',
  Onboarding = 'onboarding',
  Login = 'login',
  Register = 'register',
  Home = 'home',
  Shop = 'shop',
  ProductDetail = 'product_detail',
  Cart = 'cart',
  Checkout = 'checkout',
  Favorites = 'favorites',
  Account = 'account',
  Orders = 'orders',
  OrderDetail = 'order_detail',
  Search = 'search',
  CategoryProducts = 'category_products',
}
