import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout, AuthLayout } from '@/components/layout';
import { ROUTES } from '@/constants';

// Import Auth screens
import {
  Onboarding,
  PhoneLogin,
  OtpVerification,
  LocationSelection,
  EmailLogin,
  SignUp,
} from '@/features/auth';

// Import Main App screens
import { Home } from '@/features/home';
import { Explore, Shop, ProductDetails, CategoryProducts, Search } from '@/features/shop';
import { Favorites } from '@/features/favorites';
import { Cart } from '@/features/cart';
import { Checkout, OrderSuccess, OrderFailure } from '@/features/checkout';
import { AccountPage, OrderHistoryPage, DeliveryAddressesPage } from '@/features/account';

export const router = createBrowserRouter([
  {
    // Auth routes (no bottom nav, no header)
    element: <AuthLayout />,
    children: [
      {
        path: ROUTES.LOGIN,
        element: <EmailLogin />,
      },
      {
        path: ROUTES.REGISTER,
        element: <SignUp />,
      },
      {
        path: ROUTES.PHONE_LOGIN,
        element: <PhoneLogin />,
      },
      {
        path: ROUTES.OTP_VERIFICATION,
        element: <OtpVerification />,
      },
    ],
  },
  {
    path: ROUTES.ONBOARDING,
    element: <Onboarding />,
  },
  {
    path: ROUTES.LOCATION_SELECTION,
    element: <LocationSelection />,
  },
  {
    // Main app routes (header + bottom nav)
    element: <MainLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <Home />,
      },
      {
        path: ROUTES.SHOP,
        element: <Shop />,
      },
      {
        path: ROUTES.SEARCH,
        element: <Search />,
      },
      {
        path: '/explore',
        element: <Explore />,
      },
      {
        path: ROUTES.PRODUCT_DETAIL,
        element: <ProductDetails />,
      },
      {
        path: ROUTES.CATEGORY,
        element: <CategoryProducts />,
      },
      {
        path: ROUTES.FAVORITES,
        element: <Favorites />,
      },
      {
        path: ROUTES.CART,
        element: <Cart />,
      },
      {
        path: ROUTES.CHECKOUT,
        element: <Checkout />,
      },
      {
        path: ROUTES.ORDER_SUCCESS,
        element: <OrderSuccess />,
      },
      {
        path: ROUTES.ORDER_FAILURE,
        element: <OrderFailure />,
      },
      {
        path: ROUTES.ACCOUNT,
        element: <AccountPage />,
      },
      {
        path: ROUTES.ORDERS,
        element: <OrderHistoryPage />,
      },
      {
        path: ROUTES.ADDRESSES,
        element: <DeliveryAddressesPage />,
      },
      {
        path: ROUTES.ORDER_DETAIL,
        element: <AccountPage />,
      },
      // Redirect any unknown path to Home
      {
        path: '*',
        element: <Navigate to={ROUTES.HOME} replace />,
      },
    ],
  },
]);
