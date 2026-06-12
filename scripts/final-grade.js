const d = document;

const finalGradeSection = d.getElementById("finalGradeSection");
const arrowUpIcon = d.getElementById("arrowUpIcon");

if (arrowUpIcon && finalGradeSection) {
  arrowUpIcon.addEventListener("click", () => {
    finalGradeSection.scrollIntoView({
      behavior: "smooth",
      block: "center" 
    });
  });
}

// Input Fields
const lecGradeInput = d.getElementById("lecGradeInput");
const labGradeInput = d.getElementById("labGradeInput");
const finalGradeError = d.getElementById("finalGradeError");

// Buttons
const clearFinalGradeFieldsBtn = d.getElementById("clearFinalGradeFieldsBtn");
const estimateFinalGradeBtn = d.getElementById("estimateFinalGradeBtn");

// Grade Breakdown Fields
const outputSection = d.getElementById("outputSection");
const gradeBreakdownSection = d.getElementById("gradeBreakdownSection");
const weightedGrade = d.getElementById("weightedGrade");
const pointGrade = d.getElementById("pointGrade");
const remarks = d.getElementById("remarks");

const lecGradeField = d.getElementById("lecGradeField");
const lecGradeWeightField = d.getElementById("lecGradeWeightField");
const labGradeField = d.getElementById("labGradeField");
const labGradeWeightField = d.getElementById("labGradeWeightField");
const totalWeightedGradeField = d.getElementById("totalWeightedGradeField");

clearFinalGradeFieldsBtn.addEventListener("click", clearFinalGradeFields);
estimateFinalGradeBtn.addEventListener("click", estimateFinalGrade);

function validateGradeInput(input, label) {
  const value = input.valueAsNumber;

  if (Number.isNaN(value)) {
    return { 
      valid: false, 
      error: `Please enter your ${label} grade.`
    };
  }

  if (value < 0) {
    return {
      valid: false,
      error: `${label} grade cannot be negative.`
    };
  }

  if (value > 100) {
    return {
      valid: false,
      error: `${label} grade cannot exceed 100.`
    };
  }

  return {
    valid: true,
    value 
  };
}

function clearFinalGradeErrors() {
  hideError(finalGradeError);
}

function clearFinalGradeFields() {
  outputSection.classList.remove("is-visible");
  lecGradeInput.value = "";
  labGradeInput.value = "";
  lecGradeInput.focus();
  clearFinalGradeErrors();
}

function estimateFinalGrade() {
  clearFinalGradeErrors();
  outputSection.classList.remove("is-visible");

  const lec = validateGradeInput(lecGradeInput, "Lecture");
  if (!lec.valid) {
    return showError(finalGradeError, lec.error);
  }

  const lab = validateGradeInput(labGradeInput, "Laboratory");
  if (!lab.valid) {
    return showError(finalGradeError, lab.error);
  }

  const lecWeighted = lec.value * 0.60;
  const labWeighted = lab.value * 0.40;
  const total = lecWeighted + labWeighted;

  remarks.classList.remove("failed");

  lecGradeField.textContent = lec.value.toFixed(2);
  lecGradeWeightField.textContent = `${lecWeighted.toFixed(2)}%`;

  labGradeField.textContent = lab.value.toFixed(2);
  labGradeWeightField.textContent = `${labWeighted.toFixed(2)}%`;

  totalWeightedGradeField.textContent = `${total.toFixed(2)}%`;
  weightedGrade.textContent = total.toFixed(2);

  pointGrade.textContent = getGradeEquivalent(total);
  remarks.textContent = getGradeRemarks(remarks, total);

  outputSection.classList.add("is-visible");
  gradeBreakdownSection.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}