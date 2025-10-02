async function loadGSAP() {
  const gsap = await import('https://cdn.skypack.dev/gsap@3.13.0')
  const ScrollTrigger = await import('https://cdn.skypack.dev/gsap@3.13.0/ScrollTrigger')
  const SplitText = await import('https://cdn.skypack.dev/gsap@3.13.0/SplitText')
  return { gsap: gsap.default, ScrollTrigger: ScrollTrigger.default, SplitText: SplitText.default }
}

const { gsap, ScrollTrigger, SplitText } = await loadGSAP()
console.log('Hero pilot optimized only for desktop'.toUpperCase())

const pilot = document.querySelector('.container-pilot')
const headerText = document.getElementById('header-text')
const tireLeft = document.querySelector('.container-tire-1')
const tireRight = document.querySelector('.container-tire-2')

gsap.registerPlugin(SplitText)
const tl = gsap.timeline()
const headerSplit = new SplitText(headerText, { type: "chars" })

gsap.set(headerText, { y: "150%", scale: .5 })

tl
  .from(pilot, {
    y: 200,
    scale: 3.5,
    alpha: 0,
    duration: 1,
    ease: "power4.out"
  })
  .from(headerSplit.chars, {
    alpha: 0,
    stagger: 0.05,
    duration: 1,
    ease: "power4.out"
  }, "-=0.5")
  .to(headerText, {
    scale: .9,
    y: 0,
    duration: 1,
    color: "#e09f3e",
    ease: "power4.out"
  })
  .to(pilot, {
    scale: 2.3,
    duration: 1,
    ease: "power4.out"
  }, "<")
  .from(tireLeft, {
    y: 200,
    alpha: 0,
    x: 200,
    scale: .6,
    duration: .6,
    ease: "power4.out"
  }, "-=0.5")
  .from(tireRight, {
    y: 200,
    x: -200,
    alpha: 0,
    scale: .6,
    duration: .6,
    ease: "power4.out"
  }, "<")
  .to(tireRight, {
    y: 10,
    yoyo: true,
    repeat: -1,
    duration: 2,
  })
  .to(tireLeft, {
    y: 10,
    yoyo: true,
    repeat: -1,
    duration: 2,
  }, "<")
