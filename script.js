const qrText =document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const generateBtn = document.getElementById('generate')
const downloadBtn = document.getElementById('download')

const qrContainer = document.querySelector('.qr-body');

let size = sizes.value;
generateBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    isEmptyInput();

})

sizes.addEventListener('change',(e)=>{
    size = e.target.value;
    isEmptyInput();
                  
})

function isEmptyInput(){
    if(qrText.value.length > 0){
        generateQRcode();
    }
}

function generateQRcode(){
    qrContainer.innerHTML = ""
    new QRCode(qrContainer, {
        text:qrText.value,
        height:size,
        width:size,
        colorLight:"#ffffff",
        colorDark : "#000000",

        correctLevel : QRCode.CorrectLevel.H

    })                     

}

downloadBtn.addEventListener('click',()=>{
    let img = document.querySelector('.qr-body img');
    if(imgn !== null){
        let imgAttr = img.getAttribute('src');
        downloadBtn.setAttribute("href", imgAttr);
    }elseP
    downloadBtn.setAttribute("href" , `${document.querySelector('canvas').toDataURL()}`)
})