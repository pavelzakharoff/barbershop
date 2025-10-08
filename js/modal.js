const closeButton = document.querySelector('.modal-close-button');
const modalContainer = document.querySelector('.modal-container');

closeButton.addEventListener('click', function() {
  modalContainer.style.display = 'none';
});

modalContainer.addEventListener('click', function(e) {
  if (e.target === modalContainer) {
    modalContainer.style.display = 'none';
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    modalContainer.style.display = 'none';
  }
});