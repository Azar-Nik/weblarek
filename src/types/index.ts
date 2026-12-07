export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export type TPayment = 'card' | 'cash';
export type TPaymentState = TPayment | '';

export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

export interface IBuyer {
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
}

export interface IBuyerState extends Omit<IBuyer, 'payment'> {
    payment: TPaymentState;
}

export interface IProductList {
    total: number;
    items: IProduct[];
}

export interface IOrderPayload extends IBuyer {
    total: number;
    items: string[];
}

export interface IOrderResult {
    id: string;
    total: number;
}

export type TValidationErrors<T> = Partial<Record<keyof T, string>>;

export interface IImageData {
    src: string;
    alt: string;
}
