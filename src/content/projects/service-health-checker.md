---
title: "Service Health Checker"
summary: "A small Go service that runs HTTP and TCP checks on a schedule from a YAML config and exposes the results over an API."
year: 2025
order: 3
status: Lab
stack: ["Go", "Kubernetes", "YAML", "REST API"]
---

A Go service for checking the health of endpoints.

## How it works

- Checks are defined in `config.yaml`: name, type (`http` or `tcp`), target, interval, timeout and expected status.
- A checker runs each check on its own interval.
- An API server on a configurable port reports the latest results.
- The process shuts down cleanly on SIGINT and SIGTERM.