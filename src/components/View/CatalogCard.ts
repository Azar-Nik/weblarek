import { Card, ICardData, applyCategory } from './Card';
import { ensureElement } from '../../utils/utils';

export interface ICatalogCardData extends ICardData {
    image: string;
    category: string;
}

export class CatalogCard extends Card<ICatalogCardData> {
    protected _image: HTMLImageElement;
    protected _category: HTMLElement;

    constructor(container: HTMLElement, onSelect: () => void) {
        super(container);

        this._image = ensureElement<HTMLImageElement>('.card__image', this.container);
        this._category = ensureElement<HTMLElement>('.card__category', this.container);

        this.container.addEventListener('click', onSelect);
    }

    set image(value: string) {
        this.setImage(this._image, value, this.titleElement.textContent ?? '');
    }

    set category(value: string) {
        applyCategory(this._category, value);
    }
}
