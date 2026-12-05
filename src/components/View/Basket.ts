import { Component } from '../base/Component';
import { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';

export interface IBasketViewData {
    items: HTMLElement[];
    total: number;
    submitDisabled: boolean;
}

export class Basket extends Component<IBasketViewData> {
    protected list: HTMLElement;
    protected _total: HTMLElement;
    protected button: HTMLButtonElement;

    constructor(container: HTMLElement, protected events: IEvents) {
        super(container);

        this.list = ensureElement<HTMLElement>('.basket__list', this.container);
        this._total = ensureElement<HTMLElement>('.basket__price', this.container);
        this.button = ensureElement<HTMLButtonElement>('.basket__button', this.container);

        this.button.addEventListener('click', () => {
            this.events.emit('basket:checkout');
        });
    }

    set items(value: HTMLElement[]) {
        this.list.replaceChildren(...value);
    }

    set total(value: number) {
        this._total.textContent = `${value} синапсов`;
    }

    set submitDisabled(value: boolean) {
        this.button.disabled = value;
    }
}
