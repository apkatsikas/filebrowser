const BYTE_UNITS = ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB"];

/**
 * Formats a byte count as KiB/MiB/... with up to two decimals
 */
export const formatBytes = (bytes: number): string => {
  let value = bytes;
  let unit = 0;

  while (value >= 1024 && unit < BYTE_UNITS.length - 1) {
    value /= 1024;
    unit++;
  }

  value = Math.round(value * 100) / 100;

  // Rounding can reach the next unit, e.g. 1048575 B is 1 MiB, not 1024 KiB
  if (value === 1024 && unit < BYTE_UNITS.length - 1) {
    value = 1;
    unit++;
  }

  return `${value} ${BYTE_UNITS[unit]}`;
};

export const vClickOutside = {
  created(el: HTMLElement, binding: any) {
    el.clickOutsideEvent = (event: Event) => {
      const target = event.target;

      if (target instanceof Node) {
        if (!el.contains(target)) {
          binding.value(event);
        }
      }
    };

    document.addEventListener("click", el.clickOutsideEvent);
  },

  unmounted(el: HTMLElement) {
    if (el.clickOutsideEvent) {
      document.removeEventListener("click", el.clickOutsideEvent);
    }
  },
};
