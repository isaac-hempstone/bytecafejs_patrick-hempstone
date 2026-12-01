const tips = [0, 10, 15, 20];
let selectedTip = 0;

const tipBox = document.querySelector('#tips');
const billInput = document.querySelector('#bill');
const peopleInput = document.querySelector('#people');
const result = document.querySelector('#result');

// Create one button per tip
for (let i = 0; i < tips.length; i++) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tip-btn';
  button.dataset.tip = tips[i];
  button.textContent = `${tips[i]}%`;
  tipBox.append(button);
}

// Remember which tip was clicked
for (const button of tipBox.querySelectorAll('.tip-btn')) {
  button.addEventListener('click', (event) => {
    selectedTip = Number(event.currentTarget.dataset.tip);
    for (const b of tipBox.querySelectorAll('.tip-btn')) {
      b.classList.toggle('selected', b === event.currentTarget);
    }
  });
}

// Round to whole shillings
const round = (x) => Math.round(x);

const formatKsh = (amount) => `KSh ${amount.toLocaleString('en-KE')}`;

document.querySelector('#split-form').addEventListener('submit', (event) => {
  event.preventDefault();

  const bill = Number(billInput.value);
  let people = Number(peopleInput.value);

  if (!people || people < 1) {
    result.textContent = 'Please enter at least 1 person.';
    return;
  }

  const total = round(bill + bill * selectedTip / 100);
  const each = round(total / people);

  result.textContent = `Total with ${selectedTip}% tip: ${formatKsh(total)} – each person pays ${formatKsh(each)}`;
});
