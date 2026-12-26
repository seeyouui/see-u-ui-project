import App from './App'
// #ifndef MP
import SeeYouUI from "see-u-ui";
// #endif

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  // Mini programs resolve components via pages.json easycom. The 1.3.3
  // full entry pulls in a countdown slot the mini-program compiler rejects.
  // #ifndef MP
  app.use(SeeYouUI)
  // #endif
  return {
    app
  }
}
// #endif
