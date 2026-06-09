<script setup lang="ts">
import Default from "@/layouts/Default.vue";
import { Form, useForm } from "@inertiajs/vue3";
import Button from '@/components/ui/button/Button.vue'

defineOptions({
    layout: Default,
})

const Form = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
})

const submit = () => {
    Form.post(route('register.post'))
}
</script>

<template>
    <div class="flex items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full">
        <form @submit.prevent="submit" class="w-[30%] h-max p-5 flex flex-col gap-5">
            <div class="text-2xl font-bold">Register</div>
            
            <div>
                <input type="text" placeholder="Name" class="w-full h-14 rounded-full border-1 border-primary/20 bg-white/3 p-4" v-model="Form.name">
                <small class="text-red-500 mt-3"> {{ Form.errors.name }}</small>
            </div>

            <div>
                <input type="email" placeholder="Email" class="w-full h-14 rounded-full border-1 border-primary/20 bg-white/3 p-4" v-model="Form.email">
                <small class="text-red-500 mt-3"> {{ Form.errors.email }}</small>
            </div>
                
            <div>
                <input type="password" placeholder="Password" class="w-full h-14 rounded-full border-1 border-primary/20 bg-white/3 p-4" v-model="Form.password">
                <small class="text-red-500 mt-3"> {{ Form.errors.password }}</small>
            </div>
            <div>
                <input type="password" placeholder="Confirm Password" class="w-full h-14 rounded-full border-1 border-primary/20 bg-white/3 p-4" v-model="Form.password_confirmation">
                <small class="text-red-500 mt-3"> {{ Form.errors.password_confirmation }}</small>
            </div>
            
            <Button type="submit" class="w-full h-14 rounded-full">Register</Button>
            
        </form>
    </div>
</template>
