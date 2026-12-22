const { formatTable } = require('../src/format');

describe('formatTable', () => {
    it('aligns every column to the widest value', () => {
        const table = [
            ['', 2, 3, 5],
            [2, 4, 6, 10],
            [3, 6, 9, 15],
            [5, 10, 15, 25]
        ];
        expect(formatTable(table)).toBe(
            [
                '|    |  2 |  3 |  5 |',
                '|  2 |  4 |  6 | 10 |',
                '|  3 |  6 |  9 | 15 |',
                '|  5 | 10 | 15 | 25 |',
            ].join('\n')
        )
    })
})