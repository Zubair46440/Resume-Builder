document.getElementById("downloadBtn").addEventListener("click", async () => {
  /* ---------- 1.  get iframe + resume element ---------- */
  const iframe = document.getElementById("previewFrame");
  const doc    = iframe?.contentDocument;
  if (!doc) {
    alert("Preview not ready yet. Please wait…");
    return;
  }

  const resumeEl = doc.querySelector("#resume-preview");
  if (!resumeEl) {
    alert("Template error: #resume-preview not found!");
    return;
  }

  /* ---------- 2.  ensure fonts & images are ready ---------- */
  await doc.fonts.ready;
  await Promise.all(
    Array.from(doc.images)
      .filter(img => !img.complete)
      .map(img => new Promise(res => (img.onload = res)))
  );

  /* ---------- 3.  inject temporary light‑mode CSS ---------- */
  const style = doc.createElement("style");
  style.id = "export-style";
  style.textContent = `
    #resume-preview, #resume-preview * {
      background: #ffffff ;
      color: #000000 ;
      border-color: #000000 ;
    }
  `;
  doc.head.appendChild(style);

  /* ---------- 4.  export to PDF ---------- */
  await html2pdf()
    .set({
      margin: 0.5,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
    })
    .from(resumeEl)
    .save();

  /* ---------- 5.  clean up ---------- */
  style.remove();
});
