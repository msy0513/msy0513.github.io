(() => {
  const menu = document.querySelector('.menu-toggle')
  const bar = document.querySelector('.topbar')
  const links = Array.from(document.querySelectorAll('.sections a'))
  const targets = links.map(link => document.getElementById(link.hash.slice(1)))
  const language = document.querySelector('.language a')
  const mobile = window.matchMedia('(max-width: 840px)')

  function expand(open) {
    menu.setAttribute('aria-expanded', String(open))
  }
  function resize() {
    menu.hidden = !mobile.matches
    expand(false)
    update()
  }

  let current = -1
  function update() {
    const line = bar.offsetHeight + 40
    let active = 0
    targets.forEach((target, i) => {
      if (target.getBoundingClientRect().top <= line) active = i
    })
    // Several of the final sections can be visible together at the end.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      const requested = links.findIndex(link => link.hash === location.hash)
      active = requested >= active ? requested : links.length - 1
    }
    if (current === active) return
    if (current >= 0) links[current].removeAttribute('aria-current')
    current = active
    links[current].setAttribute('aria-current', 'location')
    language.hash = current ? links[current].hash : ''
  }

  menu.addEventListener('click', () => expand(menu.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) expand(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      expand(false)
      menu.focus()
    }
  })
  bar.addEventListener('focusout', e => {
    if (!bar.contains(e.relatedTarget)) expand(false)
  })
  mobile.addEventListener('change', resize)
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('hashchange', update)
  window.addEventListener('resize', update)
  window.addEventListener('load', update)
  resize()
})()
