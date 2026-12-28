---
title: Sign in
description: Create your account, sign in on each device, verify new devices, and manage your account.
---

Cohort lets you sign in with a passkey or with Google. A password is also
possible, under **Use another method**.

Each time you sign in, the app, browser or `cohort` command becomes one of
your devices. A new device cannot read anything until you verify it.

| Way in | What it does |
| --- | --- |
| **Passkey** | Signs you in and verifies the device in one touch: Touch ID, Face ID, Windows Hello, a phone or a security key. |
| **Google** | Signs you in. You then verify the device another way. |
| **Password** | Verifies a new device only together with an authenticator app's code, or on the first device of your account. |
| **Recovery key** | The last way in, when nothing else is left. |

Google is shown only where your hub offers it.

## Create your account

1. Open Cohort and click **Create an account**.
2. Type your email. Cohort suggests a username from it. You can change it.
3. Click **Create a passkey** or **Continue with Google**.

   For a password instead, click **Use another method**, then
   **Password**. It needs 12 characters or more, and must not be a
   password known from data breaches.
4. Cohort shows **Your recovery key**. It is shown only once. Click
   **Copy** or **Download**, and keep it in a safe place away from your
   devices.
5. Tick **Saved somewhere safe**, then click **Continue**.

In the desktop app, the passkey is made in your web browser. The app shows
**Continue in your browser** and opens the browser. If it did not open,
click **Open again**.

## Sign in

On the **Sign in** screen, click one of:

- **Continue with a passkey**
- **Continue with Google**
- **Use another method**, then:
  - **Password**: type your username or email and your password. If you
    set up an authenticator app, type its 6-digit code next.
  - **Recovery key**

Cohort never joins a Google account to a Cohort account just because the
email is the same. If you made your account another way, sign in as usual,
then add Google on the Account page (see [Security](#security)).

### Forgot your password

Click **Forgot password** under the password field, or **Use another
method**, **Recovery key**. You set a new password with your recovery key.

This also:

- signs out all your other devices,
- removes your passkeys and authenticator apps.

Afterwards, sign in again on each device and add them back.

## Verify this device

Your files, labels and settings are encrypted so that only your devices
can read them. Even Cohort's hub cannot read them. A new device must be let
in before it can read them.

Until then, the device is signed in but reads nothing. This does not
change by itself over time.

After you sign in on a new device, Cohort shows **Verify this device**.
Choose one:

- **Verify with a passkey**: one touch.
- **Approve on another device**: click it, then open Cohort on a device that
  is already verified. It shows a "Wants in" notice. On its
  Account page, under **Devices**, click **Let in** beside the new device.
  Both screens show a check code. Let it in only if the codes are the same.
- **Use another method**, then **Password and authenticator code** or
  **Recovery key**.

**Cancel and sign out** leaves without verifying.

Example: you have only a password or Google. You have no passkey, no
authenticator app and no other device. Then the recovery key is the only
way to verify a new device. Add a passkey to avoid this.

## The Account page

Click your name at the bottom of the sidebar. **Sign out** at the top of
the page signs out this device.

### Profile

Your **Full name**, **Username** and **Email**. Click **Edit** to change
your name or username. The **Share** switch beside your email shows it to
people in your collaborations. It is off by default.

### Devices

Lists all your devices: how and when each was let in, and its sign-ins.
**This device** marks the one you are using.

- A device that signed in but is not verified says "Not verified" and has
  **Deny**. Your other devices are told of that sign-in at once. If it was
  not you, click **Deny** and change your password.
- It also has **Let in** once **Approve on another device** is clicked on
  it.
- **Remove** takes another device out. Its sign-ins end at once, and your
  account gets a new key, so the device cannot read anything it kept.

What you shared from a removed device stays shared. Others see it as not
available until another device serves it.

### History

Every sign-in and what followed, grouped by day. For example: a device
signed in, signed out, removed or denied; a password changed; a passkey or
Google added or removed; a recovery key saved; an API key made or revoked.

Nothing is ever deleted from History. Your other devices also get a notice
for each new sign-in.

### Security

| Item | Actions |
| --- | --- |
| **Password** | **Set** a password, or **Change** it (you type the current one). |
| **Google** | **Add** or **Remove**. |
| **Recovery key** | **Save**, or **New** to replace it. The new key is shown once. The old one stops working. |

### Passkeys and authenticator apps

Click **Add**, then choose:

- **Passkey**: Touch ID, Face ID, Windows Hello or a security key.
- **Authenticator app**:
  1. Open your authenticator app and scan the QR code. If you cannot scan
     it, click **Can't scan? Enter this setup key**.
  2. Type the 6-digit code the app shows.

**Remove** is shown when you have more than one. A passkey with a green
open lock signs you in and verifies the device in one touch.

### Confirm it is you

Some actions ask you to confirm with a passkey or your authenticator
app's code:

- letting a device in, or removing one,
- changing your password,
- making a new recovery key,
- adding an authenticator app,
- removing Google,
- letting programs write or start things on a machine through the
  [realm's API](/docs/api/),
- some actions on your machines from another device.

## API keys

API keys let your own programs (an AI agent, an n8n or Node-RED workflow,
a script) call your realm's API. They are not on the Account page:

1. Click **API** in the sidebar, then **All credentials**, **New API key**.
2. Give it a **Name**, and choose when it **Expires**: 1 day, 30 days, 90
   days or 1 year.
3. If you want, turn on **Read only** or **Only these sources**.
4. Copy the key. It is shown only once.

**Revoke** ends a key. What a key can reach is set on your realm, its
sources and its files, and is the same for every program. See
[The realm's API](/docs/api/).

## Sign out and remove

| To sign out | Where |
| --- | --- |
| The device you are using | **Sign out** on the Account page. |
| A machine | Open the machine under **Machines** in the sidebar. Click the chevron beside its name at the top of the page, then **Sign out** (or **Sign out here** on the machine you are using). |
| Any other device | **Remove** under **Devices** on the Account page. |

A device that is signed out or removed leaves your account. Its sign-ins
end and it can read nothing more. If you sign in there again, it is let in
again, with what it had before.

## One person per computer

Only one person can be signed in to Cohort on a computer at a time. While
someone else is signed in, you cannot sign in or create an account there
until they sign out. The desktop app and the `cohort` command on the same
computer share one sign-in.

People can take turns. Each person who signs in gets a separate machine in
Cohort, and nobody sees the other's.

Cohort marks such a machine with an amber badge, **Multiple accounts on
this computer**, beside its name and on its Overview. It is also listed
under Security on your Overview. The badge blocks nothing.

On the computer itself, **Remove other accounts** removes every other
person's machine from it and deletes what they kept there.

## The cohort command

Run `cohort login` and choose how. The first way shows a code: approve it
in Cohort on a device where you are signed in (**Account > Devices > Sign
in a CLI**). See [the CLI](/docs/cli/#sign-in).
