import { Card, ICardData, applyCategory } from './Card';
import { ensureElement } from '../../utils/utils';
import { IImageData } from '../../types';

interface IPreviewCardData extends ICardData {
    image: IImageData;
    category: string;
    description: string;
    buttonText: string;
    buttonDisabled: boolean;
}

export class PreviewCard extends Card<IPreviewCardData> {
    protected _image: HTMLImageElement;
    protected _category: HTMLElement;
    protected _description: HTMLElement;
    protected button: HTMLButtonElement;

    constructor(container: HTMLElement, onAction: () => void) {
        super(container);

        this._image = ensureElement<HTMLImageElement>('.card__image', this.container);
        this._category = ensureElement<HTMLElement>('.card__category', this.container);
        this._description = ensureElement<HTMLElement>('.card__text', this.container);
        this.button = ensureElement<HTMLButtonElement>('.card__button', this.container);

        this.button.addEventListener('click', onAction);
    }

    set image(value: IImageData) {
        this.setImage(this._image, value.src, value.alt);
    }

    set category(value: string) {
        applyCategory(this._category, value);
    }

    set description(value: string) {
        this._description.textContent = value;
    }

    set buttonText(value: string) {
        this.button.textContent = value;
    }

    set buttonDisabled(value: boolean) {
        this.button.disabled = value;
    }
}
