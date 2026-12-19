<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const props = defineProps({
  activity: {
    type: Object,
    required: true,
  },
})

const chartData = computed(() => ({
  labels: props.activity.labels,
  datasets: [
    {
      label: 'Withdraw',
      data: props.activity.withdraw,
      backgroundColor: '#1814f3',
      borderRadius: 999,
      borderSkipped: false,
      barThickness: 12,
    },
    {
      label: 'Deposit',
      data: props.activity.deposit,
      backgroundColor: '#16dbcc',
      borderRadius: 999,
      borderSkipped: false,
      barThickness: 12,
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'top',
      align: 'end',
      labels: {
        usePointStyle: true,
        pointStyle: 'circle',
        boxWidth: 10,
        boxHeight: 10,
        padding: 20,
        color: '#718ebf',
        font: {
          family: 'Plus Jakarta Sans, sans-serif',
          size: 13,
        },
      },
    },
    tooltip: {
      enabled: true,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        color: '#718ebf',
        font: {
          family: 'Plus Jakarta Sans, sans-serif',
          size: 12,
        },
      },
    },
    y: {
      min: 0,
      max: 500,
      border: {
        display: false,
      },
      grid: {
        color: '#f3f3f5',
      },
      ticks: {
        stepSize: 100,
        color: '#718ebf',
        font: {
          family: 'Plus Jakarta Sans, sans-serif',
          size: 12,
        },
      },
    },
  },
}
</script>

<template>
  <div class="rounded-[25px] bg-white p-5 lg:p-6">
    <div class="h-[240px] sm:h-[260px]">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>