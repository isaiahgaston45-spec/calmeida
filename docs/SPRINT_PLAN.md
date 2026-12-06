# CALmeida Website: Sprint Plan

This project is both a small-business website and a practical computer science learning project. Work in short, reviewable increments. Each sprint should end with a working result, a Git commit, and a short note about what was learned.

## Product goal

Help a prospective customer understand CALmeida's detailing services and send a reliable inquiry from a phone or computer.

## MVP scope

- Responsive one-page site with clear business information, services, gallery, and contact options.
- Working inquiry form with correctly configured submission handling and a clear confirmation state.
- Accessible navigation and form controls, useful image descriptions, and mobile-friendly calls to action.
- Simple setup and deployment instructions so another person can run and maintain the project.

Scheduling, payment processing, user accounts, and a content-management system are later options. Add them only after the business workflow and MVP needs are clear.

## Sprint 0 — Project setup and baseline

**Goal:** Make the project easy to understand and safe to change.

- Confirm the intended GitHub repository layout. This CALmeida folder has its own local Git repository; keep unrelated parent-folder work out of it.
- Add project documentation and ignore OS/editor artifacts. Keep personal or unrelated files, including the transcript PDF, out of the public site and commits.
- Write down approved business details and content needed for launch.

**Learning targets:** repository structure, Git status, staging selected files, commits, README writing, and separating project assets from private files.

## Sprint 1 — Reliable website MVP

**Goal:** Make the existing customer journey work end to end.

- Repair the booking section and connect the actual form to Formspree.
- Repair the gallery markup and choose browser-supported video formats.
- Move CSS and JavaScript into correctly named files and remove dead or duplicate markup.
- Check responsive layouts, semantic HTML, keyboard access, required fields, and submission confirmation.

**Learning targets:** HTML structure, CSS organization, JavaScript DOM basics, form semantics, accessibility, responsive design, browser debugging, and validating a third-party form integration.

## Sprint 2 — Content and conversion

**Goal:** Give visitors enough accurate information to choose a service and make contact.

- Confirm service wording, prices or quote policy, service area, business hours, phone number, and contact preferences.
- Add accurate image captions and before/after examples where available and approved.
- Improve calls to action and remove placeholder or inconsistent copy.

**Learning targets:** product requirements, content modeling, UX writing, and translating stakeholder feedback into small GitHub issues.

## Sprint 3 — Trust, accessibility, and local discovery

**Goal:** Make the site more useful and credible to customers and search engines.

- Add approved reviews, business identity, social links, and service-area information.
- Improve page metadata and social sharing previews.
- Review contrast, keyboard navigation, focus states, alt text, and page performance.

**Learning targets:** accessibility review, metadata, image optimization, and quality criteria beyond “it renders.”

## Sprint 4 — Publish and learn from use

**Goal:** Publish a stable site and identify the next improvement from real needs.

- Choose a hosting/deployment approach and document how to update the site.
- Verify the live form and links, and check the site on phone and desktop.
- Collect feedback and prioritize the next sprint. Consider scheduling, payments, or analytics only if they solve an observed need.

**Learning targets:** deployment, environment configuration, release checklists, and communicating tradeoffs.

## GitHub workflow

1. Create a GitHub issue for each independently reviewable task. Include the user problem, acceptance criteria, and a learning target.
2. Work on a focused branch such as `fix/booking-form` or `feat/service-pricing`.
3. Check `git status` and inspect the diff. Stage only files belonging to the task.
4. Make a clear commit, open a pull request, and describe the change, how it was checked, and what you learned.
5. Close the issue and add a short sprint reflection: what worked, what was confusing, and what to practice next.

## Current known work

- The booking form now contains the fields and Formspree endpoint in one form, and the hero booking link points to it.
- The gallery has Previous/Next controls for two photos. A photo with a visible plate is left out; blur it before considering it for the public site.
- Booking and slideshow styles are in `style.css`; slideshow and footer-year behavior are in `script.js`.
- The page still needs a local browser check, a Formspree test submission, and confirmation of business details and image permissions.
- This CALmeida folder now has its own local Git repository. Publish it as a dedicated website repository and include only approved website files.
