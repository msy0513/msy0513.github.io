(() => {
  const bar = document.querySelector('.topbar')
  const strip = bar.querySelector('.sections')
  const links = Array.from(strip.querySelectorAll('a'))
  const targets = links.map(link => document.getElementById(link.hash.slice(1)))
  const language = bar.querySelector('.language a')
  let current = -1

  // Only move the section strip. The language control stays in place.
  function reveal(index) {
    if (strip.scrollWidth <= strip.clientWidth) return
    const bounds = strip.getBoundingClientRect()
    const item = links[index].getBoundingClientRect()
    if (index === 0) strip.scrollLeft = 0
    else if (item.left < bounds.left) strip.scrollLeft += item.left - bounds.left - 12
    else if (item.right > bounds.right) strip.scrollLeft += item.right - bounds.right + 12
  }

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
    else links[0].removeAttribute('aria-current')
    current = active
    links[current].setAttribute('aria-current', 'location')
    language.hash = current ? links[current].hash : ''
    reveal(current)
  }

  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('hashchange', update)
  window.addEventListener('resize', () => { update(); reveal(current) })
  window.addEventListener('load', () => { update(); reveal(current) })
  update()
})()
