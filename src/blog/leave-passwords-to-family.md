---
title: "How to leave passwords to your family, without your phone"
description: "What Apple's Legacy Contact, Google's Inactive Account Manager, Bitwarden and 1Password pass on to your family, what they leave out and a five-step plan."
date: 2026-12-22
faq:
  - q: "Does Apple's Legacy Contact get my passwords?"
    a: "No. Apple's support page says a Legacy Contact can't access data stored in iCloud Keychain, which includes passwords and passkeys. They need the access key and your death certificate to request the rest."
  - q: "Can my family use my net banking login after I die?"
    a: "They shouldn't transact with it. A login tells your family the account exists and where to look. The money is claimed through the bank's nominee or legal-heir process."
  - q: "Where should I keep a password recovery key?"
    a: "Written down, with your Will or your executor's papers. Not in the same phone it unlocks."
  - q: "Do I need to move my passwords out of my password manager?"
    a: "No. Write down where each important login lives and how your family gets to it. In Collator you can mark a login as kept in Apple Passwords, Google Password Manager, 1Password or Bitwarden without copying the secret."
---

Most password tools don't pass your passwords on by default. Apple's Legacy Contact leaves out iCloud Keychain, Google hands over only the data you pick, and Bitwarden and 1Password each need something set up in advance. So for each important login, decide where it lives and how your family gets to it, and write that down next to the account it opens.

## What Apple, Google, Bitwarden and 1Password hand over

### Apple: Legacy Contact
You can name people who can request your iCloud data after your death. They need two things: the access key you give them, and your death certificate. But Apple's own page says they can't see "data stored in your iCloud Keychain (payment information, passwords, and passkeys)". Your photos and notes can reach your family. Your passwords won't. ([Apple Support](https://support.apple.com/en-us/102631))

### Google: Inactive Account Manager
You tell Google how long to wait, and after that period of inactivity it can share your data with up to 10 people. You choose all of it or specific kinds. Google says "some information can't be shared", and if you set nothing up, it may delete an account that's been inactive for two years. ([Google Account Help](https://support.google.com/accounts/answer/3036546))

### Bitwarden: Emergency Access
A trusted contact can request access. If you don't refuse within the wait time you set (at least a day), they get in, either to view your vault, passwords included, or to take it over. It's a premium feature, including Families plans. ([Bitwarden Help](https://bitwarden.com/help/emergency-access/))

### 1Password: Emergency Kit
It's a PDF with your sign-in address, email and Secret Key, plus a space to write your account password. Print it, fill it in and keep it where your family will look. Without it, they can't sign in. ([1Password Support](https://support.1password.com/emergency-kit/))

## What Indian families need on top
A password manager answers "what's the password?". The family's first question is usually "which accounts are there?".

- **Which bank, which branch.** The net banking login is useful mostly because it tells your family the account exists.
- **The PINs that aren't online.** The locker, the home safe, the phone and the Wi-Fi.
- **Where each login lives.** Apple Passwords on your iPhone, Chrome on the laptop, the CA's office for the income tax login.
- **The legal route.** Money and property pass through nominees, legal heirs and the Will, not through logging in. A login only tells your family where to look. The money comes through the bank's claim process.

## A five-step plan
1. **List the accounts that matter:** banks, demat, mutual funds, insurance, email, the phone itself. Ten to twenty is usual.
2. **Next to each one, write where its login lives.** For example, "Apple Passwords on my iPhone", "1Password" or "with the CA".
3. **Set up your provider's handover.** Add a Legacy Contact on Apple, a plan in Google's Inactive Account Manager, Emergency Access in Bitwarden or print the 1Password Emergency Kit.
4. **Keep each recovery key with your Will.** Collator's recovery key, Apple's access key and the 1Password Emergency Kit. On paper, not in the phone it unlocks.
5. **Tell one person where the list is.** That's all they need to know today.

## Where Collator fits
In [Collator](/passwords/), each password sits on the record it opens, such as the net banking login on the bank account or the PIN on the locker.

<img src="/assets/screens/passwords_detail_hidden.webp" alt="An EPFO login in Collator with the password hidden and where two-step codes come from" width="603" height="1311" loading="lazy" class="w-full max-w-[260px] h-auto rounded-[28px] border border-hair my-8">
 Every open asks for Face ID, a fingerprint or your screen lock, and the values clear from the screen and the clipboard after 30 seconds. If a login already lives in Apple Passwords or 1Password, mark it as kept there, with a hint, and Collator records where to look without holding the secret. To hand it over without your phone, export the vault as one file and keep it with your recovery key and your Will. Your executor restores the file in Collator and enters the key to open the passwords. Without the key, the passwords can't be opened and only their labels remain.

Everything stays on your phone, with no account and no Collator server.
