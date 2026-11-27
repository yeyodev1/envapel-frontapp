<script setup lang="ts">
// Mismo orden que la maqueta del cliente. El inicio presenta y deriva: el detalle vive en las páginas de cada sección
// (productos, aplicaciones, características, inocuidad, nosotros, contacto).
import HeroSection from '@/components/home/HeroSection.vue'
import ProductsSection from '@/components/home/ProductsSection.vue'
import CertSection from '@/components/home/CertSection.vue'
import BackingSection from '@/components/home/BackingSection.vue'
import CtaBand from '@/components/shared/CtaBand.vue'
</script>

<template>
  <div class="home">
    <HeroSection />
    <CertSection />
    <ProductsSection />
    <BackingSection />
    <CtaBand
      eyebrow="Hablemos de su próximo empaque"
      title="Su producto. Nuestra especialidad."
      text="Comparta los requisitos de su operación. Nuestro equipo le ayudará a definir la estructura y presentación del saco."
      label="Solicitar cotización"
    />
  </div>
</template>
