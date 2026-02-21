<script setup>
import ChecklistItem from './ChecklistItem.vue'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true }, // [{ key, label }]
  modelValue: { type: Object, required: true },
})

const emit = defineEmits(['update:modelValue'])

function toggle(key, val) {
  emit('update:modelValue', { ...props.modelValue, [key]: val })
}

const doneCount = computed(() => props.items.filter((i) => props.modelValue[i.key]).length)
</script>

<script>
import { computed } from 'vue'
export default {}
</script>

<template>
  <section class="section-card">
    <div class="section-header">
      <h2 class="section-title">{{ title }}</h2>
      <span class="section-badge" :class="{ complete: doneCount === items.length }">
        {{ doneCount }}/{{ items.length }}
      </span>
    </div>
    <ChecklistItem
      v-for="item in items"
      :key="item.key"
      :label="item.label"
      :model-value="modelValue[item.key]"
      @update:model-value="toggle(item.key, $event)"
    />
  </section>
</template>

<style scoped>
.section-card {
  background: #1e293b;
  border-radius: 14px;
  padding: 16px 18px;
  margin-bottom: 12px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin: 0;
}

.section-badge {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  background: #0f172a;
  padding: 2px 8px;
  border-radius: 99px;
  transition: all 0.2s;
}

.section-badge.complete {
  background: #14532d;
  color: #4ade80;
}
</style>
