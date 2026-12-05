import './scss/styles.scss';

import { EventEmitter } from './components/base/Events';
import { Api } from './components/base/Api';
import { WebLarekApi } from './components/WebLarekApi';
import { API_URL, CDN_URL } from './utils/constants';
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

import { IOrderPayload, IProduct, TPayment } from './types';

const events = new EventEmitter();
const api = new Api(API_URL);
const webLarekApi = new WebLarekApi(api);

const catalog = new Catalog(events);
const basket = new Basket(events);
const buyer = new Buyer(events);

const header = new Header(ensureElement('.header'), events);
const gallery = new Gallery(ensureElement('.gallery'));
const modal = new Modal(ensureElement('#modal-container'));

const basketView = new BasketView(cloneTemplate('#basket'), events);
const orderForm = new OrderForm(cloneTemplate('#order'), events);
const contactsForm = new ContactsForm(cloneTemplate('#contacts'), events);
const successView = new Success(cloneTemplate('#success'), events);
const previewCard = new PreviewCard(cloneTemplate('#card-preview'), () => {
    events.emit('preview:action');
});

header.render({ basketCount: 0 });

const renderBasket = () => {
    const items = basket.getItems();
    let cards: HTMLElement[];

    if (items.length === 0) {
        const empty = document.createElement('p');
        empty.textContent = 'Корзина пуста';
        cards = [empty];
    } else {
        cards = items.map((item, index) => {
            const card = new BasketCard(cloneTemplate('#card-basket'), () => {
                events.emit('basket:remove', { product: item });
            });

            return card.render({
                title: item.title,
                price: item.price,
                index: index + 1
            });
        });
    }

    basketView.render({
        items: cards,
        total: basket.getTotal(),
        submitDisabled: items.length === 0
    });
};

const renderForms = () => {
    const data = buyer.getData();
    const errors = buyer.validate();

    const orderErrors = [errors.payment, errors.address].filter(Boolean).join(', ');
    const contactsErrors = [errors.email, errors.phone].filter(Boolean).join(', ');

    orderForm.render({
        payment: data.payment,
        address: data.address,
        errors: orderErrors,
        submitDisabled: Boolean(errors.payment || errors.address)
    });

    contactsForm.render({
        email: data.email,
        phone: data.phone,
        errors: contactsErrors,
        submitDisabled: Boolean(errors.email || errors.phone)
    });
};

// Модели

events.on('catalog:changed', () => {
    const cards = catalog.getItems().map((item) => {
        const card = new CatalogCard(cloneTemplate('#card-catalog'), () => {
            events.emit('product:select', { product: item });
        });

        return card.render({
            title: item.title,
            price: item.price,
            image: item.image,
            category: item.category
        });
    });

    gallery.render({ items: cards });
});

events.on('catalog:selected-changed', () => {
    const item = catalog.getSelected();
    if (!item) return;

    const inBasket = basket.hasItem(item.id);

    let buttonText = 'В корзину';
    if (item.price === null) {
        buttonText = 'Недоступно';
    } else if (inBasket) {
        buttonText = 'Удалить из корзины';
    }

    previewCard.render({
        title: item.title,
        price: item.price,
        image: item.image,
        category: item.category,
        description: item.description,
        buttonText,
        buttonDisabled: item.price === null
    });

    modal.content = previewCard.render();
    modal.open();
});

events.on('basket:changed', () => {
    header.render({ basketCount: basket.getCount() });
    renderBasket();
});

events.on('buyer:changed', renderForms);

// Действия пользователя

events.on('product:select', ({ product }: { product: IProduct }) => {
    catalog.setSelected(product);
});

events.on('preview:action', () => {
    const item = catalog.getSelected();
    if (!item || item.price === null) return;

    if (basket.hasItem(item.id)) {
        basket.removeItem(item);
    } else {
        basket.addItem(item);
    }

    modal.close();
});

events.on('basket:remove', ({ product }: { product: IProduct }) => {
    basket.removeItem(product);
});

// Открытие готовых представлений

events.on('basket:open', () => {
    modal.content = basketView.render();
    modal.open();
});

events.on('basket:checkout', () => {
    if (basket.getCount() === 0) return;
    modal.content = orderForm.render();
    modal.open();
});

// Формы

events.on('form:input', ({ name, value }: { name: string; value: string }) => {
    if (name === 'address') {
        buyer.setAddress(value);
    } else if (name === 'email') {
        buyer.setEmail(value);
    } else if (name === 'phone') {
        buyer.setPhone(value);
    }
});

events.on('order:payment-select', ({ payment }: { payment: TPayment }) => {
    buyer.setPayment(payment);
});

events.on('order:submit', () => {
    modal.content = contactsForm.render();
    modal.open();
});

events.on('contacts:submit', async () => {
    const buyerData = buyer.getOrderData();
    if (!buyerData) return;

    const payload: IOrderPayload = {
        ...buyerData,
        total: basket.getTotal(),
        items: basket.getItems().map((item) => item.id)
    };

    try {
        const result = await webLarekApi.createOrder(payload);

        successView.render({ total: result.total });
        modal.content = successView.render();
        modal.open();

        basket.clear();
        buyer.clear();
    } catch (error) {
        console.error('Ошибка оформления заказа:', error);
    }
});

events.on('success:close', () => {
    modal.close();
});

// Начальное состояние до первого открытия

renderBasket();
buyer.clear();

// Каталог с сервера.

webLarekApi
    .getProducts()
    .then((data) => {
        catalog.setItems(
            data.items.map((item) => ({
                ...item,
                image: CDN_URL + item.image
            }))
        );
    })
    .catch((error) => {
        console.error('Ошибка загрузки каталога:', error);
    });
