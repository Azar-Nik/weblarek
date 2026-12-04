import { Component } from '../base/Component';
import { IEvents } from '../base/Events';
import { IProduct } from '../../types';
import { ensureElement } from '../../utils/utils';
import { categoryMap, CDN_URL } from '../../utils/constants';

export abstract class Card extends Component<object> {
    protected _title: HTMLElement;
    protected _price: HTMLElement;
    protected _image: HTMLImageElement | null;
    protected _category: HTMLElement | null;

    constructor(container: HTMLElement, protected events: IEvents) {
        super(container);

        this._title = ensureElement<HTMLElement>('.card__title', this.container);
        this._price = ensureElement<HTMLElement>('.card__price', this.container);
        this._image = this.container.querySelector<HTMLImageElement>('.card__image');
        this._category = this.container.querySelector<HTMLElement>('.card__category');
    }

    setData(data: IProduct): void {
        this.container.dataset.id = data.id;
        this.container.dataset.priceNull = String(data.price === null);
        this._title.textContent = data.title;

        if (this._image) {
            this.setImage(this._image, CDN_URL + data.image, data.title);
        }

        if (data.price === null) {
            this._price.textContent = 'Бесценно';
        } else {
            this._price.textContent = `${data.price} синапсов`;
        }

        if (this._category) {
            this.setCategory(data.category);
        }
    }

    protected setCategory(category: string): void {
        if (!this._category) return;

        this._category.classList.remove(...Object.values(categoryMap));
        this._category.textContent = category;

        const modifier = categoryMap[category as keyof typeof categoryMap];
        if (modifier) {
            this._category.classList.add(modifier);
        }
    }
}
