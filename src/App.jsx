import React, { useEffect, useMemo, useRef, useState } from "react";
import LoShuGrid from "./components/LoShuGrid.jsx";
import {
  buildReduction,
  extractPairs,
  generateLoShuGrid,
  getFieldError,
  getFullName,
  getMissingNumbers,
  getPairRule,
  initialForm,
  isValidDob,
  recommendedTotals,
  struggleOptions,
  sumMeanings,
} from "./numerology.js";

const sampleForm = {
  firstName: "Aarav",
  middleName: "",
  lastName: "Sharma",
  mobileNumber: "9876543210",
  dob: "23-03-1983",
  gender: "Male",
  struggles: ["Career"],
};

const formatTotal = (value) => value.toLocaleString("en-IN");

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const formRef = useRef(null);
  const formTitleRef = useRef(null);
  const reportTitleRef = useRef(null);
  const pendingFocusRef = useRef(null);
  const hasValidDobRef = useRef(false);

  const previewDob = form.dob.trim();
  const previewDobValid = isValidDob(previewDob);
  const previewGrid = useMemo(
    () => (previewDobValid ? generateLoShuGrid(previewDob) : null),
    [previewDob, previewDobValid]
  );
  const previewMissingNumbers = useMemo(() => getMissingNumbers(previewGrid), [previewGrid]);
  const previewFirstReveal = previewDobValid && !hasValidDobRef.current;

  useEffect(() => {
    if (previewDobValid) hasValidDobRef.current = true;
  }, [previewDobValid]);

  const previewDigits = form.mobileNumber.replace(/\D/g, "");
  const previewMobileValid = previewDigits.length === 10;
  const previewMobile = useMemo(() => {
    if (!previewMobileValid) return null;
    const { zeroFree, pairs } = extractPairs(previewDigits);
    const reduction = buildReduction(previewDigits);
    return { zeroFree, pairs, reduction };
  }, [previewDigits, previewMobileValid]);

  const results = useMemo(() => {
    if (!submittedData) return null;

    const loShuGrid = generateLoShuGrid(submittedData.dob);
    const { zeroFree, pairs } = extractPairs(submittedData.mobileNumber);
    const reduction = buildReduction(submittedData.mobileNumber);
    const digitSum = submittedData.mobileNumber
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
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
      digitSum,
      pairResults,
      hasMalefic,
      isRecommended,
      missingNumbers: getMissingNumbers(loShuGrid),
    };
  }, [submittedData]);

  useEffect(() => {
    const target = pendingFocusRef.current;
    if (!target) return;
    pendingFocusRef.current = null;

    const heading = target === "report" ? reportTitleRef.current : formTitleRef.current;
    window.scrollTo(0, 0);
    heading?.focus({ preventScroll: true });
  }, [submittedData]);

  const updateField = (field, value) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);

    if (attempted || touched[field]) {
      setErrors((current) => ({ ...current, [field]: getFieldError(field, nextForm) }));
    } else if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: "" }));
    }
  };

  const handleBlur = (field) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({ ...current, [field]: getFieldError(field, form) }));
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

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    ["firstName", "mobileNumber", "dob"].forEach((field) => {
      const error = getFieldError(field, form);
      if (error) nextErrors[field] = error;
    });

    setErrors(nextErrors);
    setAttempted(true);

    const firstInvalid = ["firstName", "mobileNumber", "dob"].find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    pendingFocusRef.current = "report";
    setSubmittedData({
      ...form,
      firstName: form.firstName.trim(),
      middleName: form.middleName.trim(),
      lastName: form.lastName.trim(),
      mobileNumber: form.mobileNumber.replace(/\D/g, ""),
      dob: form.dob.trim(),
    });
  };

  const clearFormState = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setAttempted(false);
    hasValidDobRef.current = false;
  };

  const resetForm = () => {
    clearFormState();
    formRef.current?.querySelector('[name="firstName"]')?.focus();
  };

  const startNewReading = () => {
    clearFormState();
    pendingFocusRef.current = "form";
    setSubmittedData(null);
  };

  const editDetails = () => {
    setErrors({});
    setTouched({});
    setAttempted(false);
    pendingFocusRef.current = "form";
    setSubmittedData(null);
  };

  const fillSample = () => {
    setForm(sampleForm);
    setErrors({});
    setTouched({});
    setAttempted(false);
    hasValidDobRef.current = false;
  };

  return (
    <main className="app-shell">
      <header className="site-header screen-only">
        <div className="site-header__inner">
          <div className="brand">
            <h1 className="brand-title">Mobile Numerology Analyser</h1>
            <p className="brand-subtitle">
              Lo Shu grid, mobile number and pair combination analysis
            </p>
          </div>
          {!submittedData && (
            <button className="text-button" type="button" onClick={fillSample}>
              Try sample
            </button>
          )}
        </div>
      </header>

      <div className="page-container">
        {!submittedData && (
          <div className="form-layout screen-enter">
            <section className="form-column" aria-labelledby="form-title">
              <div className="form-intro">
                <h2 className="page-heading" id="form-title" tabIndex="-1" ref={formTitleRef}>
                  Enter your details
                </h2>
                <p className="page-lede">
                  Add your birth date and mobile number to generate a Lo Shu grid and pair
                  combination report.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate ref={formRef}>
                <fieldset className="form-group">
                  <legend className="group-title">Personal details</legend>
                  <div className="name-grid">
                    <div className={`field ${errors.firstName ? "has-error" : ""}`}>
                      <label className="label" htmlFor="firstName">
                        First name <span className="required" aria-hidden="true">*</span>
                      </label>
                      <input
                        className="input"
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={form.firstName}
                        onChange={(event) => updateField("firstName", event.target.value)}
                        onBlur={() => handleBlur("firstName")}
                        autoComplete="given-name"
                        aria-required="true"
                        aria-invalid={errors.firstName ? "true" : undefined}
                        aria-describedby={errors.firstName ? "firstName-error" : undefined}
                      />
                      <span className="error" id="firstName-error" role={errors.firstName ? "alert" : undefined}>
                        {errors.firstName}
                      </span>
                    </div>

                    <div className="field">
                      <label className="label" htmlFor="middleName">
                        Middle name
                      </label>
                      <input
                        className="input"
                        id="middleName"
                        name="middleName"
                        type="text"
                        value={form.middleName}
                        onChange={(event) => updateField("middleName", event.target.value)}
                        autoComplete="additional-name"
                      />
                    </div>

                    <div className="field">
                      <label className="label" htmlFor="lastName">
                        Last name
                      </label>
                      <input
                        className="input"
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={form.lastName}
                        onChange={(event) => updateField("lastName", event.target.value)}
                        autoComplete="family-name"
                      />
                    </div>
                  </div>
                </fieldset>

                <fieldset className="form-group">
                  <legend className="group-title">Birth and mobile details</legend>
                  <div className="field-grid">
                    <div className={`field field--full ${errors.mobileNumber ? "has-error" : ""}`}>
                      <div className="label-row">
                        <label className="label" htmlFor="mobileNumber">
                          Mobile number <span className="required" aria-hidden="true">*</span>
                        </label>
                        <span className="counter" aria-hidden="true">
                          {previewDigits.length}/10
                        </span>
                      </div>
                      <input
                        className="input"
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        inputMode="numeric"
                        placeholder="10 digit number"
                        value={form.mobileNumber}
                        onChange={(event) =>
                          updateField("mobileNumber", event.target.value.replace(/[^\d\s]/g, ""))
                        }
                        onBlur={() => handleBlur("mobileNumber")}
                        autoComplete="tel"
                        aria-required="true"
                        aria-invalid={errors.mobileNumber ? "true" : undefined}
                        aria-describedby={
                          errors.mobileNumber ? "mobile-help mobileNumber-error" : "mobile-help"
                        }
                      />
                      <span className="helper" id="mobile-help">
                        Enter 10 digits; spaces are ignored.
                      </span>
                      <span className="error" id="mobileNumber-error" role={errors.mobileNumber ? "alert" : undefined}>
                        {errors.mobileNumber}
                      </span>
                    </div>

                    <div className={`field ${errors.dob ? "has-error" : ""}`}>
                      <label className="label" htmlFor="dob">
                        Date of birth <span className="required" aria-hidden="true">*</span>
                      </label>
                      <input
                        className="input"
                        id="dob"
                        name="dob"
                        type="text"
                        inputMode="numeric"
                        placeholder="dd-mm-yyyy"
                        value={form.dob}
                        onChange={(event) => updateField("dob", event.target.value)}
                        onBlur={() => handleBlur("dob")}
                        aria-required="true"
                        aria-invalid={errors.dob ? "true" : undefined}
                        aria-describedby={errors.dob ? "dob-help dob-error" : "dob-help"}
                      />
                      <span className="helper" id="dob-help">
                        Format: dd-mm-yyyy
                      </span>
                      <span className="error" id="dob-error" role={errors.dob ? "alert" : undefined}>
                        {errors.dob}
                      </span>
                    </div>

                    <div className="field">
                      <label className="label" htmlFor="gender">
                        Gender
                      </label>
                      <select
                        className="select"
                        id="gender"
                        name="gender"
                        value={form.gender}
                        onChange={(event) => updateField("gender", event.target.value)}
                      >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </fieldset>

                <fieldset className="form-group">
                  <legend className="group-title">
                    Area of struggle <span className="optional">(optional)</span>
                  </legend>
                  <div className="chip-row">
                    {struggleOptions.map((struggle) => {
                      const isSelected = form.struggles.includes(struggle);
                      return (
                        <label className={`chip ${isSelected ? "is-selected" : ""}`} key={struggle}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleStruggle(struggle)}
                          />
                          <span className="chip-check" aria-hidden="true">
                            ✓
                          </span>
                          <span>{struggle}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="form-actions">
                  <button className="primary-button" type="submit">
                    Analyse number <span aria-hidden="true">→</span>
                  </button>
                  <button className="ghost-button" type="button" onClick={resetForm}>
                    Reset
                  </button>
                </div>
              </form>
            </section>

            <aside className="preview-column" aria-labelledby="preview-title">
              <div className="preview-header">
                <h2 className="preview-title" id="preview-title">
                  Live Lo Shu preview
                </h2>
                <p className="preview-copy">Cells update once a valid date of birth is entered.</p>
              </div>

              <div className="preview-surface">
                <LoShuGrid
                  grid={previewGrid}
                  stagger={previewFirstReveal}
                  label="Lo Shu grid preview"
                />

                {previewGrid ? (
                  <p className="missing-line">
                    <span>Missing numbers</span>
                    <span className="missing-values">
                      {previewMissingNumbers.length ? previewMissingNumbers.join(", ") : "None"}
                    </span>
                  </p>
                ) : (
                  <p className="missing-line missing-line--hint">
                    Enter a valid date of birth to reveal the grid.
                  </p>
                )}

                <div className="preview-metrics">
                  <div className="preview-metric">
                    <span className="metric-label">Mobile total</span>
                    <span className="metric-value" aria-live="polite">
                      {previewMobile ? (
                        <span className="value-updated" key={previewMobile.reduction.total}>
                          {previewMobile.reduction.total}
                        </span>
                      ) : (
                        <span key="empty-total">—</span>
                      )}
                    </span>
                  </div>
                  <div className="preview-metric">
                    <span className="metric-label">Active pairs</span>
                    <span className="metric-value" aria-live="polite">
                      {previewMobile ? (
                        <span className="value-updated" key={previewMobile.pairs.length}>
                          {previewMobile.pairs.length}
                        </span>
                      ) : (
                        <span key="empty-pairs">0</span>
                      )}
                    </span>
                  </div>
                </div>

                <p className="preview-note">Preview uses the same rules as the full report.</p>
              </div>
            </aside>
          </div>
        )}

        {submittedData && results && (
          <article className="report screen-enter" aria-labelledby="report-title">
            <header className="report-header report-enter" style={{ animationDelay: "0ms" }}>
              <div className="report-heading-group">
                <p className="eyebrow">Numerology report</p>
                <h2 className="report-title" id="report-title" tabIndex="-1" ref={reportTitleRef}>
                  Numerology report for {getFullName(submittedData)}
                </h2>
                <p className="report-meta">
                  <span>
                    Date of birth <strong>{submittedData.dob}</strong>
                  </span>
                  <span className="meta-sep" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    Mobile <strong>{submittedData.mobileNumber}</strong>
                  </span>
                </p>
              </div>

              <div className="report-actions screen-only">
                <button className="primary-button" type="button" onClick={() => window.print()}>
                  Print / Save as PDF
                </button>
                <button className="secondary-button" type="button" onClick={editDetails}>
                  Edit details
                </button>
                <button className="ghost-button" type="button" onClick={startNewReading}>
                  New reading
                </button>
              </div>
            </header>

            <div className="overview-grid report-section report-enter" style={{ animationDelay: "40ms" }}>
              <section className="panel core-result" aria-labelledby="core-title">
                <h3 className="panel-title" id="core-title">
                  Mobile total
                </h3>
                <div
                  className="total-display"
                  aria-label={`Mobile total ${results.digitSum} reduces to ${results.reduction.total}`}
                >
                  {results.digitSum !== results.reduction.total && (
                    <>
                      <span className="total-sum">{formatTotal(results.digitSum)}</span>
                      <span className="total-arrow" aria-hidden="true">
                        →
                      </span>
                    </>
                  )}
                  <span className="total-reduced">{results.reduction.total}</span>
                </div>
                <div
                  className={`status-badge ${
                    results.isRecommended ? "status-badge--benefic" : "status-badge--neutral"
                  }`}
                >
                  {results.isRecommended ? "Total is Recommended ✓" : "Total Needs Consideration"}
                </div>
                <p className="meaning-text">{sumMeanings[results.reduction.total]}</p>
              </section>

              <section className="panel loshu-panel" aria-labelledby="loshu-title">
                <div className="panel-header-row">
                  <h3 className="panel-title" id="loshu-title">
                    Lo Shu grid
                  </h3>
                  <span className="panel-caption">From date of birth</span>
                </div>
                <LoShuGrid grid={results.loShuGrid} stagger label="Lo Shu grid" />
                <p className="missing-line">
                  <span>Missing numbers</span>
                  <span className="missing-values">
                    {results.missingNumbers.length ? results.missingNumbers.join(", ") : "None"}
                  </span>
                </p>
              </section>
            </div>

            <section className="report-section report-enter" style={{ animationDelay: "90ms" }} aria-labelledby="calc-title">
              <h3 className="section-heading" id="calc-title">
                Mobile calculation details
              </h3>
              <dl className="detail-list panel panel--flush">
                <div className="detail-row">
                  <dt>Original number</dt>
                  <dd className="num">{submittedData.mobileNumber}</dd>
                </div>
                <div className="detail-row">
                  <dt>Number after removing zeros</dt>
                  <dd className="num">{results.zeroFree || "No digits remain"}</dd>
                </div>
                <div className="detail-row">
                  <dt>Extracted pairs</dt>
                  <dd className="num num--wrap">
                    {results.pairs.length ? results.pairs.join(", ") : "No pairs available"}
                  </dd>
                </div>
                <div className="detail-row">
                  <dt>Full calculation</dt>
                  <dd className="num num--wrap">{results.reduction.display}</dd>
                </div>
              </dl>
            </section>

            <section className="report-section report-enter" style={{ animationDelay: "140ms" }} aria-labelledby="pairs-title">
              <div className="section-heading-row">
                <h3 className="section-heading" id="pairs-title">
                  Pair combinations
                </h3>
                <span className="section-caption">
                  {results.pairResults.length} {results.pairResults.length === 1 ? "pair" : "pairs"}
                </span>
              </div>
              <div className="table-wrap">
                <table className="pair-table">
                  <caption className="sr-only">
                    Pair combinations extracted from the mobile number after removing zeros
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Pair</th>
                      <th scope="col">Category</th>
                      <th scope="col">Effects</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.pairResults.length ? (
                      results.pairResults.map((result, index) => (
                        <tr key={`${result.pair}-${index}`}>
                          <td className="pair-cell" data-label="Pair">
                            {result.pair}
                          </td>
                          <td className="category-cell" data-label="Category">
                            <span
                              className={`category-chip category-chip--${result.category
                                .toLowerCase()
                                .replace(" ", "-")}`}
                            >
                              {result.category}
                            </span>
                          </td>
                          <td className="effects-cell" data-label="Effects">
                            {result.effects}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="empty-row">
                        <td className="empty-table-cell" colSpan="3">
                          No pairs available after removing zeros.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="report-section report-enter" style={{ animationDelay: "190ms" }} aria-labelledby="conclusion-title">
              <h3 className="section-heading" id="conclusion-title">
                Final conclusion
              </h3>
              <div className="conclusion-grid">
                <div className="conclusion-item">
                  <h4 className="subheading">Malefic verdict</h4>
                  <p className={`verdict ${results.hasMalefic ? "verdict--malefic" : "verdict--benefic"}`}>
                    {results.hasMalefic
                      ? "This mobile number is not recommended as it has a malefic combination."
                      : "This mobile number does not contain any malefic combination, but please check other rules before proceeding."}
                  </p>
                </div>
                <div className="conclusion-item">
                  <h4 className="subheading">Sum result</h4>
                  <div className={`sum-box ${results.isRecommended ? "sum-box--benefic" : "sum-box--neutral"}`}>
                    {results.isRecommended
                      ? `This mobile total comes to '${results.reduction.total}', so the total is safe but consider the other rules before finalizing.`
                      : `This mobile total comes to '${results.reduction.total}', and our recommendation is 1, 3, 5, 6 - kindly consider before finalizing this number.`}
                  </div>
                </div>
              </div>
              <p className="recommended-note">
                Recommended mobile totals: {recommendedTotals.join(", ")}.
              </p>
            </section>

            <p className="disclaimer report-enter" style={{ animationDelay: "220ms" }}>
              Numerology is a belief-based practice. Interpretations here are for reflection and are
              not a medical, legal or financial diagnosis.
            </p>

            <div className="report-footer-actions screen-only report-enter" style={{ animationDelay: "240ms" }}>
              <button className="primary-button" type="button" onClick={() => window.print()}>
                Print / Save as PDF
              </button>
              <button className="secondary-button" type="button" onClick={startNewReading}>
                Analyse another number
              </button>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
