'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setUser } from '@/store/authSlice';
import { login } from '@/lib/authService';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

interface FormData {
  login: string;
  password: string;
}

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  async function onSubmit(data: FormData) {
    setServerError('');
    try {
      const user = await login(data);
      dispatch(setUser(user));
      const isAdmin = user.roles.includes('ROLE_ADMIN');
      router.push(isAdmin ? '/admin' : '/');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message;
      setServerError(msg ?? 'Неверный логин или пароль');
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Вход</h1>
      <p className="text-sm text-gray-500 mb-6">
        Нет аккаунта?{' '}
        <Link href="/register" className="text-[#1B6978] font-medium hover:underline">
          Зарегистрироваться
        </Link>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {/* Email / телефон */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email или телефон</label>
          <input
            type="text"
            autoComplete="username"
            placeholder="admin@optika.ru"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B6978] transition-colors"
            {...register('login', { required: 'Обязательное поле' })}
          />
          {errors.login && <p className="mt-1 text-xs text-red-500">{errors.login.message}</p>}
        </div>

        {/* Пароль */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full px-4 py-2.5 pr-11 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#1B6978] transition-colors"
              {...register('password', { required: 'Обязательное поле', minLength: { value: 6, message: 'Минимум 6 символов' } })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword
                ? <EyeSlashIcon className="w-5 h-5" />
                : <EyeIcon       className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
        </div>

        <div className="flex justify-end">
          <Link href="/recover" className="text-xs text-[#1B6978] hover:underline">
            Забыли пароль?
          </Link>
        </div>

        {serverError && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-2.5">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#1B6978] text-white font-semibold py-3 rounded-xl hover:bg-[#134e59] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Входим...' : 'Войти'}
        </button>
      </form>
    </>
  );
}
