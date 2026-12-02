# LNOC meet desk redesign

## Route inventory

| Address | User task | Controls and state |
|---|---|---|
| / or #home | Choose a demonstration role | Four direct role links, meet overview and confirmed reset |
| #overview | Follow the whole meet | Four totals calculated from the register, all five registrations, entry and reserve lists |
| #athlete | Update Ari Cole's registration | Save discipline, submit, read corrections and decision history |
| #federation | Check federation registrations | Search eligible records, choose a participant, recommend or nominate |
| #review | Decide on a recommended registration | Select a record, verify or return with a correction note |
| #selection | Decide on nominations | Select or place on reserve and inspect history |

The desktop entry pairs a navy institutional introduction with four named role cards. Inside, a collapsible sidebar provides overview, current workspace and role switching. At narrow widths the navigation becomes a modal drawer and the detail panel follows the queue. The visual tokens follow the attached handoff. A typographic LNOC wordmark identifies the demo because the repository contains no approved logo file.

## Reference review

Reviewed the extracted HTML, token file and seven supplied desktop/mobile PNGs. Inspected the deployed LNOC entry and review desk at desktop and mobile sizes. Entered CoreX through its public Admin demo and inspected the role entry, grouped sidebar, metric hierarchy and collapsed mobile navigation. The workflow and content come from the existing LNOC app.

## Data, security and deployment

The original role/action eligibility, five fixtures, athlete disciplines, decision states, browser storage key and reset semantics remain in use. Status totals update from the same records used by the queues. Notes and history are escaped on output. This is an openly switchable fictional-data demo. Production authentication, cross-user isolation and durable server storage are outside its scope.

Vercel continues to serve the contents of demo/ from the repository root configuration. No build step, package installation, external fonts or runtime network requests are needed. Publish this branch to a preview to review it. Merging into main triggers the existing production deployment.
