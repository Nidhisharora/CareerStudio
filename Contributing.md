# 🤝 Contributing to CareerStudio

First of all, thank you for your interest in contributing to **CareerStudio – AI Resume & Cover Letter Generator!**

We welcome developers, students, and open-source enthusiasts to contribute by fixing bugs, improving existing features, suggesting ideas, and adding new functionality.

Whether you're making your first contribution or you're an experienced developer, every contribution matters!

## 📌 About the Project

CareerStudio is an AI-powered platform built using React.js, FastAPI, and Google Gemini AI.

It helps users:
- Generate professional resume summaries.
- Create personalized cover letters.
- Improve project descriptions.
- Enhance skills for better ATS optimization.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js + Vite | Frontend |
| CSS | Styling |
| Python | Backend |
| FastAPI | REST APIs |
| Google Gemini API | AI-powered generation |
| Pydantic | Data validation |
| Uvicorn | Backend server |

## 🚀 Getting Started

### 1. Fork the Repository

Fork the repository to your GitHub account using the Fork button.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR-USERNAME/CareerStudio.git
```

Navigate to the project directory:

```bash
cd CareerStudio
```

### 3. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux/macOS:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add your Google Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

**Important:** Never commit your API key or `.env` file to GitHub.

### 5. Run the Backend

```bash
uvicorn app:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 6. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

## 🌿 Contribution Guidelines

We appreciate contributions in the following areas:

- **Bug Fixes:** Identify and resolve existing issues.
- **New Features:** Add useful functionality to improve CareerStudio.
- **UI/UX Improvements:** Make the application more responsive and user-friendly.
- **AI Improvements:** Enhance prompts and AI-generated content.
- **Performance:** Optimize frontend and backend performance.
- **Documentation:** Improve project documentation and setup instructions.

### Before Contributing

1. Check existing issues to avoid duplicate work.
2. Discuss major changes before implementing them.
3. Keep your code clean, readable, and maintainable.
4. Test your changes before submitting a Pull Request.
5. Follow the existing project structure and coding conventions.

## 💻 Making Your First Contribution

### 1. Create a New Branch

Always create a separate branch for your contribution.

```bash
git checkout -b feature/your-feature-name
```

For bug fixes:

```bash
git checkout -b fix/issue-description
```

### 2. Make Your Changes

Implement your feature or bug fix.

Avoid modifying unrelated files or introducing unnecessary dependencies.

### 3. Test Your Changes

For frontend changes:

```bash
npm run lint
npm run build
```

For backend changes, verify that the FastAPI server starts successfully and test the affected API endpoints.

### 4. Commit Your Changes

Use clear and meaningful commit messages.

```bash
git add .
git commit -m "feat: add new feature"
```

Examples:

- `feat: improve resume generation`
- `fix: resolve API response error`
- `ui: improve responsive layout`
- `docs: update setup instructions`

### 5. Push Your Changes

```bash
git push origin feature/your-feature-name
```

### 6. Submit a Pull Request

1. Open your fork on GitHub.
2. Click on **Compare & Pull Request**.
3. Select the original CareerStudio repository as the base repository.
4. Provide a clear title and description.
5. Explain what you changed and why.
6. Link any related issue.
7. Submit your Pull Request.

Our maintainers will review your contribution and may request changes before merging.

## 📋 Pull Request Guidelines

Please ensure that:

- Your PR has a descriptive title.
- Your changes are relevant to the project.
- No API keys, passwords, or sensitive information are included.
- Existing functionality is not unintentionally broken.
- Your code follows the existing project structure.
- Screenshots are included for significant UI changes.

## 🐛 Reporting Bugs

If you discover a bug:

1. Check whether the issue has already been reported.
2. Open a new GitHub Issue.
3. Provide a clear description of the problem.
4. Include steps to reproduce it.
5. Attach screenshots or error logs when possible.

## 💡 Suggesting New Features

Have an idea to make CareerStudio better?

We would love to hear it!

Open a GitHub Issue and include:
- Feature description.
- Problem it solves.
- Expected behavior.
- Possible implementation ideas (optional).

## 📜 Code of Conduct

Be respectful, supportive, and professional.

- Respect other contributors and their ideas.
- Provide constructive feedback.
- Avoid inappropriate language or behavior.
- Help maintain a welcoming open-source environment.

## ⭐ Show Your Support

If you find CareerStudio useful, consider giving the repository a star!

Every contribution, suggestion, and improvement helps make this project better.

**Happy Coding! 🚀**

Maintained by [Nidhish Arora](https://github.com/Nidhisharora).

Repository: https://github.com/Nidhisharora/CareerStudio
