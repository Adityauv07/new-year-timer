
    var center = document.querySelector(".center")
    var first = document.querySelector(".first")
    var secondBox = document.querySelector(".second")

    var day = document.querySelector("#day")
    var hour = document.querySelector("#hour")
    var minute = document.querySelector("#minute")
    var second = document.querySelector("#second")

    var targetTime = new Date("March 1, 2026 12:05:00")

    setInterval(() => {
        let currentTime = new Date()
        let diff = targetTime - currentTime

        if (diff > 0) {

            let days = Math.floor(diff / (1000 * 60 * 60 * 24))
            let hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
            let minutes = Math.floor((diff / (1000 * 60)) % 60)
            let seconds = Math.floor((diff / 1000) % 60)

            day.innerHTML = days < 10 ? "0" + days : days
            hour.innerHTML = hours < 10 ? "0" + hours : hours
            minute.innerHTML = minutes < 10 ? "0" + minutes : minutes
            second.innerHTML = seconds < 10 ? "0" + seconds : seconds

        } else {
            center.removeChild(secondBox)
            first.innerHTML = " Welcome to our Portal "
        }
    }, 1000)
