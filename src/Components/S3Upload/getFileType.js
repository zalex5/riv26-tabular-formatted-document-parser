// Returns the lowercase extension after the last dot, or "" if there is none.
export function getFileType(fileName) {
    const idx = fileName.lastIndexOf('.');
    if (idx === -1) return '';
    return fileName.slice(idx + 1).toLowerCase();
}
