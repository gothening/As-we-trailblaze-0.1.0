ServerEvents.recipes(event => {
    // phone 有序配方（玻璃 + 三色染料 + 铁锭 + 红石），tablet 有序配方（8 铁锭 + phone），移除后均不可合成。
    event.remove({ output: 'mcphone:phone' })
    event.remove({ output: 'mcphone:tablet' })
})
