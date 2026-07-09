export type Receipt = {
    items: Items[];
    userId: number;
    receiptNumer: number;
    dateTime: String;
    total: number;
};

export type Items = {
    name: string;
    aount: number;
    price: number;
};
