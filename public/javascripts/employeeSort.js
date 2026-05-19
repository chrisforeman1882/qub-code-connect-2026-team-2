document.addEventListener('DOMContentLoaded', () => {
    const tbody = document.getElementById('employee-tbody');
    const sortableHeaders = document.querySelectorAll('th[data-sort]');

    let currentColumn = null;
    let currentDirection = 'asc';

    sortableHeaders.forEach(header => {
        header.style.cursor = 'pointer';

        header.addEventListener('click', () => {
            const column = header.dataset.sort;

            if (currentColumn === column) {
                currentDirection = currentDirection === 'asc' ? 'desc' : 'asc';
            } else {
                currentColumn = column;
                currentDirection = 'asc';
            }

            sortableHeaders.forEach(h => {
                h.querySelector('.sort-indicator').textContent = '';
            });
            header.querySelector('.sort-indicator').textContent = currentDirection === 'asc' ? ' ▲' : ' ▼';

            sortTable(column, currentDirection);
        });
    });

    function sortTable(column, direction) {
        const rows = Array.from(tbody.querySelectorAll('tr'));

        rows.sort((a, b) => {
            if (column === 'name') {
                const aVal = a.cells[1].textContent.trim();
                const bVal = b.cells[1].textContent.trim();
                return direction === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
            }
            if (column === 'salary') {
                const aVal = parseFloat(a.cells[3].dataset.value);
                const bVal = parseFloat(b.cells[3].dataset.value);
                return direction === 'asc' ? aVal - bVal : bVal - aVal;
            }
        });

        rows.forEach(row => tbody.appendChild(row));
    }
});