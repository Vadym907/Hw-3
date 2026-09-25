const imgs = document.querySelectorAll(".img")

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.src = entry.target.dataset.src
        }
    })

})

imgs.forEach(img => {
    observer.observe(img)
})