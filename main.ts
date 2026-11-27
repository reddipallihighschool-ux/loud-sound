input.onSound(DetectedSound.Loud, function () {
    basic.showIcon(IconNames.Scissors)
})
input.onSound(DetectedSound.Quiet, function () {
    basic.showIcon(IconNames.Heart)
})
