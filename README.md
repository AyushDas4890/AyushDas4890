<a href="https://ayushdas4890.github.io/AyushDas4890/"><picture><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/header-dark-still.webp"><source media="(prefers-reduced-motion: reduce)" srcset="assets/header-light-still.webp"><source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.webp"><img src="assets/header-light.webp" alt="Ayush Das, in large 3D letters standing on a floor of moving blocks. Opens the live 3D scene." width="100%"></picture></a>
<a href="https://portfolio-website-zeta-topaz-84.vercel.app/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/key-portfolio-dark.webp"><img src="assets/key-portfolio-light.webp" alt="Portfolio" width="25%" align="top"></picture></a><a href="https://portfolio-website-zeta-topaz-84.vercel.app/Ayush_Das_CV.pdf"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/key-resume-dark.webp"><img src="assets/key-resume-light.webp" alt="Résumé" width="25%" align="top"></picture></a><a href="https://www.linkedin.com/in/ayushdas4890"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/key-linkedin-dark.webp"><img src="assets/key-linkedin-light.webp" alt="LinkedIn" width="25%" align="top"></picture></a><a href="mailto:das.ayush4890@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/key-email-dark.webp"><img src="assets/key-email-light.webp" alt="Email" width="25%" align="top"></picture></a>

# I build AI agents, ML models and the apps around them.

I'm a Computer Science student in Jalandhar, India. I like taking a model or an agent all the way to something you can open and use, and being honest about how well it works.

**[Play with this page in 3D](https://ayushdas4890.github.io/AyushDas4890/)**: tap the letters, push the floor around and turn each project in your hands.

## Selected work

<a href="https://relayhq.pages.dev"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/relay-still.webp"><img src="assets/relay.webp" alt="Relay: a team channel and task list on a floating screen, with a small robot sitting on top" width="100%"></picture></a>

### Relay

Team chat, docs, tasks and a calendar in one place, with a bot that runs reminders and recaps.

[**Open Relay**](https://relayhq.pages.dev) &nbsp;·&nbsp; [Code](https://github.com/AyushDas4890/R-E-L-A-Y)

<details>
<summary><b>How it works</b></summary>
<br>

- Messages travel over WebSockets to a Node server, which checks every event against channel access and roles.
- Huddles connect people directly over WebRTC for voice, video and screen sharing, so media never passes through the server.
- Summaries and recaps use local rules, not a language model.
- Built with React, Node, WebRTC and Supabase.

</details>

<a href="https://github.com/AyushDas4890/Dynamic_Island_for_Windows"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/dynamic-island-still.webp"><img src="assets/dynamic-island.webp" alt="Dynamic Island for Windows: a music player pill and a wider panel following a coding session" width="100%"></picture></a>

### Dynamic Island for Windows

A small pill at the top of your screen that opens for music, timers, notifications and Claude Code sessions.

[**Download**](https://github.com/AyushDas4890/Dynamic_Island_for_Windows/releases/latest) &nbsp;·&nbsp; [Code](https://github.com/AyushDas4890/Dynamic_Island_for_Windows)

<details>
<summary><b>How it works</b></summary>
<br>

- Movement uses springs instead of fixed animations, so it can change direction at any moment.
- It follows Claude Code live, and you can allow or deny its requests from the island.
- An optional voice assistant listens for its wake word and turns speech to text on your own PC.
- Built with C#, .NET 8 and WPF, and downloads as a single file.

</details>

<a href="https://github.com/AyushDas4890/PocketForge"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/pocketforge-still.webp"><img src="assets/pocketforge.webp" alt="PocketForge: a finished illustrated book standing beside three of its pages" width="100%"></picture></a>

### PocketForge

Coding agents that research, write and illustrate a finished ebook, with a saved source behind every statistic.

[**See an example and the code**](https://github.com/AyushDas4890/PocketForge)

<details>
<summary><b>How it works</b></summary>
<br>

- Every chapter must pass three checks: citations, banned phrases and structure.
- A fresh critic reviews each chapter, so the writer never grades its own work.
- It stops for your approval four times: topic, outline, mascot and cover.
- The example book has 45 pages, 49 endnotes and 9 worksheets.

</details>

<a href="https://github.com/AyushDas4890/metrosched"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/metrosched-still.webp"><img src="assets/metrosched.webp" alt="MetroSched: the plan for tonight on a large screen, with metro trains passing below" width="100%"></picture></a>

### MetroSched

Decides which metro trains run tomorrow, which wait and which need repair, with a plain reason for each.

[**Code**](https://github.com/AyushDas4890/metrosched)

<details>
<summary><b>How it works</b></summary>
<br>

- Google OR-Tools picks the plan. If no plan fits every rule, it shows the smallest rule to relax.
- A random forest spots compressor faults from real sensor data. It scores 0.975 ROC AUC and catches 2 of the 4 recorded failures.
- The sensor data comes from one real train, spread across a 25-train fleet. That is an assumption, and the project says so.
- Built with FastAPI, scikit-learn and Next.js for a class project.

</details>

<a href="https://github.com/AyushDas4890/AI-Research-Assistant-Pipeline"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/research-assistant-still.webp"><img src="assets/research-assistant.webp" alt="AI Research Assistant: a ball bounces between plan, search, read, critic and write, going back once from critic to search" width="100%"></picture></a>

### AI Research Assistant

Five agents plan, search, read, critique and write a sourced report. Watch the ball: when the critic finds a gap, the work goes back for another search.

[**Try it**](https://ayushdas4890-ai-research-assistant-pipeline-app-1sjuvf.streamlit.app/) &nbsp;·&nbsp; [Code](https://github.com/AyushDas4890/AI-Research-Assistant-Pipeline)

<details>
<summary><b>How it works</b></summary>
<br>

- LangGraph runs the loop, and the critic can send work back up to twice.
- Past findings are stored in ChromaDB, so related topics start with what it already learned.
- Progress streams to the browser while the agents work.
- Built with LangGraph, OpenAI, ChromaDB and FastAPI.

</details>

## More work

- **[Cancer TF Atlas](https://github.com/AyushDas4890/cancer-tf-dashboard)** tells five cancer types apart from gene activity (98.76% accuracy, 801 patients) and shows which genes matter most. [Explore it in 3D](https://cancer-tf-dashboard.vercel.app)
- **[C4Future](https://github.com/AyushDas4890/Carbon_Footprint_Generator)** estimates a product's carbon footprint and shows how sure it is. It ranks unseen products well (Spearman 0.82), while exact amounts are still rough (R² 0.29). [Try it](https://ad074890-c4future.hf.space)
- **[Legal Conflict Resolver](https://github.com/AyushDas4890/Legal-Conflict-Resolver)** compares two legal documents and highlights the clauses that contradict each other. [Try it](https://website-orpin-chi-25.vercel.app)
- **[OpenCV](https://github.com/opencv/opencv/pull/29299)** merged my documentation fixes across nine tutorial files.

The research assistant and C4Future run on free hosting, so they may take a minute to wake up.

## Tools I use

- **Agents and retrieval:** LangGraph, LangChain, MCP, ChromaDB, FAISS
- **Models:** PyTorch, Hugging Face Transformers, scikit-learn, XGBoost
- **Apps:** Python, FastAPI, TypeScript, React, Next.js, Docker

## Background

- **B.Tech, Computer Science and Engineering**, Lovely Professional University, since August 2023. CGPA 8.08.
- **Web Development Intern**, VanillaKart, September to November 2025.
