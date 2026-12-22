const { buildTable } = require('../src/table');

describe('buildTable', () => {
    it('builds an N=3 table', () => {
        expect(buildTable([2, 3, 5])).toEqual([
            ['', 2, 3, 5],
            [2, 4, 6, 10],
            [3, 6, 9, 15],
            [5, 10, 15, 25]
        ])
    })

    it('builds a 2x2 table for a single prime', () => {
        expect(buildTable([2])).toEqual([
            ['', 2],
            [2, 4],
        ])
    })

})