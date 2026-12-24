// For the site's own four games: the milestone you're closest to with the list of all of them, and the friend to beat in BK Bird and Jockey Road.
import { Ao as onMounted, Co as createVNode, Or as leaders, Vo as watch, go as createElementVNode, ho as computed, ko as onBeforeUnmount, mo as Teleport, or as useAccount, qo as ref, zt as useMilestones } from '../assets/index-BoLM1i0I.js'

const h = createElementVNode
const TIERS = { uncommon: '#5fd0b4', rare: '#70acfe', epic: '#c891f3', lore: '#ffa24b', gooner: '#ff9cdd', crown: '#ffe927' }

const css = `
.next-goal{position:relative;display:flex;align-items:center;gap:.4rem;width:100%;min-height:1.75rem;color:#000;font-size:.75rem;font-weight:700;line-height:1.2;text-align:left;cursor:pointer}
.next-goal::after{content:"";position:absolute;inset:-.4rem 0}
.next-goal b{flex:none;font-weight:900;font-variant-numeric:tabular-nums}
.next-goal>span:first-of-type{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.next-goal-box{width:100%;max-width:24rem;margin-inline:auto;padding:0 .75rem;border:3px solid #000;border-radius:999px;background:#fff}
/* A phone on its side has no room for it */
@media (max-height:480px){.next-goal,.next-goal-box{display:none}}
/* On a low screen, the bets come first */
@media (max-height:760px){.felt .next-goal-box{order:9}}
.goal-bar{display:block;flex:none;height:.5rem;overflow:hidden;border-radius:99px;background:rgba(0,0,0,.15)}
.next-goal .goal-bar{width:3.5rem;margin-left:auto}
.goal-bar i{display:block;height:100%;border-radius:99px;background:#5fd0b4;transform-origin:left}
.goals-back{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.6);color:#000;text-align:left;touch-action:auto}
.goals-sheet{width:100%;max-width:28rem;max-height:88svh;overflow-y:auto;overscroll-behavior:contain;padding:1rem 1rem calc(1rem + env(safe-area-inset-bottom));border:3px solid #000;border-bottom:0;border-radius:1.5rem 1.5rem 0 0;background:#fff}
@media (min-width:64rem){.goals-back{align-items:center}.goals-sheet{border-bottom:3px solid #000;border-radius:1.5rem}}
.goals-top{display:flex;align-items:center;justify-content:space-between;gap:.5rem}
.goals-top h2{padding-top:.12em;font-family:tusker-7600,Impact,sans-serif;font-size:min(1.7rem,6.2vw);line-height:1.15;text-transform:uppercase;white-space:nowrap}
.goals-top button{flex:none;min-height:2.75rem;padding:0 1rem;border:3px solid #000;border-radius:.75rem;font-weight:900;cursor:pointer}
.goals-sheet p{margin-top:.25rem;color:rgba(0,0,0,.6);font-size:.875rem;font-weight:700}
.goals-sheet li{margin-top:.5rem;padding:.5rem .75rem;border:3px solid #000;border-radius:1rem}
.goals-sheet li>div{display:flex;align-items:center;gap:.5rem;line-height:1.25}
.goals-sheet li>div>span{flex:1;min-width:0}
.goals-sheet li b{font-weight:900;font-variant-numeric:tabular-nums}
.goals-sheet li small{display:block;color:rgba(0,0,0,.7);font-size:.75rem;font-weight:700}
.goals-sheet .goal-bar{margin-top:.4rem}
.rival{pointer-events:none;position:absolute;inset-inline:0;top:4.25rem;display:flex;justify-content:center}
.rival span{max-width:80%;overflow:hidden;padding:.1rem .7rem;border:3px solid #000;border-radius:99px;background:#fff;color:#000;font-size:.8125rem;font-weight:900;text-overflow:ellipsis;white-space:nowrap}
.rival .rival-passed{background:#5fd0b4;font-size:1rem;animation:rival .35s ease-out}
.rival-after{color:#000;font-size:.875rem;font-weight:900}
@keyframes rival{0%{transform:scale(.6)}60%{transform:scale(1.12)}}
@media (prefers-reduced-motion:reduce){.rival .rival-passed{animation:none}}
`
document.head.append(Object.assign(document.createElement('style'), { textContent: css }))

const bar = (goal, color) => h('span', { class: 'goal-bar', 'aria-hidden': 'true' }, [h('i', { style: { transform: `scaleX(${goal.have / goal.need})`, background: color } })])

/** `game` is the group of the milestones: bird, jockey, slots or baccarat. `box` gives it its own frame, for on top of a picture. */
export const SiteGoals = {
  props: ['game', 'box'],
  setup(props) {
    const { mine } = useAccount()
    const { list } = useMilestones()
    const open = ref(false)
    const goals = computed(() => list.value.filter((goal) => goal.group === props.game))
    const isDone = (goal) => goal.claimed || goal.have >= goal.need
    const next = computed(() => goals.value.filter((goal) => !isDone(goal) && !goal.id.endsWith('-card')).sort((a, b) => b.have / b.need - a.have / a.need)[0])
    const onKey = (e) => {
      if (e.key === 'Escape') open.value = false
    }
    onMounted(() => window.addEventListener('keydown', onKey))
    onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
    const sheet = () =>
      h('div', { class: 'goals-back', onClick: (e) => e.target === e.currentTarget && (open.value = false) }, [
        h('div', { class: 'goals-sheet', role: 'dialog', 'aria-label': 'Milestones' }, [
          h('div', { class: 'goals-top' }, [
            h('h2', null, `Milestones ${goals.value.filter(isDone).length}/${goals.value.length}`),
            h('button', { type: 'button', onClick: () => (open.value = false) }, 'Close'),
          ]),
          h('p', null, 'A free Shack Pack for each. Collect them in your binder.'),
          h('ul', null, goals.value.map((goal) => {
            const color = TIERS[goal.tier] ?? '#5fd0b4'
            return h('li', { key: goal.id, style: { background: isDone(goal) ? color : '#fff' } }, [
              h('div', null, [h('span', null, [h('b', null, goal.title), h('small', null, goal.detail)]), h('b', null, isDone(goal) ? 'Done' : `${goal.have}/${goal.need}`)]),
              isDone(goal) ? null : bar(goal, color),
            ])
          })),
        ]),
      ])
    return () => {
      // Nothing to show until you're signed in and your cards are here
      if (!mine.value || !next.value) return null
      const goal = next.value
      // The title says it all, and is shorter. Not in baccarat
      const what = props.game === 'baccarat' ? goal.detail : goal.title
      return h('div', { class: props.box ? 'next-goal-box' : '' }, [
        h('button', { type: 'button', class: 'next-goal', 'aria-label': `Next milestone: ${goal.detail}. ${goal.have} of ${goal.need}. See them all`, onClick: () => (open.value = true) }, [
          h('b', null, 'Next:'), h('span', null, what), bar(goal), h('b', null, `${goal.have}/${goal.need}`),
        ]),
        // On the body: Baccarat zooms in on its page, and has its own letters
        open.value ? createVNode(Teleport, { to: 'body' }, [sheet()]) : null,
      ])
    }
  },
}

let asked
let askedAt = 0
/** Everyone else's best run, lowest first. The answer is kept for a minute: a new run doesn't ask again. */
async function rivalsOf(game, me) {
  if (!asked || Date.now() - askedAt > 60_000) {
    askedAt = Date.now()
    asked = leaders()
    asked.catch(() => (asked = undefined))
  }
  const all = (await asked)[game] ?? []
  return all.filter(({ id, best }) => id !== me && best > 0).sort((a, b) => a.best - b.best)
}
/** Who to beat, from the best runs of the others. `over` is after the run, in the card with the result. */
export const Rival = {
  props: ['game', 'score', 'over'],
  setup(props) {
    const { account } = useAccount()
    const rivals = ref([])
    const passed = ref('')
    let timer = 0
    const next = computed(() => rivals.value.find(({ best }) => best >= props.score))
    onMounted(async () => {
      try {
        rivals.value = await rivalsOf(props.game, account.user?.uid)
      } catch {
        // Only for fun: the game works without it
      }
    })
    watch(() => props.score, (now, before) => {
      if (now < before) return void (passed.value = '')
      const beaten = rivals.value.filter(({ best }) => best < now && best >= before).at(-1)
      if (!beaten) return
      passed.value = beaten.name
      clearTimeout(timer)
      timer = setTimeout(() => (passed.value = ''), 1600)
    })
    onBeforeUnmount(() => clearTimeout(timer))
    return () => {
      const left = next.value && next.value.best - props.score + 1
      const text = next.value && `${left}${props.game === 'jockey' ? ' km' : ' more'} to pass ${next.value.name}`
      if (props.over) return text ? h('p', { class: 'rival-after' }, text) : null
      if (!passed.value && !text) return null
      return h('div', { class: 'rival' }, [passed.value ? h('span', { key: passed.value, class: 'rival-passed', role: 'status' }, `You passed ${passed.value}!`) : h('span', null, text)])
    }
  },
}
export const siteGoals = (game, box) => createVNode(SiteGoals, { game, box })
export const rival = (game, score, over) => createVNode(Rival, { game, score, over }, null, 8, ['score'])
