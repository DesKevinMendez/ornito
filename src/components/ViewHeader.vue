<template>
  <div>
    <!-- Top Section -->
    <div class="flex items-start justify-between gap-4 flex-col md:flex-row">
      <!-- Left Header -->
      <div class="space-y-2">
        <h1 class="text-3xl font-bold text-view-header-title-text-light dark:text-view-header-title-text-dark">{{ title }}</h1>
        <div class="flex flex-col items-start gap-2 md:flex-row md:items-center">
          <span class="text-view-header-subtitle-text-light dark:text-view-header-subtitle-text-dark text-sm">{{ subtitle }}</span>
          <Badge v-if="badgeText" variant="neutral" text="sm">
            {{ badgeText }}
          </Badge>
        </div>
      </div>

      <!-- Filter/Sort Options -->
      <div class="flex items-center space-x-3">
        <slot name="right" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

interface ViewHeaderProps {
  subtitle: string;
  title: string;
  badgeText?: string;
}

defineProps<ViewHeaderProps>();
</script>
