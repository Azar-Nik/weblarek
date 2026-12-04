import { Component } from '../base/Component';
import { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';

interface ISuccessData {
    total: number;
}

export class Success extends Component<ISuccessData> {
    protected _total: HTMLElement;
    protected _button: HTMLButtonElement;

    constructor(container: HTMLElement, protected events: IEvents) {
        super(container);

        this._total = ensureElement<HTMLElement>('.order-success__description', this.container);
        this._button = ensureElement<HTMLButtonElement>('.order-success__close', this.container);

        this._button.addEventListener('click', () => {
            this.events.emit('success:close');
        });
    }

    set total(value: number) {
        this._total.textContent = `Списано ${value} синапсов`;
    }
}
