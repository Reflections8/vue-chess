import GamePage from "@/pages/game/ui/GamePage.vue";
import SettingsPage from "@/pages/settings/ui/SettingsPage.vue";
import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
    { path: '/', redirect: '/game' },
    { path: '/game', name: 'game', component: GamePage },
    { path: '/settings', name: 'settings', component: SettingsPage },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})