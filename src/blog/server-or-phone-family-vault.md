---
title: "Server-held vs on-device: two ways to build a family estate vault"
description: "Server-held and on-device family vaults protect against different failures. Here's how to pick."
date: 2026-12-06
updated: 2026-12-22
---

Indian families now have apps that list "everything we own and where the papers are". There are two ways to build one, and they protect against different failures.

## Model A: the server holds the vault
*Soult Digital, and most Western "digital legacy" apps.*

- The data lives in the cloud, encrypted, with the keys in a managed service (KMS).
- **Release after death** is a workflow: an executor files a claim, staff verify the death certificate, and access opens.
- **Strengths:**
  - Heirs don't need the device.
  - Nothing is lost if the phone is.
- **Costs:**
  - Someone other than you can decrypt the data, or else recovery and the release workflow couldn't work.
  - It becomes a breach target holding PAN, Aadhaar and account numbers for thousands of families.
  - It needs a recurring fee to keep the servers running.
  - The company has to outlive you.

## Model B: the device holds the vault
*Collator.*

- The data lives in a database on the phone, behind App lock and the phone's own Face ID or fingerprint.
- **Release** is physical: the phone, or an exported file you choose to give.
- **Strengths:**
  - There's no server to breach and no staff to trust.
  - It works whether or not the company is still around.
  - It can be sold as a one-time purchase.
- **Costs:**
  - You have to plan the handover yourself.
  - A lost phone with no backup or export means the data is lost.

## Which failure do you fear more?
- If it's "my family can't get in", Model A is built for that.
- If it's "my family's whole financial map leaks, or sits with a company", Model B is.

For a list that's mostly *where things are* rather than the secrets themselves, I think the second fear matters more. That's why Collator has no server.

Side by side: [Collator vs Soult](/compare/soult/).
