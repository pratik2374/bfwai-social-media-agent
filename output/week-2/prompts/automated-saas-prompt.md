# Automated SaaS in 2 Hours - App Generation Prompt

## System Prompt for Cursor / v0

**Topic:** Automated SaaS Dashboard
**Description:** A complete, beautifully designed SaaS boilerplate built from scratch, demonstrating how fast AI can generate a production-ready web application.

To the AI Assistant generating this code, strictly follow these requirements:

### Overview
Develop a fully functional React application that serves as a modern SaaS dashboard. The app should have a sidebar for navigation, a top header for user profile and notifications, and a main content area with data visualizations (mock charts) and a data table.

### 1. Sidebar Input Collection (STRICT)
Create a collapsible sidebar component component that includes the main navigation links (Dashboard, Analytics, Users, Settings). Also, include the exact branding component required below.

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
The app must look stunning enough to screenshot and share on Twitter. 
- Use a **dark premium theme** with vibrant accent colors (e.g., electric blue and purple gradients).
- Add smooth micro-animations on cards and buttons.
- Display mock data in stunning, well-styled Recharts components or custom CSS grid charts.
- Include a hero label: `✨ Automated SaaS Starter`.

### 3. Functional Requirements
- Build the project using Vite and React.
- Use Tailwind CSS for all styling.
- Create modular components: `Sidebar`, `Header`, `StatCard`, `ChartWidget`, `DataTable`.
- Provide a clean `.env.example` and a highly detailed `README.md` explaining how to start the app.

---

## Manual Test Cases

1. **Responsiveness**: Resize the browser window. Verify that the sidebar collapses and the grid layout shifts from 3 columns to 1 column cleanly on mobile.
2. **Branding Link**: Click the "Build Fast with AI" logo in the sidebar. Verify it opens the correct URL in a new tab.
3. **Animations**: Hover over the stat cards and data table rows. Verify subtle, premium hover states are active.
4. **Theme**: Verify the dark theme does not have glaring white patches and maintains high contrast for readability.
