<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { type WeatherResponse, getWeather } from "@/services/weatherService"; 
// Se não tiver alias "@", ajuste para "../services/weatherService" ou "../../services/weatherService"
const dateTime = ref<string>("");

function updateDateTime() {
  const now = new Date();
  // Formata para dia/mês/ano horas:minutos:segundos
  dateTime.value = now.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "medium",
  });
}

let intervalId: number;

onMounted(() => {
  updateDateTime(); // inicializa
  intervalId = window.setInterval(updateDateTime, 1000); // atualiza a cada segundo
});

onUnmounted(() => {
  clearInterval(intervalId); // limpa quando o componente desmonta
});



const weather = ref<WeatherResponse | null>(null);

onMounted(async () => {
  weather.value = await getWeather("São Paulo");
});
</script>

<template>
  <div v-if="weather">
    <h2>{{ weather?.name }}</h2>
    <p>Temperatura: {{ weather?.main?.temp }} °C</p>
    <p>Umidade: {{ weather?.main?.humidity }}%</p>
    <p>Condição: {{ weather?.weather?.[0]?.description }}</p>
    <img
      v-if="weather?.weather?.[0]?.icon"
      :src="`https://openweathermap.org/img/wn/${weather?.weather?.[0]?.icon}@2x.png`"
      alt="Ícone do clima"
    />
    
      <h2><p>{{ dateTime }}</p></h2> 

    <br/>
    
    <iframe width="560" height="315" src="https://www.youtube.com/embed/ZqjLbR9EMvM?si=VvmhpyY8U1ggz9y8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>
</template>



