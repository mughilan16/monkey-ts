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
})
