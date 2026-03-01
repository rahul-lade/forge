export const TypedObject = {
    keys: <T extends object>(obj: T) => Object.keys(obj) as Array<keyof T>,
    values: <T extends object>(obj: T) => Object.values(obj) as Array<T[keyof T]>,
    entries: <T extends object>(obj: T) =>
        Object.entries(obj) as Array<[keyof T, T[keyof T]]>,
};
