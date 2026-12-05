import { Card, ICardData } from './Card';
import { ensureElement } from '../../utils/utils';

export interface IBasketCardData extends ICardData {
    index: number;
}

export class BasketCard extends Card<IBasketCardData> {
    protected _index: HTMLElement;
    protected deleteButton: HTMLButtonElement;

    constructor(container: HTMLElement, onDelete: () => void) {
        super(container);

        this._index = ensureElement<HTMLElement>('.basket__item-index', this.container);
        this.deleteButton = ensureElement<HTMLButtonElement>('.basket__item-delete', this.container);

        this.deleteButton.addEventListener('click', onDelete);
    }

    set index(value: number) {
        this._index.textContent = String(value);
    }
}
