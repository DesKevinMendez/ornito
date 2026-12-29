<template>
  <div class="flex -space-x-2">
    <div
      v-for="(user, index) in users"
      :key="index"
      class="relative"
    >
      <div
        class="w-8 h-8 rounded-full bg-avatar-bg-light dark:bg-avatar-bg-dark flex items-center justify-center text-avatar-text-light dark:text-avatar-text-dark text-xs font-medium border-2 border-avatar-light dark:border-avatar-dark"
        :style="{ zIndex: users.length - index }"
      >
        {{ user.initials }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface User {
  initials: string;
  name: string;
}

interface Props {
  users: User[];
}

defineProps<Props>();
</script>
