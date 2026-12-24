const hourHand = document.querySelector('.hour-hand')
const minuteHand = document.querySelector('.minute-hand')
const secondHand = document.querySelector('.second-hand')
const markers = document.querySelector('.markers')

const getTime = () => {

    const date = new Date();

    return {
        hours: date.getHours(),
        minutes: date.getMinutes(),
        seconds: date.getSeconds()
    };
}

const createMarkers = () => {

    for (let i = 0; i < 60; i++) {
        const span = document.createElement("span")

        if (i % 5 === 0) {
            span.classList.add("marker-hour")
        } else {
            span.classList.add("marker-second")
        }

        markers.append(span)

        angleMarkers(span,i)
    }
}

const angleMarkers = (span, i) => {
    span.style.transform = `rotate(${i*6}deg)`
}

const updateClock = () => {
    const { seconds, minutes, hours } = getTime();

    secondHand.style.transform = `translate(0, -50%) rotate(${seconds * 6}deg)`;
    minuteHand.style.transform = `translate(0, -50%) rotate(${(minutes * 6) + (seconds * 0.1)}deg)`;
    hourHand.style.transform = `translate(0, -50%) rotate(${(hours * 30) + (minutes * 0.5) + (seconds * 0.5 / 60)}deg)`;
}
updateClock()

setInterval(updateClock, 1000)

createMarkers()