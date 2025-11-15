import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import heatmap from 'highcharts/modules/heatmap';

// Colors from the legend (approximate hex values)
const categoryColors = {
  Majanduslik: '#0070C0', // blue
  Keskkondlik: '#009845', // green
  Geopoliitiline: '#F4A300', // yellow / orange
  Sotsiaalne: '#E53935', // red
  Tehnoloogiline: '#673AB7', // purple
};

const sectors = [
  'Kodaniku sektor',
  'Rahvusvahelised organisatsioonid',
  'Teadusasutused',
  'Avalik sektor',
  'Erasektor',
];

const rows = [
  // --- Kodaniku sektor ---
  {
    sector: 'Kodaniku sektor',
    pos: 1,
    risk: 'Äärmuslikud ilmastikunähtused',
    cat: 'Keskkondlik',
  },
  {
    sector: 'Kodaniku sektor',
    pos: 2,
    risk: 'Valeinfo ja eksitav info',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Kodaniku sektor',
    pos: 3,
    risk: 'Ühiskondlik polariseerumine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Kodaniku sektor',
    pos: 4,
    risk: 'Riigipõhine relvakonflikt',
    cat: 'Geopoliitiline',
  },
  { sector: 'Kodaniku sektor', pos: 5, risk: 'Reostus', cat: 'Keskkondlik' },
  {
    sector: 'Kodaniku sektor',
    pos: 6,
    risk: 'Inimõiguste ja/või kodanikuvabaduste vähenemine',
    cat: 'Sotsiaalne',
  },
  { sector: 'Kodaniku sektor', pos: 7, risk: 'Ebavõrdsus', cat: 'Sotsiaalne' },
  {
    sector: 'Kodaniku sektor',
    pos: 8,
    risk: 'Bioloogilise mitmekesisuse kadu ja ökosüsteemide kokkuvarisemine',
    cat: 'Keskkondlik',
  },
  {
    sector: 'Kodaniku sektor',
    pos: 9,
    risk: 'Küberluure ja -sõda',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Kodaniku sektor',
    pos: 10,
    risk: 'Loodusvarade nappus',
    cat: 'Keskkondlik',
  },

  // --- Rahvusvahelised organisatsioonid ---
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 1,
    risk: 'Riigipõhine relvakonflikt',
    cat: 'Geopoliitiline',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 2,
    risk: 'Äärmuslikud ilmastikunähtused',
    cat: 'Keskkondlik',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 3,
    risk: 'Valeinfo ja eksitav info',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 4,
    risk: 'Ühiskondlik polariseerumine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 5,
    risk: 'Küberluure ja -sõda',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 6,
    risk: 'Kuritegevus ja ebaseaduslik majandustegevus',
    cat: 'Majanduslik',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 7,
    risk: 'Ebavõrdsus',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 8,
    risk: 'Sunnitud ränne või ümberasumine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 9,
    risk: 'Reostus',
    cat: 'Keskkondlik',
  },
  {
    sector: 'Rahvusvahelised organisatsioonid',
    pos: 10,
    risk: 'Inimõiguste ja/või kodanikuvabaduste vähenemine',
    cat: 'Sotsiaalne',
  },

  // --- Teadusasutused ---
  {
    sector: 'Teadusasutused',
    pos: 1,
    risk: 'Valeinfo ja eksitav info',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Teadusasutused',
    pos: 2,
    risk: 'Äärmuslikud ilmastikunähtused',
    cat: 'Keskkondlik',
  },
  {
    sector: 'Teadusasutused',
    pos: 3,
    risk: 'Ühiskondlik polariseerumine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Teadusasutused',
    pos: 4,
    risk: 'Riigipõhine relvakonflikt',
    cat: 'Geopoliitiline',
  },
  { sector: 'Teadusasutused', pos: 5, risk: 'Reostus', cat: 'Keskkondlik' },
  { sector: 'Teadusasutused', pos: 6, risk: 'Ebavõrdsus', cat: 'Sotsiaalne' },
  {
    sector: 'Teadusasutused',
    pos: 7,
    risk: 'Sunnitud ränne või ümberasumine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Teadusasutused',
    pos: 8,
    risk: 'Küberluure ja -sõda',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Teadusasutused',
    pos: 9,
    risk: 'Inimõiguste ja/või kodanikuvabaduste vähenemine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Teadusasutused',
    pos: 10,
    risk: 'Geomajanduslik vastasseis',
    cat: 'Geopoliitiline',
  },

  // --- Avalik sektor ---
  {
    sector: 'Avalik sektor',
    pos: 1,
    risk: 'Valeinfo ja eksitav info',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Avalik sektor',
    pos: 2,
    risk: 'Äärmuslikud ilmastikunähtused',
    cat: 'Keskkondlik',
  },
  { sector: 'Avalik sektor', pos: 3, risk: 'Reostus', cat: 'Keskkondlik' },
  {
    sector: 'Avalik sektor',
    pos: 4,
    risk: 'Riigipõhine relvakonflikt',
    cat: 'Geopoliitiline',
  },
  {
    sector: 'Avalik sektor',
    pos: 5,
    risk: 'Ühiskondlik polariseerumine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Avalik sektor',
    pos: 6,
    risk: 'Küberluure ja -sõda',
    cat: 'Tehnoloogiline',
  },
  { sector: 'Avalik sektor', pos: 7, risk: 'Võlakoormus', cat: 'Majanduslik' },
  {
    sector: 'Avalik sektor',
    pos: 8,
    risk: 'Kuritegevus ja ebaseaduslik majandustegevus',
    cat: 'Majanduslik',
  },
  { sector: 'Avalik sektor', pos: 9, risk: 'Reostus', cat: 'Keskkondlik' },
  { sector: 'Avalik sektor', pos: 10, risk: 'Ebavõrdsus', cat: 'Sotsiaalne' },

  // --- Erasektor ---
  {
    sector: 'Erasektor',
    pos: 1,
    risk: 'Valeinfo ja eksitav info',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Erasektor',
    pos: 2,
    risk: 'Ühiskondlik polariseerumine',
    cat: 'Sotsiaalne',
  },
  {
    sector: 'Erasektor',
    pos: 3,
    risk: 'Riigipõhine relvakonflikt',
    cat: 'Geopoliitiline',
  },
  {
    sector: 'Erasektor',
    pos: 4,
    risk: 'Äärmuslikud ilmastikunähtused',
    cat: 'Keskkondlik',
  },
  {
    sector: 'Erasektor',
    pos: 5,
    risk: 'Küberluure ja -sõda',
    cat: 'Tehnoloogiline',
  },
  {
    sector: 'Erasektor',
    pos: 6,
    risk: 'Geomajanduslik vastasseis',
    cat: 'Geopoliitiline',
  },
  {
    sector: 'Erasektor',
    pos: 7,
    risk: 'Kuritegevus ja ebaseaduslik majandustegevus',
    cat: 'Majanduslik',
  },
  {
    sector: 'Erasektor',
    pos: 8,
    risk: 'Sunnitud ränne või ümberasumine',
    cat: 'Sotsiaalne',
  },
  { sector: 'Erasektor', pos: 9, risk: 'Reostus', cat: 'Keskkondlik' },
  { sector: 'Erasektor', pos: 10, risk: 'Ebavõrdsus', cat: 'Sotsiaalne' },
];

// Convert to heatmap points
const heatmapData = rows.map((row) => ({
  x: sectors.indexOf(row.sector),
  y: row.pos - 1, // 0–9, so "1" will be the top row
  name: row.risk,
  category: row.cat,
  color: categoryColors[row.cat],
}));

const options = {
  chart: {
    type: 'heatmap',
    height: 900,
    width: 700,
  },

  title: {
    text: 'Riigiriskide prioriseerimine',
    align: 'center',
    verticalAlign: 'top',
    y: 20,
    style: { fontSize: '22px', fontWeight: '600' },
  },

  xAxis: {
    categories: sectors,
    opposite: true,
    useHTML: true,
    labels: {
      useHTML: true,
      formatter: function () {
        // Always use same color for all labels
        const labelColor = '#0070C0';

        // Match width of each heatmap column
        const columnWidth =
          this.axis.chart.plotWidth / this.axis.categories.length;

        return `
          <div style="
            width:${columnWidth}px;
            white-space: normal;
            word-break: break-word;
            text-align:center;
            line-height: 1.25;
            font-weight:600;
            font-size:16px;
            color:${labelColor};
            padding-bottom: 10px;
          ">
            ${this.value}
          </div>
        `;
      },
    },
    lineWidth: 0,
    tickLength: 0,
  },

  yAxis: {
    categories: ['1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.', '9.', '10.'],
    reversed: true,
    gridLineWidth: 0,
    // default (top = category[0]) already matches 1–10 from top to bottom
    title: null,
    lineWidth: 0,
    tickLength: 0,
    labels: { style: { fontSize: '16px', fontWeight: 600 } },
  },

  legend: {
    layout: 'horizontal',
    align: 'center',
    verticalAlign: 'bottom',
    symbolRadius: 8,
    symbolHeight: 20,
    symbolWidth: 30,
    itemStyle: { fontSize: '14px', fontWeight: '500' },
  },

  colorAxis: {
    dataClasses: [
      { name: 'Majanduslik', color: categoryColors.Majanduslik },
      { name: 'Keskkondlik', color: categoryColors.Keskkondlik },
      { name: 'Geopoliitiline', color: categoryColors.Geopoliitiline },
      { name: 'Sotsiaalne', color: categoryColors.Sotsiaalne },
      { name: 'Tehnoloogiline', color: categoryColors.Tehnoloogiline },
    ],
  },

  plotOptions: {
    heatmap: {
      borderWidth: 8,
      borderColor: '#FFFFFF',
      pointPadding: 4,
      borderRadius: 16,
      dataLabels: {
        enabled: true,
        useHTML: true,
        formatter: function () {
          return `
            <div style="
              width: 110px;
              white-space: normal;
              word-break: break-word;
              text-align: center;
              line-height: 1.2;
            ">
              ${this.point.name}
            </div>
          `;
        },
        style: {
          textOutline: 'none',
          color: 'white',
          fontSize: '12px',
          fontWeight: '500',
        },
      },
    },
  },

  tooltip: {
    formatter: function () {
      return `<b>${this.series.xAxis.categories[this.point.x]}</b><br/>
              Positsioon: <b>${
                this.series.yAxis.categories[this.point.y]
              }</b><br/>
              Risk: <b>${this.point.name}</b><br/>
              Kategooria: <b>${this.point.category}</b>`;
    },
  },

  series: [{ data: heatmapData }],
};

export default function RiskHeatmap() {
  return <HighchartsReact highcharts={Highcharts} options={options} />;
}
