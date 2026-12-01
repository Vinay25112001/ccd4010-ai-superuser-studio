function e(e,t){let n=[],r=(e,t)=>{let r=t.trim();r&&n.push(e?e+`
`+r:r)};r(``,e.instructions),r(`Context:`,e.context),r(`Constraints:`,e.constraints),r(`Output format:`,e.format),r(`Example of the output I want:`,e.example);let i=t.trim();return i&&n.push(`Input:
"""
`+i+`
"""`),n.join(`

`)}var t=[{key:`instructions`,label:`Instructions`,help:`The task, starting with a verb. What should be produced?`,required:!0},{key:`context`,label:`Context`,help:`Who it is for and why. What would a new colleague need to know?`,required:!1},{key:`constraints`,label:`Constraints`,help:`Limits and rules: length, tone, what to leave out, what to do when information is missing.`,required:!0},{key:`format`,label:`Output format`,help:`The shape of the answer: bullets, a table, headings, a fixed order.`,required:!0},{key:`example`,label:`Example (optional)`,help:`One short sample of the output you want, so the form is unmistakable.`,required:!1},{key:`inputLabel`,label:`What gets pasted in`,help:`Describe the material you will supply each time, for example: this week’s inspection note.`,required:!1}];export{e as n,t};