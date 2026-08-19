import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
    const [ storedValue, setStoredValue ] = useState<T>(() => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (e) {
            console.warn(`Erro ao ler localStorage key "${key}": `, e);
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(storedValue));
        } catch(e) {
            console.warn(`Erro ao salvar localStorage key "${key}": `, e);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}