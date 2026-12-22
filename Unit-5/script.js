// Unit 5: Load portfolio information from student.json using fetch().
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("year").textContent = new Date().getFullYear();
  fetch("student.json").then(response => { if (!response.ok) throw new Error("Could not load student.json"); return response.json(); })
    .then(student => {
      document.getElementById("aboutText").textContent = student.about;
      const education = document.getElementById("educationList"); education.replaceChildren();
      student.education.forEach(item => { const article=document.createElement("article"); article.className="info"; const h=document.createElement("h3"); h.textContent=item.qualification; const p=document.createElement("p"); p.textContent=item.details; article.append(h,p); if(item.status){const b=document.createElement("b");b.textContent=item.status;article.append(b);} education.append(article); });
      const skills=document.getElementById("skillList"); skills.replaceChildren();
      student.skills.forEach(skill=>{const span=document.createElement("span");span.textContent=skill;skills.append(span);});
    }).catch(error=>{console.error(error);const note=document.createElement("p");note.className="note";note.textContent="Portfolio data could not be loaded. Run this page using a local web server.";document.getElementById("about").append(note);});
});
