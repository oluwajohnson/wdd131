// Naija Renewable Energy Guide — shared site interactions

const solutionTopics = [
  {
    title: "Solar energy",
    description: "Learn how solar panels, inverters and batteries work together to provide electricity.",
    image: "images/solar-array.jpeg",
    alt: "Solar photovoltaic panels beneath the sun",
    href: "solar.html",
    link: "Understand solar"
  },
  {
    title: "Mini-grids",
    description: "Explore local electricity networks that can serve homes, businesses and public facilities.",
    image: "images/community-grid.jpeg",
    alt: "Community buildings connected to a solar mini-grid",
    href: "mini-grids.html",
    link: "Explore mini-grids"
  },
  {
    title: "Benefits and opportunities",
    description: "See how reliable electricity can support households, enterprise and community services.",
    image: "images/business-energy.jpeg",
    alt: "Small business using electricity for productive work",
    href: "benefits.html",
    link: "Explore the benefits"
  }
];

const programmeCards = [
  {
    title: "Distributed Access through Renewable Energy Scale-up (DARES)",
    category: "mini-grid",
    tag: "Mini-grids and standalone solar",
    description: "A World Bank-financed programme designed to expand electricity access through private-sector-led distributed renewable energy solutions.",
    link: "https://nep.rea.gov.ng/dares.html",
    linkText: "View the official DARES page"
  },
  {
    title: "Nigeria Electrification Programme (NEP)",
    category: "mini-grid",
    tag: "Distributed energy",
    description: "A Federal Government initiative supporting electricity access through mini-grids, standalone solar systems and other off-grid solutions.",
    link: "https://nep.rea.gov.ng/aboutus.html",
    linkText: "Learn about NEP"
  },
  {
    title: "Energizing Education Programme",
    category: "public-facilities",
    tag: "Public facilities",
    description: "An initiative focused on improving electricity supply to selected federal universities and teaching hospitals through dedicated energy solutions.",
    link: "https://rea.gov.ng/about",
    linkText: "Explore REA programmes"
  },
  {
    title: "Standalone Solar Home Systems",
    category: "standalone-solar",
    tag: "Standalone solar",
    description: "Solar home systems can provide electricity to households that need a solution independent of a local distribution network.",
    link: "https://nep.rea.gov.ng/aboutus.html",
    linkText: "Read the NEP overview"
  },
  {
    title: "Solar for productive use",
    category: "standalone-solar",
    tag: "Solar applications",
    description: "Solar-powered equipment can support productive activities such as refrigeration, water pumping and small-scale processing.",
    link: "https://rea.gov.ng/",
    linkText: "Visit the Rural Electrification Agency"
  }
];

function renderSolutionCards() {
  const container = document.querySelector("#solutionCards");
  if (!container) return;

  container.innerHTML = solutionTopics.map((topic) => `
    <article class="topic-card">
      <img src="${topic.image}" alt="${topic.alt}" width="640" height="360" loading="lazy">
      <div class="topic-card-body">
        <h3>${topic.title}</h3>
        <p>${topic.description}</p>
        <a class="card-link" href="${topic.href}">${topic.link} <span aria-hidden="true">→</span></a>
      </div>
    </article>
  `).join("");
}

function renderProgrammeCards(category = "all") {
  const container = document.querySelector("#projectCards");
  if (!container) return;

  const filteredProgrammes = category === "all"
    ? programmeCards
    : programmeCards.filter((programme) => programme.category === category);

  if (filteredProgrammes.length === 0) {
    container.innerHTML = `<p>No programmes match this filter. Choose another category.</p>`;
    return;
  }

  container.innerHTML = filteredProgrammes.map((programme) => `
    <article class="project-card">
      <div class="project-card-body">
        <span class="tag">${programme.tag}</span>
        <h3>${programme.title}</h3>
        <p>${programme.description}</p>
        <a href="${programme.link}" target="_blank" rel="noopener">${programme.linkText} ↗</a>
      </div>
    </article>
  `).join("");
}

function setupMobileNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primaryNav");
  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
}

function setupTopicFinder() {
  const form = document.querySelector("#topicFinder");
  const message = document.querySelector("#finderMessage");
  if (!form || !message) return;

  const topicPages = {
    solar: "solar.html",
    minigrids: "mini-grids.html",
    projects: "projects.html",
    benefits: "benefits.html"
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedTopic = document.querySelector("#interest").value;

    if (topicPages[selectedTopic]) {
      message.textContent = "Opening the topic you selected.";
      window.location.href = topicPages[selectedTopic];
    } else {
      message.textContent = "Please choose one of the available topics.";
    }
  });
}

function setupProgrammeFilter() {
  const filter = document.querySelector("#projectFilter");
  if (!filter) return;

  renderProgrammeCards(filter.value);
  filter.addEventListener("change", () => {
    renderProgrammeCards(filter.value);
  });
}

function setupFeedbackForm() {
  const form = document.querySelector("#feedbackForm");
  const status = document.querySelector("#feedbackStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const feedback = {
      name: formData.get("visitorName").trim(),
      email: formData.get("visitorEmail").trim(),
      topic: formData.get("topic"),
      message: formData.get("message").trim(),
      submittedAt: new Date().toISOString()
    };

    const savedFeedback = JSON.parse(localStorage.getItem("naijaGuideFeedback") || "[]");
    savedFeedback.push(feedback);
    localStorage.setItem("naijaGuideFeedback", JSON.stringify(savedFeedback));

    const totalFeedback = savedFeedback.length;
    status.textContent = `Thank you, ${feedback.name}. Your feedback has been saved in this browser. Saved entries on this device: ${totalFeedback}.`;
    form.reset();
  });
}

function displayCurrentYear() {
  const yearElement = document.querySelector("#currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

setupMobileNavigation();
renderSolutionCards();
setupTopicFinder();
setupProgrammeFilter();
setupFeedbackForm();
displayCurrentYear();
