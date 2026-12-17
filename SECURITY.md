# Security

## Reporting a problem

Please report security problems privately through GitHub: open the **Security** tab of this repository and choose **Report a vulnerability** ([direct link](https://github.com/befields/pod-hopper/security/advisories/new)). Please don't open a public issue for a security problem.

You can expect a first reply within a week. Once a fix is ready, it ships in a new build of the game and the report is credited, unless you'd rather stay anonymous.

## What's in scope

The game is a single offline HTML file: it makes no network requests, stores only scores and settings in the browser's local storage, and draws player text only as plain text on its canvas. Problems that break any of that are in scope, as are problems in the build and test tools in this repository.

## How it's checked

Every push and pull request runs CodeQL on `index.html` (the generated `index-open.html` is skipped), a dependency review and a gitleaks secret scan of the full history. An OWASP ZAP baseline scan of the game runs on every push to main and weekly. Dependabot alerts on vulnerable dependencies and opens pull requests to fix them. OpenSSF Scorecard runs weekly.
