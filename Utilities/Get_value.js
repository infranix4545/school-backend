const get_value = (val, trim, num) => {
    const num_val = num ? (trim ? val.trim() : val) : 0;
    const string_val = ((val) && (trim)) ? (val.trim()) : (val || '');
    return num ? num_val : string_val;
};

const get_trimmed_value = (val) => {
    return val ? val?.trim() : '';
};

module.exports = {
    get_value, get_trimmed_value
}