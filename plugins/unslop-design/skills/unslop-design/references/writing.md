# Writing the copy (humaniser rules)

Copy makes a page feel templated as fast as layout does. Words should sound like a specific person or company talking plainly to the reader. Be concrete. Cut anything that would read the same on someone else's site. Match the voice the research found (person, sentence length, formality).

## Rules

- **Portability test.** If a sentence could move unchanged to another person's site, replace it with a fact, a mechanism or a consequence specific to this work. "I build robust, scalable solutions" fails. "When someone applies on the website, the team gets an email and an inbox item within seconds" passes.
- **Preserve the client's real voice.** If they gave you copy, make the minimum edit that removes the patterns below. Don't flatten personality into polish.
- **Lead with what it does for people.** "Say 'remind me to call Sam tomorrow at 5' and it becomes a reminder", not "NLP-based intent extraction".
- **Name things the way a visitor would.** Workspace, CRM, member app, not internal codenames.
- **Status in plain words.** Live. In staging, waiting for the client's sign-off. Working, in testing. Built, not yet launched.
- **Active voice, plain verbs, sentence case.** Buttons say what happens ("Previous", "Next", "Close").
- **No em dashes in short copy.** Use commas, full stops or parentheses.
- **No binary contrasts** ("not X but Y", "it's not just X"). State Y.
- **No colon reveals, rhetorical questions, mic-drop endings or summary recaps.**
- **No puffery.** No "testament", "pivotal", "plays a vital role", "showcasing".
- **Don't invent.** Every number and feature comes from a source you read or something you saw running.

## Banned words

delve, foster, leverage, utilize, facilitate, empower, streamline, robust, seamless, cutting-edge, paradigm shift, game changer, tapestry, realm, beacon, multifaceted, meticulous, intricate, paramount, transformative, elevate, embark, supercharge, harness, ever-evolving, crafted, passionate, journey (as a metaphor), showcase, unlock, world-class, next-level.

Use these sparingly, and only when they carry meaning: just, simply, actually, truly, really, honestly.

## Check before publishing

```bash
grep -n -o -i -E '—|delve|leverage|seamless|robust|cutting-edge|elevate|empower|streamline|harness|meticulous|not just|isn.t just|showcas|testament|crafted|passionate|unlock' index.html
```

`scripts/slop-scan.sh` runs this and the visual checks together.

Every hit must be either a class name, a proper noun, or real data. Rewrite the rest.

## More patterns to cut

- Throat-clearing openers ("Here's the thing", "Let's dive in").
- Faux-insight setups ("What most people get wrong").
- Trailing "-ing" analysis ("..., highlighting our commitment to quality").
- Synonym cycling: if the right word is "workspace", keep saying "workspace".
- Negative lists ("Not a X. Not a Y. A Z.") and dramatic fragments ("Fast. Simple. Yours.").
- Weasel attribution ("experts agree", "studies show") without a named source.
- Errors that apologise or are vague. Say what happened and how to fix it.

## Shapes that work

- Hero: one sentence saying who it's for and what it does, in the subject's own terms.
- Section intro: one or two sentences that tell the reader how to use the section ("Select a box to see what each part does").
- Feature bullet: one action and its result, one sentence.
- Buttons: the exact action ("Book a call", "Download the report"), and the same name through the flow.
- Facts lists: three short rows at most.
