// Choto, framework-chara localStorage store. Context/Provider lage na.
type Options<T> = { parse?: (raw: string) => T; stringify?: (v: T) => string };

export function createLocalStore<T>(key: string, initial: T, opts: Options<T> = {}) {
    const parse = opts.parse ?? ((r: string) => JSON.parse(r) as T);
    const stringify = opts.stringify ?? ((v: T) => JSON.stringify(v));
    let cache: T = initial;
    let loaded = false;
    const listeners = new Set<() => void>();
    const emit = () => listeners.forEach((l) => l());

    const get = (): T => {
        if (typeof window === 'undefined') return initial;
        if (!loaded) {
            try {
                const raw = localStorage.getItem(key);
                cache = raw === null ? initial : parse(raw);
            } catch {
                cache = initial;
            }
            loaded = true;
        }
        return cache;
    };

    const set = (value: T) => {
        cache = value;
        loaded = true;
        try {
            if (value === null || value === undefined) localStorage.removeItem(key);
            else localStorage.setItem(key, stringify(value));
        } catch {
            /* storage full / blocked */
        }
        emit();
    };

    const subscribe = (cb: () => void) => {
        listeners.add(cb);
        const onStorage = (e: StorageEvent) => {
            if (e.key === key) {
                loaded = false; // onno tab-e change hoyeche
                cb();
            }
        };
        window.addEventListener('storage', onStorage);
        return () => {
            listeners.delete(cb);
            window.removeEventListener('storage', onStorage);
        };
    };

    return { get, set, subscribe, getServerSnapshot: () => initial };
}