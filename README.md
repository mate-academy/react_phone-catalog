# React Product Catalog

Додайте каталог із кошиком для покупок і сторінкою вибраного відповідно до одного з наступних дизайнів:

- [Original](https://www.figma.com/file/T5ttF21UnT6RRmCQQaZc6L/Phone-catalog-(V2)-Original)
- [Original Dark](https://www.figma.com/design/WMdJ24eHk4EkSr25mrt7Y2/Phone-catalog--V2--Original-Dark)
- [Rounded Blue](https://www.figma.com/file/FRxncC4lfyhs6og1L6FGEU/Phone-catalog-(V2)-Rounded-Style-2?node-id=0%3A1)
- [Rounded Purple](https://www.figma.com/file/xMK2Dy0mfBbJJSNctmOuLW/Phone-catalog-(V2)-Rounded-Style-1?node-id=0%3A1)
- [Rounded Orange](https://www.figma.com/file/7JTa0q8n3dTSAyMNaA0u8o/Phone-catalog-(V2)-Rounded-Style-3?node-id=0%3A1)

Ви також можете реалізувати перемикання тем кольорів!

## Якщо ви працюєте в команді

Follow the [Work in a team guideline](https://github.com/mate-academy/react_task-guideline/blob/master/team-flow.md#how-to-work-in-a-team)

## Налаштування проекту з нуля

Дотримуйтеся [інструкцій](https://github.com/mate-academy/react_phone-catalog/blob/master/setup.md), щоб налаштувати свій проект, додати Eslint, Prettier, Husky та ввімкнути автоматичне розгортання.

## Data

Використовуйте дані з `/public/api` і зображення з `/public/img` папки. Ви можете реорганізувати їх так, як вам подобається.

## App

1. Помістіть компоненти в папку `src/components`.
   - Кожен компонент має бути папкою з файлами `index.ts`, `ComponentName.tsx`, `ComponentName.module.scss`.
   - Використовуйте модулі CSS.
   - Зберігайте файли `.module.scss` разом із їхніми компонентами.
2. Розширена структура проекту:
   - папка `src/modules`. Всередині сторінкових модулів `HomePage`, `CartPage` тощо, а також `shared` папка зі спільним вмістом між модулями.
   - Всередині кожного модуля своя власна папка `components` зі структурою, описаною вище. І за бажанням інші файли/папки: `hooks`, `constants` тощо.
3. Додайте липкий заголовок із логотипом, навігацією, вибраним і кошиком.
4. Нижній колонтитул із посиланням на сховище GitHub і кнопкою «Назад».
   - Вміст має бути обмежений тією ж шириною, що й вміст сторінки;
   - кнопка `Повернутися до початку` повинна плавно прокручуватися вгору;
5. Додайте `NotFoundPage`, що містить текст `Page not found` для всіх невідомих URL-адрес.
6. Усі зміни ефектів наведення мають бути плавними.
7. Масштабуйте всі посилання на зображення на 10% при наведенні.
8. Реалізуйте всі елементи форми та піктограми відповідно до UI Kit.

## Home page

Implement Home page at available at `/`.

1. `<h1>Product Catalog</h1>` should be visually hidden.
2. `PicturesSlider`:
   - Знайдіть власні зображення, щоб персоналізувати програму;
   - Автоматична зміна картинок кожні 5 секунд;
   - Наступні кнопки мають відображати перше зображення після останнього;
   - Риски внизу повинні дозволяти вибрати точне зображення.
3. `ProductsSlider` for the `Hot prices` block:
   - товари зі знижкою від найбільшої абсолютної вартості;
   - Кнопки `<` і `>` мають прокручувати продукти.
4. Блок «Покупки за категоріями» з посиланнями на «/phones», «/tablets» і «/accessories».
5. Додайте абсолютно новий блок за допомогою ProductsSlider із найновішими продуктами відповідно до поля року.

## Product pages

There should be 3 separate pages `/phones`, `/tablets`, and `/accessories`.

1. Each page loads the data of the required `type`.
2. Add an `h1` with `Phones/Tablets/Accessories page` (choose required).
3. Add `ProductsList` component showing all the `products`.
4. Implement a `Loader` to show it while waiting for the data from the server.
5. In case of a loading error show the something went wrong message with a reload button.
6. If there are no products available show the `There are no phones/tablets/accessories yet` message (choose required).
7. Add a `<select>` with the `Newest`, `Alphabetically`, and `Cheapest` options to sort products by `age`, `title`, or `price` (after discount).
   - Save the sort value in the URL `?sort=age` and apply it after the page reload.
8. Add `Pagination` buttons and `Items on page` select element with `4`, `8`, `16`, and `all` options.
   - It should limit the products you show to the user;
   - Save pagination params in the URL `?page=2&perPage=8` (`page=1` and `perPage=all` are the default values and should not be added to the URL;
   - Hide pagination elements if they do not make sense;
   - You can use the logic explained in [the React Pagination task](https://github.com/mate-academy/react_pagination#react-pagination).

## Product details page

Create `ProductDetailsPage` available at `/product/:productId`.

1. `ProductCard` image and title should be links to the product details page.
2. Use `Loader` when fetching the product details.
3. Show the details on the page:
   - Display the available colors from colorsAvailable and the capacities from capacityAvailable as radio inputs, allowing the selection of one value from the offered options;
   - `About` section should contain a subheader with description;
   - Choose `Tech specs` you want to show.
4. Add the ability to choose a picture.
5. Implement `You may also like` block with products chosen randomly:
   - Create `getSuggestedProducts` method fetching the suggested products.
6. Add `Back` button working the same way as a Browser `Back` button.
7. Add `Breadcrumbs` at the top with:
   - A Home page link;
   - A category page link (`Phones`, `Tablets`, `Accessories`);
   - The name of the product (just a text).
8. Show `Product was not found` if there is no product with a given id on the server.

## Shopping Cart page

Create a Cart page with a list of `CartItem`s at `/cart`.
Each item should have an `id`, `quantity`, and a `product`.
Use React Context or Redux to store Items.

1. `Add to cart` button in the `ProductCard` should add a product to the `Cart`.
2. If the product is already in the `Cart` the button should say `Added to cart` and do nothing.
3. Add the ability to remove items from the `Cart` with an `x` button next to a `CartItem`.
4. Add a message `Your cart is empty` when there are no products in the `Cart`.
5. Add the ability to change the item quantity in the `Cart` with `-` and `+` buttons (it should be > 0).
6. Total amount and quantity should be calculated automatically.
7. Show the quantity at the `Cart` icon in the header.
8. Save the `Cart` to `localStorage` on each change and read it on page load.
9. `Checkout` button should show a modal dialog with the text `Checkout is not implemented yet. Do you want to clear the Cart?`:
   - Clear the Cart if the user confirms the order;
   - Keep the Cart items and close the confirmation on cancel;
   - Use the `confirm` function if you don't have a better solution.

## Favorites page

Create `Favorites` page with a `ProductsList` showing favorite products at `/favorites`.

1. Add/remove a product to favorites by pressing a heart button in the `ProductCard` element.
2. The heart should be highlighted if the product is already added to the favorites.
3. Use React Context or Redux to store the favorites.
4. Show the number of favorites at the `Favorites` icon in the header.
5. Save favorites to `localStorage` on each change and load them on page load.

## Other tasks

1. Add `NotFoundPage` containing text `Page not found` for all the other URLs with the link to `HomePage`.
2. Implement the `Product was not found` state for the `ProductDetailsPage`.

## (*) Advanced tasks

- Implement color theme switching!
- Use [skeletons](https://freefrontend.com/css-skeleton-loadings/) to make loading more natural.
- Add the ability to change page language.

### Search

Show `input:search` in the header when a page contains a `ProductList` to search in.

1. Save the `Search` value in the URL as a `?query=value` to apply on page load.
2. Show `There are no phones/tablets/accessories/products matching the query` instead of `ProductList` when needed.
3. Add `debounce` to the search field.
