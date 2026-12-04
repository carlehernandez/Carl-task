const filterButtons = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.car-card');
const modal = document.getElementById('bookingModal');
const selectedCarInput = document.getElementById('selectedCar');
const confirmMsg = document.getElementById('confirmMsg');

// Category filtering
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    carCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.style.display = matches ? 'flex' : 'none';
    });
  });
});

// Modal controls
document.getElementById('openBookingBtn').addEventListener('click', () => {
  confirmMsg.hidden = true;
  modal.classList.add('open');
});

document.querySelectorAll('.book-car').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedCarInput.value = btn.dataset.car;
    confirmMsg.hidden = true;
    modal.classList.add('open');
  });
});

document.getElementById('closeModal').addEventListener('click', () => {
  modal.classList.remove('open');
});

document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  confirmMsg.hidden = false;
});
