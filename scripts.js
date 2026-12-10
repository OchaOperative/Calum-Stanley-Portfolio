
const NAME = 'expanding';

function openDialog(opener) {
  const dialog = document.getElementById(opener.dataset.dialog);

  opener.style.viewTransitionName = NAME;

  const transition = document.startViewTransition(() => {
    opener.style.viewTransitionName = '';
    dialog.style.viewTransitionName = NAME;
    dialog.showModal();
  });

  transition.finished.finally(() => {
    dialog.style.viewTransitionName = '';
  });
}

function closeDialog(dialog) {
  const opener = document.querySelector(`[data-dialog="${dialog.id}"]`);

  dialog.style.viewTransitionName = NAME;

  const transition = document.startViewTransition(() => {
    dialog.style.viewTransitionName = '';
    dialog.close();
    opener.style.viewTransitionName = NAME;
  });

  transition.finished.finally(() => {
    opener.style.viewTransitionName = '';
  });
}

document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-dialog]');
  if (opener) return openDialog(opener);

  const closer = event.target.closest('[data-close]');
  if (closer) closeDialog(closer.closest('dialog'));
});

document.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeDialog(event.target);
}, true);