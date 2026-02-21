import { describe, test, expect } from "bun:test";
import type { Token } from "../token/token";
import { Lexer } from "./lexer";

describe("Lexer", () => {
    test("Next Token", () => {
        const input = "=+(){},;";
        const tests: Token[] = [
            { type: "assign", literal: "=" },
            { type: "plus", literal: "+" },
            { type: "lparan", literal: "(" },
            { type: "rparan", literal: ")" },
            { type: "lbrace", literal: "{" },
            { type: "rbrace", literal: "}" },
            { type: "comma", literal: "," },
            { type: "semicolon", literal: ";" },
            { type: "eof", literal: "" },
        ];
        const lexer = new Lexer(input);
        for (const test of tests) {
            const token = lexer.nextToken();
            expect(token.type).toBe(test.type);
            expect(token.literal).toBe(test.literal)
        }
    })

    test("let identifier", () => {
        const input = "let five = 5;";
        const tests: Token[] = [
            { type: "let", literal: "let" },
            { type: "ident", literal: "five" },
            { type: "assign", literal: "=" },
            { type: "int", literal: "5" },
            { type: "semicolon", literal: ";" },
            { type: "eof", literal: "" },
        ];
        const lexer = new Lexer(input);
        for (const test of tests) {
            const token = lexer.nextToken();
            expect(token.type).toBe(test.type);
            expect(token.literal).toBe(test.literal)
        }
    })

    test("let statements", () => {
        const input = `let ten = 10;
let add = fn(x, y) { x + y; };
let result = add(five, ten);`;
        const tests: Token[] = [
            { type: "let", literal: "let" },
            { type: "ident", literal: "ten" },
            { type: "assign", literal: "=" },
            { type: "int", literal: "10" },
            { type: "semicolon", literal: ";" },
            { type: "let", literal: "let" },
            { type: "ident", literal: "add" },
            { type: "assign", literal: "=" },
            { type: "function", literal: "fn" },
            { type: "lparan", literal: "(" },
            { type: "ident", literal: "x" },
            { type: "comma", literal: "," },
            { type: "ident", literal: "y" },
            { type: "rparan", literal: ")" },
            { type: "lbrace", literal: "{" },
            { type: "ident", literal: "x" },
            { type: "plus", literal: "+" },
            { type: "ident", literal: "y" },
            { type: "semicolon", literal: ";" },
            { type: "rbrace", literal: "}" },
            { type: "semicolon", literal: ";" },
            { type: "let", literal: "let" },
            { type: "ident", literal: "result" },
            { type: "assign", literal: "=" },
            { type: "ident", literal: "add" },
            { type: "lparan", literal: "(" },
            { type: "ident", literal: "five" },
            { type: "comma", literal: "," },
            { type: "ident", literal: "ten" },
            { type: "rparan", literal: ")" },
            { type: "semicolon", literal: ";" },
            { type: "eof", literal: "" },
        ];
        const lexer = new Lexer(input);
        for (const test of tests) {
            const token = lexer.nextToken();
            expect(token.type).toBe(test.type);
            expect(token.literal).toBe(test.literal)
        }
    })
})
