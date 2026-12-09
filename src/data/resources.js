// Data for the Starter Resources & Wiki page (src/pages/resources.html).
//
// Each resource is an object with these fields.
//
// Required (an entry without them is skipped or never shown, and a warning appears
// in the browser console):
//   title       - the name shown on the card
//   url         - the full link. It must start with https://
//   category    - which section of the page it belongs to. Must be one of:
//                 "setup", "git-github", "web", "python", "club-workflow"
//
// Optional (the card is still shown without them):
//   type        - a short label shown as a badge, e.g. "Documentation"
//   description - one or two sentences explaining why it is useful to a beginner
//
// To add a resource, copy an existing entry, change the values, and keep the commas.
// src/scripts/resources.js turns this list into cards on the page.

const starterResources = [
  // ---------- Development Environment Setup ----------
  {
    title: "Download and install Visual Studio Code",
    category: "setup",
    type: "Documentation",
    description: "Official install instructions for VS Code on Windows, macOS, and Linux, plus how to check that it works.",
    url: "https://code.visualstudio.com/docs/getstarted/overview"
  },
  {
    title: "VS Code user interface tour",
    category: "setup",
    type: "Documentation",
    description: "Learn what the sidebar, editor, terminal, and status bar do so you can find your way around quickly.",
    url: "https://code.visualstudio.com/docs/editing/getting-started/userinterface"
  },
  {
    title: "Basic editing in VS Code",
    category: "setup",
    type: "Documentation",
    description: "Keyboard shortcuts, multiple cursors, find and replace, searching across files, and formatting code.",
    url: "https://code.visualstudio.com/docs/editing/codebasics"
  },
  {
    title: "Source control in VS Code",
    category: "setup",
    type: "Documentation",
    description: "How VS Code shows your Git changes and lets you stage and commit them without leaving the editor.",
    url: "https://code.visualstudio.com/docs/sourcecontrol/overview"
  },
  {
    title: "Download Git",
    category: "setup",
    type: "Download",
    description: "The official Git download page. Install it before cloning the club repository.",
    url: "https://git-scm.com/install/"
  },
  {
    title: "First-time Git setup",
    category: "setup",
    type: "Guide",
    description: "Tell Git your name and email once with git config, so your commits are labelled correctly.",
    url: "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup"
  },
  {
    title: "Installing basic software",
    category: "setup",
    type: "Tutorial",
    description: "MDN's beginner guide to the tools a web developer needs: a code editor and a modern browser.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Installing_software"
  },
  {
    title: "What are browser developer tools?",
    category: "setup",
    type: "Tutorial",
    description: "Every browser has built-in tools to inspect HTML and CSS and to see JavaScript errors. This is how to open and use them.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools"
  },
  {
    title: "Download Python",
    category: "setup",
    type: "Download",
    description: "The official Python downloads page. Install it if you want to follow the Python track.",
    url: "https://www.python.org/downloads/"
  },

  // ---------- Git & GitHub Basics ----------
  {
    title: "About repositories",
    category: "git-github",
    type: "Documentation",
    description: "What a repository is, what it can contain, and how GitHub stores and shares it.",
    url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories"
  },
  {
    title: "Cloning a repository",
    category: "git-github",
    type: "Documentation",
    description: "Step-by-step instructions for copying a GitHub repository onto your computer with git clone.",
    url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository"
  },
  {
    title: "Recording changes to the repository",
    category: "git-github",
    type: "Book",
    description: "From the Pro Git book: how git status, git add, and git commit work together to save your changes.",
    url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
  },
  {
    title: "Branches in a nutshell",
    category: "git-github",
    type: "Book",
    description: "A clear explanation of what a branch really is and why creating one is cheap and safe.",
    url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
  },
  {
    title: "Hello World (GitHub)",
    category: "git-github",
    type: "Tutorial",
    description: "GitHub's own beginner walkthrough: create a repository, make a branch, commit a change, and open a pull request.",
    url: "https://docs.github.com/en/get-started/using-github/hello-world"
  },
  {
    title: "Creating a pull request",
    category: "git-github",
    type: "Documentation",
    description: "How to propose your branch's changes to be merged, including choosing the base branch and writing the description.",
    url: "https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request"
  },
  {
    title: "Pro Git book",
    category: "git-github",
    type: "Book",
    description: "The free, official Git book. Its first chapters cover the basics a beginner needs.",
    url: "https://git-scm.com/book/en/v2"
  },
  {
    title: "Git reference documentation",
    category: "git-github",
    type: "Reference",
    description: "Look up any Git command and its options when you need the exact details.",
    url: "https://git-scm.com/docs"
  },
  {
    title: "GitHub Skills",
    category: "git-github",
    type: "Interactive",
    description: "Interactive courses for beginners, such as Introduction to GitHub and Introduction to Git, that you complete inside GitHub.",
    url: "https://learn.github.com/skills"
  },

  // ---------- Web Development Fundamentals ----------
  {
    title: "MDN Learn web development",
    category: "web",
    type: "Tutorial",
    description: "MDN's complete beginner curriculum. A good place to start if you are not sure what to learn first.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  },
  {
    title: "Structuring content with HTML",
    category: "web",
    type: "Tutorial",
    description: "Learn HTML elements, headings, links, lists, and semantic page structure.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"
  },
  {
    title: "CSS styling basics",
    category: "web",
    type: "Tutorial",
    description: "Selectors, the box model, colors, and text styling: the foundations of making a page look good.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics"
  },
  {
    title: "Dynamic scripting with JavaScript",
    category: "web",
    type: "Tutorial",
    description: "The essentials of the core JavaScript language, plus key surrounding topics. This is the JavaScript module of MDN's course.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting"
  },
  {
    title: "The Modern JavaScript Tutorial",
    category: "web",
    type: "Tutorial",
    description: "A free, well-explained JavaScript course with examples and exercises, from the basics to advanced topics.",
    url: "https://javascript.info/"
  },
  {
    title: "web.dev Learn",
    category: "web",
    type: "Tutorial",
    description: "Free courses from Google's web team on HTML, CSS, accessibility, and responsive design.",
    url: "https://web.dev/learn"
  },
  {
    title: "HTML reference (MDN)",
    category: "web",
    type: "Reference",
    description: "Look up what any HTML element or attribute does and how it should be used.",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML"
  },
  {
    title: "CSS reference (MDN)",
    category: "web",
    type: "Reference",
    description: "Look up any CSS property, selector, or value, with examples.",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS"
  },
  {
    title: "JavaScript reference (MDN)",
    category: "web",
    type: "Reference",
    description: "Look up JavaScript syntax, built-in functions, and methods for arrays, strings, and more.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
  },

  // ---------- Python Fundamentals ----------
  {
    title: "The Python Tutorial",
    category: "python",
    type: "Documentation",
    description: "The official tutorial. It walks through the language step by step with short examples you can try yourself.",
    url: "https://docs.python.org/3/tutorial/"
  },
  {
    title: "Python For Beginners",
    category: "python",
    type: "Guide",
    description: "Python.org's starting page: how to install Python, plus links to editors, introductory books, tutorials, and the official documentation.",
    url: "https://www.python.org/about/gettingstarted/"
  },
  {
    title: "Automate the Boring Stuff with Python",
    category: "python",
    type: "Book",
    description: "A free online book that teaches Python through practical projects such as renaming files and working with spreadsheets.",
    url: "https://automatetheboringstuff.com/"
  },
  {
    title: "Python Tutor",
    category: "python",
    type: "Interactive",
    description: "Run small Python programs and watch, step by step, how variables change. Very helpful for understanding code.",
    url: "https://pythontutor.com/"
  },
  {
    title: "Python documentation",
    category: "python",
    type: "Reference",
    description: "The official documentation home page, with the language reference and the standard library reference.",
    url: "https://docs.python.org/3/"
  },
  {
    title: "Python setup and usage",
    category: "python",
    type: "Documentation",
    description: "How to install Python and run scripts from the command line on your operating system.",
    url: "https://docs.python.org/3/using/index.html"
  },

  // ---------- Programming Club Git Workflow (our own documentation) ----------
  {
    title: "Git workflow",
    category: "club-workflow",
    type: "Club docs",
    description: "The full step-by-step workflow and branch naming rules. This is the original document summarized above.",
    url: "https://github.com/YKC-ProgrammingClub/ProgrammingClub-Website/blob/main/documentation/development-docs/git_workflow.md"
  },
  {
    title: "Commit conventions",
    category: "club-workflow",
    type: "Club docs",
    description: "The commit message format and the list of allowed types, with examples.",
    url: "https://github.com/YKC-ProgrammingClub/ProgrammingClub-Website/blob/main/documentation/development-docs/commit_conventions.md"
  },
  {
    title: "Coding standards",
    category: "club-workflow",
    type: "Club docs",
    description: "The rules for HTML, CSS, and JavaScript that every club member follows.",
    url: "https://github.com/YKC-ProgrammingClub/ProgrammingClub-Website/blob/main/documentation/development-docs/coding_standards.md"
  },
  {
    title: "Contributing guide",
    category: "club-workflow",
    type: "Club docs",
    description: "A short overview of how contributing to the club website works.",
    url: "https://github.com/YKC-ProgrammingClub/ProgrammingClub-Website/blob/main/contributing.md"
  }
];
