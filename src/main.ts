import { createApp } from 'vue'
import App from './App.vue'
import { count } from './directives/count'
import { year } from './data/metrics'
import './styles/main.css'

document.title = `Frontend Wrapped ${year}`
createApp(App).directive('count', count).mount('#app')
