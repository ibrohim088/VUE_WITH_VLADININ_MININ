let interval
let defaultColor

const mouseOverHandler = e => e.target.style.color = 'red'

const mouseOutHandler = e => e.target.style.color = defaultColor

export default {
  
  mounted(el, binding) {
    defaultColor = binding.value

    console.group('Mounted: ')
    console.log('mounted:', el);
    console.log('mounted:', binding);
    console.log('mounted:', binding.oldValue);
    console.log('mounted:', binding.value);
    console.log('mounted:', binding.modifiers);

    console.groupEnd()
    el.style[binding.arg] = binding.value


    // if (binding.modifiers.blink) {
    //   let flag = true
    //   interval = setInterval(() => {
    //     el.style.color = flag ? '#fff' : binding.value
    //     flag = !flag
    //   }, 500)
    // }


    if (binding.modifiers.hover) {
      el.addEventListener('mouseover', mouseOverHandler)
      el.addEventListener('mouseout', mouseOutHandler)
    }
  },

  updated(el, binding) {
    console.group('Updated: ')
    console.log('update: ', el);
    console.log('update: ', binding);

    console.groupEnd()
    el.style[binding.arg] = binding.value
  },

  unmounted() {
    console.log('unmounted');

    if (interval) {
      clearInterval(interval)
    }
  },
}