export default class Table {
  constructor(element) {
    this.element = element;
    this.headers = ['id', 'title', 'year', 'imdb'];
  }

  createTable(data) {
    const table = document.createElement('table');
    table.classList.add('movie-table');

    const thead = document.createElement('thead');
    const trHead = document.createElement('tr');

    this.headers.forEach(header => {
      const th = document.createElement('th');
      th.innerText = header;
      th.dataset.key = header;
      trHead.append(th); 
    });

    thead.append(trHead); 
    table.append(thead); 

    this.tbody = document.createElement('tbody');
    
    data.forEach(movie => {
      const tr = document.createElement('tr');
      tr.dataset.id = movie.id;
      tr.dataset.title = movie.title;
      tr.dataset.year = movie.year;
      tr.dataset.imdb = movie.imdb;

      tr.innerHTML = `
        <td>#${movie.id}</td>
        <td>${movie.title}</td>
        <td>(${movie.year})</td>
        <td>imdb: ${movie.imdb.toFixed(2)}</td>
      `;
      this.tbody.append(tr);
    });

    table.append(this.tbody); 
    this.element.append(table); 
  }

  sort(param, direction) {
    const rowsArray = Array.from(this.tbody.querySelectorAll('tr'));
    
    const multiplier = direction === 'asc' ? 1 : -1;

    const sortedRows = rowsArray.sort((rowA, rowB) => {
      const valueA = rowA.dataset[param];
      const valueB = rowB.dataset[param];

      if (param === 'id' || param === 'year' || param === 'imdb') {
        return (Number(valueA) - Number(valueB)) * multiplier;
      }

      return valueA.localeCompare(valueB) * multiplier;
    });

    this.tbody.append(...sortedRows);

    this.updateHeaders(param, direction);
  }

  updateHeaders(param, direction) {
    const ths = this.element.querySelectorAll('th');
    ths.forEach(th => {
      th.innerText = th.dataset.key;
      if (th.dataset.key === param) {
        th.innerText += direction === 'asc' ? ' ↓' : ' ↑';
      }
    });
  }
}
