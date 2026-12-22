---
title: "Server-held vs on-device: two ways to build a family estate vault"
description: "Server-held and on-device family vaults protect against different failures. Here's how to pick."
date: 2026-12-06
updated: 2026-12-22
---

Indian families now have apps that list "everything we own and where the papers are". There are two ways to build one, and they protect against different failures.

## Model A: the server holds the vault
*Soult Digital, and many US legacy apps.*

- The data lives in the cloud, encrypted, with the keys in a managed service (KMS).
- **Release after death** is a workflow: an executor files a claim, staff verify the death certificate and access opens.
- **Strengths:**
  - Heirs don't need the device.
  - Nothing is lost if the phone is.
- **Costs:**
  - In most designs, someone other than you can decrypt the data, or else recovery and the release workflow couldn't work.
  - It becomes a breach target holding PAN, Aadhaar and account numbers for thousands of families.
  - It needs a recurring fee to keep the servers running.
  - The company has to outlive you.

## Model B: the device holds the vault
*Collator.*

- The data lives in a database on the phone, behind App lock and the phone's own Face ID or fingerprint.
- **Release** is physical: the phone, or an exported file you choose to give.
- **Strengths:**
  - There's no Collator server to breach and no staff to trust. Backups go only where you send them: your own iCloud, Google backup or a file.
  - Your family doesn't need the company's approval to get in.
  - It can be sold as a one-time purchase.
- **Costs:**
  - You have to plan the handover yourself.
  - A lost phone with no backup or export means the data is lost.
  - A new phone without your recovery key can't open your passwords.

## Which failure do you fear more?
- If it's "my family can't get in", Model A is built for that.
- If it's "my family's whole financial map leaks, or sits with a company", Model B is.

For a family's whole financial map, I think the second fear matters more. Collator now keeps passwords too, which makes it matter even more. That's why it has no Collator server, and why passwords open only with your phone's lock or your recovery key.

**Updated 22 December 2026:** Collator 3.1 adds passwords, kept on the record they open, plus papers from 18 countries beyond India. See [what's new in 3.1](/blog/collator-3-1/).

Side by side: [Collator vs Soult](/compare/soult/).
