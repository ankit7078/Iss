import { Component } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

interface ScoreChartProps {
  name?: string;
  value?: number;
  maxValue?: number;
}

interface ScoreChartState {
  series: number[];
  options: ApexOptions;
}

export class ScoreChart extends Component<ScoreChartProps, ScoreChartState> {
  constructor(props: ScoreChartProps) {
    super(props);

    const { name = "SEO", value = 0, maxValue = 1000 } = this.props;
    const percentage = ((value / maxValue) * 100).toFixed(0);

    const getChartColors = (val: number) => {
      if (val < 50) return ["#ef4444"]; // Tailwind red-500
      if (val < 80) return ["#f97316"]; // Tailwind orange-500
      return ["#22c55e"]; // Tailwind green-500
    };

    const getColorGradient = (val: number) => {
      if (val < 50) return "#dc2626"; // Tailwind red-600
      if (val < 80) return "#ea580c"; // Tailwind orange-600
      return "#16a34a"; // Tailwind green-600
    };

    const dynamicColors = getChartColors(Number(percentage));
    const dynamicGradientToColor = getColorGradient(Number(percentage));

    this.state = {
      series: [Number(percentage)],
      options: {
        chart: {
          height: 320,
          type: "radialBar",
          toolbar: { show: false },
        },
        plotOptions: {
          radialBar: {
            startAngle: -135,
            endAngle: 225,
            hollow: {
              size: "70%",
              background: "transparent",
              dropShadow: {
                enabled: true,
                top: 3,
                left: 0,
                blur: 4,
                opacity: 0.2,
              },
            },
            track: {
              background: "#f0f0f5",
              strokeWidth: "100%",
              margin: 8,
              dropShadow: { enabled: false },
            },
            dataLabels: {
              show: true,
              name: {
                show: true,
                fontSize: "15px",
                offsetY: 45,
                color: value > 50 ? "green" : "red",
              },
              value: {
                show: true,
                fontSize: "28px",
                fontWeight: 700,
                offsetY: -5,
                color: value > 50 ? "green" : "red",
                formatter: () => `${value}/${maxValue}`,
              },
            },
          },
        },
        fill: {
          type: "gradient",
          gradient: {
            shade: "dark",
            type: "horizontal",
            gradientToColors: [dynamicGradientToColor],
            stops: [0, 100],
          },
        },
        colors: dynamicColors,
        stroke: {
          lineCap: "round",
        },
        labels: [name],
      },
    };
  }

  render() {
    return (
      <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl">
        <ReactApexChart
          options={this.state.options}
          series={this.state.series}
          type="radialBar"
          height={320}
        />
      </div>
    );
  }
}
