export default class Table {
    constructor(element) {
        this.element = element;
        this.headers = ['id', 'title', 'year', 'imdb'];
    }

    createTable(data) {
        // 1. Создаем шапку
        const table = document.createElement('table');
        table.classList.add('movie-table');

        const thead = document.createElement('thead');
        const trHead = document.createElement('tr');

        this.headers.forEach(header => {
            const th = document.createElement('th');
            th.innerText = header;
            th.dataset.key = header; // Чтобы знать, какая колонка
            trHead.appendChild(th);
        });

        thead.appendChild(trHead);
        table.appendChild(thead);

        // 2. Создаем тело таблицы
        const tbody = document.createElement('tbody');

        data.forEach(movie => {
            const tr = document.createElement('tr');
            // Записываем данные в атрибуты (Важное условие задачи!)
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
            tbody.appendChild(tr);
        });

        table.appendChild(tbody);
        this.element.appendChild(table);
        this.tbody = tbody; // Сохраним ссылку на tbody для сортировки
    }

    sort(param, direction) {
        // Получаем все строки
        const rowsArray = Array.from(this.tbody.querySelectorAll('tr'));

        // Сортируем массив строк
        const sortedRows = rowsArray.sort((a, b) => {
            const valueA = a.dataset[param];
            const valueB = b.dataset[param];

            // Если сортируем числа (id, year, imdb)
            if (param === 'id' || param === 'year' || param === 'imdb') {
                return direction === 'asc'
                    ? Number(valueA) - Number(valueB)
                    : Number(valueB) - Number(valueA);
            }

            // Если сортируем строки (title)
            if (param === 'title') {
                return direction === 'asc'
                    ? valueA.localeCompare(valueB)
                    : valueB.localeCompare(valueA);
            }
        });

        // Перерисовываем строки в новом порядке (appendChild просто переместит их)
        this.tbody.append(...sortedRows);

        // Обновляем стрелочки в шапке
        this.updateHeaders(param, direction);
    }

    updateHeaders(param, direction) {
        const ths = this.element.querySelectorAll('th');
        ths.forEach(th => {
            // Очищаем старые стрелки
            th.innerText = th.dataset.key;
            // Ставим новую, если это текущая колонка
            if (th.dataset.key === param) {
                th.innerText += direction === 'asc' ? ' ↓' : ' ↑';
            }
        });
    }
}