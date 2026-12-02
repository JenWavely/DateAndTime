const test = require("node:test");
const assert = require("node:assert/strict");

const {
  formatDate,
  formatTime,
  getCurrentDateTime,
  parseArguments,
} = require("./index");

test("formatDate returns a readable UTC date", () => {
  assert.equal(
    formatDate("2026-12-02T06:12:18.938Z", "UTC"),
    "Wednesday, December 2, 2026",
  );
});

test("formatTime returns a readable UTC time", () => {
  assert.match(
    formatTime("2026-12-02T06:12:18.938Z", "UTC"),
    /6:12:18 AM/,
  );
});

test("getCurrentDateTime returns all supported representations", () => {
  const result = getCurrentDateTime(
    "2026-12-02T06:12:18.938Z",
    "UTC",
  );

  assert.equal(result.iso, "2026-12-02T06:12:18.938Z");
  assert.equal(result.timeZone, "UTC");
  assert.equal(result.date, "Wednesday, December 2, 2026");
});

test("invalid dates throw a clear error", () => {
  assert.throws(() => getCurrentDateTime("not-a-date"), /Invalid date/);
});

test("parseArguments handles time zone and output modes", () => {
  assert.deepEqual(
    parseArguments(["--timezone", "America/New_York", "--json"]),
    {
      timeZone: "America/New_York",
      json: true,
      iso: false,
      help: false,
    },
  );
});

test("parseArguments rejects unknown options", () => {
  assert.throws(
    () => parseArguments(["--unknown"]),
    /Unknown option: --unknown/,
  );
});
