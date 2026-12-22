import { describe, it, expect } from "vitest";
import { formatBytes } from "@/utils";

describe("formatBytes", () => {
  it.each([
    [0, "0 B"],
    [1, "1 B"],
    [1023, "1023 B"],
    [1024, "1 KiB"],
    [1536, "1.5 KiB"],
    [999999, "976.56 KiB"],
    [1048575, "1 MiB"],
    [1048576, "1 MiB"],
    [123456789, "117.74 MiB"],
    [1024 ** 4, "1 TiB"],
  ])("formats %d as %s", (bytes, expected) => {
    expect(formatBytes(bytes)).toBe(expected);
  });
});
