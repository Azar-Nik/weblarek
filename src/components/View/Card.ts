import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import { categoryMap } from '../../utils/constants';

export interface ICardData {
    title: string;
    price: number | null;
}

export abstract class Card<T extends ICardData = ICardData> extends Component<T> {
    protected titleElement: HTMLElement;
    protected priceElement: HTMLElement;

    protected constructor(container: HTMLElement) {
        super(container);

        this.titleElement = ensureElement<HTMLElement>('.card__title', this.container);
        this.priceElement = ensureElement<HTMLElement>('.card__price', this.container);
    }

    set title(value: string) {
        this.titleElement.textContent = value;
    }

    set price(value: number | null) {
        this.priceElement.textContent = value === null ? 'Бесценно' : `${value} синапсов`;
    }
}

export function applyCategory(element: HTMLElement, category: string): void {
    element.classList.remove(...Object.values(categoryMap));
    element.textContent = category;

    const modifier = categoryMap[category as keyof typeof categoryMap];
    if (modifier) {
        element.classList.add(modifier);
    }
}
