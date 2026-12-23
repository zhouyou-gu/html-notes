// Use the visible Markdown for both actions, including on local file URLs.
const promptText = document.querySelector("#prompt");
const actions = document.querySelector(".prompt-actions");
const download = actions.querySelector("a[download]");
const copyStatus = document.querySelector("#copy-status");

download.href = URL.createObjectURL(
  new Blob([promptText.textContent], { type: "text/markdown;charset=utf-8" })
);

actions.querySelector("button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptText.textContent);
    copyStatus.textContent = "Full prompt copied.";
  } catch {
    promptText.focus({ preventScroll: true });
    window.getSelection().selectAllChildren(promptText);
    copyStatus.textContent = "Prompt selected. Use your device’s Copy command or download the Markdown file.";
  }
});

actions.hidden = false;
