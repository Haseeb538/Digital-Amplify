# Digital Amplify development instructions

Apply these instructions to all work in this theme. Read PROJECT_CONTEXT.md first to restore project context.

## Token and context optimization

- Use the minimum tokens and context needed for the task. Reuse known architecture and read only relevant files or code sections.
- Avoid repeated repository scans, unnecessary reasoning, lengthy explanations, and repetitive planning.
- Edit source files directly. Do not print complete source files in chat.

## Efficient development

- Make targeted changes. Reuse existing functions, components, libraries, animations, and assets.
- Preserve unrelated sections and working functionality. Add dependencies only when necessary.
- Skip WordPress core, node_modules, vendor directories, backups, ZIP files, logs, and unrelated assets unless the task requires them.

## Project memory

- Maintain a concise PROJECT_CONTEXT.md covering project structure, important paths, technologies, completed work, and pending tasks.
- After significant changes, update only the relevant entries. Use the file to restore context rather than scanning the project again.

## Tools and testing

- Combine related operations where practical. Avoid redundant calls and rereading unchanged files.
- Test the changed functionality. Avoid unnecessary screenshots, full-page renders, and repeat browser inspections.
- Use comprehensive testing when the task scope or risk warrants it.

## Task execution

- Start directly when requirements are clear. Keep planning for routine tasks brief.
- Ask only when essential information is missing. Stay within the requested scope.
- Stop once the requested functionality is implemented and appropriately validated.

## Quality

- Preserve premium UI/UX, realistic 3D models and environments, smooth cinematic motion, WordPress compatibility, responsive design, performance, security, code reliability, and existing functionality.

## Completion format

- Report only changes completed, files modified, testing results, and any remaining issues.
- Keep summaries concise. Include detailed technical explanations only when requested.

## Usage conservation

- Use the simplest reliable approach for routine tasks. Reserve extensive investigation for genuinely difficult problems.

## Knowledge graph and handover

- Maintain WEBSITE_KNOWLEDGE_GRAPH.md and PROJECT_HANDOVER.md throughout the project. Update both in the same work session whenever routes, architecture, integrations, content models, deployment steps, verified behavior, or open issues change. Record what changed, what was verified, and what remains open.

## Backup permission

- Ask the user for explicit permission before creating any backup, including automatic or precautionary backups. Create a backup only after the user approves it.
