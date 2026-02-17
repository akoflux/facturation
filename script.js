document.addEventListener('DOMContentLoaded', () => {
    const invoiceBody = document.getElementById('invoiceBody');
    const btnAddRow = document.getElementById('btnAddRow');
    const btnReset = document.getElementById('btnReset');
    const tvaSelect = document.getElementById('tvaRate');
    const dateElement = document.getElementById('currentDate');

    let rowCount = 0;

    // Afficher la date du jour
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    function formatCurrency(value) {
        return value.toLocaleString('fr-FR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) + ' €';
    }

    function createRow() {
        rowCount++;
        const tr = document.createElement('tr');
        tr.classList.add('item-row');
        tr.innerHTML = `
            <td class="article-name">
                <span class="article-badge">E${rowCount}</span>
                <input type="text" class="article-input" value="Article ${rowCount}" aria-label="Nom de l'article">
            </td>
            <td>
                <div class="input-group">
                    <span class="input-icon">€</span>
                    <input type="number" class="input-field price-input" placeholder="0.00" step="0.01" min="0" aria-label="Prix unitaire">
                </div>
            </td>
            <td>
                <div class="input-group">
                    <span class="input-icon">×</span>
                    <input type="number" class="input-field quantity-input" placeholder="0" min="0" aria-label="Quantité">
                </div>
            </td>
            <td>
                <span class="result-field">0,00 €</span>
            </td>
            <td>
                <button type="button" class="btn-delete" aria-label="Supprimer l'article">×</button>
            </td>
        `;

        tr.querySelector('.btn-delete').addEventListener('click', () => {
            tr.classList.add('row-removing');
            tr.addEventListener('animationend', () => {
                tr.remove();
                updateBadges();
                calculer();
            });
        });

        tr.querySelector('.price-input').addEventListener('input', calculer);
        tr.querySelector('.quantity-input').addEventListener('input', calculer);

        invoiceBody.appendChild(tr);
        tr.querySelector('.price-input').focus();
    }

    function updateBadges() {
        const rows = invoiceBody.querySelectorAll('.item-row');
        rows.forEach((row, index) => {
            row.querySelector('.article-badge').textContent = `E${index + 1}`;
        });
    }

    function calculer() {
        const rows = invoiceBody.querySelectorAll('.item-row');
        let totalHT = 0;

        rows.forEach(row => {
            const price = parseFloat(row.querySelector('.price-input').value) || 0;
            const quantity = parseFloat(row.querySelector('.quantity-input').value) || 0;
            const lineTotal = price * quantity;
            row.querySelector('.result-field').textContent = formatCurrency(lineTotal);
            totalHT += lineTotal;
        });

        const tvaRate = parseFloat(tvaSelect.value) / 100;
        const totalTVA = totalHT * tvaRate;
        const totalTTC = totalHT + totalTVA;

        document.getElementById('totalHT').textContent = formatCurrency(totalHT);
        document.getElementById('totalTVA').textContent = formatCurrency(totalTVA);
        document.getElementById('totalTTC').textContent = formatCurrency(totalTTC);
    }

    function vider() {
        invoiceBody.innerHTML = '';
        rowCount = 0;
        tvaSelect.value = '20';
        document.getElementById('clientName').value = '';
        document.getElementById('clientEmail').value = '';
        document.getElementById('clientAddress').value = '';
        createRow();
        calculer();
    }

    // Events
    btnAddRow.addEventListener('click', createRow);
    btnReset.addEventListener('click', vider);
    tvaSelect.addEventListener('change', calculer);

    // Initialiser avec une ligne
    createRow();
});