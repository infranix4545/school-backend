function RemoveSpecialCharacters(text) {
    // Use a regular expression to match all characters that are not alphabets, dots, or numbers
    const regex = /[^a-zA-Z0-9.]+/g;

    // Use the replace method to replace all matched characters with an empty string
    const cleanedText = text.replace(regex, '');

    return cleanedText;
}

module.exports = { RemoveSpecialCharacters }