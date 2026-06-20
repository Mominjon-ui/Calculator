let input = document.querySelector('.input')
let btns = document.querySelectorAll('.btn')
let plus = document.querySelector('.plus')
let minus = document.querySelector('.minus')
let Kop = document.querySelector('.Kop')
let devide = document.querySelector('.devide')
let clear = document.querySelector('.clear')
let teng = document.querySelector('.teng')

let birinchiSon = ''
let joriyAmal = null
let ekranTozalanishiKerak = false

// Raqamlar bosilganda
btns.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (ekranTozalanishiKerak) {
            input.value = ''
            ekranTozalanishiKerak = false
        }
        // Agar ekranda faqat 0 bo'lsa, uni o'chirib yangi sonni yozadi
        if (input.value === '0') {
            input.value = btn.innerText
        } else {
            input.value += btn.innerText
        }
    })
})

// Amallar tugmalari bosilganda
function amalniTanlash(operatsiya) {
    if (input.value === '') return 
    
    birinchiSon = input.value 
    joriyAmal = operatsiya     
    ekranTozalanishiKerak = true 
}

plus.addEventListener('click', () => amalniTanlash('+'))
minus.addEventListener('click', () => amalniTanlash('-'))
Kop.addEventListener('click', () => amalniTanlash('*'))
devide.addEventListener('click', () => amalniTanlash('/'))

// Tozalash (C)
clear.addEventListener('click', () => {
    input.value = '0'
    birinchiSon = ''
    joriyAmal = null
    ekranTozalanishiKerak = false
})

// Natija (=)
teng.addEventListener('click', () => {
    if (!joriyAmal || ekranTozalanishiKerak) return

    let ikkinchiSon = input.value
    let natija = 0
    let a = parseFloat(birinchiSon)
    let b = parseFloat(ikkinchiSon)

    switch (joriyAmal) {
        case '+': natija = a + b; break;
        case '-': natija = a - b; break;
        case '*': natija = a * b; break;
        case '/': 
            natija = (b === 0) ? "Xatolik" : a / b; 
            break;
    }

    input.value = natija
    birinchiSon = natija 
    joriyAmal = null
    ekranTozalanishiKerak = true
})