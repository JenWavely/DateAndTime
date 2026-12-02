const DEFAULT_TIME_ZONE = "UTC";

function normalizeDate(value) {
  const date = value === undefined ? new Date() : value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new TypeError("Invalid date");
  }

  return date;
}

function getTimeZone(timeZone) {
  if (timeZone) {
    return timeZone;
  }

  return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_TIME_ZONE;
}

function formatDate(value = new Date(), timeZone) {
  const date = normalizeDate(value);

  return new Intl.DateTimeFormat("en-US", {
    timeZone: getTimeZone(timeZone),
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatTime(value = new Date(), timeZone) {
  const date = normalizeDate(value);

  return new Intl.DateTimeFormat("en-US", {
    timeZone: getTimeZone(timeZone),
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

function getCurrentDateTime(value = new Date(), timeZone) {
  const date = normalizeDate(value);
  const resolvedTimeZone = getTimeZone(timeZone);

  return {
    iso: date.toISOString(),
    date: formatDate(date, resolvedTimeZone),
    time: formatTime(date, resolvedTimeZone),
    timeZone: resolvedTimeZone,
  };
}

function printUsage() {
  console.log(`Usage: node index.js [options]

Options:
  --timezone <zone>  Use an IANA time zone (for example America/New_York)
  --json             Print the date and time as JSON
  --iso              Print the ISO 8601 timestamp
  --help, -h         Show this help`);
}

function parseArguments(argumentsList) {
  const options = {
    timeZone: undefined,
    json: false,
    iso: false,
    help: false,
  };

  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index];

    if (argument === "--help" || argument === "-h") {
      options.help = true;
    } else if (argument === "--json") {
      options.json = true;
    } else if (argument === "--iso") {
      options.iso = true;
    } else if (argument === "--timezone") {
      options.timeZone = argumentsList[index + 1];
      if (!options.timeZone) {
        throw new TypeError("The --timezone option requires a time zone");
      }
      index += 1;
    } else {
      throw new TypeError(`Unknown option: ${argument}`);
    }
  }

  return options;
}

function run(argumentsList = process.argv.slice(2)) {
  const options = parseArguments(argumentsList);

  if (options.help) {
    printUsage();
    return;
  }

  const result = getCurrentDateTime(new Date(), options.timeZone);

  if (options.iso) {
    console.log(result.iso);
  } else if (options.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`${result.date} - ${result.time}`);
  }
}

module.exports = {
  formatDate,
  formatTime,
  getCurrentDateTime,
  getTimeZone,
  parseArguments,
  run,
};

if (require.main === module) {
  try {
    run();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}