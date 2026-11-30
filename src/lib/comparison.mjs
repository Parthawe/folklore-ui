export const comparisonPairs=[
 {a:'skeleton',b:'spinner',label:'Skeleton / Spinner',note:'A skeleton previews a known layout. A spinner signals waiting. Try success and failure in both.'},
 {a:'dialog',b:'popover',label:'Modal / Popover',note:'A modal dialog pauses the page task. A popover holds supporting content nearby. Open both, then try their controls and Escape.'},
 {a:'drawer',b:'sheet',label:'Drawer / Bottom sheet',note:'Both attach a task to an edge. Compare the space available, scrolling, and how someone can leave the task.'}
];
export function comparisonNote(a,b){return comparisonPairs.find(pair=>[pair.a,pair.b].includes(a)&&[pair.a,pair.b].includes(b)&&a!==b)?.note||'Try each working example, then compare its behavior, platform vocabulary, and common mistakes below.';}
export function comparisonBrief(a,b){
 return `Use $folklore to help me choose between ${a.name} and ${b.name} for this project. Establish the person’s task before choosing. Explain the relevant behavior and tradeoffs, then implement the smallest suitable example using the project’s existing components and tokens. Preserve platform conventions. Verify keyboard access, focus, dismissal where relevant, and useful loading, empty, and error states. Native macOS examples in Folklore are browser simulations; verify native APIs in the target environment.\n\n${a.name}: ${a.description}\nBehavior: ${a.behavior}\n\n${b.name}: ${b.description}\nBehavior: ${b.behavior}\n\nSources:\n${[...a.sources,...b.sources].map(source=>`- ${source.title}: ${source.url}`).join('\n')}`;
}
