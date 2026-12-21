import React, { useMemo, useState } from "react";

const initialForm = {
  firstName: "",
  middleName: "",
  lastName: "",
  mobileNumber: "",
  dob: "",
  gender: "",
  struggles: [],
};

const struggleOptions = ["Health", "Relationship", "Career", "Money", "Job"];
const recommendedTotals = [1, 3, 5, 6];

const sumMeanings = {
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

const pairRules = [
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

const reduceToSingleDigit = (value) => {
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

const generateLoShuGrid = (dob) => {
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

const isValidDob = (dob) => {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(dob);
  if (!match) return false;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

const getFullName = (person) =>
  [person.firstName, person.middleName, person.lastName]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");

const extractPairs = (mobileNumber) => {
  const zeroFree = mobileNumber.replace(/0/g, "");
  const pairs = [];
  for (let index = 0; index < zeroFree.length - 1; index += 1) {
    pairs.push(zeroFree.slice(index, index + 2));
  }
  return { zeroFree, pairs };
};

const buildReduction = (mobileNumber) => {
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

const getPairRule = (pair) => {
  if (pair === "12") return pairRules.find((rule) => rule.directional && rule.pairs.includes("12"));
  if (pair === "21") return pairRules.find((rule) => rule.directional && rule.pairs.includes("21"));

  return pairRules.find((rule) => {
    if (rule.directional) return false;
    const reversed = pair.split("").reverse().join("");
    return rule.pairs.includes(pair) || rule.pairs.includes(reversed);
  });
};

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const results = useMemo(() => {
    if (!submittedData) return null;

    const loShuGrid = generateLoShuGrid(submittedData.dob);
    const { zeroFree, pairs } = extractPairs(submittedData.mobileNumber);
    const reduction = buildReduction(submittedData.mobileNumber);
    const pairResults = pairs.map((pair) => {
      const rule = getPairRule(pair);
      return {
        pair,
        category: rule?.category || "Not listed",
        effects: rule?.effects || "No specific rule listed",
      };
    });
    const hasMalefic = pairResults.some((result) => result.category === "Malefic");
    const isRecommended = recommendedTotals.includes(reduction.total);

    return {
      loShuGrid,
      zeroFree,
      pairs,
      reduction,
      pairResults,
      hasMalefic,
      isRecommended,
    };
  }, [submittedData]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const toggleStruggle = (struggle) => {
    setForm((current) => {
      const isSelected = current.struggles.includes(struggle);
      return {
        ...current,
        struggles: isSelected
          ? current.struggles.filter((selected) => selected !== struggle)
          : [...current.struggles, struggle],
      };
    });
  };

  const validateForm = () => {
    const nextErrors = {};
    const normalizedMobile = form.mobileNumber.replace(/\D/g, "");

    if (!form.firstName.trim()) {
      nextErrors.firstName = "First Name is required.";
    }

    if (!normalizedMobile) {
      nextErrors.mobileNumber = "Mobile Number is required.";
    } else if (normalizedMobile.length !== 10) {
      nextErrors.mobileNumber = "Mobile Number must be exactly 10 digits.";
    }

    if (!form.dob.trim()) {
      nextErrors.dob = "Date of Birth is required.";
    } else if (!isValidDob(form.dob.trim())) {
      nextErrors.dob = "Enter a valid date in dd-mm-yyyy format.";
    }

    setErrors(nextErrors);
    return { isValid: Object.keys(nextErrors).length === 0, normalizedMobile };
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { isValid, normalizedMobile } = validateForm();
    if (!isValid) return;

    setSubmittedData({
      ...form,
      firstName: form.firstName.trim(),
      middleName: form.middleName.trim(),
      lastName: form.lastName.trim(),
      mobileNumber: normalizedMobile,
      dob: form.dob.trim(),
    });
  };

  const resetAnalysis = () => {
    setForm(initialForm);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <main className="app-shell">
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #f4f1ea;
          color: #1c2433;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        button,
        input,
        select {
          font: inherit;
        }

        .app-shell {
          min-height: 100vh;
          background: #f4f1ea;
        }

        .app-header {
          background: #171430;
          color: #fff8df;
          border-bottom: 5px solid #c79a33;
          padding: 28px 20px;
        }

        .app-header__inner {
          margin: 0 auto;
          max-width: 980px;
        }

        .app-title {
          margin: 0;
          font-size: clamp(1.6rem, 5vw, 2.45rem);
          font-weight: 800;
          letter-spacing: 0;
        }

        .app-subtitle {
          margin: 8px 0 0;
          color: #e8d9a6;
          font-size: 1rem;
        }

        .content-wrap {
          margin: 0 auto;
          max-width: 980px;
          padding: 28px 20px 44px;
        }

        .panel {
          background: #fffdf7;
          border: 1px solid #dfd4bd;
          border-radius: 8px;
          padding: 24px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .field--full {
          grid-column: 1 / -1;
        }

        .label {
          color: #302a19;
          font-size: 0.94rem;
          font-weight: 700;
        }

        .required {
          color: #a76800;
        }

        .input,
        .select {
          width: 100%;
          border: 1px solid #bfb49c;
          border-radius: 6px;
          background: #ffffff;
          color: #172033;
          min-height: 44px;
          padding: 10px 12px;
          outline: none;
        }

        .input:focus,
        .select:focus {
          border-color: #8f6b13;
          box-shadow: 0 0 0 3px #f1dfae;
        }

        .checkbox-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .checkbox-pill {
          align-items: center;
          background: #faf4e4;
          border: 1px solid #d7c69c;
          border-radius: 6px;
          cursor: pointer;
          display: inline-flex;
          gap: 8px;
          min-height: 40px;
          padding: 8px 10px;
        }

        .checkbox-pill input {
          accent-color: #7d5b12;
          height: 16px;
          width: 16px;
        }

        .error {
          color: #b42318;
          font-size: 0.86rem;
          min-height: 1rem;
        }

        .primary-button,
        .secondary-button {
          border: 0;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 800;
          min-height: 44px;
          padding: 11px 18px;
        }

        .primary-button {
          background: #171430;
          color: #fff8df;
        }

        .secondary-button {
          background: #f3ead5;
          border: 1px solid #c7b176;
          color: #2e2611;
        }

        .form-actions,
        .action-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 22px;
        }

        .results-heading {
          margin: 0 0 18px;
          color: #171430;
          font-size: clamp(1.45rem, 4vw, 2rem);
          letter-spacing: 0;
        }

        .results-section {
          background: #fffdf7;
          border: 1px solid #dfd4bd;
          border-radius: 8px;
          margin-bottom: 18px;
          padding: 22px;
        }

        .section-title {
          align-items: center;
          color: #171430;
          display: flex;
          gap: 10px;
          font-size: 1.13rem;
          font-weight: 800;
          margin: 0 0 16px;
        }

        .section-title::before {
          background: #c79a33;
          content: "";
          display: inline-block;
          height: 22px;
          width: 5px;
        }

        .lo-shu-grid {
          display: grid;
          grid-template-columns: repeat(3, 60px);
          width: max-content;
          border-top: 2px solid #483515;
          border-left: 2px solid #483515;
          background: #fffaf0;
        }

        .lo-shu-cell {
          align-items: center;
          border-right: 2px solid #483515;
          border-bottom: 2px solid #483515;
          color: #9a6a00;
          display: flex;
          font-size: 1.28rem;
          font-weight: 900;
          height: 60px;
          justify-content: center;
          letter-spacing: 0;
          width: 60px;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .info-box {
          background: #fbf7ed;
          border: 1px solid #e4d6b7;
          border-radius: 6px;
          padding: 14px;
        }

        .info-label {
          color: #62512b;
          display: block;
          font-size: 0.84rem;
          font-weight: 800;
          margin-bottom: 6px;
          text-transform: uppercase;
        }

        .number-line {
          color: #171430;
          font-size: 1.04rem;
          font-weight: 800;
          word-break: break-word;
        }

        .pair-list {
          color: #171430;
          font-weight: 700;
          line-height: 1.65;
          word-break: break-word;
        }

        .badge {
          border-radius: 999px;
          display: inline-flex;
          font-weight: 900;
          margin-bottom: 12px;
          padding: 8px 12px;
        }

        .badge--green {
          background: #dcf5df;
          color: #176b2c;
        }

        .badge--amber {
          background: #fff0c9;
          color: #865200;
        }

        .meaning-text {
          margin: 0;
          line-height: 1.65;
        }

        .table-wrap {
          overflow-x: auto;
          border: 1px solid #ded1b6;
          border-radius: 6px;
        }

        table {
          border-collapse: collapse;
          min-width: 720px;
          width: 100%;
        }

        th,
        td {
          border-bottom: 1px solid #e8ddc7;
          padding: 12px;
          text-align: left;
          vertical-align: top;
        }

        th {
          background: #171430;
          color: #fff8df;
          font-size: 0.9rem;
        }

        tr:last-child td {
          border-bottom: 0;
        }

        .pair-cell {
          font-weight: 900;
          white-space: nowrap;
        }

        .row-malefic {
          background: #fff0ef;
        }

        .row-neutral {
          background: #fff8df;
        }

        .row-benefic {
          background: #eef9ef;
        }

        .verdict {
          border-radius: 6px;
          font-weight: 900;
          line-height: 1.55;
          margin: 0;
          padding: 14px;
        }

        .verdict--bad {
          background: #fff0ef;
          color: #b42318;
        }

        .verdict--good {
          background: #eef9ef;
          color: #176b2c;
        }

        .sum-box {
          border-radius: 6px;
          font-weight: 900;
          line-height: 1.55;
          padding: 16px;
        }

        .sum-box--brown {
          background: #f3e5cc;
          color: #6f4300;
        }

        .sum-box--green {
          background: #e4f6e7;
          color: #176b2c;
        }

        @media (max-width: 680px) {
          .content-wrap {
            padding: 20px 14px 32px;
          }

          .panel,
          .results-section {
            padding: 18px;
          }

          .form-grid,
          .info-grid {
            grid-template-columns: 1fr;
          }

          .lo-shu-grid {
            grid-template-columns: repeat(3, 58px);
          }

          .lo-shu-cell {
            height: 58px;
            width: 58px;
          }

          .primary-button,
          .secondary-button {
            width: 100%;
          }
        }

        @media print {
          body,
          .app-shell {
            background: #ffffff;
          }

          .app-header,
          .form-screen,
          .actions-section {
            display: none !important;
          }

          .content-wrap {
            max-width: none;
            padding: 0;
          }

          .results-section {
            break-inside: avoid;
            border-color: #999999;
            margin-bottom: 12px;
            padding: 14px;
          }

          .results-heading {
            color: #000000;
          }

          th {
            background: #eeeeee !important;
            color: #000000 !important;
          }
        }
      `}</style>

      <header className="app-header">
        <div className="app-header__inner">
          <h1 className="app-title">Mobile Numerology Analyser</h1>
          <p className="app-subtitle">Lo Shu grid, mobile total, and pair combination reading in one clean report.</p>
        </div>
      </header>

      <div className="content-wrap">
        {!submittedData && (
          <section className="panel form-screen" aria-labelledby="form-title">
            <h2 className="results-heading" id="form-title">
              Enter Details
            </h2>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <label className="field">
                  <span className="label">
                    First Name <span className="required">*</span>
                  </span>
                  <input
                    className="input"
                    type="text"
                    value={form.firstName}
                    onChange={(event) => updateField("firstName", event.target.value)}
                    autoComplete="given-name"
                  />
                  <span className="error">{errors.firstName}</span>
                </label>

                <label className="field">
                  <span className="label">Middle Name</span>
                  <input
                    className="input"
                    type="text"
                    value={form.middleName}
                    onChange={(event) => updateField("middleName", event.target.value)}
                    autoComplete="additional-name"
                  />
                  <span className="error" />
                </label>

                <label className="field">
                  <span className="label">Last Name</span>
                  <input
                    className="input"
                    type="text"
                    value={form.lastName}
                    onChange={(event) => updateField("lastName", event.target.value)}
                    autoComplete="family-name"
                  />
                  <span className="error" />
                </label>

                <label className="field">
                  <span className="label">
                    Mobile Number <span className="required">*</span>
                  </span>
                  <input
                    className="input"
                    type="tel"
                    inputMode="numeric"
                    placeholder="10 digit number"
                    value={form.mobileNumber}
                    onChange={(event) => updateField("mobileNumber", event.target.value.replace(/[^\d\s]/g, ""))}
                    autoComplete="tel"
                  />
                  <span className="error">{errors.mobileNumber}</span>
                </label>

                <label className="field">
                  <span className="label">
                    Date of Birth <span className="required">*</span>
                  </span>
                  <input
                    className="input"
                    type="text"
                    inputMode="numeric"
                    placeholder="dd-mm-yyyy"
                    value={form.dob}
                    onChange={(event) => updateField("dob", event.target.value)}
                  />
                  <span className="error">{errors.dob}</span>
                </label>

                <label className="field">
                  <span className="label">Gender</span>
                  <select className="select" value={form.gender} onChange={(event) => updateField("gender", event.target.value)}>
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  <span className="error" />
                </label>

                <div className="field field--full">
                  <span className="label">Area of Struggle</span>
                  <div className="checkbox-row">
                    {struggleOptions.map((struggle) => (
                      <label className="checkbox-pill" key={struggle}>
                        <input
                          type="checkbox"
                          checked={form.struggles.includes(struggle)}
                          onChange={() => toggleStruggle(struggle)}
                        />
                        <span>{struggle}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  Analyse Number
                </button>
              </div>
            </form>
          </section>
        )}

        {submittedData && results && (
          <section className="results-screen" aria-labelledby="results-title">
            <h2 className="results-heading" id="results-title">
              Numerology Report for {getFullName(submittedData)}
            </h2>

            <section className="results-section">
              <h3 className="section-title">SECTION 1 - LO SHU GRID</h3>
              <div className="lo-shu-grid" aria-label="Lo Shu Grid">
                {results.loShuGrid.flat().map((cell, index) => (
                  <div className="lo-shu-cell" key={`${cell}-${index}`}>
                    {cell}
                  </div>
                ))}
              </div>
            </section>

            <section className="results-section">
              <h3 className="section-title">SECTION 2 - MOBILE NUMBER &amp; SUM</h3>
              <div className="info-grid">
                <div className="info-box">
                  <span className="info-label">Mobile Number</span>
                  <span className="number-line">{submittedData.mobileNumber}</span>
                </div>
                <div className="info-box">
                  <span className="info-label">Number After Removing Zeros</span>
                  <span className="number-line">{results.zeroFree || "No digits remain"}</span>
                </div>
                <div className="info-box">
                  <span className="info-label">Extracted Pairs</span>
                  <span className="pair-list">{results.pairs.length ? results.pairs.join(", ") : "No pairs available"}</span>
                </div>
                <div className="info-box">
                  <span className="info-label">Mobile Sum Reduction</span>
                  <span className="number-line">{results.reduction.display}</span>
                </div>
              </div>
            </section>

            <section className="results-section">
              <h3 className="section-title">SECTION 3 - RECOMMENDED TOTAL</h3>
              <div className={`badge ${results.isRecommended ? "badge--green" : "badge--amber"}`}>
                {results.isRecommended ? "Total is Recommended \u2713" : "Total Needs Consideration"}
              </div>
              <p className="meaning-text">{sumMeanings[results.reduction.total]}</p>
            </section>

            <section className="results-section">
              <h3 className="section-title">SECTION 4 - PAIR COMBINATIONS TABLE</h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Pair</th>
                      <th>Category</th>
                      <th>Effects</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.pairResults.length ? (
                      results.pairResults.map((result, index) => (
                        <tr className={`row-${result.category.toLowerCase().replace(" ", "-")}`} key={`${result.pair}-${index}`}>
                          <td className="pair-cell">{result.pair}</td>
                          <td>{result.category}</td>
                          <td>{result.effects}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3">No pairs available after removing zeros.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="results-section">
              <h3 className="section-title">SECTION 5 - MALEFIC VERDICT</h3>
              <p className={`verdict ${results.hasMalefic ? "verdict--bad" : "verdict--good"}`}>
                {results.hasMalefic
                  ? "This mobile number is not recommended as it has a malefic combination."
                  : "This mobile number does not contain any malefic combination, but please check other rules before proceeding."}
              </p>
            </section>

            <section className="results-section">
              <h3 className="section-title">SECTION 6 - SUM RESULT BOX</h3>
              <div className={`sum-box ${results.isRecommended ? "sum-box--green" : "sum-box--brown"}`}>
                {results.isRecommended
                  ? `This mobile total comes to '${results.reduction.total}', so the total is safe but consider the other rules before finalizing.`
                  : `This mobile total comes to '${results.reduction.total}', and our recommendation is 1, 3, 5, 6 - kindly consider before finalizing this number.`}
              </div>
            </section>

            <section className="results-section actions-section">
              <h3 className="section-title">SECTION 7 - ACTION BUTTONS</h3>
              <div className="action-row">
                <button className="primary-button" type="button" onClick={() => window.print()}>
                  Print / Save as PDF
                </button>
                <button className="secondary-button" type="button" onClick={resetAnalysis}>
                  Analyse Another Number
                </button>
              </div>
            </section>
          </section>
        )}
      </div>
    </main>
  );
}
