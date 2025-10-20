export interface ResponseType<T> {
    error: string;
    data: T;
    status: boolean | number;
}
