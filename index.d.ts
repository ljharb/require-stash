declare function requireStash(
    dirname: string,
    id: string,
): () => void;

export = requireStash;
