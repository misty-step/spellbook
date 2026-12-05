---
proof: property
---
# No secret is ever committed

No file committed to the repository holds a secret, a token, a private key, a personal email address, a private hostname, the name of a password vault or a path inside someone's home folder. Secrets reach the product only through its host's secret store at run time. A repository that keeps this promise can be made public at any moment without a rewrite of its history.
