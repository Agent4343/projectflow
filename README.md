# ProjectFlow

A modern project management dashboard built with Next.js, TypeScript, and Tailwind CSS. Inspired by tools like monday.com and Linear.

## Features

- 📊 **Dashboard** — Overview of all projects with stats, progress tracking, and recent boards
- 📋 **Kanban Boards** — Manage tasks with drag-friendly Kanban columns (To Do, In Progress, Review, Done)
- 🔀 **Table View** — Switch between Kanban and table views on any board
- ✅ **Task Management** — Create, edit, and track tasks with priority, assignee, and due dates
- ⏱️ **Focus Center** — Pomodoro timer, daily goals, achievements, and productivity analytics
- 🧠 **Mind Maps** — Visualize ideas with an interactive SVG-based mind map canvas
- 🌐 **Static Export** — Runs fully offline with no backend required

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Lucide React](https://lucide.dev/) | Icons |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run (Development)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static output is generated in the `out/` folder. Serve it with any static file server:

```bash
npx serve out -p 3000
```

## Project Structure

```
projectflow/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout with Navigation
│   ├── page.tsx                # Home (redirects to /dashboard)
│   ├── globals.css             # Global styles
│   ├── dashboard/page.tsx      # Dashboard with tabs
│   ├── boards/
│   │   ├── page.tsx            # Boards listing
│   │   └── [boardId]/
│   │       ├── page.tsx        # Server wrapper (generateStaticParams)
│   │       └── BoardDetailClient.tsx  # Kanban/Table client component
│   ├── focus/page.tsx          # Focus Center (Pomodoro timer)
│   └── mindmaps/
│       ├── page.tsx            # Mind maps listing
│       └── [mindmapId]/
│           ├── page.tsx        # Server wrapper
│           └── MindMapDetailClient.tsx  # SVG canvas client component
├── components/
│   └── Navigation.tsx          # Top navigation bar
├── lib/
│   └── mockData.ts             # TypeScript types + mock data
├── next.config.ts              # Next.js config (static export)
├── tailwind.config.ts          # Tailwind CSS config
└── tsconfig.json               # TypeScript config
```

## Mock Data

The app uses static mock data defined in `lib/mockData.ts`:

- **3 Boards**: Website Redesign Project, Mobile App Development, Marketing Campaign Q1
- **6 Tasks** across those boards with statuses, priorities, and assignees
- **5 Team Members**: Alice Johnson, Bob Smith, Carol Davis, David Wilson, Eva Brown
- **2 Mind Maps** linked to boards

## Customization

To swap in real data, replace the exports in `lib/mockData.ts` with API calls or a database client of your choice.

## License

MIT
