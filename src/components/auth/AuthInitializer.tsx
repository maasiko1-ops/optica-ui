'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setUser } from '@/store/authSlice';
import { setCart } from '@/store/cartSlice';
import { getAccessToken } from '@/lib/api';
import { userFromToken } from '@/lib/authService';
import { fetchCartApi } from '@/lib/cartService';

export default function AuthInitializer() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;

    const user = userFromToken(token);
    if (!user) return;

    dispatch(setUser(user));

    fetchCartApi()
      .then((cart) => dispatch(setCart(cart)))
      .catch(() => {}); // корзина не критична при старте
  }, [dispatch]);

  return null;
}
