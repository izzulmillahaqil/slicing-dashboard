<script setup>
import { computed } from 'vue'
import { Pie } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js'

ChartJS.register(ArcElement, Tooltip)

const props = defineProps({
  expenses: {
    type: Array,
    required: true,
  },
})

const chartData = computed(() => ({
  labels: props.expenses.map((item) => item.label),
  datasets: [
    {
      data: props.expenses.map((item) => item.value),
      backgroundColor: props.expenses.map((item) => item.color),
      offset: props.expenses.map((item) => item.offset),
      borderWidth: 5,
      borderColor: '#ffffff',
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  rotation: -62,
  layout: {
    padding: 12,
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
    },
  },
}

// Custom plugin ringan untuk menggambar persentase & label di dalam slice
const sliceLabelPlugin = {
  id: 'sliceLabelPlugin',
  afterDatasetsDraw(chart) {
    const { ctx } = chart
    const dataset = chart.data.datasets[0]
    const meta = chart.getDatasetMeta(0)
    if (!meta || !meta.data) return

    ctx.save()
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#ffffff'

    meta.data.forEach((arc, index) => {
      const { x, y } = arc.tooltipPosition()
      const value = dataset.data[index]
      const label = chart.data.labels[index]

      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif'
      ctx.fillText(`${value}%`, x, y - 7)
      ctx.font = '500 11px "Plus Jakarta Sans", sans-serif'
      ctx.fillText(label, x, y + 9)
    })

    ctx.restore()
  },
}
</script>

<template>
  <div class="flex flex-1 items-center justify-center rounded-[25px] bg-white p-5 lg:p-6">
    <div class="h-[240px] w-full max-w-[270px] sm:h-[260px]">
      <Pie :data="chartData" :options="chartOptions" :plugins="[sliceLabelPlugin]" />
    </div>
  </div>
</template>