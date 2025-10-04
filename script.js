// Sample course data
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn the foundation of web pages with HTML.",
    lessons: ["Introduction to HTML", "Tags and Elements", "Links and Images"]
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    description: "Style your web pages using CSS.",
    lessons: ["Selectors & Properties", "Box Model", "Flexbox Basics"]
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    description: "Add interactivity with JavaScript.",
    lessons: ["Variables & Data Types", "Functions", "DOM Manipulation"]
  }
];

let currentCourse = null;
let completedCourses = {};

const app = document.getElementById('app');

// Render home page
function renderHome() {
  currentCourse = null;
  app.innerHTML = "<h2>Available Courses</h2>";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <p>Status: ${completedCourses[course.id] ? "✅ Completed" : "In Progress"}</p>
    `;
    card.onclick = () => renderCourseDetail(course.id);
    app.appendChild(card);
  });
}

// Render course detail page
function renderCourseDetail(courseId) {
  currentCourse = courses.find(c => c.id === courseId);
  app.innerHTML = `
    <button class="back-btn" onclick="renderHome()">⬅ Back</button>
    <h2>${currentCourse.title}</h2>
    <p>${currentCourse.description}</p>
    <h3>Lessons</h3>
  `;

  currentCourse.lessons.forEach(lesson => {
    const lessonCard = document.createElement("div");
    lessonCard.className = "lesson-card";
    lessonCard.textContent = lesson;
    app.appendChild(lessonCard);
  });

  // Progress bar
  const progressContainer = document.createElement("div");
  progressContainer.className = "progress";
  const progressBar = document.createElement("div");
  progressBar.className = "progress-bar";
  progressBar.style.width = completedCourses[courseId] ? "100%" : "50%";
  progressContainer.appendChild(progressBar);
  app.appendChild(progressContainer);

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Mark as Completed";
  completeBtn.onclick = () => {
    completedCourses[courseId] = true;
    renderCourseDetail(courseId);
  };
  app.appendChild(completeBtn);
}

// Initialize app
renderHome();
