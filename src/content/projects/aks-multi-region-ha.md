---
title: "Multi-Region AKS"
summary: "Azure Front Door and Application Gateway in front of AKS clusters in two regions, with blue-green releases."
year: 2025
order: 1
status: Lab
stack: ["Azure", "AKS", "Front Door", "App Gateway", "Terraform"]
---

A highly available way to run containerized apps on AKS across regions.

## Architecture

- **Azure Front Door** is the global entry point. It handles TLS, routing and WAF.
- **A regional Application Gateway** sits in each region and only accepts traffic that carries the Front Door ID header.
- **One AKS cluster per region**, wired to the gateway with AGIC.
- **Blue-green releases** switch Front Door backend pools, so a release goes live and rolls back without downtime.
- **Terraform** provisions the whole stack.

## What it shows

Regional failure isolation, locked-down ingress paths, and a release strategy that does not depend on in-cluster rollouts.