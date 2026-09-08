# LineUP Virtual Queue UX Case Study

LineUP is an academic HCI prototype that explores how users could browse, join, monitor, and leave queues without remaining in a physical line.

![LineUP portfolio UI revision](docs/ui-preview.png)

<img src="docs/mobile-preview.png" alt="LineUP mobile layout" width="320">

## Project status

**Original submission: UI/UX prototype.** The reviewed report includes problem analysis, low-fidelity flows, and high-fidelity screens rather than an implemented mobile application.

**Portfolio revision: static interactive frontend.** A responsive HTML, CSS, and JavaScript prototype was added during portfolio preparation. It uses sample queue data and simulated state. It does not provide a backend, real-time updates, notifications, authentication, or persistence.

## My contribution

This was a team project. Based on the report's task table and the contribution details supplied for this portfolio, I:

- Authored the main-problems analysis.
- Contributed one entry to the needs, insights, and tasks analysis.
- Co-created the three low-fidelity task flows for viewing, joining, and leaving a queue.
- Contributed to the high-fidelity section documented in sections 4.1-4.8: seven unique interfaces plus the written program explanation. Section 4.1 contains two images of one interface.

## User flow represented

1. Browse available queues.
2. Review queue details and estimated waiting time.
3. Join a selected queue.
4. View active queues.
5. Monitor position and waiting time.
6. Leave a queue and receive confirmation.

## Portfolio prototype features

- Search and sort sample queues.
- Review queue distance, people ahead, and estimated wait.
- Open an accessible queue-details dialog.
- Simulate joining, monitoring, and leaving a queue.
- Responsive desktop showcase with an iPhone 17-inspired frame based on Apple's published dimensions, plus a full-screen mobile layout.

### Prototype states

| Light active-queue screen | Profile screen |
| --- | --- |
| ![LineUP light active-queue screen](docs/my-queues-light.png) | ![LineUP profile screen](docs/profile-screen.png) |

## Run locally

Start a local server from the repository folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Tests

The repository includes a browser smoke test for searching, viewing queue details, joining a sample queue, viewing **My Queues**, and leaving the queue:

```bash
npm install
npx playwright install chromium
npm test
```

The prepared version was also checked manually at desktop and mobile sizes on September 8, 2026.

## Low-fidelity flows

| View queues | Join a queue | Leave a queue |
| --- | --- | --- |
| ![Low-fidelity queue list](docs/low-fidelity/view-queues.png) | ![Low-fidelity join flow](docs/low-fidelity/join-queue.png) | ![Low-fidelity leave flow](docs/low-fidelity/leave-queue.png) |

## High-fidelity screens

The public screenshots show the non-personal workflow screens. The profile screen from the course report is intentionally excluded because it contains a phone number and email address.

- Available queues
- Queue details
- Join confirmation
- Active queues
- Queue progress
- Exit confirmation

## How to use this repository

Open the interactive portfolio revision, then review `docs/low-fidelity/` and `docs/high-fidelity/` to compare it with the original task flows and visual designs.

## Validation

The original screenshots were extracted from the submitted HCI report and checked for visible personal information. The added portfolio frontend is tested separately as a static prototype; it does not represent usability validation or a production queue system.

## Known limitations

- Search, joining, position, and waiting-time behavior use sample data and local simulated state.
- Notifications, authentication, accessibility settings, real-time updates, and persistence are not implemented.
- The public artifact set omits the personal profile screen.
