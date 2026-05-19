import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import { AboutPage, CartPage, CategoriesPage, ContactPage, LoginPage, MedicineDetailsPage, RegisterPage, ShopPage, WishlistPage } from '@/pages/SimplePages';

export const AppRouter = () => (
  <MainLayout>
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/shop' element={<ShopPage />} />
      <Route path='/medicine/:id' element={<MedicineDetailsPage />} />
      <Route path='/categories' element={<CategoriesPage />} />
      <Route path='/about' element={<AboutPage />} />
      <Route path='/contact' element={<ContactPage />} />
      <Route path='/cart' element={<CartPage />} />
      <Route path='/wishlist' element={<WishlistPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/register' element={<RegisterPage />} />
    </Routes>
  </MainLayout>
);
