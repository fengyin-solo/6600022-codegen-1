<template>
  <div v-if="store.isKeyMovesReplaying && store.activePuzzle" class="bg-gray-900 rounded-xl p-4 border border-purple-700/50">
    <h3 class="text-lg font-bold text-purple-400 mb-3">关键手回放</h3>

    <div class="text-center mb-2">
      <span class="text-gray-400 text-sm">
        第 {{ store.keyMovesReplayIndex }} / {{ store.activePuzzle.keyMoves.length }} 手
      </span>
    </div>

    <div v-if="currentKeyMove" class="bg-purple-900/30 rounded-lg p-3 mb-3 text-center border border-purple-700/50">
      <span class="text-sm text-purple-200">{{ currentKeyMove.label }}</span>
    </div>

    <div class="w-full bg-gray-800 rounded-full h-2 mb-4">
      <div
        class="bg-purple-500 h-2 rounded-full transition-all"
        :style="{ width: `${(store.keyMovesReplayIndex / store.activePuzzle.keyMoves.length) * 100}%` }"
      />
    </div>

    <div class="flex items-center justify-center gap-2 mb-4">
      <button @click="store.keyMovesGoToStart()" class="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 text-gray-300 transition-colors" title="回到开始">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>
      </button>
      <button @click="store.keyMovesStepBack()" class="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 text-gray-300 transition-colors" title="上一步">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      </button>
      <button @click="store.toggleKeyMovesPlay()" class="p-3 bg-purple-600 rounded-lg hover:bg-purple-500 text-white transition-colors" :title="store.isKeyMovesReplaying ? '暂停' : '播放'">
        <svg v-if="!playing" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>
      </button>
      <button @click="store.keyMovesStepForward()" class="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 text-gray-300 transition-colors" title="下一步">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </button>
      <button @click="store.keyMovesGoToEnd()" class="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 text-gray-300 transition-colors" title="跳到结尾">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/></svg>
      </button>
    </div>

    <button
      @click="store.stopKeyMovesReplay()"
      class="w-full py-2 bg-red-600/20 border border-red-600/50 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors text-sm"
    >
      退出回放
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGameStore } from '../store/game';

const store = useGameStore();

const currentKeyMove = computed(() => {
  if (!store.activePuzzle || store.keyMovesReplayIndex === 0) return null;
  return store.activePuzzle.keyMoves[store.keyMovesReplayIndex - 1] || null;
});

const playing = computed(() => store.isKeyMovesReplaying);
</script>
