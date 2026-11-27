<script setup lang="ts">
import { site } from '@/config/site'
import type { IconName } from '@/config/icons'
import BaseIcon from '@/components/ui/BaseIcon.vue'
</script>

<template>
  <section class="backing">
    <div class="backing__inner">
      <header class="section-head section-head--center">
        <p class="section-head__eyebrow">{{ site.backing.eyebrow }}</p>
        <h2 class="section-head__title">{{ site.backing.title }}</h2>
      </header>
      <ul class="backing__list">
        <li v-for="item in site.backing.items" :key="item.tag" class="backing__item">
          <BaseIcon :name="item.icon as IconName" class="backing__icon" />
          <span class="backing__tag">{{ item.tag }}</span>
          <h3 class="backing__title">{{ item.title }}</h3>
          <p class="backing__text">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.backing {
  padding-block: $space-section;
  background: $sand;
  border-block: 1px solid $line;

  &__inner {
    @include container(1160px);
  }

  &__list {
    @include flex-cards(220px, 2rem);
    list-style: none;
  }

  &__item {
    @include flex(column, center, flex-start, 0.5rem);
    text-align: center;
  }

  &__icon {
    font-size: 2rem;
    color: $forest;
    margin-bottom: 0.5rem;
  }

  &__tag {
    font-size: $text-xs;
    color: $ink-muted;
  }

  &__title {
    font-size: $text-lg;
    color: $forest;
  }

  &__text {
    font-size: $text-sm;
    color: $ink-soft;
  }
}
</style>
