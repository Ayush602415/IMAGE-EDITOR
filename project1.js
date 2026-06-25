let filters = {
    BRIGHTNESS: {
        value: 100,
        min: 0,
        max:200,
        unit: "%"
    },
    CONTRAST: {
        value: 100,
        min: 0,
        max:200,
        unit: "%"
    },
    SATURATION:{
        value: 100,
        min: 0,
        max:200,
        unit: "%"
    },
    HUEROTATION: {
        value: 0,
        min: 0,
        max:360,
        unit: "deg"
    },
    BLUR: {
        value: 0,
        min: 0,
        max:20,
        unit: "px"
    },
    GRAYSCALE:  {
        value: 0,
        min: 0,
        max:100,
        unit: "%"
    },
    SEPIA:  {
        value: 0,
        min: 0,
        max:100,
        unit: "%"
    },
    OPACITY:  {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    INVERT:  {
        value: 0,
        min: 0,
        max:100,
        unit: "%"
    },
};

const filtercontainer = document.querySelector(".filter")
const imagecanvas = document.querySelector("#image-canvas")
const imageinput = document.querySelector("#image-input")
const imagectx = imagecanvas.getContext("2d")
const resetbtn = document.querySelector("#reset-btn")
const downloadbtn = document.querySelector("#download-btn")
const presetcontainers = document.querySelector(".presets")
let file = null
let image = null

function createElementFilter(name , unit = "%" , value , min , max){
    const div = document.createElement("div")
    div.classList.add("#filter")

    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)
    input.addEventListener("input",function(event){
        filters[name].value = input.value
        applyfilter()
    })
    return div;
}

function createfilters(){
    Object.keys(filters).forEach((key)=>{
    const filterelement = createElementFilter(key ,filters[key].unit , filters[key].value , filters[key].min , filters[key].max)

    filtercontainer.appendChild(filterelement)
})
}
createfilters()

imageinput.addEventListener("change", function(event) {
    file = event.target.files[0];

    if (!file) return;
    const imagePlaceholder = document.querySelector(".placeholder");
    imagecanvas.style.display="block"
    imagePlaceholder.style.display = "none";


    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img
        imagecanvas.width = img.width;
        imagecanvas.height = img.height;
        imagectx.drawImage(img, 0, 0); // <-- yaha fix
    };
});

function applyfilter(){
   imagectx.clearRect (0 , 0, imagecanvas.width,imagecanvas.height)
   imagectx.filter = `
   brightness(${filters.BRIGHTNESS.value}${filters.BRIGHTNESS.unit})
   contrast(${filters.CONTRAST.value}${filters.CONTRAST.unit})
   saturate(${filters.SATURATION.value}${filters.SATURATION.unit})
   hue-rotate(${filters.HUEROTATION.value}${filters.HUEROTATION.unit})
   blur(${filters.BLUR.value}${filters.BLUR.unit})
  grayscale(${filters.GRAYSCALE.value}${filters.GRAYSCALE.unit})
   sepia(${filters.SEPIA.value}${filters.SEPIA.unit})
  opacity(${filters.OPACITY.value}${filters.OPACITY.unit})
  invert(${filters.INVERT.value}${filters.INVERT.unit})`.trim()
    imagectx.drawImage(image, 0, 0); 
}

resetbtn.addEventListener("click",function(event){
    filters = {
    BRIGHTNESS: {
        value: 100,
        min: 0,
        max:200,
        unit: "%"
    },
    CONTRAST: {
        value: 100,
        min: 0,
        max:200,
        unit: "%"
    },
    SATURATION:{
        value: 100,
        min: 0,
        max:200,
        unit: "%"
    },
    HUEROTATION: {
        value: 0,
        min: 0,
        max:360,
        unit: "deg"
    },
    BLUR: {
        value: 0,
        min: 0,
        max:20,
        unit: "px"
    },
    GRAYSCALE:  {
        value: 0,
        min: 0,
        max:100,
        unit: "%"
    },
    SEPIA:  {
        value: 0,
        min: 0,
        max:100,
        unit: "%"
    },
    OPACITY:  {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    INVERT:  {
        value: 0,
        min: 0,
        max:100,
        unit: "%"
    },
};
    applyfilter()
    filtercontainer.innerHTML=""
    createfilters()
})

downloadbtn.addEventListener("click",function(){
    const a = document.createElement("a")
    a.download = "edited-img.png"
    a.href = imagecanvas.toDataURL()
    a.click()
})

const PRESETS = {
    VINTAGE: {
        BRIGHTNESS: 110,
        CONTRAST: 90,
        SATURATION: 70,
        HUEROTATION: 0,
        BLUR: 0,
        GRAYSCALE: 10,
        SEPIA: 60,
        OPACITY: 100,
        INVERT: 0,
    },

    BW: {
        BRIGHTNESS: 100,
        CONTRAST: 120,
        SATURATION: 0,
        HUEROTATION: 0,
        BLUR: 0,
        GRAYSCALE: 100,
        SEPIA: 0,
        OPACITY: 100,
        INVERT: 0,
    },

    WARM: {
        BRIGHTNESS: 105,
        CONTRAST: 110,
        SATURATION: 130,
        HUEROTATION: -10,
        BLUR: 0,
        GRAYSCALE: 0,
        SEPIA: 20,
        OPACITY: 100,
        INVERT: 0,
    },

    COOL: {
        BRIGHTNESS: 100,
        CONTRAST: 105,
        SATURATION: 120,
        HUEROTATION: 25,
        BLUR: 0,
        GRAYSCALE: 0,
        SEPIA: 0,
        OPACITY: 100,
        INVERT: 0,
    },

    DRAMATIC: {
        BRIGHTNESS: 90,
        CONTRAST: 160,
        SATURATION: 120,
        HUEROTATION: 0,
        BLUR: 0,
        GRAYSCALE: 0,
        SEPIA: 0,
        OPACITY: 100,
        INVERT: 0,
    },

    DREAMY: {
        BRIGHTNESS: 115,
        CONTRAST: 90,
        SATURATION: 120,
        HUEROTATION: 0,
        BLUR: 2,
        GRAYSCALE: 0,
        SEPIA: 10,
        OPACITY: 100,
        INVERT: 0,
    },

    CINEMATIC: {
        BRIGHTNESS: 95,
        CONTRAST: 140,
        SATURATION: 80,
        HUEROTATION: -5,
        BLUR: 0,
        GRAYSCALE: 10,
        SEPIA: 15,
        OPACITY: 100,
        INVERT: 0,
    },

    NEON: {
        BRIGHTNESS: 110,
        CONTRAST: 150,
        SATURATION: 180,
        HUEROTATION: 40,
        BLUR: 0,
        GRAYSCALE: 0,
        SEPIA: 0,
        OPACITY: 100,
        INVERT: 0,
    }
};

Object.keys(PRESETS).forEach((elem)=>{
    const presetbtn = document.createElement("button")
    presetbtn.classList.add("btn")
    presetbtn.innerText = elem
    presetcontainers.appendChild(presetbtn)
    presetbtn.addEventListener("click",function(){
        const preset = PRESETS[elem]
Object.keys(preset).forEach((val)=>{
    filters[val].value = preset[val]
})
    applyfilter()
    })
})

