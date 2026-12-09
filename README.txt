ASKMATE - FAQ CHATBOT PROJECT

PROJECT TOPIC
Student and Internship Frequently Asked Questions

OVERVIEW
AskMate is a simple FAQ chatbot website. It accepts a user's question, preprocesses the text, compares it with a collection of frequently asked questions, and displays the answer associated with the closest match.

TECHNOLOGIES
- HTML5: chatbot structure
- CSS3: responsive chat interface
- JavaScript: chatbot logic and event handling
- NLP techniques: tokenization and stop-word removal
- TF-IDF: term weighting
- Cosine similarity: question matching

FILES
- index.html: page structure
- style.css: chatbot appearance
- script.js: FAQ data and NLP matching logic
- README.txt: setup and project explanation
- PROJECT_REPORT.txt: report for internship submission

HOW TO RUN
1. Extract the ZIP file.
2. Open the extracted AskMate_FAQ_Chatbot folder.
3. Double-click index.html to open it in Chrome or Edge.
4. Type a question or click one of the suggested questions.
5. The chatbot compares your question with its FAQ database and displays the closest answer.

HOW THE CHATBOT WORKS
1. The user enters a question.
2. Tokenization splits the question into words.
3. Text normalization converts words to lowercase and removes punctuation.
4. Stop-word removal removes common words that add little matching value.
5. TF-IDF assigns weights to the remaining terms.
6. Cosine similarity compares the question vector with each FAQ question vector.
7. The chatbot returns the answer for the best match if the score passes the threshold. Otherwise it displays a fallback response.

IMPORTANT TECHNICAL NOTE
This project implements basic NLP preprocessing and TF-IDF/cosine similarity in JavaScript. It demonstrates the same general text-processing and similarity-matching concepts used in NLP workflows. It does not use the Python NLTK or spaCy libraries. The FAQ database is a small, manually written example dataset and can be expanded.

TEST QUESTIONS
- What is an internship?
- How can I apply for an internship?
- Can I do an internship online?
- What should I include in my resume?
- How do I prepare for an interview?
- Do internships provide certificates?

EXPECTED BEHAVIOUR
The chatbot should return a relevant stored FAQ answer for supported questions. For unrelated questions, it should display a message saying that no suitable answer was found.

LIMITATIONS
- It only answers questions covered by the stored FAQ dataset.
- Similarity matching is based on word overlap and TF-IDF, not deep learning or a generative AI model.
- The quality of answers depends on the FAQ dataset.
- It runs locally in a web browser and does not require an API key.

GOOGLE DRIVE SUBMISSION
1. Open Google Drive.
2. Create a folder named Internship Projects.
3. Upload this ZIP file and the other internship project ZIP.
4. Optionally upload project screenshots and reports.
5. Share the folder using the access settings requested by the internship coordinator.
