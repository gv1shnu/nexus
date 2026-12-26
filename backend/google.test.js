jest.mock('axios', () => ({ get: jest.fn() }));

const axios = require('axios');
const google = require('./engines/google');

test('direct Google search makes no request without permission', async () => {
    const previous = process.env.GOOGLE_SEARCH_PERMISSION_CONFIRMED;
    delete process.env.GOOGLE_SEARCH_PERMISSION_CONFIRMED;
    try {
        await expect(google.search('test query')).resolves.toEqual({ web: [] });
        expect(axios.get).not.toHaveBeenCalled();
    } finally {
        if (previous === undefined) delete process.env.GOOGLE_SEARCH_PERMISSION_CONFIRMED;
        else process.env.GOOGLE_SEARCH_PERMISSION_CONFIRMED = previous;
    }
});
