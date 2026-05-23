<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Prakiraan Cuaca Jakarta</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Prakiraan Cuaca Jakarta</ion-title>
        </ion-toolbar>
      </ion-header>

      <div v-if="loading && !entries.length" class="state-container">
        <ion-spinner name="crescent" />
        <p>Memuat data cuaca...</p>
      </div>

      <div v-else-if="error" class="state-container">
        <ion-text color="danger">
          <p>{{ error }}</p>
        </ion-text>
        <ion-button @click="loadForecast">Coba lagi</ion-button>
      </div>

      <ion-refresher slot="fixed" @ionRefresh="handleRefresh($event)">
        <ion-refresher-content />
      </ion-refresher>

      <ion-list v-if="entries.length">
        <template v-for="group in groupedForecast" :key="group.dateLabel">
          <ion-item-divider sticky>
            <ion-label>{{ group.dateLabel }}</ion-label>
          </ion-item-divider>
          <ion-item v-for="entry in group.items" :key="entry.time">
            <ion-label slot="start">{{ formatHourLabel(entry.time) }}</ion-label>
            <ion-badge slot="end" :color="getTemperatureColor(entry.temperature)">
              {{ entry.temperature.toFixed(1) }} °C
            </ion-badge>
          </ion-item>
        </template>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import {
  IonBadge,
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonItemDivider,
  IonLabel,
  IonList,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import type { RefresherCustomEvent } from '@ionic/vue';
import { fetchHourlyForecast } from '../services/weather-service';
import {
  formatHourLabel,
  getTemperatureColor,
  groupByDate,
} from '../composables/use-grouped-forecast';
import type { HourlyEntry } from '../types/weather';

const entries = ref<HourlyEntry[]>([]);
const loading = ref(false);
const error = ref('');

const groupedForecast = computed(() => groupByDate(entries.value));

async function loadForecast() {
  loading.value = true;
  error.value = '';
  try {
    entries.value = await fetchHourlyForecast();
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Gagal memuat data cuaca';
  } finally {
    loading.value = false;
  }
}

async function handleRefresh(event: RefresherCustomEvent) {
  await loadForecast();
  event.target.complete();
}

onMounted(() => {
  loadForecast();
});
</script>

<style scoped>
.state-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 48px 24px;
  text-align: center;
}
</style>
