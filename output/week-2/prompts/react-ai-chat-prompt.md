# React + AI Real-Time Chat App Prompt

## System Prompt for Cursor / v0

**Topic:** Real-Time AI Chat Application in React
**Description:** A production-ready, beautiful React conversational interface integrating real-time streaming with an AI model.

To the AI Assistant generating this code, strictly follow these requirements:

### Overview
Develop a fully functional React application built around a real-time LLM chat interface. All API keys, parameters, settings, and user inputs must be collected strictly through a collapsible sidebar panel. The UI should be visually striking, modern, Twitter-shareable, yet remain clean, modular, and professional.

### 1. Sidebar Input Collection (STRICT)
Every configuration input must be placed inside a dedicated sidebar component (`Sidebar.jsx`), including:
- API keys (masked input)
- Model configuration toggle
- System prompt settings

**Branding Section (COPY EXACTLY INTO SIDEBAR):**
```jsx
<div style={{ textAlign: 'center', margin: '2px 0' }}>
  <a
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

### 2. UI/UX — Twitter-Worthy Design
The app must look stunning enough to screenshot and share on Twitter. Apply these design principles:
- Use a **dark glassmorphism** theme.
- Add smooth micro-animations on the send button and chat bubbles (Framer Motion recommended).
- Use a split-pane layout: sidebar on the left, main chat content on the right.
- Ensure the chat interface supports real-time typing indicators and markdown rendering for code blocks.
- Include a hero label at the top: `✨ Powered by AI`.

### 3. Chatbot Requirements
- Implement chat using a controlled message list with `useState` and auto-scroll to the latest message.
- Maintain full conversation history passed to the API.
- Use Tailwind CSS for all styling—no inline style bloat.
- Provide a clear `.env.example` file and `README.md` for local setup.

---

## Manual Test Cases

1. **Sidebar State**: Enter a mock API key in the sidebar. Verify the main chat window unlocks and the API key is not visible in plain text.
2. **Real-time Streaming UI**: Send a message. Verify that a typing indicator appears instantly, and as the response is simulated or streamed, the chat auto-scrolls smoothly to the bottom.
3. **Markdown Rendering**: Ask the AI to write a Python script. Verify the code block renders with syntax formatting and a copy button.
4. **Mobile Responsiveness**: Resize the window to mobile width limit. Verify the sidebar collapses into a hamburger menu while the chat window remains fully usable.
