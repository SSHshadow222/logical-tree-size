export class ByteFormatter {
  static #units = [
    'B',
    'KiB',
    'MiB',
    'GiB',
    'TiB',
    'PiB', // Number.MAX_SAFE_INTEGER can be represented at most as PB / PiB.
  ];

  static format(bytes) {
    if (typeof bytes !== 'number' || bytes < 0)
      bytes = 0;

    if (!Number.isSafeInteger(bytes))
      throw new TypeError(`Value '${bytes}' is not safely representable.`);

    let unitIndex = 0;

    while (bytes >= 1024) {
      ++unitIndex;
      bytes /= 1024;
    }

    return `${bytes.toFixed(0)} ${this.#units[unitIndex]}`;
  }
}
