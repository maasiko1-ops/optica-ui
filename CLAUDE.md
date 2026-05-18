# CLAUDE.md — Optika Frontend (optika-ui)

## Проект

E-commerce платформа «Первая оптика» — интернет-магазин очков, линз, аксессуаров.  
Ориентир: ochkarik.ru

**Репозиторий бэкенда:** `/Users/muslim/IdeaProjects/optika1` (Spring Boot 3.4.5)  
**Бэкенд слушает:** `http://localhost:8080`  
**Фронтенд слушает:** `http://localhost:3000`

---

## Стек

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| Язык | TypeScript |
| Стили | Tailwind CSS v4 |
| State | Redux Toolkit (RTK) |
| HTTP (клиент) | axios + js-cookie |
| HTTP (сервер) | native `fetch` с ISR |
| Формы | react-hook-form + useFieldArray |
| Иконки | @heroicons/react |
| Карусели | Swiper v12 |
| Утилиты | clsx, tailwind-merge |

---

## Запуск

```bash
cd /Users/muslim/IdeaProjects/optika-ui
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

**.env.local** (создать если нет):
```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

---

## Структура приложения

```
src/
├── app/
│   ├── layout.tsx              — root layout: StoreProvider + AuthInitializer
│   ├── (shop)/                 — публичный магазин (Header + Footer + CartDrawer)
│   │   ├── layout.tsx
│   │   ├── page.tsx            — главная страница
│   │   ├── catalog/
│   │   │   ├── page.tsx        — /catalog (все товары, фильтры, SSR)
│   │   │   ├── [slug]/page.tsx — /catalog/kontaktnye-linzy (категория, SSR)
│   │   │   └── product/[slug]/page.tsx — карточка товара (SSR)
│   │   ├── cart/page.tsx       — /cart
│   │   ├── checkout/page.tsx   — /checkout
│   │   └── profile/orders/
│   │       ├── page.tsx        — список заказов
│   │       └── [id]/page.tsx   — детали заказа
│   ├── (auth)/                 — без шапки/подвала
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   └── admin/                  — панель администратора (ROLE_ADMIN)
│       ├── layout.tsx          — AdminSidebar + контент
│       ├── page.tsx            — dashboard со статистикой
│       ├── products/
│       │   ├── page.tsx        — список товаров
│       │   ├── new/page.tsx    — создание товара
│       │   └── [id]/page.tsx   — редактирование товара
│       └── orders/page.tsx     — управление заказами
├── components/
│   ├── layout/     Header, Footer, Navbar, TopBar
│   ├── home/       HeroBanner, ProductCarousel, HitsSection, NewArrivalsSection,
│   │               BrandsSection, CategoryShortcuts, ProductCard, PromoSection,
│   │               ServicesBlock, BlogSection
│   ├── catalog/    FilterSidebar, SortSelect, ProductGrid, Pagination,
│   │               ImageGallery, AddToCartButton
│   ├── cart/       CartDrawer, CartItemRow
│   ├── auth/       AuthInitializer
│   ├── admin/      AdminSidebar, ProductForm
│   └── ui/         Badge, Button, Spinner
├── store/
│   ├── index.ts         — configureStore
│   ├── StoreProvider.tsx
│   ├── authSlice.ts     — { user, isAuthenticated } | setUser, logout
│   ├── cartSlice.ts     — { items, total, discountAmount } | setCart, addItem,
│   │                       removeItem, updateQuantity, clearCart
│   ├── uiSlice.ts       — { cartOpen } | openCart, closeCart, toggleCart
│   └── wishlistSlice.ts
├── lib/
│   ├── api.ts           — axios instance с JWT interceptor (ТОЛЬКО клиентские компоненты)
│   ├── serverCatalog.ts — native fetch с ISR revalidate:60 (ТОЛЬКО серверные компоненты)
│   ├── authService.ts   — login, register, logout, getMe, userFromToken
│   ├── catalogService.ts — типы ApiProduct, ApiProductDetail, ApiCategory, ApiBrand
│   ├── cartService.ts   — fetchCartApi, addToCartApi, updateCartItemApi,
│   │                       removeCartItemApi, clearCartApi
│   ├── orderService.ts  — createOrder, fetchMyOrders, fetchOrderById
│   ├── adminService.ts  — fetchAdminStats, fetchAdminOrders, updateOrderStatus,
│   │                       fetchAdminProducts, createProduct, updateProduct, deleteProduct
│   └── utils.ts         — formatPrice и др.
├── hooks/
│   ├── useAppDispatch.ts
│   ├── useAppSelector.ts
│   └── useDebounce.ts
├── middleware.ts        — защита /admin (ROLE_ADMIN check из JWT cookie)
└── types/
    ├── api.ts
    ├── product.ts
    └── user.ts
```

---

## Ключевые архитектурные правила

### Server vs Client компоненты

**`api.ts` (axios + js-cookie) — НЕЛЬЗЯ использовать в Server Components.**  
Только `serverCatalog.ts` (native fetch) можно вызывать из `async` серверных компонент.

| Контекст | Что использовать |
|---|---|
| Server Component (`async function`) | `serverCatalog.ts` — native fetch, ISR |
| Client Component (`'use client'`) | `api.ts` — axios с JWT |

### Аутентификация

- Токены в cookie: `access_token` (1 день), `refresh_token` (7 дней)
- `AuthInitializer` — `'use client'`, читает токен из cookie при загрузке, декодирует JWT, диспатчит `setUser` + загружает корзину через `fetchCartApi()`
- `middleware.ts` — Edge Runtime, декодирует JWT без библиотек (`Buffer.from`), редиректит `/admin` → `/login` если нет токена или `ROLE_ADMIN`
- При 401 — `api.ts` interceptor автоматически делает POST `/refresh`, сохраняет новый токен, повторяет запрос

### Корзина

- Redux `cartSlice` — локальный state для UI
- API — источник правды: каждая мутация вызывает API → получает `CartResponse` → диспатчит `setCart`
- `CartDrawer` управляется `uiSlice.cartOpen` — открывается из Header иконки и `AddToCartButton`

### Каталог (SSR)

- `/catalog` — Server Component, читает `searchParams` из URL, вызывает `fetchProductsServer()`
- Фильтры меняют URL через `router.push()` → тригерит SSR перерендер
- ISR кэш 60 секунд на все вызовы `serverCatalog.ts`

---

## Redux store shape

```typescript
store = {
  auth:     { user: User | null, isAuthenticated: boolean },
  cart:     { items: CartItem[], total: number, discountAmount: number },
  ui:       { cartOpen: boolean },
  wishlist: { ... }
}
```

---

## Цветовая схема

| Назначение | Цвет |
|---|---|
| Основной бренд | `#1B6978` (тёмно-бирюзовый) |
| Hover бренд | `#134e59` |
| Акцент / опасность | `#E63946` |
| Фон страниц | `bg-gray-50` |

---

## Статус модулей

| Модуль | Статус | Страницы / компоненты |
|---|---|---|
| AUTH UI | ✅ Готов | `/login`, `/register`, middleware |
| HOME | ✅ Готов | `/` — HeroBanner, ProductCarousel, Hits, Brands, Categories |
| CATALOG | ✅ Готов | `/catalog`, `/catalog/[slug]`, `/catalog/product/[slug]` |
| CART UI | ✅ Готов | CartDrawer, CartItemRow, `/cart` |
| CHECKOUT | ✅ Готов | `/checkout` |
| ORDERS | ✅ Готов | `/profile/orders`, `/profile/orders/[id]` |
| ADMIN | ✅ Готов | dashboard, products CRUD, orders status |
| PAYMENT UI | ❌ Не начат | форма оплаты, статус транзакции |
| BOOKING UI | ❌ Не начат | запись к врачу, выбор времени |
| LOYALTY UI | ❌ Не начат | бонусы, история баллов |
| WISHLIST страница | ❌ Не начат | wishlistSlice есть, страницы `/profile/wishlist` нет |
| PROFILE страница | ❌ Не начат | редактирование имени, email, пароля |

---

## Известные особенности

- **`ProductForm`** при редактировании получает товар через `/api/v1/products/by-id/{id}` (клиентский запрос с JWT), а не по slug — потому что в списке товаров у нас есть `id`, но не всегда slug удобен для роутинга admin.
- **`discountPrice`** в форме имеет тип `number | ''`. При маппинге `initialData` используется `product.discountPrice ?? ('' as '')` чтобы TypeScript не ругался на `string | number`.
- **`AuthInitializer`** обязательно должен быть внутри `StoreProvider` в `app/layout.tsx`.
- **`AdminSidebar`** — `'use client'` из-за `usePathname()` для подсветки активной ссылки.
- **Каталог по категории** `/catalog/[slug]` передаёт slug как `{ category: slug }` в `fetchProductsServer()` — бэкенд фильтрует по slug категории.

---

## Следующие шаги (фронтенд)

1. **WISHLIST страница** — `/profile/wishlist`, slice уже есть
2. **PROFILE страница** — `/profile` — редактирование имени, email, пароля
3. **Поиск** — строка поиска в Header с дебаунсом → `/catalog?q=...` (хук `useDebounce` уже есть)
4. **PAYMENT UI** — после реализации payment бэкенда
5. **BOOKING UI** — форма записи к офтальмологу, календарь слотов
6. **SEO** — `generateMetadata()` для страниц каталога и карточек товаров
