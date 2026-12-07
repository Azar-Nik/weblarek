import { Card, ICardData, applyCategory } from './Card';
import { ensureElement } from '../../utils/utils';
import { IImageData } from '../../types';

interface ICatalogCardData extends ICardData {
    image: IImageData;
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

    set image(value: IImageData) {
        this.setImage(this._image, value.src, value.alt);
    }

    set category(value: string) {
        applyCategory(this._category, value);
    }
}
