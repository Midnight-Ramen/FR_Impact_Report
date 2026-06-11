const reportData = {
  summary: [
    { value: "32", label: "student reflections" },
    { value: "8", label: "course offerings" },
    { value: "94%", label: "rated Excellent or Good" },
    { value: "5-12", label: "grade levels reached" }
  ],
  experience: [
    { label: "Excellent", value: 20 },
    { label: "Good", value: 10 },
    { label: "Okay", value: 2 }
  ],
  courses: [
    { label: "Robo Design Studio", value: 16 },
    { label: "Smart Systems & Automation", value: 15 },
    { label: "Middle School Robotics (After-School)", value: 13 },
    { label: "Ravens Design Studio", value: 7 },
    { label: "Digital Makers & Creative Coders", value: 7 },
    { label: "Game Design & AR Dev Studio", value: 5 },
    { label: "Robotics & Drone Programming", value: 5 },
    { label: "Upper School Robotics (After-School)", value: 4 }
  ],
  evidence: [
    {
      title: "Confidence Through Iteration",
      text: "In comparative confidence questions, every respondent reported being either a little more confident or much more confident than at the start.",
      tags: ["resilience", "risk taking", "feedback"]
    },
    {
      title: "Multidisciplinary Making",
      text: "Students moved across coding, robotics, drones, 3D printing, sensors, AR/VR, machine learning, Minecraft builds, and game design.",
      tags: ["technology", "design", "integration"]
    },
    {
      title: "Purposeful Projects",
      text: "Students described teacher-requested designs, campus builds, useful organizers, science models, smart homes, and robots that completed real tasks.",
      tags: ["community", "prototype", "impact"]
    }
  ],
  courseContext: [
    {
      title: "Ravens Design Studio",
      focus: "Makerspace tools, design thinking, and real Forest Ridge community challenges.",
      description: "Students use 3D printers, laser cutters, Micro:Bits, sensors, and robotics kits to prototype solutions with meaningful impact.",
      tags: ["prototyping", "community impact", "creative confidence"]
    },
    {
      title: "Robotics & Drone Programming",
      focus: "Robot building, autonomous drone missions, and engineering design.",
      description: "Students build and program robots, design drone flights, and connect technology to sustainability, community needs, and global issues.",
      tags: ["autonomous systems", "engineering", "sustainability"]
    },
    {
      title: "Smart Systems & Automation",
      focus: "Sensors, microcontrollers, coding, and automation for daily-life problems.",
      description: "Students design smart homes, farms, alarms, greenhouse monitors, and assistive tools while building coding confidence.",
      tags: ["automation", "tech for good", "capstone"]
    },
    {
      title: "Game Design & AR Dev Studio",
      focus: "Interactive games, augmented reality, storytelling, and user experience.",
      description: "Students prototype games and AR worlds through coding and design thinking, exploring how immersive media can be used with purpose.",
      tags: ["AR", "storytelling", "user experience"]
    },
    {
      title: "Digital Makers & Creative Coders",
      focus: "BBC micro:bit coding, smart devices, games, and beginner AI concepts.",
      description: "Students learn inputs, outputs, variables, conditionals, loops, and responsible technology use through creative digital artifacts.",
      tags: ["micro:bit", "computational thinking", "digital citizenship"]
    },
    {
      title: "Robo Design Studio",
      focus: "Team robotics challenges connected to environment, accessibility, and disaster relief.",
      description: "Students collaborate to code, test, and showcase robotic solutions that address real needs with empathy and intention.",
      tags: ["robotics", "accessibility", "innovation in action"]
    },
    {
      title: "After-School Robotics",
      focus: "Middle and Upper School robotics pathways beyond the academic-day courses.",
      description: "These offerings extend the robotics ecosystem and give students additional time to collaborate, iterate, and build confidence through applied challenges.",
      tags: ["extended pathway", "teamwork", "applied practice"]
    }
  ],
  presentationSlides: Array.from({ length: 9 }, (_, index) => {
    const slide = index + 1;
    return {
      slide,
      src: `assets/presentation-preview/slide-${String(slide).padStart(2, "0")}.png`
    };
  }),
  voices: [
    {
      title: "Persistence",
      text: "Students repeatedly named mistakes and debugging as part of growth.",
      quote: "I made a lot of mistakes... but I was still willing to keep moving forward."
    },
    {
      title: "Creative Freedom",
      text: "Upper school makers valued autonomy and choice in tools and outcomes.",
      quote: "We get to decide what we make and have the freedom of using different technologies."
    },
    {
      title: "Collaboration",
      text: "Robotics and automation reflections emphasized team problem solving.",
      quote: "I liked the teamwork and bonding aspect... working together on solving a problem."
    },
    {
      title: "Real Usefulness",
      text: "Students noticed when their designs served a real person or need.",
      quote: "Making a key card organizer because the staff told me how useful it was."
    }
  ],
  alignment: [
    {
      status: "Strong",
      title: "Direction 2: Ignite Curiosity, Creativity and Purpose",
      text: "The clearest match. Students explored new tools, made choices, applied knowledge across disciplines, and created original solutions."
    },
    {
      status: "Strong",
      title: "Portrait: Agile Thinker + Innovative Problem Solver",
      text: "Evidence appears in debugging, adapting prototypes, learning from failed prints or robot builds, and using technology to create new understanding."
    },
    {
      status: "Developing",
      title: "Direction 1: Reimagine Community",
      text: "Teamwork, teacher projects, and campus builds show community connection. Next step: more intentional external partnerships and shared showcases."
    },
    {
      status: "Emerging",
      title: "Goal III: Social Awareness Which Impels to Action",
      text: "Some projects solved useful problems, but social, ecological, and justice-oriented design challenges could be made more explicit."
    }
  ],
  goals: [
    { goal: "Goal I", label: "Faith + reflection", status: "Emerging in the data" },
    { goal: "Goal II", label: "Intellectual values", status: "Strong evidence" },
    { goal: "Goal III", label: "Social action", status: "Growth opportunity" },
    { goal: "Goal IV", label: "Community", status: "Strong classroom evidence" },
    { goal: "Goal V", label: "Wise freedom", status: "Strong evidence" }
  ],
  next: [
    {
      title: "Add Launch Scaffolds",
      text: "Several robotics students asked for clearer basics before open-ended building. Add short skill sprints before the first major challenge."
    },
    {
      title: "Lengthen Build Cycles",
      text: "Students wanted more time for personal projects, smart homes, sensors, and deeper final builds. Protect longer studio blocks for iteration."
    },
    {
      title: "Improve Tool Reliability",
      text: "Drone battery life, motor strength, glitches, and functional parts appeared as barriers. Audit kits before high-stakes build weeks."
    },
    {
      title: "Deepen Impact Briefs",
      text: "Connect more projects to teachers, campus systems, sustainability, service, or local partners so making is visibly tied to purpose."
    }
  ]
};

const byId = (id) => document.getElementById(id);

function renderSummary() {
  byId("summaryGrid").innerHTML = reportData.summary
    .map((item) => `<article class="metric"><strong>${item.value}</strong><span>${item.label}</span></article>`)
    .join("");
}

function renderBars() {
  const total = reportData.experience.reduce((sum, item) => sum + item.value, 0);
  byId("experienceChart").innerHTML = reportData.experience
    .map((item) => {
      const width = Math.round((item.value / total) * 100);
      return `<div class="bar-row"><span>${item.label}</span><div class="bar-track"><div class="bar-fill" style="--w:${width}%"></div></div><span>${item.value}</span></div>`;
    })
    .join("");

  const max = Math.max(...reportData.courses.map((item) => item.value));
  byId("courseChart").innerHTML = reportData.courses
    .map((item) => {
      const width = Math.round((item.value / max) * 100);
      return `<div class="course-row"><span>${item.label}</span><div class="course-track"><div class="course-fill" style="--w:${width}%"></div></div><span>${item.value}</span></div>`;
    })
    .join("");
}

function renderEvidence() {
  byId("evidenceGrid").innerHTML = reportData.evidence
    .map((item, index) => {
      const tags = item.tags.map((tag) => `<span>${tag}</span>`).join("");
      return `<article class="evidence-card"><span class="number">0${index + 1}</span><h3>${item.title}</h3><p>${item.text}</p><div class="tag-list">${tags}</div></article>`;
    })
    .join("");
}

function renderCourseContext() {
  byId("courseContextGrid").innerHTML = reportData.courseContext
    .map((item) => {
      const tags = item.tags.map((tag) => `<span>${tag}</span>`).join("");
      return `<article class="course-context-card"><h3>${item.title}</h3><strong>${item.focus}</strong><p>${item.description}</p><div class="tag-list">${tags}</div></article>`;
    })
    .join("");
}

function renderDeckPreview() {
  const image = byId("deckPreviewImage");
  const status = byId("deckSlideStatus");
  const thumbs = byId("deckThumbs");
  const prev = byId("prevSlide");
  const next = byId("nextSlide");
  if (!image || !status || !thumbs || !prev || !next) return;

  let current = 0;

  function showSlide(index) {
    current = (index + reportData.presentationSlides.length) % reportData.presentationSlides.length;
    const item = reportData.presentationSlides[current];
    image.src = item.src;
    image.alt = `Presentation slide ${item.slide} preview`;
    status.textContent = `Slide ${item.slide} of ${reportData.presentationSlides.length}`;
    thumbs.querySelectorAll("button").forEach((button, buttonIndex) => {
      button.setAttribute("aria-current", buttonIndex === current ? "true" : "false");
    });
  }

  thumbs.innerHTML = reportData.presentationSlides
    .map((item, index) => `<button type="button" data-slide-index="${index}" aria-label="Show slide ${item.slide}"><img src="${item.src}" alt="" /></button>`)
    .join("");

  thumbs.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-slide-index]");
    if (!button) return;
    showSlide(Number(button.dataset.slideIndex));
  });

  prev.addEventListener("click", () => showSlide(current - 1));
  next.addEventListener("click", () => showSlide(current + 1));
  showSlide(0);
}

function renderVoice() {
  byId("voiceGrid").innerHTML = reportData.voices
    .map((item) => `<article class="voice-card"><h3>${item.title}</h3><p>${item.text}</p><blockquote>${item.quote}</blockquote></article>`)
    .join("");
}

function renderAlignment() {
  byId("alignmentGrid").innerHTML = reportData.alignment
    .map((item) => `<article class="alignment-card"><span class="status">${item.status}</span><h3>${item.title}</h3><p>${item.text}</p></article>`)
    .join("");

  byId("goalsStrip").innerHTML = reportData.goals
    .map((item) => `<div class="goal-chip"><strong>${item.goal}: ${item.label}</strong><span>${item.status}</span></div>`)
    .join("");
}

function renderNext() {
  byId("nextGrid").innerHTML = reportData.next
    .map((item) => `<article class="next-card"><h3>${item.title}</h3><p>${item.text}</p></article>`)
    .join("");
}

function init() {
  renderSummary();
  renderBars();
  renderDeckPreview();
  renderCourseContext();
  renderEvidence();
  renderVoice();
  renderAlignment();
  renderNext();
  byId("printReport").addEventListener("click", () => window.print());
}

init();
