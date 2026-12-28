export function getHand(cards: { rank: string; suit: string }[]) {
    const faces: Record<string, number> = { J: 11, Q: 12, K: 13, A: 14 };
    const values = cards.map(c => faces[c.rank] ?? Number(c.rank)).sort((a, b) => a - b);

    const counts: Record<number, number> = {};
    values.forEach(v => counts[v] = (counts[v] ?? 0) + 1);
    const [first = 0, second = 0] = Object.values(counts).sort((a, b) => b - a);

    const five = cards.length === 5;
    const flush = five && new Set(cards.map(c => c.suit)).size === 1;
    const straight = five && first === 1 &&
        (values[4] - values[0] === 4 || values.join() === '2,3,4,5,14'); // A-2-3-4-5

    if (straight && flush) return values[0] === 10 ? 'Royal flush' : 'Straight flush';
    if (first === 4) return 'Four of a kind';
    if (first === 3 && second === 2) return 'Full house';
    if (flush) return 'Flush';
    if (straight) return 'Straight';
    if (first === 3) return 'Three of a kind';
    if (first === 2 && second === 2) return 'Two pair';
    if (first === 2) return 'Pair';
    return 'High card';
}


/*

| Priority | Hand | Condition |
|---|---|---|
| 1 | Royal flush | Straight + flush starting at 10 |
| 2 | Straight flush | Straight + flush |
| 3 | Four of a kind | `first === 4` |
| 4 | Full house | `first === 3 && second === 2` |
| 5 | Flush | `flush` |
| 6 | Straight | `straight` |
| 7 | Three of a kind | `first === 3` |
| 8 | Two pair | `first === 2 && second === 2` |
| 9 | Pair | `first === 2` |
| 10 | High card | None of the above |


*/