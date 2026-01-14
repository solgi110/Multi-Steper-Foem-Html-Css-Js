
const steps = document.querySelectorAll('.step')
const firstNextBtn = document.querySelector('.first-button')
const cards = document.querySelectorAll('.card')
const nexButton = document.querySelectorAll('.next-button')
const previosButton = document.querySelectorAll('.pre-button')
const lastOne = document.querySelector('.lastelement')
const Form = document.querySelector('.form')
const allInputs = document.querySelectorAll('.inp')
const subBtn = document.querySelector('.subButton')
const lastStep = document.querySelector('.lastStep')


let currentStep = 0;


const getdata = () => {

  cards.forEach((item, index) => {

    if (index === currentStep) {
      item.classList.add('act')
    }
    else { item.classList.remove('act') }

  })

}

const getsteps = () => {

  steps.forEach((item, index) => {

    const addclass = item.querySelector('.num')
    const checking = item.querySelector('.checking')

    if (index < currentStep) {

      item.lastElementChild.classList.add('active')
      addclass.classList.add('delet')
      checking.classList.add('add')

    }
    else {
      item.lastElementChild.classList.remove('active')
      addclass.classList.remove('delet')
      checking.classList.remove('add')

    }

  })
}

// getsteps()

nexButton.forEach(btn => {

  btn.addEventListener('click', (e) => {
    e.preventDefault()

    currentStep += 1

    getdata()
    getsteps()
  })

})

previosButton.forEach(btn => btn.addEventListener('click', (e) => {

  e.preventDefault()
  currentStep -= 1;

  getdata()
  getsteps()

}))

Form.addEventListener('submit', (e) => {

  e.preventDefault()
  currentStep += 1

  if (currentStep > steps.length - 1) {
    return
  }

  if (currentStep === steps.length - 1) {
    playlastOne()
  }
  // console.log(currentStep, steps.length - 1);
  getdata()
  getsteps()

})

const playlastOne = () => {

  const emoji = lastStep.querySelector('.gofl')
  emoji.innerHTML = "🔓"
}
