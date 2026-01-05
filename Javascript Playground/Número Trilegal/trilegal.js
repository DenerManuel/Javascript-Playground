var acumulador = 0
for (i = 1 ; i < 2022 ; i++) {
    for (a = 0 ; a <= 12 ; a++) {
        for (b = (a + 1) ; b <= 12 ; b++) {
            if ((a ** 3) + (b ** 3) == i) {
                alert(`${a}³ + ${b}³ = ${i}`)
                acumulador++
                b = 12
                a = 12
            }
        }
    }
}
alert(acumulador)
