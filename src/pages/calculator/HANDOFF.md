# AmStaff puppy color calculator

## Goal
A website in React and TypeScript that predicts American Staffordshire Terrier puppy colors from both parents. It should be as genetically correct as possible, hosted online, and work from DNA results or from the dog's visible color when there is no test.

## Task in this repo
The repo has one page. Add the calculator as a second page. Check the existing router, styling and React/TypeScript setup first, then render `CalculatorPage` on its own route and link to it.

## Current state
- `CalculatorPage.tsx` (UI), `genetics.ts` (rules), `types.ts` (props). The UI uses `@mantine/core` components, no plain HTML tags or separate CSS.
- Built with React 18, Vite and strict TypeScript as a standalone app. These renamed and re-styled files have not been built inside this repo.
- Not tried in a browser. No automated tests. The genetics logic was run on one example.

## Test case: the mother (red and white)
A: Ay/Ay, B: B/B, D: D/d, E: Em/E, K: ky/ky (enter as N/N). S locus not tested.
The report's "aw/aw" line only means the recessive "a" variant was not found.
The father is described as black and white. No DNA results yet.

## Rules and limits
- K: KB > kbr > ky. A test showing K does not separate dominant black from brindle.
- e/e gives only red/yellow pigment. B changes black to brown. D changes black to blue and brown to lilac.
- Agouti uses the older Ay/at/a naming. Newer tests split it further.
- The piebald (MITF) test does not explain all white markings, so white is a rough guide.
- Allele frequencies for untested genes are ASSUMED, not measured AmStaff data.

## Sources
- https://vgl.ucdavis.edu/resources/dog-coat-color
- https://vgl.ucdavis.edu/test/dominant-black
- https://vgl.ucdavis.edu/test/piebald-dog
The user's two PDFs (Burford; Nuberg 2014) are partly outdated.

## Next steps
1. Add the page to this repo, then try it in a browser and fix problems.
2. Add tests, using real litters where both parents are known.
3. Check the E, B, D and S rules against the lab's individual test pages.
