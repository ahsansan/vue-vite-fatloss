<script setup>
defineProps({
  label: { type: String, required: true },
  modelValue: { type: Boolean, default: false },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <label class="checklist-item" :class="{ checked: modelValue }">
    <input
      type="checkbox"
      :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="checkmark">
      <svg v-if="modelValue" viewBox="0 0 12 10" fill="none">
        <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
    <span class="label-text">{{ label }}</span>
  </label>
</template>

<style scoped>
.checklist-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  cursor: pointer;
  border-bottom: 1px solid #1e293b;
  min-height: 48px;
  transition: opacity 0.2s;
}

.checklist-item:last-child {
  border-bottom: none;
}

.checklist-item input[type='checkbox'] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.checkmark {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 2px solid #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
  background: transparent;
}

.checklist-item.checked .checkmark {
  background: #22c55e;
  border-color: #22c55e;
  color: #fff;
}

.checkmark svg {
  width: 12px;
  height: 10px;
}

.label-text {
  font-size: 15px;
  color: #cbd5e1;
  line-height: 1.4;
  transition: color 0.15s;
}

.checklist-item.checked .label-text {
  color: #64748b;
  text-decoration: line-through;
}
</style>
