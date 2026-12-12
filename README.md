# Fielding Independent Wicket Share

[Open the interactive comparison](https://omkarb1604.github.io/fiws/)

FIWS measures the percentage of a bowler’s credited wickets that were bowled, LBW or caught behind. A wicketkeeper catch counts under the original definition. Other catches, stumpings and hit wickets contribute only to the denominator. Run-outs are excluded. With zero credited wickets the share is undefined.

## A one-minute interview walkthrough

1. Both fictional bowlers took ten wickets. Rowan took seven by the three qualifying modes, Ellis took three. Their FIWS values are 70% and 30%, a gap of 40 percentage points.
2. Change one of Ellis’s other catches into a caught-behind dismissal. Set other catches to five and caught behind to two. Ellis still has ten wickets, but FIWS rises to 40%. The gap narrows to 30 points.
3. Ask which bowler to pick. The scorecards show how each took wickets. They leave open how often each took a wicket, the runs they conceded and the match situations they faced.

## Run locally

Open `index.html` in a browser. The two sample scorecards are defined in `app.js`. All calculations run locally, with no dependencies or external data.

[Read the original research and IPL case studies](https://omkarbhatavdekar.wixsite.com/omkar-bhatavdekar/post/fielding-independent-bowling)
