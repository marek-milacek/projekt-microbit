let playerX = 2
let score = 0
let lives = 3

let drops: number[][] = []
let dropDelay = 520
let lastDrop = 0
let maxSimultaneous = 1

let prevA = false
let prevB = false

function justPressedA(): boolean {
    let nowA = input.buttonIsPressed(Button.A)
    let res = nowA && !prevA
    prevA = nowA
    return res
}

function justPressedB(): boolean {
    let nowB = input.buttonIsPressed(Button.B)
    let res = nowB && !prevB
    prevB = nowB
    return res
}

function playStartMelodie(): void {
    music.playTone(392, 90)
    basic.pause(95)
    music.playTone(523, 90)
    basic.pause(95)
    music.playTone(659, 140)
}

function playDeathMelodie(): void {
    music.playTone(392, 130)
    basic.pause(140)
    music.playTone(349, 130)
    basic.pause(140)
    music.playTone(293, 130)
    basic.pause(140)
    music.playTone(220, 260)
}

function runCountdown(): void {
    basic.showString("3")
    music.playTone(440, 110)
    basic.pause(350)

    basic.showString("2")
    music.playTone(440, 110)
    basic.pause(350)

    basic.showString("1")
    music.playTone(587, 150)
    basic.pause(350)

    playStartMelodie()
}

function spawnDrop(): void {
    let newX = randint(0, 4)

    if (drops.length > 0) {
        let lastX = drops[drops.length - 1][0]
        let minX = Math.max(0, lastX - 2)
        let maxX = Math.min(4, lastX + 2)
        newX = randint(minX, maxX)
    }

    drops.push([newX, 0])
}

function canSpawnAnother(): boolean {
    if (drops.length >= maxSimultaneous) {
        return false
    }
    if (drops.length == 0) {
        return true
    }
    let newestY = drops[drops.length - 1][1]
    return newestY >= 2
}

function startRound(): void {
    playerX = 2
    score = 0
    lives = 3
    drops = []
    dropDelay = 520
    maxSimultaneous = 1
    runCountdown()
    lastDrop = input.runningTime()
    spawnDrop()
}

function handleDeathAndRestart(): void {
    basic.showIcon(IconNames.Skull)
    playDeathMelodie()
    basic.pause(550)
    startRound()
}

function drawScreen(): void {
    basic.clearScreen()
    for (let i = 0; i < drops.length; i++) {
        led.plot(drops[i][0], drops[i][1])
    }
    led.plot(playerX, 4)
}

startRound()

basic.forever(function () {
    let now = input.runningTime()

    if (justPressedA() && playerX > 0) {
        playerX -= 1
    }
    if (justPressedB() && playerX < 4) {
        playerX += 1
    }

    if (now - lastDrop >= dropDelay) {
        lastDrop = now
        let nextDrops: number[][] = []
        let missedAny = false

        for (let i = 0; i < drops.length; i++) {
            let x = drops[i][0]
            let y = drops[i][1] + 1

            if (y == 4) {
                if (x == playerX) {
                    score += 1
                    music.playTone(784, 55)

                    if (score % 6 == 0) {
                        maxSimultaneous = Math.min(2, 1 + Math.idiv(score, 6))
                        dropDelay = Math.max(220, dropDelay - 30)
                    }
                } else {
                    missedAny = true
                    lives -= 1
                    music.playTone(180, 130)
                }
            } else if (y < 4) {
                nextDrops.push([x, y])
            }
        }

        drops = nextDrops

        if (lives <= 0) {
            handleDeathAndRestart()
            return
        }

        if (canSpawnAnother()) {
            spawnDrop()
        }

        if (missedAny) {
            basic.pause(80)
        }
    }

    drawScreen()
    basic.pause(20)
})