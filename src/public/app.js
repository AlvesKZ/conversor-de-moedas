(function () {
    const api = {
        async convert(from, to, amount) {
            const res = await fetch('/api/convert', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ from, to, amount: Number(amount) })
            });
            if (!res.ok) throw new Error("Erro ao buscar conversão");
            return res.json();
        },
        async rate(from, to) {
            const res = await fetch(`/api/rate/${encodeURIComponent(from)}/${encodeURIComponent(to)}`);
            if (!res.ok) throw new Error("Erro ao buscar cotação");
            return res.json();
        }
    };

    const fmtMoney = (value, currency) => {
        try {
            return new Intl.NumberFormat('pt-BR', { style: 'currency', currency }).format(value);
        } catch {
            return String(value);
        }
    };

    function fillSelect(select, options, selected) {
        select.innerHTML = '';
        options.forEach(opt => {
            const o = document.createElement('option');
            o.value = opt;
            o.textContent = opt;
            if (opt === selected) o.selected = true;
            select.appendChild(o);
        });
    }

    const allCurrencies = ['USD', 'BRL', 'EUR', 'GBP', 'JPY', 'ARS', 'CAD', 'AUD', 'CHF', 'BTC'];
    fillSelect(document.getElementById('from'), allCurrencies, 'USD');
    fillSelect(document.getElementById('to'), allCurrencies, 'BRL');
    fillSelect(document.getElementById('rateFrom'), allCurrencies, 'USD');
    fillSelect(document.getElementById('rateTo'), allCurrencies, 'BRL');

    const btnConvert = document.getElementById('btnConvert');
    const btnRate = document.getElementById('btnRate');
    const convertResult = document.getElementById('convertResult');
    const rateResult = document.getElementById('rateResult');

    btnConvert.addEventListener('click', async () => {
        const amount = document.getElementById('amount').value;
        const from = document.getElementById('from').value;
        const to = document.getElementById('to').value;

        if (!amount || amount <= 0) {
            convertResult.textContent = "⚠️ Informe um valor válido.";
            convertResult.classList.add("error");
            return;
        }

        convertResult.textContent = "⏳ Convertendo...";
        btnConvert.disabled = true;

        try {
            const data = await api.convert(from, to, amount);
            convertResult.textContent =
                `${fmtMoney(Number(amount), from)} = ${fmtMoney(data.convertedAmount, to)}\n` +
                `Taxa: ${data.rate}`;
            convertResult.classList.remove("error");
        } catch (e) {
            convertResult.textContent = "❌ " + e.message;
            convertResult.classList.add("error");
        } finally {
            btnConvert.disabled = false;
        }
    });

    btnRate.addEventListener('click', async () => {
        const from = document.getElementById('rateFrom').value;
        const to = document.getElementById('rateTo').value;

        rateResult.textContent = "⏳ Buscando cotação...";
        btnRate.disabled = true;

        try {
            const data = await api.rate(from, to);
            rateResult.textContent =
                `💵 Compra (bid): ${fmtMoney(data.bid, to)}\n` +
                `💰 Venda (ask): ${fmtMoney(data.ask, to)}\n` +
                `🕒 Atualizado: ${new Date(Number(data.timestamp) * 1000).toLocaleString('pt-BR')}`;
            rateResult.classList.remove("error");
        } catch (e) {
            rateResult.textContent = "❌ " + e.message;
            rateResult.classList.add("error");
        } finally {
            btnRate.disabled = false;
        }
    });
})();
