function characterCountSize(sizes, size) {
    const countSize = sizes[size];
    if (countSize === undefined) {
        throw new Error(`Invalid QR version size bucket: ${size}`);
    }
    return countSize;
}

export { characterCountSize as c };
