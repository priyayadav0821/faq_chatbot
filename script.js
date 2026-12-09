// AskMate FAQ chatbot
// NLP pipeline: tokenization -> stop-word removal -> TF-IDF -> cosine similarity.

const faqs = [
  {q:"What is an internship?",a:"An internship is a short-term work experience where a student or beginner learns practical skills and gains exposure to a professional environment."},
  {q:"How can I apply for an internship?",a:"Find opportunities on trusted company career pages or internship portals. Read the eligibility criteria, prepare your resume, and submit the application with the requested details."},
  {q:"Can I do an internship online?",a:"Yes. Many organizations offer remote or online internships. Check the job description for the work mode, schedule, tasks and communication requirements."},
  {q:"What should I include in my resume?",a:"Include your contact details, a short career objective, education, technical and soft skills, academic projects, certifications and relevant experience. Keep the information accurate and easy to read."},
  {q:"How do I write a good resume?",a:"Use a clear layout, concise bullet points and correct spelling. Highlight relevant skills and projects, tailor the resume to the opportunity, and keep it updated."},
  {q:"How do I prepare for an interview?",a:"Research the organization and role, review your resume and basic subject knowledge, practise explaining your projects, and prepare a few questions to ask the interviewer."},
  {q:"What is a cover letter?",a:"A cover letter is a short document sent with your resume. It introduces you, explains your interest in the role, and highlights why your skills are relevant."},
  {q:"Do internships provide certificates?",a:"Some organizations provide a certificate after successful completion. Confirm the certificate policy, completion criteria and issuing organization before joining."},
  {q:"What is a certificate of completion?",a:"It is a document issued by an organization to confirm that a participant has completed a course, training program or internship according to its requirements."},
  {q:"Are internships paid?",a:"Some internships offer a stipend, while others are unpaid. Check the internship description and confirm payment amount, schedule and terms with the organization."},
  {q:"What skills are useful for computer science students?",a:"Useful skills include programming fundamentals, problem-solving, databases, web development, version control, communication and teamwork. The best skills depend on the role you want."},
  {q:"How can I improve my programming skills?",a:"Practise regularly, build small projects, understand the fundamentals, read documentation, debug your own code and review feedback from others."},
  {q:"What is a portfolio?",a:"A portfolio is a collection of your work, such as projects, code samples, designs or writing. It helps demonstrate your skills to recruiters or clients."},
  {q:"How should I communicate with my internship mentor?",a:"Be polite and clear. Share progress regularly, ask specific questions when you are stuck, listen to feedback and inform your mentor early if a deadline is at risk."},
  {q:"What should I do if I cannot complete a task?",a:"Review the task requirements, identify what is blocking you, try reasonable solutions, and contact your mentor with a clear explanation and an update on your progress."},
  {q:"What is the difference between a resume and a CV?",a:"A resume is usually a concise summary tailored to a particular job. A CV is often a more detailed record of academic and professional experience. Usage varies by country and field."}
];

const stopWords = new Set([
  "a","an","the","is","are","am","was","were","be","been","being","to","of","in","on","at","for","from","with","by","and","or","but","if","then","so","as","it","its","i","me","my","we","our","you","your","he","she","they","them","this","that","these","those","do","does","did","can","could","would","should","what","when","where","who","why","how","please","tell","about","much","many"
]);

function tokenize(text) {
  return text.toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(word => word.length > 1 && !stopWords.has(word));
}

// Build a small TF-IDF model from the FAQ questions.
const documents = faqs.map(faq => tokenize(faq.q));
const documentFrequency = new Map();
documents.forEach(tokens => {
  [...new Set(tokens)].forEach(token => {
    documentFrequency.set(token, (documentFrequency.get(token) || 0) + 1);
  });
});

function vectorize(tokens) {
  const counts = new Map();
  tokens.forEach(token => counts.set(token, (counts.get(token) || 0) + 1));
  const vector = new Map();
  const total = tokens.length || 1;
  counts.forEach((count, token) => {
    const tf = count / total;
    const df = documentFrequency.get(token) || 0;
    const idf = Math.log((faqs.length + 1) / (df + 1)) + 1;
    vector.set(token, tf * idf);
  });
  return vector;
}

function cosineSimilarity(a, b) {
  let dot = 0, normA = 0, normB = 0;
  a.forEach((value, token) => {
    dot += value * (b.get(token) || 0);
    normA += value * value;
  });
  b.forEach(value => normB += value * value);
  if (!normA || !normB) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

const faqVectors = documents.map(tokens => vectorize(tokens));

function findBestAnswer(question) {
  const tokens = tokenize(question);
  if (!tokens.length) return null;
  const queryVector = vectorize(tokens);
  let bestIndex = -1;
  let bestScore = 0;
  faqVectors.forEach((vector, index) => {
    const score = cosineSimilarity(queryVector, vector);
    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  });

  // A modest threshold prevents unrelated questions from receiving random answers.
  if (bestIndex === -1 || bestScore < 0.12) return { answer: "Sorry, I couldn't find a suitable answer in my FAQ database. Try asking about internships, resumes, applications, certificates or interviews.", score: bestScore, matched: false };
  return { answer: faqs[bestIndex].a, score: bestScore, matched: true, question: faqs[bestIndex].q };
}

const chatContent = document.getElementById("chatContent");
const questionInput = document.getElementById("questionInput");
const chatForm = document.getElementById("chatForm");

function addMessage(text, sender, meta = "") {
  const row = document.createElement("div");
  row.className = `message-row ${sender === "user" ? "user-row" : "bot-row"}`;
  if (sender === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "A";
    row.appendChild(avatar);
  }
  const bubble = document.createElement("div");
  bubble.className = `message ${sender === "user" ? "user-message" : "bot-message"}`;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  bubble.appendChild(paragraph);
  const time = document.createElement("span");
  time.className = "message-time";
  time.textContent = meta || new Date().toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
  bubble.appendChild(time);
  row.appendChild(bubble);
  chatContent.appendChild(row);
  chatContent.scrollTop = chatContent.scrollHeight;
}

function handleQuestion(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  addMessage(cleanQuestion, "user");
  const result = findBestAnswer(cleanQuestion);
  if (result.matched) {
    addMessage(result.answer, "bot", `Matched FAQ · Similarity ${(result.score * 100).toFixed(0)}%`);
  } else {
    addMessage(result.answer, "bot", "No close FAQ match");
  }
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const question = questionInput.value;
  if (!question.trim()) return;
  handleQuestion(question);
  questionInput.value = "";
  questionInput.focus();
});

document.querySelectorAll("[data-question]").forEach(button => {
  button.addEventListener("click", () => handleQuestion(button.dataset.question));
});

document.getElementById("resetButton").addEventListener("click", () => {
  chatContent.innerHTML = `
    <div class="date-label">YOUR FAQ ASSISTANT</div>
    <div class="message-row bot-row">
      <div class="message-avatar">A</div>
      <div class="message bot-message">
        <p>Welcome back! 👋</p>
        <p>Ask me a question about internships, resumes, applications or interview preparation.</p>
        <span class="message-time">Ask your question below</span>
      </div>
    </div>`;
  questionInput.value = "";
  questionInput.focus();
});
