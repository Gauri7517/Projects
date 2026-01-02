let lastReport = "";

function analyzeSkills() {
  const resumeText = document.getElementById("resumeInput").value.toLowerCase();
  const jobText = document.getElementById("jobInput").value.toLowerCase();
  const resultDiv = document.getElementById("result");
  const downloadBtn = document.getElementById("downloadBtn");
  resultDiv.innerHTML = "";
  downloadBtn.classList.add("hidden");

  if (!resumeText || !jobText) {
    alert("Please enter both resume and job description.");
    return;
  }

  // Extract words (basic skill keywords)
  const resumeWords = new Set(resumeText.match(/\b\w+\b/g));
  const jobWords = new Set(jobText.match(/\b\w+\b/g));

  const matchingSkills = [];
  const missingSkills = [];

  jobWords.forEach(word => {
    if (resumeWords.has(word)) {
      matchingSkills.push(word);
    } else {
      missingSkills.push(word);
    }
  });

  const readiness = ((matchingSkills.length / jobWords.size) * 100).toFixed(2);

  // Create badges for skills
  const matchingBadges = matchingSkills.map(skill => `<span class="inline-block bg-green-200 text-green-800 px-2 py-1 rounded-full m-1 text-sm">${skill}</span>`).join("");
  const missingBadges = missingSkills.map(skill => `<span class="inline-block bg-red-200 text-red-800 px-2 py-1 rounded-full m-1 text-sm">${skill}</span>`).join("");

  const resultHTML = `
    <div class="p-4 bg-green-100 rounded-lg">
      <h2 class="text-xl font-semibold mb-2 text-green-800">Matching Skills (${matchingSkills.length}):</h2>
      <p>${matchingBadges || "None"}</p>
    </div>
    <div class="p-4 bg-red-100 rounded-lg">
      <h2 class="text-xl font-semibold mb-2 text-red-800">Missing Skills (${missingSkills.length}):</h2>
      <p>${missingBadges || "None"}</p>
    </div>
    <div class="p-4 bg-blue-100 rounded-lg text-center">
      <h2 class="text-xl font-semibold text-blue-800">Readiness Score: ${readiness}%</h2>
    </div>
  `;

  resultDiv.innerHTML = resultHTML;

  // Save report for download
  lastReport = `
Resume Skill Gap Analyzer Report

Matching Skills (${matchingSkills.length}):
${matchingSkills.join(", ")}

Missing Skills (${missingSkills.length}):
${missingSkills.join(", ")}

Readiness Score: ${readiness}%
`;

  downloadBtn.classList.remove("hidden");
}

function downloadReport() {
  const blob = new Blob([lastReport], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "SkillGapReport.txt";
  link.click();
}
