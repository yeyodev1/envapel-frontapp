<script setup lang="ts">
// Logotipo oficial que entregó el cliente (PNG del paquete Envapel_HTML).
// Sobre fondos oscuros va dentro de una placa blanca para respetar sus colores.
withDefaults(defineProps<{ tone?: 'dark' | 'light' }>(), { tone: 'dark' })
</script>

<template>
  <span class="logo" :class="`logo--${tone}`">
    <img class="logo__img" src="/images/envapel-logo.png" alt="Envapel" width="398" height="240" />
  </span>
</template>

<style scoped lang="scss">
.logo {
  display: inline-flex;

  &__img {
    width: auto;
    height: 3rem;

    @include from('lg') {
      height: 4rem;
    }
  }

  &--light {
    padding: 0.4rem 0.7rem;
    background: #fff;
  }
}
</style>
