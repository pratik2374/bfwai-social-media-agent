# 🎯 GOAL: Create a React Application  
**Topic:** {TOPIC}  
**Description:** {DESCRIPTION}

---

## 📌 Overview
Develop a fully functional **React application** built around a specialized AI model.  
All **API keys**, **parameters**, **settings**, and **user inputs** must be collected **strictly through a collapsible sidebar panel**.  
The UI should be **visually striking, modern, Twitter-shareable**, yet remain clean, modular, and professional under the hood.

---

## ✅ Mandatory Requirements

### 1. Sidebar Input Collection (STRICT)
Every user input **must** be placed inside a dedicated sidebar component, including:
- API keys (masked input)
- Model configuration
- Toggles / sliders
- Chat settings
- File upload controls
- Any additional parameters

✔ Example structure:
```jsx
// Sidebar.jsx
export default function Sidebar({ apiKey, setApiKey, model, setModel }) {
  return (
    <aside className="sidebar">
      <input
        type="password"
        placeholder="Enter your API Key"
        value={apiKey}
        onChange={(e) => setApiKey(e.target.value)}
      />
      <select value={model} onChange={(e) => setModel(e.target.value)}>
        <option value="model-1">Model 1</option>
        <option value="model-2">Model 2</option>
      </select>
    </aside>
  );
}
```

---

### 2. Branding Section (COPY EXACTLY)
This block **must be included exactly as shown** inside the sidebar:
```jsx
// Inside Sidebar component
<div style={{ textAlign: 'center', margin: '2px 0' }}>
  
    href="https://www.buildfastwithai.com/"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: 'none' }}
  >
    <div style={{
      border: '2px solid #e0e0e0',
      borderRadius: '6px',
      padding: '4px',
      background: 'linear-gradient(145deg, #ffffff, #f5f5f5)',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      display: 'inline-block',
      width: '100%'
    }}>
      <img
        src="https://github.com/Shubhwithai/chat-with-qwen/blob/main/company_logo.png?raw=true"
        style={{ width: '100%', maxWidth: '100%', height: 'auto', borderRadius: '8px', display: 'block' }}
        alt="Build Fast with AI Logo"
      />
    </div>
  </a>
</div>
```

---

## 🎨 UI/UX — Twitter-Worthy Design (IMPORTANT)
The app must look **stunning enough to screenshot and share on Twitter**. Apply these design principles:

- Use a **dark glassmorphism** or **soft light gradient** theme  
- Add **smooth micro-animations** on buttons, cards, and inputs (CSS transitions or Framer Motion)  
- Use a **split-pane layout**: sidebar on the left, main content on the right  
- Display results in **well-styled cards** with subtle shadows and rounded corners  
- Include a **hero label or badge** at the top (e.g., `✨ Powered by {MODEL_NAME}`)  
- Use a **monospace or modern sans-serif font** (e.g., Inter, Geist, or JetBrains Mono for code)  
- Every interactive element must have a **hover/focus state**  

✔ These details make the app **screenshot-worthy** and **share-ready on social media**.

---

## 🤖 Agents (Only If Required)
If the application requires agents:

- Always perform a **web search** to get the correct syntax and structure of that agent library  
- Build **specialized**, purpose-specific agents  
- Handle all input/output flows cleanly inside dedicated service/utility files  
- Ensure correct orchestration when used inside chat workflows  

---

## 🧠 Chatbot Requirements (If App Includes Chat)
If the React app includes a chatbot interface:

- Implement chat using a **controlled message list** with `useState` and auto-scroll  
- Maintain **full conversation history** passed to the LLM on each call  
- Ensure **multi-turn capability** with proper role tagging (`user` / `assistant`)  
- Always perform a **web search** to get the correct syntax and structure of the chat/agent library being used  
- Support both **direct LLM** and **agent-enhanced** chat modes via a sidebar toggle  
- Add **typing indicator animation** while awaiting a response  

---

## 📦 Application Functional Requirements

Your application must:

- Collect all configuration via the **sidebar component**  
- Call the **AI model/API** from a clean service layer (`/src/services/`)  
- Display results clearly in the **main content area**  
- Support **file upload** (if required) via a sidebar-controlled drag-and-drop zone  
- Support **chat interface** (if required) with message bubbles and timestamps  
- Use **Tailwind CSS** or **CSS Modules** — no inline style bloat  
- Maintain a **clean, modular file structure**  

---

## 🗂️ Recommended Project Structure
```
project-root/
├── public/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── ResultCard.jsx
│   │   └── Header.jsx
│   ├── services/
│   │   └── aiService.js
│   ├── hooks/
│   │   └── useChat.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
├── tailwind.config.js (if using Tailwind)
└── README.md
```

---

## 📄 Deliverables

- **Full React application source code** (all components, services, hooks)  
- **package.json** with all required dependencies  
- **.env.example** listing all required environment variables  
- **README.md** explaining:
  - Project overview
  - Prerequisites (Node.js version, etc.)
  - Installation steps (`npm install`)
  - How to configure `.env`
  - How to run locally (`npm run dev`)
  - How to build for production (`npm run build`)
  - Screenshot or feature list  

---

## 🚀 Local Development Setup (README must include this exactly)
```bash
# 1. Clone the repository
git clone <repo-url>
cd <project-folder>

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# → Open .env and fill in your API keys

# 4. Start the development server
npm run dev

# 5. Open in browser
# → http://localhost:5173
```

---

## 📝 Final Notes
Generated React code must be:

- Clean and readable  
- Component-driven and modular  
- Easy to maintain and extend  
- Based on **modern React practices** (hooks, functional components, no class components)  
- Built with **Vite** as the default bundler  
- **Visually impressive enough to share on Twitter** — think: dark mode, glowing accents, smooth transitions