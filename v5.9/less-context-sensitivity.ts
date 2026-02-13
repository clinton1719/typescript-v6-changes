// https://devblogs.microsoft.com/typescript/announcing-typescript-6-0-beta/#less-context-sensitivity-on-this-less-functions

declare function callIt<T>(obj: {
    produce: (x: number) => T,
    consume: (y: T) => void,
}): void;

// Arrow syntax - no errors.
callIt({
    consume: y => y.toFixed(),
    produce: (x: number) => x * 2,
});

// Works, no issues even though the order of the properties is flipped.
callIt({
    produce: (x: number) => x * 2,
    consume: y => y.toFixed(),
});

// Works fine, `x` is inferred to be a number.
callIt({
    produce(x: number) { return x * 2; },
    consume(y) { return y.toFixed(); },
});

// Method syntax - errors!
callIt({
    consume(y) { return y.toFixed(); },     // error: 'y' is of type 'unknown'.

    produce(x: number) { return x * 2; },
});
