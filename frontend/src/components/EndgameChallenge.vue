<template>
  <div class="bg-gray-900 rounded-xl p-4 border border-gray-700">
    <h3 class="text-lg font-bold text-amber-400 mb-3">残局挑战</h3>

    <div v-if="showPuzzleList">
      <div class="space-y-2 max-h-96 overflow-y-auto">
        <div
          v-for="puzzle in store.availablePuzzles"
          :key="puzzle.id"
          class="bg-gray-800 rounded-lg p-3 cursor-pointer hover:bg-gray-700 transition-colors border border-gray-700 relative"
          @click="store.loadPuzzle(puzzle)"
        >
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-sm font-medium text-white">{{ puzzle.name }}</span>
                <span
                  class="text-xs px-1.5 py-0.5 rounded"
                  :class="difficultyClass(puzzle.difficulty)"
                >{{ difficultyLabel(puzzle.difficulty) }}</span>
                <span
                  class="text-xs px-1.5 py-0.5 rounded"
                  :class="puzzle.type === 'win' ? 'bg-green-900 text-green-300' : 'bg-blue-900 text-blue-300'"
                >{{ puzzle.type === 'win' ? '必胜' : '必防' }}</span>
              </div>
              <div class="text-xs text-gray-500 mt-1">{{ puzzle.description }}</div>
            </div>
            <span v-if="store.completedPuzzles.has(puzzle.id)" class="text-green-400 text-lg leading-none">&#10003;</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else>
      <div class="mb-3">
        <div class="flex items-center gap-2 mb-1">
          <span class="text-sm font-medium text-white">{{ store.activePuzzle!.name }}</span>
          <span
            class="text-xs px-1.5 py-0.5 rounded"
            :class="store.activePuzzle!.type === 'win' ? 'bg-green-900 text-green-300' : 'bg-blue-900 text-blue-300'"
          >{{ store.activePuzzle!.type === 'win' ? '必胜' : '必防' }}</span>
        </div>
        <p class="text-xs text-gray-400">{{ store.activePuzzle!.description }}</p>
      </div>

      <div v-if="store.status === 'challenge'" class="space-y-3">
        <div class="text-sm">
          <span class="text-gray-400">你执</span>
          <span class="ml-1" :class="store.activePuzzle!.playerColor === 1 ? 'text-gray-300' : 'text-white'">
            {{ store.activePuzzle!.playerColor === 1 ? '黑棋' : '白棋' }}
          </span>
          <span class="text-gray-500 mx-2">|</span>
          <span class="text-gray-400">手数</span>
          <span class="text-white ml-1">{{ store.challengeMoves.length }}</span>
        </div>

        <div v-if="store.isAiThinking" class="flex items-center gap-2 text-yellow-400 text-sm">
          <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
          AI 思考中...
        </div>

        <button
          @click="store.showHint = !store.showHint"
          class="w-full py-2 bg-amber-600/20 border border-amber-600/50 text-amber-400 rounded-lg hover:bg-amber-600/30 transition-colors text-sm"
        >
          {{ store.showHint ? '隐藏提示' : '查看提示' }}
        </button>
        <div v-if="store.showHint" class="bg-amber-900/30 rounded-lg p-3 text-sm text-amber-200 border border-amber-700/50">
          {{ store.activePuzzle!.hint }}
        </div>

        <div class="flex gap-2">
          <button
            @click="store.resetChallenge()"
            class="flex-1 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
          >
            重置棋局
          </button>
          <button
            @click="store.exitChallenge()"
            class="flex-1 py-2 bg-red-600/20 border border-red-600/50 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors text-sm"
          >
            退出挑战
          </button>
        </div>
      </div>

      <div v-if="store.status === 'finished' && store.activePuzzle" class="space-y-3">
        <div
          class="rounded-lg p-4 text-center border"
          :class="store.challengePassed
            ? 'bg-green-900/30 border-green-600/50'
            : 'bg-red-900/30 border-red-600/50'"
        >
          <div class="text-lg font-bold" :class="store.challengePassed ? 'text-green-400' : 'text-red-400'">
            {{ store.challengePassed ? '过关！' : '挑战失败' }}
          </div>
          <div class="text-sm mt-1" :class="store.challengePassed ? 'text-green-300' : 'text-red-300'">
            {{ store.challengePassed ? '你找到了正确的解法！' : '再试一次，找到必胜/必防的关键手！' }}
          </div>
        </div>

        <button
          v-if="store.challengePassed"
          @click="store.startKeyMovesReplay()"
          class="w-full py-2 bg-purple-600/20 border border-purple-600/50 text-purple-400 rounded-lg hover:bg-purple-600/30 transition-colors text-sm"
        >
          查看关键手回放
        </button>

        <div class="flex gap-2">
          <button
            @click="store.resetChallenge()"
            class="flex-1 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
          >
            重新挑战
          </button>
          <button
            @click="store.exitChallenge()"
            class="flex-1 py-2 bg-red-600/20 border border-red-600/50 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors text-sm"
          >
            退出挑战
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useGameStore } from '../store/game';

const store = useGameStore();

const showPuzzleList = computed(() => {
  if (!store.activePuzzle) return true;
  if (store.isKeyMovesReplaying) return true;
  if (store.status !== 'challenge' && store.status !== 'finished') return true;
  return false;
});

function difficultyClass(d: string): string {
  return d === 'easy' ? 'bg-green-900 text-green-300' : d === 'medium' ? 'bg-yellow-900 text-yellow-300' : 'bg-red-900 text-red-300';
}

function difficultyLabel(d: string): string {
  return d === 'easy' ? '简单' : d === 'medium' ? '中等' : '困难';
}
</script>
