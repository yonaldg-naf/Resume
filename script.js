// Character counter
document.getElementById("summary").addEventListener("input", () => {
  document.getElementById("count").innerText =
    document.getElementById("summary").value.length + " / 500";
});

// Add Skill
document.getElementById("addSkill").onclick = () => {
  let val = document.getElementById("skillInput").value.trim();
  if (!val) return;

  let box = document.createElement("span");
  box.className = "badge-skill";
  box.innerHTML = val + ` <span class="remove-btn">x</span>`;
  box.querySelector(".remove-btn").onclick = () => box.remove();

  document.getElementById("skillsBox").appendChild(box);
  document.getElementById("skillInput").value = "";
};

// Dynamic block generator
function addBlock(containerId, fields) {
  let div = document.createElement("div");
  div.className = "exp-box";

  div.innerHTML = fields.map(f =>
    `<input class="form-control mb-1" placeholder="${f}">`
  ).join("") +
  `<button class="btn btn-sm btn-danger mt-1 remove">Remove</button>`;

  div.querySelector(".remove").onclick = () => div.remove();

  document.getElementById(containerId).appendChild(div);
}

// Add Experience
document.getElementById("addExp").onclick = () => {
  addBlock("expContainer", ["Company", "Job Title", "Start Date", "End Date", "Responsibilities"]);
};

// Add Education
document.getElementById("addEdu").onclick = () => {
  addBlock("eduContainer", ["Institution", "Degree", "Start Year", "End Year", "Score/CGPA"]);
};

// Add Project
document.getElementById("addProject").onclick = () => {
  addBlock("projectContainer", ["Project Title", "Tech Stack", "Description", "Link"]);
};

// Generate Resume
document.getElementById("generate").onclick = () => {
  let name = document.getElementById("name");
  let phone = document.getElementById("phone");
  let email = document.getElementById("email");
  let summary = document.getElementById("summary");

  // Validation
  let valid = true;
  const validate = (input, cond) => {
    if (!cond) {
      input.classList.add("is-invalid");
      valid = false;
    } else input.classList.remove("is-invalid");
  };

  validate(name, name.value.trim() !== "");
  validate(phone, phone.value.replace(/\D/g, "").length >= 10);
  validate(email, email.checkValidity());
  validate(summary, summary.value.trim() !== "");

  if (!valid) return;

  // Build preview
  let out = `<h2>${name.value}</h2>`;
  out += `<h4>${document.getElementById("role").value}</h4>`;
  out += `<p>${summary.value}</p>`;
  out += `<p>📞 ${phone.value} | 📧 ${email.value} | 📍 ${document.getElementById("location").value}</p>`;

  // Skills
  let skills = [...document.getElementById("skillsBox").children].map(x => x.innerText.replace("x", "").trim());
  if (skills.length) out += `<h5>Skills</h5><p>${skills.join(", ")}</p>`;

  // Experience
  let exps = [...document.querySelectorAll("#expContainer .exp-box")];
  if (exps.length) {
    out += `<h5>Experience</h5>`;
    exps.forEach(e => {
      let vals = [...e.querySelectorAll("input")].map(i => i.value);
      out += `<p><strong>${vals[0]}</strong> - ${vals[1]} (${vals[2]} - ${vals[3]})<br>${vals[4]}</p>`;
    });
  }

  // Education
  let edus = [...document.querySelectorAll("#eduContainer .exp-box")];
  if (edus.length) {
    out += `<h5>Education</h5>`;
    edus.forEach(e => {
      let vals = [...e.querySelectorAll("input")].map(i => i.value);
      out += `<p><strong>${vals[0]}</strong> - ${vals[1]} (${vals[2]} - ${vals[3]}) | ${vals[4]}</p>`;
    });
  }

  // Projects
  let pros = [...document.querySelectorAll("#projectContainer .exp-box")];
  if (pros.length) {
    out += `<h5>Projects</h5>`;
    pros.forEach(e => {
      let v = [...e.querySelectorAll("input")].map(i => i.value);
      out += `<p><strong>${v[0]}</strong> (${v[1]})<br>${v[2]}<br><a href="${v[3]}" target="_blank">${v[3]}</a></p>`;
    });
  }

  document.getElementById("resumePreview").innerHTML = out;
};

// Clear
document.getElementById("clear").onclick = () => location.reload();

// PDF
document.getElementById("pdf").onclick = () => window.print();
