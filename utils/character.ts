export function isLetter(char: string): boolean {
    return /^[A-Za-z_]$/.test(char);
}

export function isWhiteSpace(char: string) {
    return char == " " || char == "\t" || char == "\n" || char == "\r";
}

export function isDigit(char: string) {
    return /^[0-9]$/.test(char);
}
