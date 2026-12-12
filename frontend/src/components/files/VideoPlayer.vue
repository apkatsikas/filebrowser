<template>
  <video
    ref="videoPlayer"
    class="video-max"
    controls
    preload="auto"
    :autoplay="options?.autoplay"
    :src="source"
  >
    <track
      kind="subtitles"
      v-for="(sub, index) in subtitles"
      :key="index"
      :src="sub"
      :label="subLabel(sub)"
      :default="index === 0"
    />
    <p>
      Sorry, your browser doesn't support embedded videos, but don't worry, you
      can <a :href="source">download it</a>
      and watch it with your favorite video player!
    </p>
  </video>
</template>

<script setup lang="ts">
import { ref } from "vue";

const videoPlayer = ref<HTMLVideoElement | null>(null);

withDefaults(
  defineProps<{
    source: string;
    subtitles?: string[];
    options?: { autoplay?: boolean };
  }>(),
  {
    options: () => ({}),
  }
);

const subLabel = (subUrl: string) => {
  let url: URL;
  try {
    url = new URL(subUrl);
  } catch {
    url = new URL(subUrl, window.location.origin);
  }

  return decodeURIComponent(
    url.pathname
      .split("/")
      .pop()!
      .replace(/\.[^/.]+$/, "")
  );
};
</script>

<style scoped>
.video-max {
  width: 100%;
  height: 100%;
}
</style>
