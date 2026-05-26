input.onButtonPressed(Button.A, function () {
    heartbeat = true
})
input.onGesture(Gesture.Shake, function () {
    heartbeat = true
})
let heartbeat = false
let trace1 = images.createImage(`
    # . . . .
    # . . . .
    # . . . .
    # # . . .
    # # # # #
    `)
let trace2 = images.createImage(`
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    # # # # #
    `)
trace2.showImage(0)
basic.forever(function () {
    let walking = 0
    if (walking) {
        let sitting = 0
        heartbeat = false
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        trace1.scrollImage(1, 600)
        trace2.scrollImage(1, 600)
        if (sitting) {
            heartbeat = true
            music.play(music.tonePlayable(262, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
            trace1.scrollImage(1, 800)
            trace2.scrollImage(1, 800)
        } else {
            basic.showIcon(IconNames.No)
        }
    } else {
        basic.showIcon(IconNames.No)
    }
})
