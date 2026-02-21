import { NewToken, type Token } from "../token/token";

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

    nextToken(): Token {
        let token: Token | null = null;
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
        }
        if (token == null) {
            throw new Error("Invalid Character");
        }
        this.readChar();
        return token;
    }

}
