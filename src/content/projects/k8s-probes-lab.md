---
title: "Kubernetes Probes Lab"
summary: "Hands-on scenarios that show what bad and good liveness, readiness and startup probes do to a rollout."
year: 2025
order: 1
status: Lab
stack: ["Kubernetes", "Argo Rollouts", "Canary", "Shell"]
repo: "https://github.com/kavya-gouda/k8s-probes-lab-repo"
---

A lab repo for health probes and progressive delivery.

## What is inside

- `health-probes`: two scenarios, one with bad probes and one with proper probes, plus a script that runs both.
- `argo-rollouts`: a canary deployment example.
- `troubleshooting`: notes for diagnosing probe failures.