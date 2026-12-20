<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
)

const props = defineProps({
  history: {
    type: Object,
    required: true,
  },
})

const chartData = computed(() => ({
  labels: props.history.labels,
  datasets: [
    {
      label: 'Balance',
      data: props.history.values,
      borderColor: '#1814F3',
      borderWidth: 3,
      tension: 0.45,
      fill: true,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: '#1814F3',
      backgroundColor: (context) => {
        const { ctx, chartArea } = context.chart
        if (!chartArea) return 'rgba(45, 96, 255, 0.25)'
        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom)
        gradient.addColorStop(0, 'rgba(45, 96, 255, 0.25)')
        gradient.addColorStop(1, 'rgba(45, 96, 255, 0)')
        return gradient
      },
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    x: {
      border: { display: false },
      grid: { color: '#DFE5EE', tickLength: 0 },
      ticks: { color: '#718EBF', padding: 10 },
    },
    y: {
      beginAtZero: true,
      border: { display: false },
      grid: { color: '#DFE5EE', tickLength: 0 },
      ticks: { color: '#718EBF', padding: 10 },
    },
  },
}
</script>

<template>
  <div class="rounded-[25px] bg-white p-5 lg:p-6">
    <div class="h-[220px] w-full sm:h-[240px]">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>