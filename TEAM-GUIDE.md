# Ithra Idea Lab Policy Manual — Team Guide

Welcome! This guide shows you how to edit the manual and publish your changes using your own GitHub account.

**Live site:** [idealab-manual.pages.dev](https://idealab-manual.pages.dev) · **Mirror:** [GitHub Pages](https://hamdihudhaidh.github.io/ithra-idea-lab-manual/) · **Source files:** [GitHub repository](https://github.com/hamdiHudhaidh/ithra-idea-lab-manual)

## 1. Get edit access

Ask Hamdi to invite your GitHub account as a collaborator. Open the invitation email from GitHub, sign in (or create your own account), and click **Accept invitation**. This repository and the website are public, so don't add anything confidential.

## 2. Where the text lives

- [data.js](data.js) contains the English content, grouped into sections such as `doc`, `spaces`, `programs`, and `governance`. Use Ctrl+F (Cmd+F on Mac) to find the text you want to change.
- [data-ar.js](data-ar.js) matches each English text to its Arabic translation. Keep both languages in sync.

Example from `data.js`:

```js
{ id: "gov-validity", title: "Validity", text: "The information is valid and effective. Any major changes will be monitored and adapted.", ref: "Report Updates" },
```

The matching translation in `data-ar.js` looks like this (English before the colon, Arabic after it):

```js
"The information is valid and effective. Any major changes will be monitored and adapted.": "المعلومات سارية ونافذة. وستُتابَع أي تغييرات جوهرية ويُتكيَّف معها.",
```

If you change the English wording, replace the English on the left side of `data-ar.js` with the exact new English text, and update the Arabic on the right. To add a translation, insert a new line like this inside the `translations` list, before the code at the end of the file. If the English doesn't match exactly, the Arabic site will show the English text instead. To change only the Arabic, edit only the right side.

- Change only the text **inside the double quotes**. Keep all quotes (`"`), commas, and brackets. Separate entries with a comma.
- Leave field names (like `title`, `text`, `hours`) and code values (like `id`) alone. Keep each piece of text on one line.
- To use a double quote inside your text, write it as `\"`. Single quotes like `'` are fine.
- If the same English phrase appears in several places, changing its translation changes the Arabic in all of those places.
- The main heading at the top of the site and some navigation labels are in [index.html](index.html) or `app.js`. Their Arabic versions are also found in `data-ar.js`.

## 3. Edit in your browser

1. Open the repository, make sure you're on the **main** branch, and click the file you want to edit.
2. Click the **pencil icon** (Edit this file) at the top right of the file.
3. Make your edit, then click **Commit changes…**.
4. Write a short note, such as "Update library hours", choose **Commit directly to the main branch**, and confirm.
5. Repeat for the other language. Do your edits one person at a time on a given file to avoid overwriting someone else's work.

**Tip:** While viewing the repository, press the **.** key to open the browser editor. There you can edit several files and commit them together from the Source Control panel.

**Optional: edit on your computer.** With [GitHub Desktop](https://desktop.github.com/), choose **File → Clone repository** and select this repository. Pull the latest changes (**Fetch origin** / **Pull**), edit the files in a plain-text editor such as VS Code, then write a summary, commit to **main**, and **Push origin**.

## 4. What happens after you commit

Every commit to **main** automatically rebuilds both [idealab-manual.pages.dev](https://idealab-manual.pages.dev) and [GitHub Pages](https://hamdihudhaidh.github.io/ithra-idea-lab-manual/), usually within 1–2 minutes. Check for the **green tick** next to your commit in the [commit history](https://github.com/hamdiHudhaidh/ithra-idea-lab-manual/commits/main), and click it to see the Cloudflare status. Then open the live sites and check both languages using the button at the top left.

**Changes not showing, especially on a phone?** Open [index.html](index.html), find every `?v=` number (currently `?v=10`), and increase them all to the next number (for example, `?v=11`). The ones that refresh the text are on the `data.js` and `data-ar.js` lines near the bottom. Commit to **main**, wait a couple of minutes, and refresh the page. If you replaced one of the building images, its two `?v=` numbers are in `app.js`.

## 5. Undo a bad change

Open the file and click **History**. Find the bad change and open the previous commit by clicking its title, then click **Browse files** to find the earlier version of the file. Copy the earlier text, go back to the current file on **main**, and paste it back in. If a later teammate changed the file too, restore only your own part. Remember to restore the matching translation, then commit to **main**.

With Git, you can also undo an entire commit with `git revert <commit-id>` and then push. If you're unsure, ask a teammate or [open an issue](https://github.com/hamdiHudhaidh/ithra-idea-lab-manual/issues). GitHub keeps every version, so earlier content can always be recovered.

## Please leave the design and code alone

Don't edit `styles.css` (design) or `app.js` (how the site works) unless you know what you're doing.
