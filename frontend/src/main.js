import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import 'vant/lib/index.css'
import './assets/css/global.css'
import {
  NavBar,
  Search,
  Cell,
  CellGroup,
  Tag,
  Button,
  Loading,
  Empty,
  Progress,
  Tabs,
  Tab,
  Tabbar,
  TabbarItem
} from 'vant'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(NavBar)
app.use(Search)
app.use(Cell)
app.use(CellGroup)
app.use(Tag)
app.use(Button)
app.use(Loading)
app.use(Empty)
app.use(Progress)
app.use(Tabs)
app.use(Tab)
app.use(Tabbar)
app.use(TabbarItem)
app.mount('#app')
