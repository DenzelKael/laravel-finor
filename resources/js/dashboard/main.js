import Chart from 'chart.js/auto';
import api from '../commons/api-client.js';

document.addEventListener('DOMContentLoaded', async () => {
    const chartCanvas = document.getElementById('mainChart');

    if (!chartCanvas) {
        return;
    }

    const url = chartCanvas.dataset.url;

    if (!url) {
        return;
    }

    try {
        const data = await api.get(url);

        new Chart(chartCanvas, {
            type: 'line',
            data: {
                labels: data.labels ?? [],
                datasets: [
                    {
                        label: chartCanvas.dataset.seriesLabel ?? '',
                        data: data.data ?? [],
                        tension: 0.3,
                        fill: false,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                    },
                },
                scales: {
                    y: {
                        beginAtZero: true,
                    },
                },
            },
        });
    } catch (error) {
        console.error('Error al cargar la gráfica:', error);
    }
});