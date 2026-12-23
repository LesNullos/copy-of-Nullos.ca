// The page of each new game inside the site. The short names are what the site's compiled code calls Vue's functions.
import { Ao as onMounted, Ft as soundSetting, Rt as soundState, ko as onBeforeUnmount, Mo as openBlock, g as haptics, oo as useRouter, or as useCollection, qo as ref, wo as defineComponent, yo as createElementBlock } from '../assets/index-BoLM1i0I.js'

const sound = {
  get on() {
    return soundState.on
  },
  set on(value) {
    if (value !== soundState.on) soundSetting.setOn(value)
  },
}

export const gamePage = ({ id, title }) =>
  defineComponent({
    name: 'NewGamePage',
    setup() {
      const el = ref()
      const router = useRouter()
      const { refresh } = useCollection()
      let remove
      let left = false
      onMounted(async () => {
        try {
          const { mount } = await import('./app.js')
          if (!left) remove = mount(el.value, id, { title, feel: haptics, quit: () => router.push('/games'), sound })
        } catch (e) {
          console.error(e)
          if (!left) el.value.textContent = "Couldn't load the game. Reload the page to try again."
        }
      })
      onBeforeUnmount(() => {
        left = true
        remove?.()
        // So a milestone you reached shows up right away
        void refresh()
      })
      return () => (openBlock(), createElementBlock('div', { ref: el }, null, 512))
    },
  })
