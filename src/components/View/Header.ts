import { Component } from '../base/Component';
import { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';

interface IHeaderData {
    basketCount: number;
}

export class Header extends Component<IHeaderData> {
    protected _basketButton: HTMLButtonElement;
    protected _basketCounter: HTMLElement;

    constructor(container: HTMLElement, protected events: IEvents) {
        super(container);

        this._basketButton = ensureElement<HTMLButtonElement>('.header__basket', this.container);
        this._basketCounter = ensureElement<HTMLElement>('.header__basket-counter', this.container);

        this._basketButton.addEventListener('click', () => {
            this.events.emit('basket:open');
        });
    }

    set basketCount(value: number) {
        this._basketCounter.textContent = String(value);
    }
}
