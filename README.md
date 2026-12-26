# LineUP · Virtual queue UX

[Try the queue demo](https://anas-al-munyah-demos.anas-aboud.chatgpt.site/lineup/) · [Browser tests](https://github.com/Anas-Aboud/lineup-virtual-queue-ux/actions/workflows/tests.yml)

A visitor wants to compare wait times, join a queue and check their place without standing in line. LineUP explores that interaction through a university human–computer interaction project and a later browser prototype.

## My role on the team

I wrote the problem analysis and contributed one user need, insight and task to the research synthesis. I co-designed the three low-fidelity flows for viewing, joining and leaving queues. I also contributed to the high-fidelity section covering seven interfaces and the written walkthrough.

## Try the prototype

Open the demo or [index.html](index.html) locally. Sort by **Shortest wait**, search for **Pharmacy**, inspect the number of people ahead and join. Open **My queues** to review your position or leave.

![LineUP queue discovery on a desktop with a phone preview](docs/ui-preview.png)

[Mobile layout](docs/mobile-preview.png) · [Active queue](docs/my-queues-light.png) · [Demo profile](docs/profile-screen.png)

The HTML, CSS and JavaScript version simulates one active queue at a time. Joining another requires leaving the first. Positions and wait times are fixed examples. Refreshing clears the session. Notifications, account settings and live queue updates are outside the prototype.

## Original coursework

The early sketches focus on the decision to [view queues](docs/low-fidelity/view-queues.png) or [leave a queue](docs/low-fidelity/leave-queue.png). The later designs show the join confirmation and how a user checks progress before exiting.

| Compare | Review | Join |
| --- | --- | --- |
| ![Available queues](docs/high-fidelity/available-queues.png) | ![Queue details](docs/high-fidelity/queue-details.png) | ![Join confirmation](docs/high-fidelity/join-confirmation.png) |

[Active queues](docs/high-fidelity/active-queues.png) · [Position and wait](docs/high-fidelity/queue-progress.png) · [Exit confirmation](docs/high-fidelity/exit-confirmation.png)

Six of the seven original interfaces are shown here. The original profile screen is omitted for privacy. The browser prototype uses a fictional profile.

## Run the browser tests

With Node.js and npm installed, run these commands from the repository folder.

```sh
npm install
npx playwright install chromium
npm test
```

To use an existing Chromium installation, set `CHROMIUM_PATH` to its executable path and skip the browser download.

[The Playwright suite](tests/smoke-test.mjs) checks sorting, search, joining, preserving an existing queue on mobile and leaving. These checks cover interface behavior. Usability and actual waiting times would require a separate study.
