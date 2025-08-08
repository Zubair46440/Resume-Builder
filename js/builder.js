document.addEventListener("DOMContentLoaded", () => {
  const previewFrame = document.getElementById("previewFrame");

  // Utility to extract values from dynamic input sections
  function getSectionValues(sectionId) {
    const inputs = document.querySelectorAll(`#${sectionId} input`);
    return Array.from(inputs).map((el) => el.value.trim()).filter(v => v !== "");
  }

  // Update the preview
  function updatePreview() {
    const data = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      github: document.getElementById("github").value,
      linkedin: document.getElementById("linkedin").value,
      education: getSectionValues("education-section"),
      skills: getSectionValues("skills-section"),
      experience: getSectionValues("experience-section"),
      projects: getSectionValues("project-section"),
    };

    localStorage.setItem("resumeData", JSON.stringify(data));
    previewFrame.contentWindow.location.reload();
  }

  // Set up dynamic "Add More" buttons with input + remove + event listeners
  const setupAddButton = (sectionId, inputPlaceholder) => {
    const section = document.getElementById(sectionId);
    const addBtn = section.querySelector("button");

    addBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const div = document.createElement("div");
      div.className = "input-group mb-2";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "form-control bg-dark text-white border-light";
      input.placeholder = inputPlaceholder;

      // Attach input listener immediately
      input.addEventListener("input", updatePreview);

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "-";

      // ✅ Apply custom styles via JS
      removeBtn.style.backgroundColor = "transparent";
      removeBtn.style.color = "#fff";
      removeBtn.style.border = "1px solid #ccc";
      removeBtn.style.borderRadius = "4px";
      removeBtn.style.width = "40px";
      removeBtn.style.height = "40px";
      removeBtn.style.fontSize = "1.2rem";
      removeBtn.style.cursor = "pointer";
      removeBtn.style.marginLeft = "8px"; // optional spacing

      removeBtn.addEventListener("click", () => {
        section.removeChild(div);
        updatePreview();
      });

      div.appendChild(input);
      div.appendChild(removeBtn);
      section.appendChild(div);
    });
  };

  // Setup all sections with add/remove behavior
  setupAddButton("education-section", "Degree or School");
  setupAddButton("skills-section", "Skill");
  setupAddButton("experience-section", "Job or Company");
  setupAddButton("project-section", "Project Title");

  // Setup listeners on static fields
  const staticFields = ["name", "phone", "email", "github", "linkedin"];
  staticFields.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", updatePreview);
    }
  });

  // Template switching
  let currentTemplate = 1;
  document.getElementById("switchTemplate").addEventListener("click", () => {
    currentTemplate = currentTemplate === 1 ? 2 : 1;
    previewFrame.src = `templates/template${currentTemplate}.html`;
  });

  // Initial preview update (optional)
  updatePreview();
});


