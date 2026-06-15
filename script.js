
const myBtn = document.querySelector('#jump-btn');

setInterval(() => {
 
  const newX = 10 + Math.random() * 80;
  const newY = 10 + Math.random() * 150;

  myBtn.style.left = newX + "%";
  myBtn.style.top = newY + "px";

}, 150); // 


const myInput = document.querySelector('#nameInput');
const submitBtn = document.querySelector('#submit-btn');

submitBtn.addEventListener('click', () => {
  
  myInput.value = "";
  
  alert("Error: Input cannot be empty!");
  
});


let controlSlider = document.querySelector('#mySlider');
let displayValue = document.querySelector('#sliderValue');


controlSlider.addEventListener('input', () => {
  
  
  let currentNumber = controlSlider.value;
  
  if (currentNumber > 60) {
    displayValue.innerHTML = "TOO LOUD!!";
    displayValue.style.color = "red";
    displayValue.style.fontSize = "150px";
  } else {
 
    displayValue.innerHTML = "Vol: " + currentNumber;
    displayValue.style.color = "black";
  }
  
});

let saveButton = document.querySelector('#saveBtn');
let loadingArea = document.querySelector('#loadingBox');
let spinnerSvg = document.querySelector('.crazy-spinner');
let textLoad = document.querySelector('#loadingText');

saveButton.addEventListener('click', () => {

  saveButton.style.display = 'none';
  loadingArea.style.display = 'block';

  
  setTimeout(() => {
    spinnerSvg.style.animationDuration = '0.1s'; 
    textLoad.innerHTML = "ERROR: Loading too fast! Websited crashed?";
  }, 3000);
});

let matnRaghsan = document.querySelector('#raghsanText');


setInterval(function() {
  let x = Math.floor(Math.random() * 14) - 7;
  let y = Math.floor(Math.random() * 14) - 7;
  
  matnRaghsan.style.transform = 'translate(' + x + 'px, ' + y + 'px) rotate(' + (x * 0.5) + 'deg)';
}, 40);

// ================= SECTION 21 (FALLING TEXT) =================

let matnAvar = document.querySelector('#kadrAvar');


if (matnAvar) {
  matnAvar.addEventListener('mouseenter', function() {
    matnAvar.style.transform = 'translateY(130px) rotate(15deg)';
    matnAvar.style.color = 'gray';
  });
}

// ================= SECTION 21 (WORDS FALLING ONE BY ONE) =================
let kadrAsli = document.querySelector('#kadrAsli');

let kalame1 = document.querySelector('#w1');
let kalame2 = document.querySelector('#w2');
let kalame3 = document.querySelector('#w3');
let kalame4 = document.querySelector('#w4');

if (kadrAsli) {
  kadrAsli.addEventListener('mouseenter', function() {
    
    if(kalame1) kalame1.style.transform = 'translateY(140px) rotate(20deg)';
    
    setTimeout(function() {
      if(kalame2) kalame2.style.transform = 'translateY(140px) rotate(-15deg)';
    }, 200);
    
    setTimeout(function() {
      if(kalame3) kalame3.style.transform = 'translateY(140px) rotate(10deg)';
    }, 400);
    
    setTimeout(function() {
      if(kalame4) kalame4.style.transform = 'translateY(140px) rotate(-25deg)';
    }, 600);

  });
}

// ================= SECTION 22 (LONG SNAKE EFFECT) =================
let bakhshMarDeraz = document.querySelector('#s22');
let w1 = document.querySelector('#m1');
let w2 = document.querySelector('#m2');
let w3 = document.querySelector('#m3');
let w4 = document.querySelector('#m4');
let w5 = document.querySelector('#m5');
let w6 = document.querySelector('#m6');

if (bakhshMarDeraz) {
  bakhshMarDeraz.addEventListener('mousemove', function(e) {
    
    let x = e.clientX - bakhshMarDeraz.getBoundingClientRect().left;
    let y = e.clientY - bakhshMarDeraz.getBoundingClientRect().top;
    
    if(w1) { w1.style.left = (x + 10) + 'px'; w1.style.top = (y + 10) + 'px'; }
    if(w2) { w2.style.left = (x + 105) + 'px'; w2.style.top = (y + 10) + 'px'; }
    if(w3) { w3.style.left = (x + 150) + 'px'; w3.style.top = (y + 10) + 'px'; }
    if(w4) { w4.style.left = (x + 195) + 'px'; w4.style.top = (y + 10) + 'px'; }
    if(w5) { w5.style.left = (x + 255) + 'px'; w5.style.top = (y + 10) + 'px'; }
    if(w6) { w6.style.left = (x + 350) + 'px'; w6.style.top = (y + 10) + 'px'; }
    
  });
}


// ================= SECTION 11 (FLASHING RED AND BLACK) =================
let bakhsh11 = document.querySelector('#s11');
let matn11 = document.querySelector('#matn11');
let taimerCheshmak; 

if (bakhsh11) {
  bakhsh11.addEventListener('mouseenter', function() {
    
    if (matn11) matn11.style.color = 'white';
    
    taimerCheshmak = setInterval(function() {
      if (bakhsh11.style.background === 'black') {
        bakhsh11.style.background = 'red';
      } else {
        bakhsh11.style.background = 'black';
      }
    }, 50); 
    
  });

  bakhsh11.addEventListener('mouseleave', function() {
    clearInterval(taimerCheshmak);
    
    bakhsh11.style.background = 'white';
    if (matn11) matn11.style.color = '#333';
  });
}


// ================= SECTION 24 (MOVING RAINBOW LINES) =================
let bakhsh24 = document.querySelector('#s24');
let matn24 = document.querySelector('#matn24');
let taimerAbshar;
let mogheyatY = 0; 

if (bakhsh24) {

  bakhsh24.addEventListener('mouseenter', function() {
    
    if (matn24) matn24.style.color = 'white'; 
    
 
    bakhsh24.style.backgroundImage = 'linear-gradient(to bottom, red, orange, yellow, green, blue, purple, red)';
    bakhsh24.style.backgroundSize = '100% 200px';
 
    taimerAbshar = setInterval(function() {
      mogheyatY += 5; 
      bakhsh24.style.backgroundPosition = '0px ' + mogheyatY + 'px';
    }, 30); 
    
  });

  bakhsh24.addEventListener('mouseleave', function() {
    clearInterval(taimerAbshar);
    bakhsh24.style.backgroundImage = 'none';
    bakhsh24.style.background = 'white';
    if (matn24) matn24.style.color = '#333';
  });
}

// ================= SECTION 25 (RUNAWAY BUTTON & GIANT INPUT) =================
let bakhshForm = document.querySelector('#s25');
let btnSubmit = document.querySelector('#dokmeFarari');
let kadrEsm = document.querySelector('#my-text-input');

if (bakhshForm && btnSubmit && kadrEsm) {
  
  btnSubmit.addEventListener('mouseenter', function() {
    let xTasadofi = Math.floor(Math.random() * (bakhshForm.clientWidth - 100));
    let yTasadofi = Math.floor(Math.random() * (bakhshForm.clientHeight - 50));
    btnSubmit.style.left = xTasadofi + 'px';
    btnSubmit.style.top = yTasadofi + 'px';
  });

  kadrEsm.addEventListener('input', function() {
    let tedadHoroof = kadrEsm.value.length;
    
    let sizeJadid = 16 + (tedadHoroof * 8);
    
    kadrEsm.style.fontSize = sizeJadid + 'px';
  });
}

// ================= SECTION 26 (RUNAWAY CIRCLE) =================
let dayere = document.querySelector('#dayereGhermez');

if (dayere) {
  dayere.addEventListener('mouseenter', function() {
    
    let xJadid = 10 + Math.floor(Math.random() * 80);
    let yJadid = 10 + Math.floor(Math.random() * 80);
    
    dayere.setAttribute('cx', xJadid);
    dayere.setAttribute('cy', yJadid);
    
  });
}

// ================= SECTION 27 (SLIDER DISTANCE) =================
let aslaider = document.querySelector('#aslaiderFasele');
let matnHello = document.querySelector('#matnHello');

if (aslaider && matnHello) {
  aslaider.addEventListener('input', function() {
    
    let meghdar = aslaider.value; 
    
    matnHello.style.letterSpacing = meghdar + 'px';
    
  });
}

// ================= SECTION 28 (TROLL DARK MODE) =================
let bakhsh28 = document.querySelector('#s28');
let chekboxTariki = document.querySelector('#modeTroll');

if (bakhsh28 && chekboxTariki) {
  chekboxTariki.addEventListener('change', function() {
    
    if (chekboxTariki.checked) {
      bakhsh28.style.backgroundColor = '#000000';
      bakhsh28.style.color = '#000000';
    } else {
      bakhsh28.style.backgroundColor = 'white';
      bakhsh28.style.color = 'black';
    }
    
  });
}

// ================= SECTION 30 (MONDRIAN COLOR JUMPER) =================
let morabaHa = document.querySelectorAll('.mondrian div');

// آرایه‌ای از رنگ‌های اصلی موندریان برای کلیک‌های تصادفی
let rangHayeMondrian = ['red', 'blue', 'yellow', 'black'];

for (let i = 0; i < morabaHa.length; i++) {
  
  // ۱. رویداد هاور (فرار کردن رنگ‌ها به خانه بغلی)
  morabaHa[i].addEventListener('mouseenter', function() {
    let rangeFeli = window.getComputedStyle(this).backgroundColor;
    
    // اگر مربع سفید شده باشد، فرار نمی‌کند (چون رنگی ندارد)
    if (rangeFeli === 'rgb(255, 255, 255)' || rangeFeli === 'white' || rangeFeli === 'rgba(0, 0, 0, 0)') {
      return;
    }
    
    let khaneBaghali;
    if (i + 1 < morabaHa.length) {
      khaneBaghali = morabaHa[i + 1];
    } else {
      khaneBaghali = morabaHa[0];
    }
    
    khaneBaghali.style.backgroundColor = rangeFeli;
    this.style.backgroundColor = 'white';
  });

  morabaHa[i].addEventListener('click', function() {
    let rangeFeli = window.getComputedStyle(this).backgroundColor;
    
    if (rangeFeli === 'rgb(255, 255, 255)' || rangeFeli === 'white') {
      
      let indexTasadofi = Math.floor(Math.random() * rangHayeMondrian.length);
      let rangeJadid = rangHayeMondrian[indexTasadofi];
      
      this.style.backgroundColor = rangeJadid;
    }
  });
  
}

// ================= SECTION 31 (NON-STOP SHAKING HAMBURGER) =================
let bakhshMenu = document.querySelector('#s31');
let menuAsli = document.querySelector('#dokmeMenu');

if (bakhshMenu && menuAsli) {
  
  menuAsli.addEventListener('click', function() {
    
    menuAsli.classList.add('tarsu');
    
    
    let xTasadofi = Math.floor(Math.random() * (bakhshMenu.clientWidth - 60));
    let yTasadofi = 50 + Math.floor(Math.random() * 120);
    
    menuAsli.style.left = xTasadofi + 'px';
    menuAsli.style.top = yTasadofi + 'px';
    
  });
}


// ================= SECTION 32 (MIXING CIRCLES) =================
let listDayereha = document.querySelectorAll('.blend-circle');

if (listDayereha.length > 0) {
  
  for (let i = 0; i < listDayereha.length; i++) {
    
    listDayereha[i].addEventListener('mouseenter', function() {
      
      let r = Math.floor(Math.random() * 256);
      let g = Math.floor(Math.random() * 256);
      let b = Math.floor(Math.random() * 256);
      
      let rangJadid = 'rgb(' + r + ',' + g + ',' + b + ')';
      
      this.style.backgroundColor = rangJadid;
      
    });
  }
}

// ================= SECTION 33 (VOLUME JUMP) =================
document.addEventListener('DOMContentLoaded', function() {
  
  let aslaider = document.querySelector('#crazySlider');
  let matnDarsad = document.querySelector('#volumePercentage');

  if (aslaider && matnDarsad) {
    aslaider.addEventListener('input', function() {
      matnDarsad.textContent = aslaider.value + '%';

      if (aslaider.value == 100) {
        matnDarsad.style.fontSize = '80px';
        matnDarsad.style.color = 'red';
      } else {
        matnDarsad.style.fontSize = '18px';
        matnDarsad.style.color = 'black';
      }
    });
  }
  
});

// ================= SECTION 34 (THE PHONE NUMBER SLIDER) =================
document.addEventListener('DOMContentLoaded', function() {
  
  let aslaiderTelefon = document.querySelector('#phoneSlider');
  let namayeshTelefon = document.querySelector('#phoneDisplay');

  if (aslaiderTelefon && namayeshTelefon) {
    
    aslaiderTelefon.addEventListener('input', function() {
      
      let shomareJadid = '0' + aslaiderTelefon.value;
      
      namayeshTelefon.textContent = shomareJadid;
      
    });
  }

});

// ===  بخش ۳۵م س) ===
let timeSlider = document.querySelector('#timeSlider');
let timeText = document.querySelector('#timeDisplay');

if (timeSlider && timeText) {
  timeSlider.addEventListener('input', function() {
    let totalMinutes = timeSlider.value;
    
    let hours = Math.floor(totalMinutes / 60);
    let minutes = totalMinutes % 60;
    
    if (hours < 10) { hours = '0' + hours; }
    if (minutes < 10) { minutes = '0' + minutes; }
    
    timeText.textContent = hours + ':' + minutes;

    
    let zavieTasadofi = Math.floor(Math.random() * 13) - 6; 
    
   
    timeSlider.style.transform = 'rotate(' + zavieTasadofi + 'deg)';
  });
}

// === Coding Math ===
let dateWheel = document.querySelector('#dateWheel');
let wheelPointer = document.querySelector('#wheelPointer');
let birthdayDisplay = document.querySelector('#birthdayDisplay');

if (dateWheel && wheelPointer && birthdayDisplay) {

  dateWheel.addEventListener('mousemove', function(event) {
    
    let wheelRect = dateWheel.getBoundingClientRect();
    let centerX = wheelRect.left + (wheelRect.width / 2);
    let centerY = wheelRect.top + (wheelRect.height / 2);
    
    let distanceX = event.clientX - centerX;
    let distanceY = event.clientY - centerY;
    
    let radians = Math.atan2(distanceY, distanceX);
    
    let degrees = radians * (180 / Math.PI) + 90;
    if (degrees < 0) {
      degrees = degrees + 360;
    }

    wheelPointer.style.transform = 'rotate(' + degrees + 'deg)';
    
    let totalDays = Math.floor((degrees / 360) * 365) + 1;
    
    let month = Math.floor(totalDays / 31) + 1;
    let day = (totalDays % 31) + 1;
    
    if (month > 12) {
      month = 12;
    }

    birthdayDisplay.textContent = 'Date: Day ' + day + ' / Month ' + month;
  });

}

let chatBox = document.querySelector('#annoyingChatBox');
let chatBody = document.querySelector('#chatBody');
let closeBtn = document.querySelector('#closeChatBtn');

if (chatBox && chatBody && closeBtn) {
  

  setInterval(function() {
    chatBox.style.display = 'block';
    
    chatBody.innerHTML += '<p>Hello! How can I help you?</p>';
    
    chatBody.scrollTop = chatBody.scrollHeight;
    
    dingAudio.play();
  }, 5000);

  closeBtn.addEventListener('click', function() {
    chatBox.style.display = 'none';
    
    setTimeout(function() {
      chatBox.style.display = 'block';
      chatBody.innerHTML += '<p>Hello! How can I help you?</p>';
      chatBody.scrollTop = chatBody.scrollHeight;
      dingAudio.play();
    }, 500);
  });

}

// ===40===
let fontBox = document.querySelector('#s40');
let crazyText = document.querySelector('#crazyText');

if (fontBox && crazyText) {

  fontBox.addEventListener('mouseover', function() {
    crazyText.style.fontFamily = "'Comic Sans MS', cursive";
    crazyText.style.wordSpacing = "25px";      
    crazyText.style.letterSpacing = "5px";     
    crazyText.style.fontSize = "22px";          
    crazyText.style.textTransform = "uppercase";
  });

  fontBox.addEventListener('mouseout', function() {
    crazyText.style.fontFamily = "Arial, sans-serif";
    crazyText.style.wordSpacing = "normal";
    crazyText.style.letterSpacing = "normal";
    crazyText.style.fontSize = "16px";
    crazyText.style.textTransform = "none";
  });

}
// ===41===
let blindingContainer = document.querySelector('.blinding-container');
let blindingText = document.querySelector('.blinding-text');
let blindBtn = document.querySelector('#blindBtn');

if (blindingContainer && blindingText && blindBtn) {

  blindBtn.addEventListener('click', function() {
    
    blindingContainer.style.backgroundColor = '#ffffff';
    blindingContainer.style.borderColor = '#fdfdfd';
    
    let heading = blindingContainer.querySelector('h2');
    heading.style.color = '#f5f5f5';
    
    blindingText.style.color = '#f5f5f5';
    blindBtn.style.backgroundColor = '#fafafa';
    blindBtn.style.color = '#f5f5f5';
    
  });

}
// ===۴۴ت ===
let bombTimer = document.querySelector('#bombTimer');
let bombSubmitBtn = document.querySelector('#bombSubmitBtn');
let bombStatus = document.querySelector('#bombStatus');

if (bombTimer && bombSubmitBtn) {
  let timeLeft = 5;

  let countdown = setInterval(function() {
    timeLeft--;
    
    if (timeLeft > 0) {
      bombTimer.textContent = timeLeft + 's';
      bombTimer.style.backgroundColor = '#dc3545'; 
     
    } 
    else if (timeLeft === 0) {
      bombTimer.textContent = 'GO!';
      bombTimer.style.backgroundColor = '#28a745'; 
      bombSubmitBtn.disabled = false;             
    } 
    else if (timeLeft < 0) {
      timeLeft = 5;
      bombTimer.textContent = '5s';
      bombTimer.style.backgroundColor = '#dc3545';
      bombSubmitBtn.disabled = true;
    }
  }, 1000);

  bombSubmitBtn.addEventListener('click', function() {
    clearInterval(countdown);
    bombTimer.textContent = 'X';
    bombStatus.textContent = 'Bravoooo, done';
  });
}


let dlBtn = document.querySelector('#dlBtn');
let dlIcon = document.querySelector('#dlIcon');
let dlText = document.querySelector('#dlText');
let dlError = document.querySelector('#dlError');

if (dlBtn && dlIcon && dlText && dlError) {

  function startFakeDownload() {
    dlBtn.disabled = true;
    dlBtn.style.backgroundColor = '#6c757d'; 
    dlText.textContent = 'Downloading... Please wait';
    dlIcon.textContent = 'File';
    dlIcon.classList.add('spinning'); 
    dlError.style.display = 'none';  

    setTimeout(function() {
      dlIcon.classList.remove('spinning');  
      dlIcon.textContent = '❌';
      dlText.textContent = 'Download Failed';
      dlBtn.style.backgroundColor = '#dc3545';  
      dlError.style.display = 'block';            

      setTimeout(function() {
        startFakeDownload(); //   
      }, 1000);

    }, 2000);
  }

  dlBtn.addEventListener('click', function() {
    startFakeDownload();
  });

}

let blenderBox = document.querySelector('#blenderBox');
let cyanCircle = document.querySelector('#cyanCircle');
let magentaCircle = document.querySelector('#magentaCircle');
let yellowCircle = document.querySelector('#yellowCircle');

if (blenderBox && cyanCircle && magentaCircle && yellowCircle) {
  
  function moveCircleRandomly(circle) {
    let maxX = blenderBox.clientWidth - 80; 
    let maxY = blenderBox.clientHeight - 80; 
    let randomX = Math.floor(Math.random() * maxX);
    let randomY = Math.floor(Math.random() * maxY);

    circle.style.left = randomX + 'px';
    circle.style.top = randomY + 'px';
  }

  cyanCircle.addEventListener('mouseenter', function() {
    moveCircleRandomly(cyanCircle);
  });

  magentaCircle.addEventListener('mouseenter', function() {
    moveCircleRandomly(magentaCircle);
  });

  yellowCircle.addEventListener('mouseenter', function() {
    moveCircleRandomly(yellowCircle);
  });
}

// === بخش ۳۲: تغییر رنگ دایره‌های افقی با نام‌های جدید ===
let btnCyan32 = document.querySelector('#btnCyan32');
let btnMagenta32 = document.querySelector('#btnMagenta32');
let btnYellow32 = document.querySelector('#btnYellow32');

if (btnCyan32 && btnMagenta32 && btnYellow32) {

  function setRandomColor32(element) {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    element.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  }

  btnCyan32.addEventListener('mouseenter', function() {
    setRandomColor32(btnCyan32);
  });

  btnMagenta32.addEventListener('mouseenter', function() {
    setRandomColor32(btnMagenta32);
  });

  btnYellow32.addEventListener('mouseenter', function() {
    setRandomColor32(btnYellow32);
  });
}



// === بخش ۵۰: سیستم پیانوی خطی رقص‌نور ===
let pianoContainer = document.querySelector('#pianoContainer');

if (pianoContainer) {
  for (let i = 0; i < 50; i++) {
    let bar = document.createElement('div');
    bar.classList.add('piano-bar');
    
    bar.addEventListener('mouseenter', function() {
      bar.classList.add('active');
    });

    bar.addEventListener('mouseleave', function() {
      setTimeout(function() {
        bar.classList.remove('active');
      }, 150);
    });

    pianoContainer.appendChild(bar);
  }
}



// === بخش ۵۱: سیستم ستاره‌های اجباری ۵ تایی یکجا و ریست نهایی ===
let badStars = document.querySelectorAll('.bad-star');
let finalFinishBtn = document.querySelector('#finalFinishBtn');
let uxtrapError = document.querySelector('#uxtrapError');
let starStatus = document.querySelector('#starStatus');

if (badStars.length > 0 && finalFinishBtn && uxtrapError && starStatus) {

  badStars.forEach(function(star) {
    star.addEventListener('click', function() {
      let clickedValue = parseInt(star.getAttribute('data-value'));

      if (clickedValue < 5) {
        
        badStars.forEach(function(s) {
          s.textContent = '☆';
          s.style.color = '#ccc';
        });
        
        // دکمه فینیش غیرفعال بماند
        finalFinishBtn.setAttribute('disabled', 'true');
        finalFinishBtn.style.backgroundColor = '#ccc';
        finalFinishBtn.style.cursor = 'not-allowed';
        
        starStatus.style.color = 'red';
        starStatus.textContent = '❌ Error: Low rating not accepted! You MUST select exactly 5 stars!';

      } else {
        badStars.forEach(function(s) {
          s.textContent = '★';
          s.style.color = '#ffcc00'; // طلایی شدن همه
        });

        finalFinishBtn.removeAttribute('disabled');
        finalFinishBtn.style.backgroundColor = '#28a745'; // سبز شدن
        finalFinishBtn.style.color = '#fff';
        finalFinishBtn.style.cursor = 'pointer';
        
        starStatus.style.color = 'green';
        starStatus.textContent = 'Thank you for the forced 5-star review! You can now finish.';
      }
    });
  });

  finalFinishBtn.addEventListener('click', function() {
    uxtrapError.style.display = 'block'; // نمایش ارور قرمز مرگبار
    finalFinishBtn.style.display = 'none'; // مخفی کردن دکمه فینیش
    starStatus.textContent = '';

    badStars.forEach(function(s) {
      s.textContent = '☆';
      s.style.color = '#ccc';
    });

    setTimeout(function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      alert('Error: Data corruption detected. Restarting from Section 1...');
    }, 1000);
  });
}

// === سیستم باران دایره‌های رنگی در هدر ===
let badHeader = document.querySelector('#badHeader');

if (badHeader) {
  let badColors = ['#ff00ff', '#00ffff', '#ffff00', '#ff3333', '#33ff33', '#ff9900'];

  setInterval(function() {
    let circle = document.createElement('div');
    circle.classList.add('header-circle');

    let size = Math.floor(Math.random() * 30) + 10;
    circle.style.width = size + 'px';
    circle.style.height = size + 'px';

    let randomLeft = Math.floor(Math.random() * badHeader.clientWidth);
    circle.style.left = randomLeft + 'px';

    let randomColor = badColors[Math.floor(Math.random() * badColors.length)];
    circle.style.backgroundColor = randomColor;

    let duration = (Math.random() * 3) + 2;
    circle.style.animationDuration = duration + 's';

    badHeader.appendChild(circle);

    setTimeout(function() {
      circle.remove();
    }, duration * 1000);

  }, 400); // هر ۴۰۰ میلی‌ثانیه یک دایره جدید می‌بارد
}