import { useEffect, useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { stats } from '../data/stats';
import '../styles/ChartsSection.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function ChartWrapper({ children }) {
  const [isVisible, setIsVisible] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`chart-wrapper ${isVisible ? 'visible' : ''}`}
    >
      {children}
    </div>
  );
}

export default function ChartsSection() {
  const barRef = useRef();
  const comparisonRef = useRef();
  const doughnutRef = useRef();

  const palette = ['#2563eb', '#0ea5e9', '#22c55e', '#f59e0b'];
  const failurePalette = ['#cbd5e1', '#e2e8f0', '#ef4444', '#f8fafc'];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: { size: 13 },
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 6,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
      },
    },
  };

  const stackedData = {
    ...stats.charts.establishmentStacked.data,
    datasets: stats.charts.establishmentStacked.data.datasets.map((dataset, idx) => ({
      ...dataset,
      backgroundColor: palette[idx % palette.length],
      borderRadius: 8,
      borderSkipped: false,
    })),
  };

  const comparisonData = {
    ...stats.charts.academicsUnemployedComparison.data,
    datasets: stats.charts.academicsUnemployedComparison.data.datasets.map((dataset) => ({
      ...dataset,
      backgroundColor: [palette[0], palette[1]],
      borderRadius: 8,
      borderSkipped: false,
    })),
  };

  const donutData = {
    ...stats.charts.startupFailureReasons.data,
    datasets: stats.charts.startupFailureReasons.data.datasets.map((dataset) => ({
      ...dataset,
      backgroundColor: failurePalette,
      borderWidth: 0,
    })),
  };

  const deltaAcademics =
    comparisonData.datasets[0].data[1] - comparisonData.datasets[0].data[0];
  const deltaPercent = Math.round((deltaAcademics / comparisonData.datasets[0].data[0]) * 100);

  const establishmentInsight =
    'Även efter 1-1,5 år står var sjunde nyexaminerad i svag eller osäker etablering. Första steget tar ofta för lång tid.';
  const academicsInsight =
    'Antalet arbetslösa akademiker ökar - trots efterfrågan på kompetens. Problemet ligger i inflöde, filtrering och träffsäkerhet.';
  const startupInsight =
    '“No market need” är ofta ett team-problem, inte ett idéproblem. Bakom flera orsaker finns fel team, fel kompetensmix och brist på struktur tidigt.';

  return (
    <section className="charts-section" id="charts">
      <div className="charts-container">
        <h2>Siffror bakom matchningsgapet</h2>
        <p className="charts-lead">
          Tre datapunkter som visar varför tidig filtrering och strukturerad matchning behövs - och var TUBOC gör skillnad.
        </p>

        <div className="charts-grid">
          <ChartWrapper>
            <div className="chart-item">
              <h3>{stats.charts.establishmentStacked.label}</h3>
              <div className="chart-canvas">
                <Bar
                  ref={barRef}
                  data={stackedData}
                  options={{
                    ...chartOptions,
                    scales: {
                      x: { stacked: true },
                      y: {
                        stacked: true,
                        beginAtZero: true,
                        max: 100,
                        ticks: { callback: (value) => `${value}%` },
                      },
                    },
                  }}
                />
              </div>
              <p className="chart-note">{establishmentInsight}</p>
            </div>
          </ChartWrapper>

          <ChartWrapper>
            <div className="chart-item has-annotation">
              <h3>{stats.charts.academicsUnemployedComparison.label}</h3>
              <div className="chart-annotation floating">↑ +{deltaAcademics.toLocaleString('sv-SE')} (+~{deltaPercent}%)</div>
              <div className="chart-canvas">
                <Bar
                  ref={comparisonRef}
                  data={comparisonData}
                  options={{
                    ...chartOptions,
                    scales: {
                      y: {
                        beginAtZero: true,
                        ticks: {
                          callback: (value) =>
                            new Intl.NumberFormat('sv-SE').format(value),
                        },
                      },
                    },
                  }}
                />
              </div>
              <p className="chart-note">{academicsInsight}</p>
            </div>
          </ChartWrapper>

          <ChartWrapper>
            <div className="chart-item">
              <h3>{stats.charts.startupFailureReasons.label}</h3>
              <div className="chart-canvas">
                <Doughnut ref={doughnutRef} data={donutData} options={chartOptions} />
              </div>
              <p className="chart-note">{startupInsight}</p>
            </div>
          </ChartWrapper>
        </div>
<p className="charts-disclaimer">{stats.chartNote}</p>
        <div className="charts-bridge">
          <p className="bridge-lead">Gemensamt för alla siffror:</p>
          <p className="bridge-body">
            Rätt kompetens finns - men möts för sent, fel eller inte alls. <span className="bridge-strong">TUBOC täpper igen gapet</span> med tydliga profiler, granskade projekt och matchning på behov - inte brus.
          </p>
        </div>

        
      </div>
    </section>
  );
}
