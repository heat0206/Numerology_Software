export const initialForm = {
  firstName: "",
  middleName: "",
  lastName: "",
  mobileNumber: "",
  dob: "",
  gender: "",
  struggles: [],
};

export const struggleOptions = ["Health", "Relationship", "Career", "Money", "Job"];
export const recommendedTotals = [1, 3, 5, 6];

export const sumMeanings = {
  1: "Independent, courageous, great leadership ability - ideal for entrepreneurs and those who like the spotlight",
  2: "Harmonious and tactful, great listener, strong intuition - excellent for hospitality and caregiving professionals",
  3: "Expressive and social, communicates easily, loves travel and adventure, naturally attracts opportunities",
  4: "Disciplined and detail-oriented, expect sudden plan changes, faces delays and obstacles, has a unique personal style",
  5: "Adventurous with a wide social circle, overall life balance, popular and busy - ruled by Mercury, the planet of communication",
  6: "Romantic and glamorous, naturally attracts love and prosperity - the number of beauty, relationships, and charm",
  7: "Deep researcher, drawn to occult and solitude - ideal for those in healing or spiritual professions",
  8: "Number of karma - associated with money, power, and materialism; carries serious responsibilities and soul tasks",
  9: "Rough and transformative - suited for medical, army, or technical fields; teaches diplomatic handling of conflict",
};

export const pairRules = [
  { pairs: ["14", "41"], category: "Malefic", effects: "Affects health" },
  { pairs: ["16", "61"], category: "Malefic", effects: "Spouse health issues, married life issues, less income" },
  {
    pairs: ["18", "81"],
    category: "Malefic",
    effects: "Spouse health issues, government-related issues, frequent job changes, father-son understanding issues",
  },
  {
    pairs: ["26", "62"],
    category: "Malefic",
    effects:
      "Barrier in studies or break in education; for females - problems with mother-in-law, attraction towards money or opposite sex; chances of low sperm count or diabetes",
  },
  { pairs: ["27", "72"], category: "Malefic", effects: "Joint pain, urine disease" },
  {
    pairs: ["28", "82"],
    category: "Malefic",
    effects: "Decent money but spends on medicine and hospital, 2 marriages in the family, risk of bad company",
  },
  { pairs: ["34", "43"], category: "Malefic", effects: "Leg shivering, paralysis in family, breathing-related issues" },
  { pairs: ["45", "54"], category: "Malefic", effects: "Frequent court/hospital visits, person lives with restrictions" },
  { pairs: ["46", "64"], category: "Malefic", effects: "Extra-marital relationship, UTI infection, inter-caste marriage" },
  { pairs: ["48", "84"], category: "Malefic", effects: "Incurable problems, deficiency of sexual pleasure, blood disease" },
  { pairs: ["67", "76"], category: "Malefic", effects: "Chances of love marriage, spouse health issues, disturbed married life" },
  { pairs: ["68", "86"], category: "Malefic", effects: "Eye problems, issues in a body organ" },
  {
    pairs: ["17", "71"],
    category: "Neutral",
    effects:
      "Money-related work never stops, someone close does govt job, may work in MNC with good facilities, chances of 2 marriages, more profit from lying",
  },
  { pairs: ["19", "91"], category: "Neutral", effects: "Owns what they want, always in a high position, professional person" },
  { pairs: ["21"], category: "Neutral", effects: "Attractive face, likes to shop, wastes money, cannot save money", directional: true },
  {
    pairs: ["24", "42"],
    category: "Neutral",
    effects: "Needs patience to achieve goals, makes many plans, brain actively processing, negative/destructive thinking",
  },
  {
    pairs: ["35", "53"],
    category: "Neutral",
    effects: "Success away from hometown, fear of father leads to success, good economic condition, liquid money problem",
  },
  {
    pairs: ["36", "63"],
    category: "Neutral",
    effects: "Principled person, barrier in studies, good knowledge but struggles in presentation",
  },
  { pairs: ["39", "93"], category: "Neutral", effects: "Loves to show off, lots of duality in nature" },
  { pairs: ["49", "94"], category: "Neutral", effects: "Does risky work, uniform-related work, criminal-minded tendencies" },
  {
    pairs: ["56", "65"],
    category: "Neutral",
    effects: "Hesitates to ask for own money, may have a big landmark near house, business-minded",
  },
  { pairs: ["58", "85"], category: "Neutral", effects: "Money stuck, calculated mind, works in money/finance, talks in lakhs and crores" },
  { pairs: ["59", "95"], category: "Neutral", effects: "Destroys relationships through bad speech, opts for science or commerce stream" },
  { pairs: ["79", "97"], category: "Neutral", effects: "Success after separation from father" },
  { pairs: ["89", "98"], category: "Neutral", effects: "Argumentative, works with principles, may get a chronic issue in later life" },
  {
    pairs: ["23", "32"],
    category: "Neutral",
    effects: "Generally has many enemies but none can harm, no child happiness, very delayed parenting, loves to watch the outside world",
  },
  { pairs: ["12"], category: "Benefic", effects: "Generally attractive face, saving person, helpful life partner", directional: true },
  {
    pairs: ["13", "31"],
    category: "Benefic",
    effects: "Good advisor, good education, respectful and popular, special in their circle, professional person",
  },
  { pairs: ["15", "51"], category: "Benefic", effects: "Father's popularity, these people generally make their father famous" },
  {
    pairs: ["25", "52"],
    category: "Benefic",
    effects: "Can work in occult or medical science, one who gives bail to others, success through air travel, avoid finance-related work",
  },
  {
    pairs: ["29", "92"],
    category: "Benefic",
    effects: "Decent amount of money, lives happily on someone else's money, may become egoistic",
  },
  { pairs: ["37", "73"], category: "Benefic", effects: "Complete personality, able to take benefit from knowledge" },
  { pairs: ["38", "83"], category: "Benefic", effects: "Real estate, counsellor, peacemaker or mediator between parties" },
  { pairs: ["47", "74"], category: "Benefic", effects: "Honest and brilliant" },
  {
    pairs: ["57", "75"],
    category: "Benefic",
    effects: "Speaker, writer, public relations, good expressive person, many people come to them for advice",
  },
  { pairs: ["78", "87"], category: "Benefic", effects: "Healer, idealistic, solves any problem by own power" },
  { pairs: ["69", "96"], category: "Benefic", effects: "Good management skills, good planner, opposite sex involvement" },
];

export const reduceToSingleDigit = (value) => {
  let sum = String(value)
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);

  while (sum > 9) {
    sum = String(sum)
      .split("")
      .reduce((total, digit) => total + Number(digit), 0);
  }

  return sum;
};

export const generateLoShuGrid = (dob) => {
  const [dayPart, monthPart, yearPart] = dob.split("-");
  const day = Number(dayPart);
  const counts = { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "" };

  // Raw date-of-birth digits are placed first; zeros are ignored.
  for (const digit of `${dayPart}${monthPart}${yearPart}`) {
    if (digit !== "0") counts[digit] += digit;
  }

  // Bhagyank (life-path/destiny number) is always added to the grid.
  const bhagyank = reduceToSingleDigit(`${dayPart}${monthPart}${yearPart}`);
  counts[bhagyank] += String(bhagyank);

  // Moolank (birth/day number) is added only for two-digit days that do not end in zero.
  const moolank = reduceToSingleDigit(dayPart);
  if (day >= 10 && day % 10 !== 0) {
    counts[moolank] += String(moolank);
  }

  return [
    [counts["4"], counts["9"], counts["2"]],
    [counts["3"], counts["5"], counts["7"]],
    [counts["8"], counts["1"], counts["6"]],
  ];
};

export const isValidDob = (dob) => {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(dob);
  if (!match) return false;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const getFullName = (person) =>
  [person.firstName, person.middleName, person.lastName]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");

export const extractPairs = (mobileNumber) => {
  const zeroFree = mobileNumber.replace(/0/g, "");
  const pairs = [];
  for (let index = 0; index < zeroFree.length - 1; index += 1) {
    pairs.push(zeroFree.slice(index, index + 2));
  }
  return { zeroFree, pairs };
};

export const buildReduction = (mobileNumber) => {
  const digits = mobileNumber.split("").map(Number);
  const steps = [];
  let current = digits;

  while (current.length > 1) {
    const total = current.reduce((sum, digit) => sum + digit, 0);
    steps.push(`${current.join("+")} = ${total}`);
    if (total < 10) return { total, display: steps.join(" \u2192 ") };
    current = String(total).split("").map(Number);
  }

  return { total: current[0], display: steps.join(" \u2192 ") || String(current[0]) };
};

export const getPairRule = (pair) => {
  if (pair === "12") return pairRules.find((rule) => rule.directional && rule.pairs.includes("12"));
  if (pair === "21") return pairRules.find((rule) => rule.directional && rule.pairs.includes("21"));

  return pairRules.find((rule) => {
    if (rule.directional) return false;
    const reversed = pair.split("").reverse().join("");
    return rule.pairs.includes(pair) || rule.pairs.includes(reversed);
  });
};

export const getMissingNumbers = (grid) => {
  if (!grid) return [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const present = new Set();
  grid.flat().forEach((cell) => {
    for (const digit of cell) present.add(digit);
  });
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((number) => !present.has(String(number)));
};

export const getFieldError = (field, values) => {
  if (field === "firstName" && !values.firstName.trim()) {
    return "First Name is required.";
  }

  if (field === "mobileNumber") {
    const digits = values.mobileNumber.replace(/\D/g, "");
    if (!digits) return "Mobile Number is required.";
    if (digits.length !== 10) return "Mobile Number must be exactly 10 digits.";
  }

  if (field === "dob") {
    if (!values.dob.trim()) return "Date of Birth is required.";
    if (!isValidDob(values.dob.trim())) return "Enter a valid date in dd-mm-yyyy format.";
  }

  return "";
};
