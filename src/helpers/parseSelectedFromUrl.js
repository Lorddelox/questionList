const EMPTY_SELECTED = {
    specializationId: [],
    skills: [],
    complexity: [],
    rate: [],
    status: [],
};

const parseSelectedFromUrl = (search = window.location.search) => {
    const params = new URLSearchParams(search);
    const result = { ...EMPTY_SELECTED };

    Object.keys(EMPTY_SELECTED).forEach((key) => {
        const raw = params.get(key);
        if (raw) {
            result[key] = raw.split(",");
        }
    });

    return result;
};

export default parseSelectedFromUrl