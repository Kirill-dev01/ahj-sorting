import './css/style.css';
import data from './js/data';
import Table from './js/Table';

const container = document.createElement('div');
document.body.appendChild(container);

const table = new Table(container);
table.createTable(data);

// Логика цикличной сортировки
const sortParams = ['id', 'title', 'year', 'imdb'];
let paramIndex = 0;
let direction = 'asc'; // или 'desc'

setInterval(() => {
    const currentParam = sortParams[paramIndex];

    table.sort(currentParam, direction);

    // Переключение направления и параметра
    if (direction === 'asc') {
        direction = 'desc';
    } else {
        direction = 'asc';
        paramIndex = (paramIndex + 1) % sortParams.length; // Переход к следующему столбцу
    }
}, 2000);