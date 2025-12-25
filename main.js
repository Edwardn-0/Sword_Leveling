//검 이미지 변경
const container = document.querySelector('.container');
const img = new Image();

function imgChange(x) {
    img.src = `./img/Sword_${x}.png`
}

imgChange('0');
container.appendChild(img);

//검 업그레이드
let level = 1
const sword_up = document.getElementById('sword_up');

function Sword_lving(up_img, lv) {
    if (Math.random() < lv) {
            imgChange(up_img);
            level += 1
        }
        else {
            imgChange('0');
            level = 1
        }
}

sword_up.addEventListener('click', function(){
    if(level === 1) {
        Sword_lving('1', 0.5)
    }

    else if (level === 2) {
        Sword_lving('2', 0.3)
    }

    else if (level === 3) {
        Sword_lving('3', 0.2)
    }
})
