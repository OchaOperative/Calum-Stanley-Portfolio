const NAME = "expanding";

function openDialog(opener) {
  const dialog = document.getElementById(opener.dataset.dialog);
  opener.style.viewTransitionName = NAME;


  const transition = document.startViewTransition(() => {
    opener.style.viewTransitionName = "";
    toggleVisibility(opener);
    dialog.style.viewTransitionName = NAME;

    dialog.showModal();
  });

  transition.finished.finally(() => {
    dialog.style.viewTransitionName = "";
  });
}

function toggleVisibility(element) {
  element.classList.toggle("hidden");
}

function closeDialog(dialog) {
  const opener = document.querySelector(`[data-dialog="${dialog.id}"]`);
  dialog.style.viewTransitionName = NAME;

  const transition = document.startViewTransition(() => {
    dialog.style.viewTransitionName = "";
    dialog.close();
    opener.style.viewTransitionName = NAME;
        toggleVisibility(opener);

  });

  transition.finished.finally(() => {
    opener.style.viewTransitionName = "";

  });
}

document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-dialog]");
  if (opener) return openDialog(opener);

  const closer = event.target.closest("[data-close]");
  if (closer) closeDialog(closer.closest("dialog"));
});

document.addEventListener(
  "cancel",
  (event) => {
    event.preventDefault();
    closeDialog(event.target);
  },
  true,
);
