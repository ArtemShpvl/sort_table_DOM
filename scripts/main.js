'use strict';

const headList = document.querySelector('thead')
const tbody = document.querySelector('tbody')

headList.onclick = (e) => {
  const metod = e.target.closest('th');
  if (!metod) {
    return
  }

  const rows = [...document.querySelectorAll('tbody tr')]
  const index = metod.cellIndex

  const sorted = rows.sort((rowA, rowB) => {
    const a = rowA.cells[index].textContent.trim();
    const b = rowB.cells[index].textContent.trim();

    if (!isNaN(a.replace('$', '').replace(/,/g, ''))) {
      return +(a.replace('$', '').replace(/,/g, '')) - +(b.replace('$', '').replace(/,/g, ''))
    } else {
        return a.localeCompare(b);
    }
  })

  sorted.forEach((tr) => {
    tbody.appendChild(tr)
  })
}

