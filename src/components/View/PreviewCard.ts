import { Card } from './Card';
import { IEvents } from '../base/Events';
import { IProduct } from '../../types';
import { ensureElement } from '../../utils/utils';

export class PreviewCard extends Card {
    protected _description: HTMLElement;
    protected _button: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container, events);

        this._description = ensureElement<HTMLElement>('.card__text', this.container);
        this._button = ensureElement<HTMLButtonElement>('.card__button', this.container);

        this._button.addEventListener('click', () => {
            const id = this.container.dataset.id;
            if (!id) return;

            if (this.container.dataset.inBasket === 'true') {
                this.events.emit('product:remove', { id });
            } else {
                this.events.emit('product:add', { id });
            }
        });
    }

    setData(data: IProduct): void {
        super.setData(data);
        this._description.textContent = data.description;
    }

    setButtonState(inBasket: boolean): void {
        if (this.container.dataset.priceNull === 'true') {
            this.container.dataset.inBasket = 'false';
            this._button.disabled = true;
            this._button.textContent = 'Недоступно';
            return;
        }

        this.container.dataset.inBasket = String(inBasket);
        this._button.disabled = false;
        this._button.textContent = inBasket ? 'Удалить из корзины' : 'В корзину';
    }
}
