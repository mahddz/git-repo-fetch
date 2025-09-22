let textIput = document.querySelector(".get-repos input")
let getButton = document.querySelector(".get-button")
let textContainer = document.querySelector(".show-data")

//focus in the username input
textIput.focus();

getButton.onclick = function () {
    getRepos()
}

function getRepos() {

    if (textIput.value == "") {
        textContainer.innerHTML = "<span>please write GitHub username.</span>"


    } else {
        fetch(`https://api.github.com/users/${textIput.value}/repos`)
            .then(res => res.json())
            .then(repos => {
                textContainer.innerHTML = '';
                repos.forEach(repo => {

                    let mainDiv = document.createElement("div")
                    mainDiv.className = 'repo-box'


                    let divText = document.createTextNode(repo.name)

                    mainDiv.appendChild(divText)

                    textContainer.appendChild(mainDiv)

                    let theUrl = document.createElement('a')

                    let theUrlText = document.createTextNode("visit")

                    theUrl.href = `https://github.com/${textIput.value}/${repo.name}`

                    theUrl.setAttribute('target', '_blank')


                    theUrl.appendChild(theUrlText)

                    let theStartSpan = document.createElement('span')

                    let spanText = document.createTextNode(`${repo.stargazers_count} stars`)

                    theStartSpan.appendChild(spanText)


                    mainDiv.appendChild(theUrl)
                    mainDiv.appendChild(theStartSpan)

                });

            })
    }

}







