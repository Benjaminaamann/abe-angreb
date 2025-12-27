// ==========================================
// ABE-NØDSITUATION FORM HANDLER
// ==========================================

// Vent til siden er loaded
document.addEventListener("DOMContentLoaded", function () {
  // Find form og summary sektion
  const form = document.getElementById("webform");
  const summaryArticle = document.querySelector("#form-summary article");

  // Lyt efter form submit
  form.addEventListener("submit", function (event) {
    // Stop normal form submit (så siden ikke reloader)
    event.preventDefault();

    // Hent alle form data
    const formData = new FormData(form);

    // Hent individuelle værdier
    const name = formData.get("name");
    const email = formData.get("email");
    const risk = formData.get("risk");
    const apeType = formData.get("ape-type");
    const apeCount = formData.get("ape-count");
    const description = formData.get("description");
    const confirmed = formData.get("confirm");

    // Bestem risiko-farve
    let riskColor = "";
    let riskText = "";

    if (risk === "lav") {
      riskColor = "#28a745"; // Grøn
      riskText = "LAV RISIKO";
    } else if (risk === "mellem") {
      riskColor = "#6f90eb"; // Blå
      riskText = "MELLEM RISIKO";
    } else if (risk === "høj") {
      riskColor = "#ff4b00"; // Orange/rød
      riskText = "HØJ RISIKO";
    }

    // Opret HTML til summary
    const summaryHTML = `
      <div class="report-summary">
        <h3 style="color: ${riskColor}; margin-bottom: 1rem;">
          ⚠️ ${riskText}
        </h3>
        
        <div class="summary-field">
          <strong>Rapporteret af:</strong> ${name}
        </div>
        
        <div class="summary-field">
          <strong>Email:</strong> ${email}
        </div>
        
        <div class="summary-field">
          <strong>Abe-type:</strong> ${apeType}
        </div>
        
        <div class="summary-field">
          <strong>Antal aber:</strong> ${apeCount}
        </div>
        
        <div class="summary-field">
          <strong>Beskrivelse:</strong><br>
          ${description}
        </div>
        
        <div class="summary-status">
          ✅ Rapport modtaget! Nød-respons team er underrettet.
        </div>
      </div>
    `;

    // Indsæt HTML i summary sektion
    summaryArticle.innerHTML = summaryHTML;

    // Scroll til summary
    summaryArticle.scrollIntoView({ behavior: "smooth" });

    // Vis success besked
    alert("✅ Din nødrapport er sendt!\n\nVi behandler din rapport omgående.");
  });
});
