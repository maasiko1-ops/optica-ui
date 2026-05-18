'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useAppDispatch, } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { clearCart } from '@/store/cartSlice';
import { createOrder, type CreateOrderPayload } from '@/lib/orderService';
import { formatPrice } from '@/lib/utils';

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Ожидает подтверждения',
  CONFIRMED: 'Подтверждён',
  SHIPPED: 'В пути',
  DELIVERED: 'Доставлен',
  CANCELLED: 'Отменён',
};

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items, total } = useAppSelector((s) => s.cart);
  const user = useAppSelector((s) => s.auth.user);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<CreateOrderPayload>({
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      deliveryMethod: 'COURIER',
      paymentMethod: 'CARD_ONLINE',
    },
  });

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Для оформления заказа необходимо войти</p>
        <Link href="/login" className="inline-block px-8 py-3 rounded-2xl bg-[#1B6978] text-white font-semibold">Войти</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Корзина пуста</p>
        <Link href="/catalog" className="inline-block px-8 py-3 rounded-2xl bg-[#1B6978] text-white font-semibold">В каталог</Link>
      </div>
    );
  }

  async function onSubmit(data: CreateOrderPayload) {
    setLoading(true);
    setError('');
    try {
      const order = await createOrder(data);
      dispatch(clearCart());
      router.push(`/profile/orders/${order.id}?new=1`);
    } catch {
      setError('Не удалось создать заказ. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  }

  const inputCls = 'w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1B6978] transition-colors';
  const errorCls = 'text-xs text-red-500 mt-1';
  const labelCls = 'block text-xs font-medium text-gray-500 mb-1';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-[#1B6978]">Главная</Link>
        <span>/</span>
        <Link href="/cart" className="hover:text-[#1B6978]">Корзина</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Оформление</span>
      </nav>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">Оформление заказа</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Форма */}
          <div className="lg:col-span-2 space-y-6">

            {/* Контакты */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-4">Получатель</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Имя *</label>
                  <input {...register('firstName', { required: 'Обязательное поле' })} className={inputCls} />
                  {errors.firstName && <p className={errorCls}>{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className={labelCls}>Фамилия *</label>
                  <input {...register('lastName', { required: 'Обязательное поле' })} className={inputCls} />
                  {errors.lastName && <p className={errorCls}>{errors.lastName.message}</p>}
                </div>
                <div className="col-span-2">
                  <label className={labelCls}>Телефон *</label>
                  <input {...register('phone', { required: 'Обязательное поле' })} placeholder="+7 (000) 000-00-00" className={inputCls} />
                  {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
                </div>
              </div>
            </div>

            {/* Способ доставки */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-4">Доставка</h2>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { value: 'COURIER', label: '🚚 Курьером', desc: 'До двери, 1-3 дня' },
                  { value: 'PICKUP', label: '🏪 Самовывоз', desc: 'Из нашего магазина' },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-start gap-3 border border-gray-200 rounded-xl p-3 cursor-pointer has-[:checked]:border-[#1B6978] has-[:checked]:bg-[#1B6978]/5 transition-colors">
                    <input type="radio" value={opt.value} {...register('deliveryMethod')} className="mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">{opt.label}</p>
                      <p className="text-xs text-gray-400">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {/* Адрес */}
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className={labelCls}>Город *</label>
                  <input {...register('city', { required: 'Обязательное поле' })} className={inputCls} />
                  {errors.city && <p className={errorCls}>{errors.city.message}</p>}
                </div>
                <div className="col-span-2">
                  <label className={labelCls}>Улица *</label>
                  <input {...register('street', { required: 'Обязательное поле' })} className={inputCls} />
                  {errors.street && <p className={errorCls}>{errors.street.message}</p>}
                </div>
                <div>
                  <label className={labelCls}>Дом *</label>
                  <input {...register('building', { required: 'Обязательное поле' })} className={inputCls} />
                  {errors.building && <p className={errorCls}>{errors.building.message}</p>}
                </div>
                <div>
                  <label className={labelCls}>Квартира</label>
                  <input {...register('apartment')} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Индекс</label>
                  <input {...register('zipCode')} className={inputCls} />
                </div>
              </div>
            </div>

            {/* Оплата */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-4">Оплата</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'CARD_ONLINE', label: '💳 Онлайн картой', desc: 'Visa, Mastercard, МИР' },
                  { value: 'CASH_ON_DELIVERY', label: '💵 При получении', desc: 'Наличными или картой' },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-start gap-3 border border-gray-200 rounded-xl p-3 cursor-pointer has-[:checked]:border-[#1B6978] has-[:checked]:bg-[#1B6978]/5 transition-colors">
                    <input type="radio" value={opt.value} {...register('paymentMethod')} className="mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">{opt.label}</p>
                      <p className="text-xs text-gray-400">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Комментарий */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <label className={labelCls}>Комментарий к заказу</label>
              <textarea {...register('comment')} rows={3} placeholder="Например: позвоните за час до доставки" className={inputCls + ' resize-none'} />
            </div>
          </div>

          {/* Итог */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-5 shadow-sm sticky top-24 space-y-4">
              <h2 className="font-bold text-gray-800">Ваш заказ</h2>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm gap-2">
                    <span className="text-gray-600 line-clamp-1 flex-1">{item.name} × {item.quantity}</span>
                    <span className="font-medium shrink-0">{formatPrice((item.discountPrice ?? item.price) * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Товары</span><span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Доставка</span><span className="text-emerald-600 font-medium">Бесплатно</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-800">
                <span>К оплате</span>
                <span className="text-xl text-[#1B6978]">{formatPrice(total)}</span>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-[#1B6978] text-white font-semibold hover:bg-[#134e59] transition-colors disabled:opacity-60"
              >
                {loading ? 'Оформляем...' : 'Подтвердить заказ'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
