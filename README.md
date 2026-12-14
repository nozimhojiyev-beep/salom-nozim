# salom-nozim

A small Claude Code mod that greets you with **"Salom, Nozim"** in every session,
whatever the time of day or interface language.

- A row "✻ Salom, Nozim" sits above the prompt box (desktop app, mobile, VS Code, terminal).
- In the terminal, the greeting is also written under the welcome logo.

It does not change the claude.ai chat home screen or the desktop app's new-session
screen: mods only draw inside an open Claude Code session.

## Install

At the prompt of a terminal session:

```
/plugin install salom-nozim --marketplace nozimhojiyev-beep/salom-nozim
```

From a shell:

```bash
claude plugin install salom-nozim --marketplace nozimhojiyev-beep/salom-nozim
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace**
with `nozimhojiyev-beep/salom-nozim`, then **Add plugin**.

This repository is private: installing needs read access on GitHub and a git credential
for github.com on your machine (an SSH key, or `gh auth login` then `gh auth setup-git`).
