export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  CART: '/cart',
  FAVORITES: '/favorites',
  ACCOUNT: '/account',
  LOGIN: '/login',
  REGISTER: '/register',
  ONBOARDING: '/onboarding',
  PHONE_LOGIN: '/phone-login',
  OTP_VERIFICATION: '/otp',
  LOCATION_SELECTION: '/location',
  PRODUCT_DETAIL: '/product/:id',
  CATEGORY: '/category/:slug',
  CHECKOUT: '/checkout',
  ORDER_SUCCESS: '/order-success',
  ORDER_FAILURE: '/order-failure',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  ADDRESSES: '/addresses',
  SEARCH: '/search',
} as const;

/** Generate dynamic routes */
export const buildRoute = {
  productDetail: (id: string) => `/product/${id}`,
  category: (slug: string) => `/category/${slug}`,
  orderDetail: (id: string) => `/orders/${id}`,
} as const;
