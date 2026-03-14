const STUDENT_PROFILE = {
 name: "Mariem Traore",
 title: "Étudiante en Marketing Digital et UX",
 location: "Dakhla Oued Dahab, Maroc",
 phone: "+212 643620587",
 email: "trrmaryam@gmail.com",
 github: "https://github.com/Mariemlab2026",
 linkedin: "https://www.linkedin.com/in/mariem-traoré-0b8ab23b3/",

 // Extracted from CV
 about: "Animée par la volonté de créer de la valeur et de l'interactivité, je suis passionnée par tout ce qui touche au marketing digital, ainsi qu'aux stratégies de création de contenu et la création de sites internet, ce qui me motive à approfondir mes compétences dans le domaine du numérique. Curieuse et réceptive aux nouveautés, je m'efforce également de m'adapter rapidement aux innovations.",

 skills: [
   "Canva",
   "Figma",
   "Trello",
   "Pack Office",
   "HTML",
   "CSS",
   "Gestion des réseaux sociaux",
   "Wordpress"
 ],

 education: [
   {
     period: "2023 - Présent",
     degree: "Ecole Supérieure de Technologies - Dakhla",
     institution: "Dakhla"
   },
   {
     period: "2024 - 2025",
     degree: "F&BM (Financial And Business Management)",
     institution: "Dakhla"
   },
   {
     period: "2024",
     degree: "Programme “Skills for Success” – Développement personnel & professionnel",
     institution: "Amideast Morocco - Dakhla"
   },
   {
     period: "2022 - 2023",
     degree: "Baccalauréat en Sciences Économiques",
     institution: "Lycée référentiel lalla khadija - Dakhla"
   }
 ],

 experience: [
   {
     role: "Contribution à la mise en œuvre du plan marketing digital et à la conception de l'expérience touristique",
     company: "Projet touristique THE VIEW",
     type: "Projet Académique / Pratique"
   },
   {
     role: "Co-organisation des ateliers de développement des compétences",
     company: "Divers événements",
     type: "Bénévolat / Parascolaire"
   },
   {
     role: "Création de contenu pour les réseaux sociaux",
     company: "Projets divers",
     type: "Freelance / Pratique"
   }
 ],

 // Mock projects assuming 3 cards are requested
 projects: [
   {
     title: "Stratégie Digitale THE VIEW",
     description: "Conception du plan marketing digital et de l'expérience touristique pour la plateforme THE VIEW.",
     tags: ["Marketing", "Stratégie", "Tourisme"]
   },
   {
     title: "Gestion de Réseaux Sociaux",
     description: "Création de contenu visuel et rédactionnel pour plusieurs plateformes sociales et animation de communauté.",
     tags: ["Canva", "Social Media", "Content Creation"]
   },
   {
     title: "Ateliers de Développement",
     description: "Co-organisation et gestion logistique d'ateliers visant le développement des compétences.",
     tags: ["Management", "Événementiel", "Organisation"]
   }
 ]
};

document.addEventListener("DOMContentLoaded", () => {
  // Populate Navbar (if exists)
  const navName = document.getElementById("nav-name");
  if (navName) navName.textContent = STUDENT_PROFILE.name;

  // Populate Hero
  document.getElementById("hero-name").textContent = STUDENT_PROFILE.name;
  document.getElementById("hero-title").textContent = STUDENT_PROFILE.title;
  document.getElementById("hero-about-short").textContent = "Passionnée par le marketing digital, l'UX design et la création de valeur.";

  // Update social links
  document.getElementById("hero-github").href = STUDENT_PROFILE.github;
  document.getElementById("hero-linkedin").href = STUDENT_PROFILE.linkedin;

  // Populate About
  document.getElementById("about-text").textContent = STUDENT_PROFILE.about;

  // Populate Skills
  const skillsContainer = document.getElementById("skills-container");
  STUDENT_PROFILE.skills.forEach(skill => {
    const badge = document.createElement("span");
    badge.className = "badge bg-secondary me-2 mb-2 me-md-3 mb-md-3 skill-badge";
    badge.textContent = skill;
    skillsContainer.appendChild(badge);
  });

  // Populate Education
  const eduContainer = document.getElementById("education-container");
  STUDENT_PROFILE.education.forEach(edu => {
    const html = `
      <div class="col-md-6 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <h5 class="card-title text-primary">${edu.degree}</h5>
            <h6 class="card-subtitle mb-2 text-muted">${edu.institution}</h6>
            <p class="card-text text-secondary mb-0"><small><i class="bi bi-calendar3"></i> ${edu.period}</small></p>
          </div>
        </div>
      </div>
    `;
    eduContainer.innerHTML += html;
  });

  // Populate Experience
  const expContainer = document.getElementById("experience-container");
  STUDENT_PROFILE.experience.forEach(exp => {
    const html = `
      <div class="card mb-3 shadow-sm border-0 border-start border-4 border-primary">
        <div class="card-body">
          <h5 class="card-title">${exp.role}</h5>
          <h6 class="card-subtitle mb-2 text-muted">${exp.company}</h6>
          <span class="badge bg-light text-dark">${exp.type}</span>
        </div>
      </div>
    `;
    expContainer.innerHTML += html;
  });

  // Populate Projects
  const projContainer = document.getElementById("projects-container");
  STUDENT_PROFILE.projects.forEach(proj => {
    let tagsHtml = proj.tags.map(tag => `<span class="badge bg-light text-dark me-1 border">${tag}</span>`).join("");
    const html = `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title text-primary">${proj.title}</h5>
            <p class="card-text flex-grow-1">${proj.description}</p>
            <div class="mt-2 text-secondary">
              ${tagsHtml}
            </div>
          </div>
        </div>
      </div>
    `;
    projContainer.innerHTML += html;
  });

  // Populate Contact Details
  document.getElementById("contact-email").textContent = STUDENT_PROFILE.email;
  document.getElementById("contact-email").href = "mailto:" + STUDENT_PROFILE.email;
  document.getElementById("contact-phone").textContent = STUDENT_PROFILE.phone;
  document.getElementById("contact-location").textContent = STUDENT_PROFILE.location;

  document.getElementById("contact-github").href = STUDENT_PROFILE.github;
  document.getElementById("contact-linkedin").href = STUDENT_PROFILE.linkedin;

  // Auto-collapse mobile navbar on link click
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .navbar-collapse .btn');
  const menuToggle = document.getElementById('navbarNav');
  navLinks.forEach((l) => {
    l.addEventListener('click', () => {
      if (menuToggle.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(menuToggle, { toggle: false });
        bsCollapse.hide();
      }
    });
  });
});
