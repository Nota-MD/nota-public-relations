<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import { onMounted, onUnmounted, ref } from "vue";

const { Layout } = DefaultTheme;
const notice = ref<HTMLElement | null>(null);
let observer: ResizeObserver | null = null;

function syncNoticeHeight(): void {
  const height = notice.value?.offsetHeight ?? 0;
  document.documentElement.style.setProperty("--vp-layout-top-height", `${height}px`);
}

onMounted(() => {
  syncNoticeHeight();
  if (typeof ResizeObserver !== "undefined" && notice.value) {
    observer = new ResizeObserver(syncNoticeHeight);
    observer.observe(notice.value);
  }
  window.addEventListener("resize", syncNoticeHeight);
});

onUnmounted(() => {
  observer?.disconnect();
  window.removeEventListener("resize", syncNoticeHeight);
  document.documentElement.style.removeProperty("--vp-layout-top-height");
});
</script>

<template>
  <Layout>
    <template #layout-top>
      <aside ref="notice" class="nota-notice" role="note" lang="zh-CN">
        2027将至。作为一个初中生，我可能暂时很难继续维护Nota了。至少到中考结束前（27年7月），此项目可能暂时停更。我打算做一点更轻松的。比如，LaTeX编辑器？不过，谢谢大家了！
      </aside>
    </template>
  </Layout>
</template>
