<script setup lang="ts">
import Default from "@/layouts/Default.vue";
import { InfiniteScroll, router, useForm, usePage, useRemember } from "@inertiajs/vue3";
import { WhenVisible } from '@inertiajs/vue3'
import Button from '../components/ui/button/Button.vue'
import { Search } from 'lucide-vue-next';
import { computed, nextTick, onMounted, ref } from "vue";
import { useWindowScroll } from "@vueuse/core";

defineOptions({
    layout: Default,
})



onMounted(async () => {
    await nextTick()
    startInput.value?.focus()


})

const {x,y} = useWindowScroll({behavior: 'smooth'})

const messages = ref([])

const page = usePage();
const model = computed(() => page.props.model)




const form = useForm({
    message: '',
    model: model.value
})

const isSending = ref(false)


const input = ref(null);
const startInput = ref(null)


const submit = async () => {
  const prompt = form.message.trim()
  if (!prompt || form.processing) return

  isSending.value = true

  messages.value.push({ message: prompt, sender: 'user' })

  form.post(route('ask.post'), {
    preserveScroll: true,
    replace: true,
    preserveState: true,
  })


}




</script>

<template>
    <div class="w-full relative  max-w-6xl mx-auto px-4 pt-20   " :class="messages.length == 0 ? 'flex h-screen pb-4 items-center justify-center' : 'flex pb-25 h-full flex-col gap-3 shrink-0'">
        <div class="flex flex-col gap-4" v-if="messages.length == 0">
            <div class="text-2xl font-bold ">
                <span class="font-normal">Welcome, </span> {{ page.props.auth.user.name }}
            </div>

            <div class="w-[40vw] h-full relative flex items-center ">
                <input ref="startInput" placeholder="Type your message" v-model="form.message" type="text" class="w-full  h-14 rounded-full border-1 border-primary/20 bg-white/3 p-4 pe-20" @keyup.enter="submit">
                <Button class="absolute end-2 rounded-full aspect-square h-10  " @click="submit"> <Search /> </Button>
            </div>
            
        </div>

        <div v-else v-for="(msg, index) in messages" :key="index" class="h-max w-full  shrink-0" :class="msg.sender == 'user' ? 'flex justify-end' : 'flex justify-start'" >
            <div class="w-max h-max px-4 py-2 rounded-3xl max-w-[60%]   " :class="msg.sender == 'user' ? 'rounded-ee-none bg-primary' : 'rounded-es-none bg-white/10'">
                {{ msg.message }}
            </div>
        </div>
        <div v-if="isSending" class="w-max h-max px-4 py-2 rounded-3xl max-w-[60%] rounded-es-none bg-white/10   " >
            Thinking...
        </div>

        <div v-show="messages.length > 0" class="fixed w-[40vw] rounded-full bottom-5 backdrop-blur-3xl left-1/2 transform -translate-x-1/2 flex items-center ">
            <input ref="input" v-model="form.
            message" placeholder="Type your message" type="text" class="w-full  h-14 rounded-full border-1 border-primary/20 bg-white/3 p-4 pe-20" @keyup.enter="submit">
            <Button :disabled="isSending" class="absolute end-2 rounded-full aspect-square h-10  " @click="submit"> <Search /> </Button>
        </div>
    </div>
</template>

