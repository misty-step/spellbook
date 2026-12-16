# One proof card per pull request

When the team reviews in GitHub and publishing is authorized, update one card in **Artifacts**. Keep the conversation free of status reports. If the preview or write access is unavailable, return the card privately.

Give PM and QA a self-contained `proof.html`. Lead with the verdict and user-visible change. Pair each promise with what happened, redacted evidence and steps to reproduce. Put details behind expandable sections. Call out gaps. Keep secrets, remote dependencies and executable input from the PR out of the sandboxed HTML.

Set `repo` to the base repository (`owner/repo`), `pr` to the number and `tested` to the full commit OID recorded during verification. Use the same publisher and name on every [PUT](https://docs.github.com/en/rest/pulls/artifacts#create-or-update-a-pull-request-artifact).

```sh
pull="repos/${repo:?}/pulls/${pr:?}"
head=$(gh api "$pull" --jq .head.sha) &&
  test "$head" = "${tested:?}" &&
  gh api --method PUT "$pull/artifacts/pm-qa-proof" \
    -f type=embedded_html -f commit_oid="$tested" -F body=@proof.html
```

Open the card in **Artifacts**. Check the evidence renders and the pin still matches the PR head. If the head moved, verify again before publishing fresh evidence.
