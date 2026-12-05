---
proof: canary
---
# Every deployed service reports its own health

Every deployed service answers `GET /healthz` with JSON naming its `status`, its `service`, its `environment` and its `release`, and with nothing secret. The release it names is the commit it is running. Its logs and traces are switched on where it runs, so a failure in production is seen without first redeploying it.
