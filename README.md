# Smart Issue Summarizer — Jira Forge Plugin

A Jira Issue Panel plugin built with Atlassian Forge that displays a real-time summary of any Jira issue — including its status, priority, assignee, and comment count — directly inside the issue view.

**Full project demo & screenshots:** [Google Drive Link](#) *(https://drive.google.com/file/d/1irTt3-w543-JJg0nDJJ9R2hfKgA6z_Ay/view?usp=sharing)*


## Why I Built This

When working with Jira, I noticed that key issue details — priority, assignee, status, and comment count — are scattered across different sections of the issue view. Every time I needed a quick overview, I had to scroll through the entire page.

To solve this, I built a custom Issue Panel plugin using Atlassian Forge that consolidates all the important details in one place. The panel appears automatically on every issue and can be refreshed with a single click.

This was also my first time working with Atlassian Forge and Jira — I had no prior experience with the platform, so I learned the Forge architecture, set up the environment from scratch, and built this end-to-end.


## What It Does

When you open any Jira issue, a **"Smart Summary"** panel appears inside the issue view showing:

-  **Issue Key** — e.g. SCRUM-1
-  **Status** — To Do / In Progress / Done
-  **Priority** — High / Medium / Low / None
-  **Assignee** — Who the issue is assigned to
-  **Comment Count** — Total number of comments
-  **Refresh Button** — Reload the panel data without refreshing the page

All data is fetched in real-time from the Jira REST API using Forge's secure backend resolver.


## Tech Stack

## Tech Stack

- **Frontend:** React + `@forge/react` (Atlassian UI Kit)
- **Backend:** Node.js + `@forge/resolver`
- **API:** Jira REST API v3
- **Bridge:** `@forge/bridge` — `invoke()`
- **Platform:** Atlassian Forge

---

## How It Works

The plugin follows a simple Frontend → Backend → Jira API flow:

1. When an issue is opened, Forge automatically loads the Issue Panel
2. The React frontend calls `invoke('getIssueData')` via `@forge/bridge`
3. The Node.js resolver receives the call and reads the issue key from Forge context (`req.context.extension.issue.key`)
4. It then calls the Jira REST API using `api.asUser().requestJira()` to fetch issue details
5. The data is returned to the frontend and rendered using Atlassian UI Kit components


## Project Structure

The project has the following structure:

- **manifest.yml** — Forge app config, defines modules, permissions and runtime
- **package.json** — npm dependencies
- **src/frontend/index.jsx** — React UI that renders inside the Jira Issue Panel
- **src/resolvers/index.js** — Node.js backend that handles Jira API calls

## Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or above
- An [Atlassian account](https://id.atlassian.com/signup) (free)
- A [Jira site](https://www.atlassian.com/software/jira/free) (free plan works)
- An [Atlassian API token](https://id.atlassian.com/manage-profile/security/api-tokens)

### Step 1 — Install Forge CLI

npm install -g @forge/cli

### Step 2 — Login to Forge

forge login

Enter your Atlassian account email and API token when prompted.

### Step 3 — Clone the project and install dependencies

git clone <your-repo-url>
cd smart-panel-v2
npm install

### Step 4 — Deploy the app

forge deploy

### Step 5 — Install on your Jira site

forge install

Select **Jira** and enter your site URL (e.g. `yoursite.atlassian.net`).

### Step 6 — View the plugin

Open any Jira issue → click the icon below the issue title → select **Smart Summary**.


## Development

To test changes locally with live reload:

forge tunnel

After making code changes, redeploy:

forge deploy

If you've added new permissions/scopes, run:

forge install --upgrade

## Key Forge Concepts Used

- **`jira:issuePanel`** — Forge module that renders a panel inside Jira issues
- **`resolver.define()`** — Registers backend functions callable from the frontend
- **`invoke()`** — Frontend method to call backend resolver functions
- **`api.asUser().requestJira()`** — Makes authenticated Jira REST API calls
- **`req.context.extension.issue.key`** — Gets the current issue key from Forge context
- **Scopes** — `read:jira-work` and `read:jira-user` declared in `manifest.yml`


## Permissions

Declared in `manifest.yml`:

permissions:
  scopes:
    - read:jira-work
    - read:jira-user

## Notes

- `forge deploy` — use this whenever you make code changes
- `forge install` — only needed the first time or on a new site
- `forge install --upgrade` — needed when new scopes are added
- The panel shows a Refresh button since Forge panels don't auto-update on field changes

## Resources

- [Atlassian Forge Documentation](https://developer.atlassian.com/platform/forge/)
- [Forge UI Kit Components](https://developer.atlassian.com/platform/forge/ui-kit/)
- [Jira REST API v3](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)
- [Set up Forge](https://developer.atlassian.com/platform/forge/set-up-forge/)