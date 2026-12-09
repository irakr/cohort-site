---
title: Sign in
description: Create your account, sign in on each device, verify new devices, and look after your account from the Account page.
---

Cohort signs you in without a password first: a passkey, or Google. A
password is there too, folded under **Use another method**. Whatever you
use, every sign-in makes this app, browser or CLI a device of yours, and a
new device reads nothing until it is verified.

- **A passkey** proves who you are and opens your account in one touch
  (Touch ID, Face ID, Windows Hello, a phone or a security key).
- **Google** proves who you are; the device is then verified another way.
- **A password** works on a new device only with an authenticator app's
  code, or on the very first device of your account.
- **The recovery key** is the last way in, when nothing else is left.

## Create your account

1. Open Cohort and choose **Create an account**.
2. Type your email. Cohort suggests a username from it; change it if you
   like.
3. Choose **Create a passkey**, or **Continue with Google**. For a
   password, choose **Use another method**, then **Password**: 12
   characters or more, and not one known from data breaches.
4. Cohort shows **Your recovery key**, once. **Copy** it or **Download** it,
   keep it somewhere safe and apart from your devices, tick **Saved
   somewhere safe**, then **Continue**.

In the desktop app, a passkey is made in your system browser: the app says
**Continue in your browser** and opens it. If the browser did not open,
choose **Open again**.

## Sign in

On the **Sign in** screen:

1. **Continue with a passkey**, or **Continue with Google**.
2. Or **Use another method**: **Password** (your username or email, your
   password, then your authenticator app's code if you set one), or
   **Recovery key**.

A Google account is never joined to an existing Cohort account by its
email alone. If you made your account another way, sign in as usual and add
Google from the Account page.

**Forgot password** under the password, or **Recovery key** under **Use
another method**, sets a new password with your recovery key. This signs
every other device out and removes your passkeys and authenticator apps:
sign in again on each and add them back.

## Verify this device

Your files, labels and settings are kept sealed for your devices alone; not
even Cohort's hub can read them. A new device has to be let into that
first. Until it is, it is signed in but reads nothing, and it stays that
way: nothing lets it in by itself after a while.

After signing in on a new device, Cohort shows **Verify this device**:

- **Verify with a passkey**: one touch.
- **Approve on another device**: open Cohort on a device that is already
  in. It gets a notice, "Wants in", and the new device waits on the
  Account page under **Devices**, with **Let in** and **Deny**. Let it in
  only if it is the device in front of you.
- Under **Use another method**: **Password and authenticator code**, or
  **Recovery key**.

**Cancel and sign out** leaves without verifying.

If you only have a password or Google, with no passkey, no authenticator
app and no other device, the recovery key is the one way to verify a new
device. Add a passkey to avoid that.

## The Account page

Open it from your name at the foot of the sidebar. **Sign out** on its bar
signs this device out.

### Devices

Every device of yours, with how it was let in and when, and its sign-ins.
**This device** marks the one you are on. A device waiting to be verified
has **Let in** and **Deny**. **Remove** takes another device out: its
sign-ins end at once and your account's key is made anew, so it can read
nothing it kept. What you shared from it stays shared, and reads as not
available until something serves it again.

### History

Every sign-in and what followed, by day: devices signed in, signed out,
removed or denied, passwords changed, passkeys and Google added or removed,
recovery keys saved, tokens made and revoked. Nothing is ever deleted from
it. Your other devices also get a notice for each new sign-in.

### Security

- **Password**: **Set** one, or **Change** it with the current one.
- **Google**: **Add** or **Remove**.
- **Recovery key**: **Save**, or **New** to replace it. The new key is shown
  once; the old one opens nothing after.

### Passkeys and authenticator apps

**Add**, then:

- **Passkey**: Touch ID, Face ID, Windows Hello or a security key.
- **Authenticator app**: 1. open your authenticator app and scan the QR
  code (or **Can't scan? Enter this setup key**); 2. enter the 6-digit code
  it shows.

**Remove** takes one away while you have more than one. A passkey marked
with a green open lock opens your account in one touch.

### API tokens

For your own scripts and tools. **New token**: a name, **Access** (**Read**
or **Read and write**) and how long it **Lasts** (7, 30 or 90 days, or a
year). The token is shown once. A token reaches what one of your agents
could and no more: it never reads your sealed data, never acts on your
machines and never changes your devices or tokens. **Revoke** ends one.

### Confirm it is you

Acts that matter ask once more that it is you, with a passkey or your
authenticator app's code: letting a device in, removing one, changing the
password, a new recovery key, adding an authenticator app, removing Google,
making a token, and some acts on your machines from another device.

## Sign out and remove

- **Sign out** on the Account page signs out the device you are on.
- A machine's menu on its title, in the sidebar's Sources, has **Sign out**
  (**Sign out here** on the machine you are on).
- **Remove** under **Devices** takes any other device out.

A device signed out or removed is out of your account: its sign-ins end
and it reads nothing more. Signing in there again lets it in afresh, with
what it held.

## One person per computer

On one computer, one person is signed in to Cohort at a time. While
someone else is signed in there, signing in or creating an account is
refused until they sign out. The desktop app and the `cohort` command on
the same computer share one sign-in.

People can take turns. Each person who signed in there has a machine of
their own, and nothing of one is shown to the other. Cohort marks such a
machine with an amber badge, **Multiple accounts on this computer**, beside
its name and on its Overview, and lists it under Security on your Overview.
It blocks nothing. On the computer itself, **Remove other accounts** takes
every other person's machine off it and deletes what they kept there.

## The cohort command

`cohort login` prints a link: open it on any device where you are signed
in and approve. See [the CLI](/docs/cli/).
