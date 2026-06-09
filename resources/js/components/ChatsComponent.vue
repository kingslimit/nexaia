<template>
    <div class="fixed  h-screen w-max max-w-[10vw] pt-16 p-5 ">
        <div class="h-full  w-max max-w-[10vw] bg-white/10 p-3 flex  flex-col gap-3 overflow-y-auto rounded-2xl">
            <div @click="router.get(route('home'))" class="p-3 shrink-0 text-sm bg-white/20 rounded-lg line-clamp-1 whitespace-nowrap truncate hover:bg-white/40 cursor-pointer transition-all  ">
             New Chat
            </div>
            <div @click="router.get(route('chat', chat.id))" v-for="chat in page.props.auth.chats" :key="chat.id" class="p-3 shrink-0 text-sm bg-white/20 rounded-lg whitespace-nowrap hover:bg-white/40 cursor-pointer transition-all flex items-center justify-between group">
              <span class="truncate">{{ chat.name }}</span>
              <button @click.stop="router.delete(route('chat.delete', chat.id))" class="text-red-500 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity ml-2 focus:outline-none" title="Delete chat">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
        </div>
    </div>

</template>
<script setup>
import { Link, router, usePage } from '@inertiajs/vue3';

const page = usePage();


</script>
<style scoped>
    
</style>
