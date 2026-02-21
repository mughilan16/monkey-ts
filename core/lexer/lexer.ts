import { isDigit, isLetter, isWhiteSpace } from "../../utils/character";
import { lookUpIdent, NewToken, type Token } from "../token/token";

export class Lexer {
    input: string = "";
    position: number = 0;
    readPosition: number = 0;
    ch: string | null = null;

    constructor(input: string) {
        this.input = input;
        this.readChar();
    }

    readChar() {
        if (this.readPosition >= this.input.length) {
            this.ch = null;
        } else {
            this.ch = this.input[this.readPosition] ?? null;
        }
        this.position = this.readPosition;
        this.readPosition += 1;
    }

    readIdentifier(): string {
        const startPos = this.position
        while (this.ch && isLetter(this.ch)) {
            this.readChar();
        }
        return this.input.slice(startPos, this.position);
    }

    readNumber(): string {
        const startPos = this.position;
        while (this.ch && isDigit(this.ch)) {
            this.readChar();
        }
        return this.input.slice(startPos, this.position);
    }

    skipWhitespace() {
        while (this.ch && isWhiteSpace(this.ch)) {
            this.readChar();
        }
    }

    nextToken(): Token {
        let token: Token | null = null;
        this.skipWhitespace();
        switch (this.ch) {
            case "=":
                token = NewToken("assign", this.ch);
                break;
            case ";":
                token = NewToken("semicolon", this.ch);
                break;
            case "(":
                token = NewToken("lparan", this.ch);
                break;
            case ")":
                token = NewToken("rparan", this.ch);
                break;
            case ",":
                token = NewToken("comma", this.ch);
                break;
            case "+":
                token = NewToken("plus", this.ch);
                break;
            case "{":
                token = NewToken("lbrace", this.ch)
                break;
            case "}":
                token = NewToken("rbrace", this.ch)
                break;
            case null:
                token = NewToken("eof", "")
                break;
            default:
                token = NewToken("ident", "");
                if (isLetter(this.ch)) {
                    token.literal = this.readIdentifier()
                    token.type = lookUpIdent(token.literal);
                    return token;
                } else if (isDigit(this.ch)) {
                    token.type = "int";
                    token.literal = this.readNumber();
                    return token;
                } else {
                    token = NewToken("illegal", this.ch);
                }
        }
        if (token == null) {
            throw new Error("Invalid Character");
        }
        this.readChar();
        return token;
    }

}
