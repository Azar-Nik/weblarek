import './scss/styles.scss';

import { EventEmitter } from './components/base/Events';
import { Api } from './components/base/Api';
import { WebLarekApi } from './components/WebLarekApi';
import { API_URL } from './utils/constants';
import { cloneTemplate, ensureElement } from './utils/utils';

import { Catalog } from './components/Models/Catalog';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';

import { Header } from './components/View/Header';
import { Gallery } from './components/View/Gallery';
import { Modal } from './components/View/Modal';
import { CatalogCard } from './components/View/CatalogCard';
import { PreviewCard } from './components/View/PreviewCard';
import { BasketCard } from './components/View/BasketCard';
import { Basket as BasketView } from './components/View/Basket';
import { OrderForm } from './components/View/OrderForm';
import { ContactsForm } from './components/View/ContactsForm';
import { Success } from './components/View/Success';

import { TPayment } from './types';

const events = new EventEmitter();
const api = new Api(API_URL);
const webLarekApi = new WebLarekApi(api);

const catalog = new Catalog(events);
const basket = new Basket(events);
const buyer = new Buyer(events);

const header = new Header(ensureElement('.header'), events);
const gallery = new Gallery(ensureElement('.gallery'));
const modal = new Modal(ensureElement('#modal-container'), events);

const basketView = new BasketView(cloneTemplate('#basket'), events);
const orderForm = new OrderForm(cloneTemplate('#order'), events);
const contactsForm = new ContactsForm(cloneTemplate('#contacts'), events);
const successView = new Success(cloneTemplate('#success'), events);
const previewCard = new PreviewCard(cloneTemplate('#card-preview'), events);

header.basketCount = 0;

const updateBasketView = () => {
    const cards = basket.getItems().map((item, index) => {
        const card = new BasketCard(cloneTemplate('#card-basket'), events);
        card.setData(item);
        card.setIndex(index + 1);
        return card.render();
    });
    basketView.items = cards;
    basketView.total = basket.getTotal();
};

// Каталог изменился — перерисовываем галерею
events.on('catalog:changed', () => {
    const cards = catalog.getItems().map((item) => {
        const card = new CatalogCard(cloneTemplate('#card-catalog'), events);
        card.setData(item);
        return card.render();
    });
    gallery.items = cards;
});

// Выбранный товар изменился — открываем превью в модальном окне
events.on('catalog:selected-changed', () => {
    const item = catalog.getSelected();
    if (!item) return;

    previewCard.setData(item);
    previewCard.setButtonState(basket.hasItem(item.id));
    modal.content = previewCard.render();
    modal.open();
});

// Корзина изменилась — обновляем счётчик, вид корзины и кнопку в превью
events.on('basket:changed', () => {
    header.basketCount = basket.getCount();
    updateBasketView();

    const selected = catalog.getSelected();
    if (selected) {
        previewCard.setButtonState(basket.hasItem(selected.id));
    }
});

// Данные покупателя изменились — синхронизируем формы и ошибки
events.on('buyer:changed', () => {
    const data = buyer.getData();
    const errors = buyer.validate();

    orderForm.setPayment(data.payment);
    orderForm.setAddress(data.address);
    orderForm.setErrors({ payment: errors.payment, address: errors.address });

    contactsForm.setEmail(data.email);
    contactsForm.setPhone(data.phone);
    contactsForm.setErrors({ email: errors.email, phone: errors.phone });
});

// Пользователь выбрал карточку каталога
events.on('product:select', ({ id }: { id: string }) => {
    const item = catalog.getItem(id);
    if (item) {
        catalog.setSelected(item);
    }
});

// Пользователь добавил товар в корзину из превью
events.on('product:add', ({ id }: { id: string }) => {
    const item = catalog.getItem(id);
    if (item) {
        basket.addItem(item);
        modal.close();
    }
});

// Пользователь удалил товар из корзины через превью
events.on('product:remove', ({ id }: { id: string }) => {
    const item = basket.getItems().find((i) => i.id === id);
    if (item) {
        basket.removeItem(item);
        modal.close();
    }
});

// Пользователь удалил товар из корзины через карточку корзины
events.on('basket:remove', ({ id }: { id: string }) => {
    const item = basket.getItems().find((i) => i.id === id);
    if (item) {
        basket.removeItem(item);
    }
});

// Открытие корзины
events.on('basket:open', () => {
    updateBasketView();
    modal.content = basketView.render();
    modal.open();
});

// Переход к форме оформления
events.on('basket:checkout', () => {
    if (basket.getCount() === 0) return;

    const data = buyer.getData();
    const errors = buyer.validate();

    orderForm.setPayment(data.payment);
    orderForm.setAddress(data.address);
    orderForm.setErrors({
        payment: errors.payment,
        address: errors.address
    });

    modal.content = orderForm.render();
    modal.open();
});

// Изменение данных в формах
events.on('form:input', ({ name, value }: { name: string; value: string }) => {
    if (name === 'address') {
        buyer.setAddress(value);
    } else if (name === 'email') {
        buyer.setEmail(value);
    } else if (name === 'phone') {
        buyer.setPhone(value);
    }
});

// Выбор способа оплаты
events.on('order:payment-select', ({ payment }: { payment: TPayment }) => {
    buyer.setPayment(payment);
});

// Отправка первой формы
events.on('order:submit', () => {
    const errors = buyer.validate();
    if (errors.payment || errors.address) return;

    modal.content = contactsForm.render();
    modal.open();
});

// Отправка второй формы — заказ на сервер
events.on('contacts:submit', async () => {
    const errors = buyer.validate();
    if (Object.keys(errors).length > 0) return;

    try {
        const result = await webLarekApi.createOrder({
            ...buyer.getData(),
            total: basket.getTotal(),
            items: basket.getItems().map((item) => item.id),
        });

        successView.total = result.total;
        modal.content = successView.render();

        basket.clear();
        buyer.clear();
    } catch (error) {
        console.error('Ошибка оформления заказа:', error);
    }
});

// Закрытие модального окна. Состояние уже очищено в Modal.close().
events.on('modal:close', () => {});

// Возврат к покупкам с экрана успеха
events.on('success:close', () => {
    modal.close();
});

// Загрузка каталога с сервера
webLarekApi
    .getProducts()
    .then((data) => catalog.setItems(data.items))
    .catch((error) => console.error('Ошибка загрузки каталога:', error));
