import { Component } from '../base/Component';
import { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';

interface IBasketData {
    items: HTMLElement[];
    total: number;
}

export class Basket extends Component<IBasketData> {
    protected _list: HTMLElement;
    protected _total: HTMLElement;
    protected _button: HTMLButtonElement;

    constructor(container: HTMLElement, protected events: IEvents) {
        super(container);

        this._list = ensureElement<HTMLElement>('.basket__list', this.container);
        this._total = ensureElement<HTMLElement>('.basket__price', this.container);
        this._button = ensureElement<HTMLButtonElement>('.basket__button', this.container);

        this._button.addEventListener('click', () => {
            this.events.emit('basket:checkout');
        });
    }

    set items(value: HTMLElement[]) {
        if (value.length === 0) {
            this._list.replaceChildren(...value);
            this._button.disabled = true;
        } else {
            this._list.replaceChildren(...value);
            this._button.disabled = false;
        }
    }

    set total(value: number) {
        this._total.textContent = `${value} синапсов`;
    }
}
