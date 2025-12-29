const hourArrow = document.querySelector('.hourArrow');
const minuteArrow = document.querySelector('.minuteArrow');
const secondArrow = document.querySelector('.secondArrow');

const img1 = document.querySelector('.img1');

const content = document.querySelector('.content');

const myclock = document.querySelector('.myclock');
const timeday = document.querySelector('.timeday');
const mydate = document.querySelector('.mydate');
const weekday = document.querySelector('.weekday');
const selectQuery = document.querySelectorAll('.selectq');

const remaintime = document.querySelector('.remaintime');

const h1224 = document.querySelector('#h1224');
const dhm = document.querySelector('#dhm');
const dq = document.querySelector('#dq');


let alarmtime;
let alarmstate = true;



const ring = new Audio('./files/ring-2.mp3');

const alarmbtn = document.querySelector('.alarmbtn');

for (let i = 23; i >= 0; i--) {
    i = i < 10 ? '0' + i : i;
    const option = `<option vlaue='${i}'>${i}</option>`
    selectQuery[0].firstElementChild.insertAdjacentHTML('afterend', option,)
}
for (let i = 59; i >= 0; i--) {
    i = i < 10 ? '0' + i : i;
    const option = `<option vlaue='${i}'>${i}</option>`
    selectQuery[1].firstElementChild.insertAdjacentHTML('afterend', option)
}


const wm = document.querySelector('.warnmsg');
const gm = document.querySelector('.goodmsg');
const bm = document.querySelector('.badmsg');

let remainhour;
let remainminute;

alarmbtn.addEventListener('click', () => {
    remainhour = selectQuery[0].value;
    remainminute = selectQuery[1].value;
    alarmtime = `${remainhour}:${remainminute}`

    if (alarmtime.includes('Hour') || alarmtime.includes('Minute')) {
        // return alert('زمان هشدار درست انتخاب کنید');
         wm.style.display = 'block';
    }else{
        checkAlarm(alarmstate);
    }
    setTimeout(() => {
        wm.style.display = 'none'
    },2000)

})

function checkAlarm(input) {
    if (input) {
        alarmstate = false;
        alarmbtn.innerHTML = 'حذف زنگ هشدار';
        content.classList.add('disable')
        gm.style.display = 'inline';
        setTimeout(() => {
            gm.style.display = 'none';
        },1000)
    } else {
        alarmstate = true;
        alarmbtn.innerHTML = 'افزودن زنگ هشدار';
        ring.pause();
        img1.classList.remove('imagecall');
        content.classList.remove('disable');
        alarmtime = '';
        bm.style.display = 'inline';
        setTimeout(() => {
            bm.style.display = 'none';
        },1000)
    }
}

function updateClock() {
    const date = new Date();

    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();

    let hdeg = (hour / 12) * 360;
    let mdeg = (minute / 60) * 360;
    let sdeg = (second / 60) * 360;

    hourArrow.style.transform = `rotate(${hdeg}deg)`
    minuteArrow.style.transform = `rotate(${mdeg}deg)`
    secondArrow.style.transform = `rotate(${sdeg}deg)`

    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();

    let yy = date.getFullYear();
    let mm = date.getMonth();
    mm += 1;
    let dd = date.getDate();
    let dw = date.getDay();

    if (dhm.value === 'dh') {
        yy = yy - 621;
        mm = mm - 3;
        dd = dd + 11;
    }

    if (dw === 1) {
        dw = 'دو شنبه'
    }
    else if (dw === 2) {
        dw = 'سه شنبه'
    }
    else if (dw === 3) {
        dw = 'جهار شنبه'
    }
    else if (dw === 4) {
        dw = 'پنج شنبه'
    }
    else if (dw === 5) {
        dw = 'جمعه'
    }
    else if (dw === 6) {
        dw = 'شنبه'
    }
    else if (dw === 7) {
        dw = 'یک شنبه'
    }
    
    h = h < 10 ? '0' + h : h;
    m = m < 10 ? '0' + m : m;
    s = s < 10 ? '0' + s : s;
    // عملیات نا موفق در رابطه با ساخت زمان باقی مانده
    if(remainhour > h){
        console.log(remainhour)
        if(remainminute > m){
            remaintime.innerHTML = `${remainhour - h}:${remainminute - m}`
        }else if(remainminute < m){
            remaintime.innerHTML = `${remainhour - h}:${m - remainminute}`
        }
    }else if(remainhour < h){
        if(remainminute > m){
            remaintime.innerHTML = `${h - remainhour}:${remainminute - m}`
        }else if(remainminute < m){
            remaintime.innerHTML = `${h - remainhour}:${m - remainminute}`
        }
    }



    if (alarmtime === `${h}:${m}`) {
        ring.play();
        ring.load = Infinity;
        img1.classList.add('imagecall');
    }

    mm = mm < 10 ? '0' + mm : mm;
    dd = dd < 10 ? '0' + dd : dd;

    let td = 'قبل از ظهر'

    if (h > 12) {
        td = 'بعد از ظهر'
    }

    if (h1224.value === 'h12') {
        if (h > 12) {
            h -= 12;
        }
    }

h = h < 10 ? '0' + h : h;


    myclock.innerText = `${h}:${m}:${s}`
    weekday.innerText = dw;
    timeday.innerText = td;
    if (dq.value === 'd1') {
        mydate.innerText = `${yy}/${mm}/${dd}`
    }
    else if (dq.value === 'd2') {
        mydate.innerText = `${yy}-${mm}-${dd}`
    }
    else{
        if(dhm.value === 'dh'){
            if (mm == 1) {
                mmm = 'حمل'
            }
            else if (mm == 2) {
                mmm = 'ثور'
            }
            else if (mm == 3) {
                mmm = 'جوزا'
            }
            else if (mm == 4) {
                mmm = 'سرطان'
            }
            else if (mm == 5) {
                mmm = 'اسد'
            }
            else if (mm == 6) {
                mmm = 'ستبله'
            }
            else if (mm == 7) {
                mmm = 'میزان'
            }
            else if (mm == 8) {
                mmm = 'عقرب'
            }
            else if (mm == 9) {
                mmm = 'قوس'
            }
            else if (mm == 10) {
                mmm = 'جدی'
            }
            else if (mm == 11) {
                mmm = 'دلو'
            }
            else if (mm == 12) {
                mmm = 'حوت'
            }
        }else{
            if (mm == 1) {
                mmm = 'Junuary'
            }
            else if (mm == 2) {
                mmm = 'February'
            }
            else if (mm == 3) {
                mmm = 'March'
            }
            else if (mm == 4) {
                mmm = 'April'
            }
            else if (mm == 5) {
                mmm = 'May'
            }
            else if (mm == 6) {
                mmm = 'June'
            }
            else if (mm == 7) {
                mmm = 'July'
            }
            else if (mm == 8) {
                mmm = 'August'
            }
            else if (mm == 9) {
                mmm = 'September'
            }
            else if (mm == 10) {
                mmm = 'October'
            }
            else if (mm == 11) {
                mmm = 'November'
            }
            else if (mm == 12) {
                mmm = 'December'
            }
        }
        
        if (dq.value === 'd3') {
            mydate.innerText = `${yy}-${mmm}-${dd}`
        }
        else if (dq.value === 'd4') {
            mydate.innerText = `${yy}/${mmm}/${dd}`
        }
    }
}

setInterval(updateClock, 1000)