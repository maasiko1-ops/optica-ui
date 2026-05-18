'use client';

import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { fetchCategoriesServer } from '@/lib/serverCatalog';
import { fetchBrandsServer } from '@/lib/serverCatalog';
import type { ApiCategory, ApiBrand } from '@/lib/catalogService';
import type { ProductCreatePayload } from '@/lib/adminService';

interface FormData {
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  brandId: string;
  price: number;
  discountPrice: number | '';
  sku: string;
  badge: string;
  imageUrls: string;
  stockQuantity: number;
  attributes: { key: string; value: string }[];
}

interface Props {
  initialData?: Partial<FormData & { id: string }>;
  onSubmit: (payload: ProductCreatePayload) => Promise<void>;
  loading: boolean;
}

export default function ProductForm({ initialData, onSubmit, loading }: Props) {
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [brands, setBrands] = useState<ApiBrand[]>([]);

  useEffect(() => {
    fetch('/api/v1/categories').then(r => r.json()).then(setCategories).catch(() => {});
    fetch('/api/v1/brands').then(r => r.json()).then(setBrands).catch(() => {});
  }, []);

  const { register, handleSubmit, control, setValue, watch, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      name: initialData?.name ?? '',
      slug: initialData?.slug ?? '',
      description: initialData?.description ?? '',
      categoryId: initialData?.categoryId ?? '',
      brandId: initialData?.brandId ?? '',
      price: initialData?.price ?? 0,
      discountPrice: initialData?.discountPrice ?? '',
      sku: initialData?.sku ?? '',
      badge: initialData?.badge ?? '',
      imageUrls: initialData?.imageUrls ?? '',
      stockQuantity: initialData?.stockQuantity ?? 0,
      attributes: initialData?.attributes ?? [],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'attributes' });

  const name = watch('name');
  useEffect(() => {
    if (!initialData?.slug && name) {
      setValue('slug', name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''));
    }
  }, [name, initialData?.slug, setValue]);

  async function handleFormSubmit(data: FormData) {
    const urls = data.imageUrls ? data.imageUrls.split('\n').map(s => s.trim()).filter(Boolean) : [];
    const attrs: Record<string, string> = {};
    data.attributes.forEach(({ key, value }) => { if (key) attrs[key] = value; });

    await onSubmit({
      name: data.name,
      slug: data.slug,
      description: data.description || undefined,
      categoryId: data.categoryId,
      brandId: data.brandId || undefined,
      price: Number(data.price),
      discountPrice: data.discountPrice ? Number(data.discountPrice) : undefined,
      sku: data.sku || undefined,
      badge: data.badge || undefined,
      imageUrls: urls,
      primaryImageUrl: urls[0],
      attributes: Object.keys(attrs).length ? attrs : undefined,
      stockQuantity: Number(data.stockQuantity),
    });
  }

  const inp = 'w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1B6978] transition-colors';
  const lbl = 'block text-xs font-medium text-gray-500 mb-1';
  const err = 'text-xs text-red-500 mt-1';

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className={lbl}>Название *</label>
          <input {...register('name', { required: true })} className={inp} />
          {errors.name && <p className={err}>Обязательное поле</p>}
        </div>
        <div>
          <label className={lbl}>Slug *</label>
          <input {...register('slug', { required: true })} className={inp} />
          {errors.slug && <p className={err}>Обязательное поле</p>}
        </div>
        <div>
          <label className={lbl}>Артикул (SKU)</label>
          <input {...register('sku')} className={inp} />
        </div>
      </div>

      <div>
        <label className={lbl}>Описание</label>
        <textarea {...register('description')} rows={3} className={inp + ' resize-none'} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Категория *</label>
          <select {...register('categoryId', { required: true })} className={inp}>
            <option value="">— выберите —</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {errors.categoryId && <p className={err}>Обязательное поле</p>}
        </div>
        <div>
          <label className={lbl}>Бренд</label>
          <select {...register('brandId')} className={inp}>
            <option value="">— без бренда —</option>
            {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className={lbl}>Цена * (₽)</label>
          <input type="number" {...register('price', { required: true, min: 1 })} className={inp} />
          {errors.price && <p className={err}>Укажите цену</p>}
        </div>
        <div>
          <label className={lbl}>Цена со скидкой (₽)</label>
          <input type="number" {...register('discountPrice')} className={inp} />
        </div>
        <div>
          <label className={lbl}>На складе (шт.)</label>
          <input type="number" {...register('stockQuantity')} className={inp} />
        </div>
      </div>

      <div>
        <label className={lbl}>Бейдж</label>
        <select {...register('badge')} className={inp}>
          <option value="">— нет —</option>
          <option value="hit">Хит</option>
          <option value="new">Новинка</option>
          <option value="sale">Скидка</option>
        </select>
      </div>

      <div>
        <label className={lbl}>URL изображений (каждый с новой строки)</label>
        <textarea {...register('imageUrls')} rows={3} placeholder="https://..." className={inp + ' resize-none font-mono text-xs'} />
      </div>

      {/* Характеристики */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className={lbl + ' mb-0'}>Характеристики</label>
          <button type="button" onClick={() => append({ key: '', value: '' })}
            className="flex items-center gap-1 text-xs text-[#1B6978] hover:underline">
            <PlusIcon className="w-3.5 h-3.5" /> Добавить
          </button>
        </div>
        <div className="space-y-2">
          {fields.map((field, i) => (
            <div key={field.id} className="flex gap-2">
              <input {...register(`attributes.${i}.key`)} placeholder="Ключ" className={inp + ' flex-1'} />
              <input {...register(`attributes.${i}.value`)} placeholder="Значение" className={inp + ' flex-1'} />
              <button type="button" onClick={() => remove(i)} className="p-2 text-gray-300 hover:text-red-400">
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-2xl bg-[#1B6978] text-white font-semibold hover:bg-[#134e59] transition-colors disabled:opacity-60"
      >
        {loading ? 'Сохраняем...' : 'Сохранить товар'}
      </button>
    </form>
  );
}
