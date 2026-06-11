import React from "react";
import Chart from "chart.js";

export default function CardBarChart() {
  const chartRef = React.useRef(null);

  React.useEffect(() => {
    let config = {
      type: "bar",
      data: {
        labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul"],
        datasets: [
          {
            label: new Date().getFullYear(),
            backgroundColor: "#6366f1",
            borderColor: "#6366f1",
            data: [30, 78, 56, 34, 100, 45, 13],
            fill: false,
            barThickness: 8,
          },
          {
            label: new Date().getFullYear() - 1,
            fill: false,
            backgroundColor: "#e0e7ff",
            borderColor: "#e0e7ff",
            data: [27, 68, 86, 74, 10, 4, 87],
            barThickness: 8,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        title: { display: false },
        tooltips: {
          mode: "index",
          intersect: false,
          backgroundColor: "rgba(15,23,42,0.92)",
          titleFontColor: "#f1f5f9",
          titleFontSize: 12,
          bodyFontColor: "rgba(255,255,255,0.65)",
          bodyFontSize: 11,
          borderColor: "rgba(99,102,241,0.3)",
          borderWidth: 1,
          xPadding: 12,
          yPadding: 10,
        },
        hover: { mode: "nearest", intersect: true },
        legend: {
          labels: {
            fontColor: "#94a3b8",
            fontSize: 11,
            usePointStyle: true,
            padding: 16,
          },
          align: "end",
          position: "bottom",
        },
        scales: {
          xAxes: [
            {
              display: true,
              ticks: { fontColor: "#94a3b8", fontSize: 11 },
              gridLines: { display: false },
            },
          ],
          yAxes: [
            {
              display: true,
              ticks: { fontColor: "#94a3b8", fontSize: 11 },
              gridLines: {
                color: "rgba(0,0,0,0.04)",
                drawBorder: false,
                borderDash: [3, 3],
                zeroLineColor: "rgba(0,0,0,0.04)",
              },
            },
          ],
        },
      },
    };

    let ctx = document.getElementById("bar-chart").getContext("2d");
    chartRef.current = new Chart(ctx, config);
    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, []);

  return (
    <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded-2xl overflow-hidden">
      {/* En-tête */}
      <div className="px-6 py-5 border-b border-blueGray-50">
        <p className="text-blueGray-400 text-xs uppercase tracking-widest font-semibold mb-1">
          Performance
        </p>
        <h2 className="text-blueGray-800 text-lg font-bold">Total des commandes</h2>
      </div>

      {/* Graphique */}
      <div className="p-6 flex-auto">
        <div className="relative h-350-px">
          <canvas id="bar-chart"></canvas>
        </div>
      </div>
    </div>
  );
}
