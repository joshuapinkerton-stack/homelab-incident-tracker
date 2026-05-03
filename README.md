# Homelab Incident Tracker

Homelab Incident Tracker is a responsive incident management dashboard built for junior IT support, cloud, networking, and homelab troubleshooting workflows. It provides a practical way to log service issues, track severity and status, document resolution work, and capture postmortem notes.

This project is designed as a portfolio piece that demonstrates both frontend implementation skills and an understanding of real operational support habits: clear incident intake, searchable records, structured resolution notes, and root-cause thinking.

## Key Features

- Dashboard metrics for open, resolved, and high-severity incidents.
- Search across incident titles, summaries, tags, root causes, and resolution details.
- Filters for severity, status, category, and affected system.
- Form validation for required incident fields.
- Editable incident status, resolution notes, and postmortem details.
- Responsive layout with mobile-friendly incident cards.
- Dark and light mode support.
- Realistic seeded incidents for DNS, Linux VMs, Docker, reverse proxies, game servers, and home services.

## Skills Demonstrated

- Semantic HTML structure and accessible form labeling.
- Responsive CSS layouts for desktop, tablet, and mobile screens.
- JavaScript state management without a backend.
- Dynamic filtering, searching, rendering, and dashboard metric updates.
- Practical IT documentation patterns for incidents and postmortems.
- Clean, beginner-readable code organization.

## Who This Is For

This app is intended for:

- Recruiters reviewing a hands-on technical portfolio.
- Junior IT support candidates practicing incident documentation.
- Homelab users who want a lightweight model for tracking service issues.
- Early-career cloud or networking learners building operational habits.

## How To Run

No backend, package install, or build step is required.

1. Download or clone the project.
2. Open `index.html` in a modern web browser.
3. Create, search, filter, and update incidents directly in the page.

The app uses in-memory mock data, so changes reset when the browser is refreshed.

## Sample Incident Scenarios

The seeded data includes realistic examples such as:

- Pi-hole DNS outage.
- Bind9 zone file mistake.
- Ubuntu VM boot or networking failure.
- Proxmox snapshot storage issue.
- Docker container restart loop.
- Docker Compose network conflict.
- Caddy certificate renewal failure.
- Nginx and Traefik reverse proxy routing problems.
- Minecraft server performance incident.

## Future Improvements

- Persist incidents with localStorage or a lightweight backend.
- Add owner, priority, and escalation fields.
- Add an incident timeline for troubleshooting steps.
- Export incidents and postmortems as CSV or Markdown.
- Add trend charts by category, severity, or affected system.
- Add automated tests for filtering and incident state updates.

## Project Note

Built as a portfolio project with Codex.
