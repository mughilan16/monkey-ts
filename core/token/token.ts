
export const TokenTypes = {
    illegal: "illegal",
    eof: "eof",
    ident: "ident",
    int: "int",
    assign: "=",
    plus: "=",
    comma: ",",
    semicolon: ";",
    lparan: "(",
    rparan: ")",
    lbrace: "{",
    rbrace: "}",
    function: "function",
    let: "let"
} as const;

export type TokenType = keyof typeof TokenTypes;

export type Token = {
    type: TokenType,
    literal: string
}

const keywords: Record<string, TokenType> = {
    "fn": "function",
    "let": "let"
}

export function lookUpIdent(ident: string): TokenType {
    const token = keywords[ident];
    return token ?? "ident";
}

export function NewToken(tokenType: TokenType, literal: string) {
    return { type: tokenType, literal: literal };
}
