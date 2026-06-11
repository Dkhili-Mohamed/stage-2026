import React from "react";
import Chart from "chart.js";

const PERIODS = ["7J", "1M", "6M", "1A"];

export default function CardLineChart() {
  const chartRef = React.useRef(null);
  const [activePeriod, setActivePeriod] = React.useState("1A");

  React.useEffect(() => {
    var ctx = document.getElementById("line-chart").getContext("2d");

    var gradient = ctx.createLinearGradient(0, 0, 0, 280);
    gradient.addColorStop(0, "rgba(129, 140, 248, 0.35)");
    gradient.addColorStop(1, "rgba(129, 140, 248, 0)");

    var config = {
      type: "line",
      data: {
        labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul"],
        datasets: [
          {
            label: new Date().getFullYear(),
            backgroundColor: gradient,
            borderColor: "#818cf8",
            borderWidth: 2.5,
            data: [65, 78, 66, 44, 56, 67, 75],
            fill: true,
            lineTension: 0.4,
            pointBackgroundColor: "#818cf8",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
          },
          {
            label: new Date().getFullYear() - 1,
            fill: false,
            backgroundColor: "transparent",
            borderColor: "rgba(255,255,255,0.2)",
            borderWidth: 2,
            borderDash: [5, 5],
            data: [40, 68, 86, 74, 56, 60, 87],
            lineTension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        title: { display: false },
        legend: {
          labels: {
            fontColor: "rgba(255,255,255,0.5)",
            fontSize: 11,
            usePointStyle: true,
            padding: 16,
          },
          align: "end",
          position: "bottom",
        },
        tooltips: {
          mode: "index",
          intersect: false,
          backgroundColor: "rgba(15,23,42,0.92)",
          titleFontColor: "#f1f5f9",
          titleFontSize: 12,
          bodyFontColor: "rgba(255,255,255,0.65)",
          bodyFontSize: 11,
          borderColor: "rgba(129,140,248,0.3)",
          borderWidth: 1,
          xPadding: 12,
          yPadding: 10,
        },
        hover: { mode: "nearest", intersect: true },
        scales: {
          xAxes: [
            {
              ticks: { fontColor: "rgba(255,255,255,0.45)", fontSize: 11 },
              display: true,
              gridLines: { display: false },
            },
          ],
          yAxes: [
            {
              ticks: { fontColor: "rgba(255,255,255,0.45)", fontSize: 11 },
              display: true,
              gridLines: {
                color: "rgba(255,255,255,0.06)",
                drawBorder: false,
                borderDash: [3, 3],
                zeroLineColor: "rgba(255,255,255,0.06)",
              },
            },
          ],
        },
      },
    };

    chartRef.current = new Chart(ctx, config);
    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, []);

  return (
    <div
      className="relative flex flex-col min-w-0 break-words w-full mb-6 rounded-2xl overflow-hidden shadow-xl"
      style={{ background: "linear-gradient(145deg, #1e293b 0%, #0f172a 100%)" }}
    >
      {/* En-tête */}
      <div
        className="px-6 py-5 flex items-center justify-between"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div>
          <p className="text-blueGray-400 text-xs uppercase tracking-widest font-semibold mb-1">
            Aperçu
          </p>
          <h2 className="text-white text-lg font-bold">Activité mensuelle</h2>
        </div>

        {/* Sélecteur de période */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.07)" }}>
          {PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setActivePeriod(p)}
              className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all duration-200 ${
                activePeriod === p
                  ? "bg-indigo-500 text-white shadow-lg"
                  : "text-blueGray-400 hover:text-white"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Graphique */}
      <div className="p-6 flex-auto">
        <div className="relative h-350-px">
          <canvas id="line-chart"></canvas>
        </div>
      </div>
    </div>
  );
}
