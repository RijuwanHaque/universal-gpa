# Universal GPA

Calculate SGPA without a student profile. Use numeric grade points on a 4, 5 or 10 point scale.

[Open the live app](https://universal-gpa-rijuwan.vivekanand-w-6506.chatgpt.site)

## Run locally

Open index.html in a modern browser. Keep the JavaScript and CSS files in the same directory. For consistent storage, serve the folder with `python -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/. No package installation or account is required.

## Try it

Choose Load example. Four credits at 9 and two at 6 produce 48 / 6 = 8.00. Add 6 prior credits with CGPA 9 to get 8.50. Print the result or save it as PDF.

![Example screen](preview.png)

## Limits and privacy

Use grade points from your own institution. All entered credits, including zero-point grades, count. Omit courses excluded by your institution. This estimate does not handle grade replacement. Reloading clears the inputs.

## Development

Run `node test.js` with Node.js 20 or newer. The checks use built-in assertions. Keep calculations and transformations in core.js and DOM handling in app.js. For a bug report include a minimal fictional example, the browser version, the expected result and what appeared. Please leave private data out of issues.

## Target planning

Open Plan my next semester. Enter your desired cumulative GPA and the credits you expect to take. With 6 credits at 8.00, another 6 credits at 9.00 bring the total to 8.50. The minimum rounds up to hundredths. The app flags impossible targets.

## Letter grades

Open Use letter grades. Enter the mapping from your own grading policy, such as `A+=10,A=8.5,B=6,F=0`. Grade accepts numeric points and case-insensitive letters together. Unknown labels and duplicate mappings produce an error.

## Scenario checks

Run `node verify.js` for 1,000 deterministic cases. The included workflow runs both test files.

## Several previous terms

Expand Combine multiple previous semesters and enter credits and SGPA for each term using the same grade scale. Apply the grades again after editing. With 4 credits at 8 and 2 at 5, the prior GPA is 7.00. Add the sample semester to get 7.50 overall. Official repeat and exemption policies may change your institution’s result.
