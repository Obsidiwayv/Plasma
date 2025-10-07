
/**
 * Returns the total SUCCEDDED passthroughs while also providing the object via 'item: <T>'
 */
export function forEach<T>(arr: T[], fn: (item: T) => void) {
    let processed = 0;
    arr.forEach(i => {
        try {
            fn(i);
            processed++
        } catch { /** */ };
    });
    return processed;
}

export async function importDefault(path: string) {
    return (await import(`./${path}`)).default;
}

/**
 * Outputs the object if it exists
 */
export function ifExists<T>(input: T, fn: (out: T) => unknown) {
    if (typeof input !== "undefined") {
        fn(input);
    }
}