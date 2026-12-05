# foundations

The Misty Step foundations are seven promises every product keeps, whatever it is built from. A repository adopts them by naming this folder in its `mirari.yaml` and running `mirari pkg sync`. The promises then sit beside the repository's own, are proved or waived like any other, and can never be edited in place: a vendored file that no longer matches `.mirari/packages.lock` fails the gate.
