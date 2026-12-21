export class ByteFormatter {
  // Number.MAX_SAFE_INTEGER can be represented at most as PB / PiB.
  static #units = {
    IEC: ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'],
    SI: ['B', 'kB', 'MB', 'GB', 'TB', 'PB']
  };

  static format(bytes, system = 'IEC') {
    if (typeof bytes !== 'number' || bytes < 0)
      bytes = 0;

    if (!Number.isSafeInteger(bytes))
      throw new TypeError(`Value '${bytes}' is not safely representable`);

    system = system.toUpperCase();

    const units = this.#units[system];

    if (!units)
      throw new TypeError(`Unknown unit system '${system}'`);

    const base = system === 'SI' ? 1000 : 1024;
    let unitIndex = 0;

    while (bytes >= base && unitIndex < units.length - 1) {
      ++unitIndex;
      bytes /= base;
    }

    return `${bytes.toFixed(0)} ${units[unitIndex]}`;
  }
}
