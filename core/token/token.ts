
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
    func: "func",
    let: "let"
} as const;

export type TokenType = keyof typeof TokenTypes;

export type Token = {
    type: TokenType,
    literal: string
}

export function NewToken(tokenType: TokenType, literal: string) {
    return { type: tokenType, literal: literal };
}
