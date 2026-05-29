const d = document;

const lecExamSection = d.getElementById("lecExamSection");
const arrowUpIcon = d.getElementById("arrowUpIcon");

if (arrowUpIcon && lecExamSection) {
  arrowUpIcon.addEventListener("click", () => {
    lecExamSection.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

// Input Fields
const lecExamScoreInput = d.getElementById("lecExamScoreInput");
const lecExamHPSInput = d.getElementById("lecExamHPSInput");

const quiz1ScoreInput = d.getElementById("quiz1ScoreInput");
const quiz1HPSInput = d.getElementById("quiz1HPSInput");
const quiz2ScoreInput = d.getElementById("quiz2ScoreInput");
const quiz2HPSInput = d.getElementById("quiz2HPSInput");

const task1ScoreInput = d.getElementById("task1ScoreInput");
const task1HPSInput = d.getElementById("task1HPSInput");

const participationScoreInput = d.getElementById("participationScoreInput");
const participationHPSInput = d.getElementById("participationHPSInput");

const clearBtn = d.getElementById("clearBtn");
const estimateGradeBtn = d.getElementById("estimateGradeBtn");

const lecExamError = d.getElementById("lecExamError");
const quizzesError = d.getElementById("quizzesError");
const task1Error = d.getElementById("task1Error");
const participationError = d.getElementById("participationError");

// Buttons
clearBtn.addEventListener("click", clearFields);
estimateGradeBtn.addEventListener("click", estimateGrade);

// Grade Breakdown Fields 
const lecExamScore = d.getElementById("lecExamScore");
const lecExamHPS = d.getElementById("lecExamHPS");
const lecExamWeightField = d.getElementById("lecExamWeightField");

const quiz1Score = d.getElementById("quiz1Score");
const quiz1HPS = d.getElementById("quiz1HPS");
const quiz2Score = d.getElementById("quiz2Score");
const quiz2HPS = d.getElementById("quiz2HPS");
const quizzesWeightField = d.getElementById("quizzesWeightField");

const task1Score = d.getElementById("task1Score");
const task1HPS = d.getElementById("task1HPS");
const tasksWeightField = d.getElementById("tasksWeightField");

const participationScore = d.getElementById("participationScore");
const participationHPS = d.getElementById("participationHPS");
const participationWeightField = d.getElementById("participationWeightField");

const totalWeightedGradeField = d.getElementById("totalWeightedGradeField");

const gradeBreakdownSection = d.getElementById("gradeBreakdownSection");
const weightedGrade = d.getElementById("weightedGrade");
const pointGrade = d.getElementById("pointGrade");
const remarks = d.getElementById("remarks");

function validateInputPair(scoreInput, hpsInput, sectionName, errorElement) {
  const score = scoreInput.valueAsNumber;
  const hps = hpsInput.valueAsNumber;

  if (Number.isNaN(score) || Number.isNaN(hps)) {
    return { 
      valid: false, 
      error: `Please fill out both fields for ${sectionName}.`, 
      errorElement 
    };
  }

  if (hps <= 0) {
    return { 
      valid: false, 
      error: `HPS for ${sectionName} must be greater than 0.`, 
      errorElement 
    };
  }

  if (score < 0) {
    return { 
      valid: false, 
      error: `Score for ${sectionName} cannot be negative.`, 
      errorElement 
    };
  }

  if (score > hps) {
    return { 
      valid: false, 
      error: `Score for ${sectionName} cannot exceed its HPS.`, 
      errorElement 
    };
  }

  return { 
    valid: true, 
    score, 
    hps 
  };
}

function showError(element, message) {
  element.textContent = message;
  element.style.display = "block";
  element.scrollIntoView({ behavior: "smooth", block: "center" });
}

function hideError(element) {
  element.textContent = "";
  element.style.display = "none";
}

function clearAllErrors() {
  [lecExamError, quizzesError, task1Error, participationError].forEach(hideError);
}

function clearFields() {
  gradeBreakdownSection.style.display = "none";
  lecExamScoreInput.value = "";
  lecExamHPSInput.value = "";
  quiz1ScoreInput.value = "";
  quiz1HPSInput.value = "";
  quiz2ScoreInput.value = "";
  quiz2HPSInput.value = "";
  task1ScoreInput.value = "";
  task1HPSInput.value = "";
  participationScoreInput.value = "";
  participationHPSInput.value = "";
  lecExamScoreInput.focus();
  clearAllErrors();
}

function estimateGrade() {
  clearAllErrors();
  gradeBreakdownSection.style.display = "none";

  const lecExam = validateInputPair(lecExamScoreInput, lecExamHPSInput, "Lecture Exam", lecExamError);

  if (!lecExam.valid) {
    return showError(lecExam.errorElement, lecExam.error);
  }

  const quiz1 = validateInputPair(quiz1ScoreInput, quiz1HPSInput, "Quiz 1", quizzesError);
  if (!quiz1.valid) {
    return showError(quiz1.errorElement, quiz1.error);
  }

  const quiz2 = validateInputPair(quiz2ScoreInput, quiz2HPSInput, "Quiz 2", quizzesError);
  if (!quiz2.valid) {
    return showError(quiz2.errorElement, quiz2.error);
  }

  const task1 = validateInputPair(task1ScoreInput, task1HPSInput, "Assessment Task 1", task1Error);
  if (!task1.valid) {
    return showError(task1.errorElement, task1.error);
  }

  const participation = validateInputPair(participationScoreInput, participationHPSInput, "Participation", participationError);
  if (!participation.valid) {
    return showError(participation.errorElement, participation.error);
  }

  const lecExamWeight = (lecExam.score / lecExam.hps) * 50;
  const quizzesWeight = ((quiz1.score + quiz2.score) / (quiz1.hps + quiz2.hps)) * 20;
  const tasksWeight = (task1.score / task1.hps) * 20;
  const participationWeight = (participation.score / participation.hps) * 10;
  const totalWeightedGrade = lecExamWeight + quizzesWeight + tasksWeight + participationWeight;

  gradeBreakdownSection.style.display = "block";

  lecExamScore.textContent = lecExam.score;
  lecExamHPS.textContent = lecExam.hps;
  lecExamWeightField.textContent = `${lecExamWeight.toFixed(2)}%`;

  quiz1Score.textContent = quiz1.score;
  quiz1HPS.textContent = quiz1.hps;
  quiz2Score.textContent = quiz2.score;
  quiz2HPS.textContent = quiz2.hps;
  quizzesWeightField.textContent = `${quizzesWeight.toFixed(2)}%`;

  task1Score.textContent = task1.score;
  task1HPS.textContent = task1.hps;
  tasksWeightField.textContent = `${tasksWeight.toFixed(2)}%`;

  participationScore.textContent = participation.score;
  participationHPS.textContent = participation.hps;
  participationWeightField.textContent = `${participationWeight.toFixed(2)}%`;

  totalWeightedGradeField.textContent = `${totalWeightedGrade.toFixed(2)}%`;

  weightedGrade.textContent = totalWeightedGrade.toFixed(2);

  pointGrade.textContent = getGradeEquivalent(totalWeightedGrade);
  remarks.textContent = getGradeRemarks(totalWeightedGrade);

  gradeBreakdownSection.scrollIntoView({ behavior: "smooth", block: "center" });
}

const getGradeRemarks = (estimatedGrade) => {
  if (estimatedGrade > 100 || estimateGrade < 0) {
    return "Invalid grade";
  }

  if (estimatedGrade >= 60) {
    return "PASSED";
  }
  
  remarks.classList.add("failed")
  return "FAILED";
}

// function that determines the equivalent point grade of the weighted grade
const getGradeEquivalent = (estimatedGrade) => {
	if (estimatedGrade > 100) {
		return "Grade cannot be greater than 100."
	} else if (estimatedGrade >= 96) {
		return "1.00";
	} else if (estimatedGrade >= 92) {
		return "1.25";
	} else if (estimatedGrade >= 88) {
		return "1.50";
	} else if (estimatedGrade >= 84) {
		return "1.75";
	} else if (estimatedGrade >= 80) {
		return "2.00";
	} else if (estimatedGrade >= 75) {
		return "2.25";
	} else if (estimatedGrade >= 70) {
		return "2.50";
	} else if (estimatedGrade >= 65) {
		return "2.75";
	} else if (estimatedGrade >= 60) {
		return "3.00";
	} else if (estimatedGrade >= 0) {
		return "5.00";
	} else {
		return "Grade cannot be negative."
	}
}