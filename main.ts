/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Noah Yang
 * Created on: March 2026
 * This program displays inequalities between random numbers
*/

// the variables
let randomNumber1: number = -10
let randomNumber2: number = -10

// setting up
basic.clearScreen()
basic.showIcon(IconNames.Happy)

// generating numbers
randomNumber1 = randint(0, 99)
randomNumber2 = randint(0, 99)

// pressing Button A
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    basic.pause(200)
    basic.showString( "#1: " + randomNumber1)
    basic.showIcon(IconNames.Happy)
})

// pressing Button B
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    basic.pause(200)
    basic.showString( "#2: " + randomNumber2)
    basic.showIcon(IconNames.Happy)
})

// shaking
input.onGesture(Gesture.Shake, function () {
    if (randomNumber1 < randomNumber2) {
        basic.showString(randomNumber1.toString() + '<' + randomNumber2.toString())
    } else {
        basic.showString(randomNumber1.toString() + '>' + randomNumber2.toString())
    }
})
