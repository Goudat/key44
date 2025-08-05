    const display = document.getElementById('display');
    const inputText = document.getElementById('inputText');
    const keyboard = document.getElementById('keyboard');


    let lastDotClickTime = 0;
    let currentLang = 'nuer';
    let showingSymbols = false;
    let showingEmojis = false;
    let isUpperCase = true;
    

                                                                     
    const nuerLayout = [
      '⚙️','🔣','😄','🔁 ','🗣️','f5','🧹🗑️','🌐','EN','NU',
      'A','E','I','O','U','Ɛ','Ɔ','W','Y','B',
      'P','M','N','NH','ŋ','NY','R','D','DH','T','Cap Kööy','TH','L',
      'K','G','ɣ','C','J','Cothɛ ⌫','ö̱,ɛ̱̈',',','Thoknath TN','.','.. _','Enter kacrɛc'
    ];
    

    const englishLayout = [
      '⚙️','🔣','😄','🔁 ','🗣️','f5','🧹🗑️','🌐','EN','NU',
      'Q','W','E','R','T','Y','U','I','O','P',
      'A','S','D','F','G','H','J','K','L','⇧',
      'Z','X','C','V','B','N','M','Backspace','TN',',','Space',
      '.','Enter'
    ];

    const symbolsLayout = [
      '1','2','3','4','5','6','7','8','9','0',
      '﷽','الله','يـس','♕','♥','•','%','«','»','~',
      '@','#','$','_','&','-','+','(',')','/',
      '>=','=','"','‘','.',':','؛','!','؟','\\',
      '123','ABC','','','','','','','',''
    ];

    const emojiLayout = [
      '😀','😅','😂','🤣','😍','😎','😭','😡','😇','😴',
      '😱','👍','👎','🙏','🔥','💯','❤️','🧠','🎉','✨',
      '😁','😢','😤','🤔','😜','😏','😋','🙃','😶','😉',
      '😊','🤗','😐','','','','','','','','ABC'
    ];


    const tnuerLayout = {
  'a': 'A', 'e': 'E', 'i': 'I', 'o': 'O', 'u': 'U',
  'ɛ': 'Ɛ', 'Ɔ': 'ɔ', 'w': 'W', 'y': 'Y', 'b': 'B',
  'p': 'P', 'm': 'M', 'n': 'N', 'nh': 'NH', 'ŋ': 'Ŋ', 'ny': 'NY',
  'r': 'R', 'd': 'D', 'dh': 'DH', 't': 'T', 'th': 'TH', 'l': 'L',
  'k': 'K', 'g': 'G', 'h': 'Ɣ', 'c': 'C', 'j': 'J',

  'A': 'a', 'E': 'e', 'I': 'i', 'O': 'o', 'U': 'u',
  'Ɛ': 'ɛ', 'ɔ': 'Ɔ', 'W': 'w', 'Y': 'y', 'B': 'b',
  'P': 'p', 'M': 'm', 'N': 'n', 'NH': 'nh', 'Ŋ': 'ŋ', 'NY': 'ny',
  'R': 'r', 'D': 'd', 'DH': 'dh', 'T': 't', 'TH': 'th', 'L': 'l',
  'K': 'k', 'G': 'g', 'Ɣ': 'h', 'C': 'c', 'J': 'j'
};
















  function renderKeyboard() {
    keyboard.innerHTML = '';
    let layout;
  
    if (showingEmojis) {
      layout = emojiLayout;
    } else if (showingSymbols) {
      layout = symbolsLayout;
    } else {
      layout = currentLang === 'nuer' ? nuerLayout : englishLayout;
    }
  
  
    // تقسيم التخطيط إلى صفوف يدوية (حسب اللغة)
    const rows = [];
  
    if (layout === nuerLayout) {
      rows.push(layout.slice(0, 10));    // صف الأرقام
      rows.push(layout.slice(10, 20));   // صف الحروف 1
      rows.push(layout.slice(20, 30));   // صف الحروف 2
      rows.push(layout.slice(30, 39));   // صف الحروف 3
      rows.push(layout.slice(39 ));       // صف الرموز والأزرار الخاصة
    } else if (layout === englishLayout) {
      rows.push(layout.slice(0, 10));
      rows.push(layout.slice(10, 20));
      rows.push(layout.slice(20, 29));
      rows.push(layout.slice(29, 38));
      rows.push(layout.slice(38, 48));
    } else {
      // للرموز والإيموجي: اجعلها في صف واحد أو كل 10 عناصر في صف
      for (let i = 0; i < layout.length; i += 10) {
        rows.push(layout.slice(i, i + 10));
      }
    }
  
    rows.forEach(rowKeys => {
      const row = document.createElement('div');
      row.className = 'row';
      rowKeys.forEach(label => {
        const key = document.createElement('div');
        key.className = 'key';
  
//  transforme from Capital to Small
      let show = label;
        if (/^[a-zA-Z]$/.test(label)) {
          show = isUpperCase ? label.toUpperCase() : label.toLowerCase();
      }
  
  
        key.textContent = show;
        key.onclick = () => handleKey(label);
        row.appendChild(key);
      });
      keyboard.appendChild(row);
    });
    
  
    highlightSpecialKey(); // تكبير المفاتيح الخاصة بعد رسم الصفوف
    highlightSpecialKey2();
    highlightSpecialKey3();
    highlightSpecialKey4();
    highlightSpecialKey5();
    highlightSpecialKey6();
    highlightSpecialKey7();
    highlightSpecialKey8();


    highlightSpecialKey11();

    highlightSpecialKey22();
    highlightSpecialKey23(e);
    applyIndividualButtonSizes();

key.textContent = show;



if (label === '.. _') {
  key.innerHTML = 'DOT<br>_';
  key.onclick = (e) => {
    e.preventDefault();  // يمنع تدخل أي حدث آخر
    handleDotOnly();     // ضغطة واحدة
  };
  key.ondblclick = (e) => {
    e.preventDefault();  // يمنع تدخل أي حدث آخر
    handleUnderlineOnly(); // ضغطة مزدوجة
  };
}


highlightSpecialKeyDOT();


}




function handleDotOnly() {
  const value = display.value.trimEnd();
  if (!value) return;

  const lastChar = value.slice(-1);

  const mapDot = {
    'a': 'ä', 'A': 'Ä',
    'e': 'ë', 'E': 'Ë',
    'i': 'ï', 'I': 'Ï',
    'o': 'ö', 'O': 'Ö',
    'u': 'ü', 'U': 'Ü',
    'ɛ': 'ɛ̈', 'Ɛ': 'Ɛ̈',
    'ɔ': 'ɔ̈', 'Ɔ': 'Ɔ̈'
  };

  if (mapDot[lastChar]) {
    display.value = value.slice(0, -1) + mapDot[lastChar];
  }
}

function handleUnderlineOnly() {
  const value = display.value.trimEnd();
  if (!value) return;

  const lastChar = value.slice(-1);

  const mapUnderline = {
    'a': 'a̱', 'A': 'A̱',
    'e': 'e̱', 'E': 'E̱',
    'i': 'i̱', 'I': 'I̱',
    'o': 'o̱', 'O': 'O̱',
    'u': 'u̱', 'U': 'U̱',
    'ɛ': 'ɛ̱', 'Ɛ': 'Ɛ̱',
    'ɔ': 'ɔ̱', 'Ɔ': 'Ɔ̱'
  };

  if (mapUnderline[lastChar]) {
    display.value = value.slice(0, -1) + mapUnderline[lastChar];
  }
}









    
    function highlightSpecialKey() {
  const keys = document.querySelectorAll('.key');
  keys.forEach(key => {
    if (key.textContent.trim() === 'Cap Kööy') {
      key.style.width = '30px';
      key.style.textAlign = 'left';  // اجعل النص يبدأ من اليسار
      
    }
  });
}



    
    function highlightSpecialKey2() {
      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        if (key.textContent.trim() === 'Thoknath TN') {
          key.style.width = '85px';          
        }
      });
    }
    
    function highlightSpecialKey3() {
      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        if (key.textContent.trim() === 'Enter kacrɛc') {
          key.style.width = '60px';          
        }
      });
    }
    
    function highlightSpecialKey4() {
      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        if (key.textContent.trim() === 'Cothɛ ⌫') {
          key.style.width = '40px'; 
          key.style.textAlign = 'left';         
        }
      });
    }
     
    function highlightSpecialKey5() {
      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        if (key.textContent.trim() === '.. _') {
          key.style.width = '35px';   
          key.style.textAlign = 'center';       
        }
      });
    }
    
    function highlightSpecialKey6() {
      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        if (key.textContent.trim() === 'Backspace') {
          key.style.width = '50px';   
          key.style.textAlign = 'left';
          key.style.fontSize = '10px';      
        }
      });
    }
    
    function highlightSpecialKey7() {
      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        if (key.textContent.trim() === 'Space') {
          key.style.width = '135px';          
        }
      });
    }
    
    function highlightSpecialKey8() {
      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        if (key.textContent.trim() === 'Enter') {
          key.style.width = '60px';          
        }
      });
    }




function applyIndividualButtonSizes() {
  const buttons = document.querySelectorAll('.key');

  buttons.forEach(btn => {
    const label = btn.textContent.trim();

    // حدد حجم كل زر حسب نوع الجهاز
    if (label === 'Cap Kööy') {
      if (window.matchMedia('(min-width: 1025px)').matches) {
        btn.style.width = '65px';
      } else if (window.matchMedia('(min-width: 600px)').matches) {
        btn.style.width = '60px';
      } else {
        btn.style.width = '30px';
      }
    }

    else if (label === 'Cothɛ ⌫') {
      if (window.matchMedia('(min-width: 1025px)').matches) {
        btn.style.fwidth = '75px';
      } else if (window.matchMedia('(min-width: 600px)').matches) {
        btn.style.width = '60px';
      } else {
        btn.style.width = '58px';
      }
    }

    else if (label === 'Thoknath TN') {
      if (window.matchMedia('(min-width: 1025px)').matches) {
        btn.style.width = '130px';
      } else if (window.matchMedia('(min-width: 600px)').matches) {
        btn.style.width = '175px';
      } else {
        btn.style.width = '85px';
      }
    }

    else if (label === 'Enter kacrɛc') {
      if (window.matchMedia('(min-width: 1025px)').matches) {
        btn.style.width = '120px';
      } else if (window.matchMedia('(min-width: 600px)').matches) {
        btn.style.width = '68px';
      } else {
        btn.style.width = '56px';
      }
    }
  });
}
window.addEventListener('resize', applyIndividualButtonSizes);






        let lastTNClickTime = 0;


function handleKey(label) {
    const now = new Date().getTime();
  if (label === 'Thoknath TN') {
    const diff = now - lastTNClickTime;

    if (diff < 300) {
      // ضغطتين سريع: تبديل اللغة
       currentLang = currentLang === 'nuer' ? 'en' : 'nuer';
      renderKeyboard();
    } else {         
      // ضغطة واحدة: إدخال كلمة Thoknath
      display.value += ' ';
    }

    lastTNClickTime = now;
    return;
  }
  if (label === 'Thoknath TN') {
        display.value += ' ';
     }else if (label === 'EN') {
  translateToNuer();
  return;
}else if (label === 'NU') {
  translateToEnglish();
  return;
}
else if (label === 'Cap Kööy') {
        toggleCase();
        renderKeyboard();
        return;
      }else if (label === 'ö̱,ɛ̱̈') {
        applyDotAndUnderline();
        return;
     }else if (label === 'Enter kacrɛc') {
        handleEnterKacrec();
        return;
      } else if (label === 'Enter') {
        display.value += '\n';
      }else if(label === '🔣'){
      showingSymbols = !showingSymbols;
      showingEmojis = false;
      renderKeyboard();
      }else if (label === '😄') {    
      showingEmojis = !showingEmojis;     
      showingSymbols = false;
      renderKeyboard();
      }else if (label === '🌐') {
      if (showingSymbols || showingEmojis) return;
      currentLang = currentLang === 'nuer' ? 'en' : 'nuer';
      renderKeyboard();
      } else if (label === 'ABC') {
        showingSymbols = false;
        showingEmojis = false;
        renderKeyboard();
      } else if (label === 'TN') {
        switchLanguage();
        renderKeyboard();
      } else if (label === '⇧') {
        isUpperCase = !isUpperCase;
        renderKeyboard();
      }else if (label === '⚙️') {
        openSettings();
      } else if (label === 'Cothɛ ⌫') {
        display.value = display.value.slice(0, -1);
        renderKeyboard();
      } else if (label === 'Backspace') {
        display.value = display.value.slice(0, -1);
        renderKeyboard();
      } else if (label === '🧹🗑️') {
        display.value = '';
        renderKeyboard();
      }else if (/^[a-zA-ZƆƐɛɔŋŊƔɣ]+$/.test(label)) {
       // ✅ إذا كان الحرف من الحروف الأبجدية
       display.value += isUpperCase ? label.toUpperCase() : label.toLowerCase();
      } else {
       // ⚠️ غير الحروف مثل الرموز أو الكلمات الجاهزة
        display.value += label;
      }

    }

 

    function toggleCase() {
  const toggleMap = {
    'A': 'a', 'E': 'e', 'I': 'i', 'O': 'o', 'U': 'u',
    'ɛ': 'Ɛ', 'Ɔ': 'ɔ', 'W': 'w', 'Y': 'y', 'B': 'b',
    'P': 'p', 'M': 'm', 'N': 'n', 'NH': 'nh', 'ŋ': 'Ŋ',
    'NY': 'ny', 'R': 'r', 'D': 'd', 'DH': 'dh', 'T': 't',
    'TH': 'th', 'L': 'l', 'K': 'k', 'G': 'g', 'ɣ': 'h',
    'C': 'c', 'J': 'j',
    
    // عكس التحويل ↓
    'a': 'A', 'e': 'E', 'i': 'I', 'o': 'O', 'u': 'U',
    'Ɛ': 'ɛ', 'ɔ': 'Ɔ', 'w': 'W', 'y': 'Y', 'b': 'B',
    'p': 'P', 'm': 'M', 'n': 'N', 'nh': 'NH', 'Ŋ': 'ŋ',
    'ny': 'NY', 'r': 'R', 'd': 'D', 'dh': 'DH', 't': 'T',
    'th': 'TH', 'l': 'L', 'k': 'K', 'g': 'G', 'h': 'ɣ',
    'c': 'C', 'j': 'J'
  };

  for (let i = 0; i < nuerLayout.length; i++) {
    const char = nuerLayout[i];
    if (toggleMap[char]) {
      nuerLayout[i] = toggleMap[char];
    }
  }
  renderKeyboard();
}



    function addDiaeresis() {
  const map = {
    'II': 'ii', 'ii': 'ii',
    'a': 'ä', 'A': 'Ä',
    'e': 'ë', 'E': 'Ë',
    'i': 'ï', 'I': 'Ï',
    'o': 'ö', 'O': 'Ö',
    'u': 'ü', 'U': 'Ü',
    'ɛ': 'ɛ̈', 'Ɔ': 'Ɔ̈'

  };

  let value = display.value.trimEnd();

  // نحاول نأخذ آخر 2 أو 1 حروف لمطابقة ii أو a أو o
  if (value.endsWith('II') || value.endsWith('ii')) {
    display.value = value.slice(0, -2) + (map['II'] || 'II');
  } else {
    const lastChar = value.slice(-1);
    if (map[lastChar]) {
      display.value = value.slice(0, -1) + map[lastChar];
    }
  }
}



function addUnderline() {
  const map = {
    'II': 'I̱I̱',
    'ii': 'I̱I̱',
    'a': 'a̱', 'A': 'A̱',
    'e': 'e̱', 'E': 'E̱',
    'i': 'i̱', 'I': 'I̱',
    'o': 'o̱', 'O': 'O̱',
    'u': 'u̱', 'U': 'U̱',
    'ɛ': 'ɛ̱', 'Ɔ': 'Ɔ̱'
  };

  let value = display.value.trimEnd();

  // تحقق من ii أولاً
  if (value.endsWith('II') || value.endsWith('ii')) {
    display.value = value.slice(0, -2) + (map['II'] || 'ii');
  } else {
    const lastChar = value.slice(-1);
    if (map[lastChar]) {
      display.value = value.slice(0, -1) + map[lastChar];
    }
  }
}

function applyDotAndUnderline() {
  const dotAbove = '\u0307';      // نقطة فوق
  const underline = '\u0331';     // شرطة تحت

  const allowedLetters = ['a', 'e', 'i', 'o','u','ɛ', 'Ɔ', 'A', 'E', 'I', 'O','U', 'Ɛ', 'Ɔ', 'II', 'ii'];

  let text = display.value.trim();
  if (!text) return;

  // لو آخر حرفين II أو ii (لأنهم يعتبروا حرف واحد خاص)
  if (text.endsWith('II') || text.endsWith('ii')) {
    const lastTwo = text.slice(-2);
    if (allowedLetters.includes(lastTwo)) {
      const modified = lastTwo + dotAbove + underline;
      display.value = text.slice(0, -2) + modified;
    }
    return;
  }

  const lastChar = text.slice(-1);
  if (allowedLetters.includes(lastChar)) {
    const modified = lastChar + dotAbove + underline;
    display.value = text.slice(0, -1) + modified;
  }
}




function handleEnterKacrec() {
  const text = display.value.trim();
  if (!text) return;

  const activeElement = document.activeElement;

  if (
    activeElement &&
    (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA' || activeElement.isContentEditable)
  ) {
    // إرسال مفتاح Enter حقيقي إلى الحقل النشط (واتساب - فيسبوك - يوتيوب)
    const event = new KeyboardEvent("keydown", {
      bubbles: true,
      cancelable: true,
      key: "Enter",
      code: "Enter",
      which: 13,
      keyCode: 13
    });
    activeElement.dispatchEvent(event);
  } else {
    // فتح بحث Google بالنص المكتوب
    const query = encodeURIComponent(text);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  }
}








    function switchLanguage() {
      if (showingSymbols || showingEmojis) return;
      currentLang = currentLang === 'nuer' ? 'en' : 'nuer';
      renderKeyboard();
    }


    function toggleSymbols() {
      showingSymbols = !showingSymbols;
      showingEmojis = false;
      renderKeyboard();
    }

    function toggleEmojis() {
      showingEmojis = !showingEmojis;
      showingSymbols = false;
      renderKeyboard();
    }
    
    function deletText(){
      document.getElementById('display').shift();
      renderKeyboard();
    }

    function clearText() {
     display.value = ''; // يمسح محتوى مربع النص

    }

    function deleteLastChar() {
     display.value = display.value.slice(0, -1);
    }

    function toggleCase() {
  isUpperCase = !isUpperCase;
  renderKeyboard();
}



function toggleCustomCase(text) {
  const mapToLower = {
    'NH': 'nh',
    'NY': 'ny',
    'DH': 'dh',
    'TH': 'th',
    'Ɔ': 'ɔ',
    'Ŋ': 'ŋ',
    'Ɣ': 'h'
  };

  const mapToUpper = {
    'nh': 'NH',
    'ny': 'NY',
    'dh': 'DH',
    'th': 'TH',
    'ɔ': 'Ɔ',
    'ŋ': 'Ŋ',
    'h': 'Ɣ'
  };

  let result = text;

  // أولاً نحول الحروف الكبيرة لصغيرة
  for (const [upper, lower] of Object.entries(mapToLower)) {
    const regex = new RegExp(upper, 'g');
    result = result.replace(regex, lower);
  }

  // ثم نحول الصغيرة إلى كبيرة (لو كانت موجودة)
  for (const [lower, upper] of Object.entries(mapToUpper)) {
    const regex = new RegExp(lower, 'g');
    result = result.replace(regex, upper);
  }

  return result;
}



function toggleCase() {
  const targetLetters = ['NH', 'ŋ', 'NY', 'DH', 'TH', 'ɣ', 'Ɔ'];
  for (let i = 0; i < nuerLayout.length; i++) {
    const item = nuerLayout[i];
    const lower = item.toLowerCase();
    const upper = item.toUpperCase();
    if (targetLetters.includes(item) || targetLetters.includes(lower) || targetLetters.includes(upper)) {
      nuerLayout[i] = isUpperCase ? lower : upper;
    }
  }
  isUpperCase = !isUpperCase;
}

//function applyDotOrUnderline() {
//  const now = Date.now();
//  const doubleClick = (now - lastDotClickTime) < 300;
//  lastDotClickTime = now;
//
//  const dotAbove = '\u0308';     // نقطتان فوق
//  const underline = '\u0331';    // شرطة تحت
//
//  const allowed = ['a','A','e','E','i','I','o','O','u','U','ɛ','Ɛ','ɔ','Ɔ'];
//
//  let text = display.value.trimEnd();
//  if (!text) return;
//
//  const lastChar = text.slice(-1);
//  if (!allowed.includes(lastChar)) return;
//
//  if (doubleClick) {
//    // شرطة تحت
//    display.value = text.slice(0, -1) + lastChar + underline;
//  } else {
//    // نقطتين فوق
//    display.value = text.slice(0, -1) + lastChar + dotAbove;
//  }
//}

// let lastClickTime = 0;
//
//function handleDotUnderscore() {
//  const now = Date.now();
//  const DOUBLE_CLICK_DELAY = 350;
//  const value = display.value.trimEnd();
//  if (!value) return;
//
//  const lastChar = value.slice(-1);
//
//  const mapUnderline = {
//    'a': 'a̱', 'A': 'A̱',
//    'e': 'e̱', 'E': 'E̱',
//    'i': 'i̱', 'I': 'I̱',
//    'o': 'o̱', 'O': 'O̱',
//    'u': 'u̱', 'U': 'U̱',
//    'ɛ': 'ɛ̱', 'Ɛ': 'Ɛ̱',
//    'ɔ': 'ɔ̱', 'Ɔ': 'Ɔ̱'
//  };
//
//  const mapDot = {
//    'a': 'ä', 'A': 'Ä',
//    'e': 'ë', 'E': 'Ë',
//    'i': 'ï', 'I': 'Ï',
//    'o': 'ö', 'O': 'Ö',
//    'u': 'ü', 'U': 'Ü',
//    'ɛ': 'ɛ̈', 'Ɛ': 'Ɛ̈',
//    'ɔ': 'ɔ̈', 'Ɔ': 'Ɔ̈'
//  };
//
//  if (now - lastClickTime < DOUBLE_CLICK_DELAY) {
//    // ✅ ضغطتين سريع → شرطة تحت الحرف
//    if (mapUnderline[lastChar]) {
//      display.value = value.slice(0, -1) + mapUnderline[lastChar];
//    }
//    lastClickTime = 0;
//  } else {
//    // ✅ ضغطة واحدة → نقطتان فوق الحرف
//    if (mapDot[lastChar]) {
//      display.value = value.slice(0, -1) + mapDot[lastChar];
//    }
//    lastClickTime = now;
//  }
//}



function handleDotOnly() {
  const value = display.value.trimEnd();
  if (!value) return;
  const lastChar = value.slice(-1);
  const mapDot = {
    'a': 'ä', 'A': 'Ä',
    'e': 'ë', 'E': 'Ë',
    'i': 'ï', 'I': 'Ï',
    'o': 'ö', 'O': 'Ö',
    'u': 'ü', 'U': 'Ü',
    'ɛ': 'ɛ̈', 'Ɛ': 'Ɛ̈',
    'ɔ': 'ɔ̈', 'Ɔ': 'Ɔ̈'
  };
  if (mapDot[lastChar]) {
    display.value = value.slice(0, -1) + mapDot[lastChar];
  }
}

function handleUnderlineOnly() {
  const value = display.value.trimEnd();
  if (!value) return;
  const lastChar = value.slice(-1);
  const mapUnderline = {
    'a': 'a̱', 'A': 'A̱',
    'e': 'e̱', 'E': 'E̱',
    'i': 'i̱', 'I': 'I̱',
    'o': 'o̱', 'O': 'O̱',
    'u': 'u̱', 'U': 'U̱',
    'ɛ': 'ɛ̱', 'Ɛ': 'Ɛ̱',
    'ɔ': 'ɔ̱', 'Ɔ': 'Ɔ̱'
  };
  if (mapUnderline[lastChar]) {
    display.value = value.slice(0, -1) + mapUnderline[lastChar];
  }
}
 






  

function addUnderlineBelow() {
  const underline = '\u0331';

  const allowed = ['a', 'e', 'i', 'o', 'u', 'ɛ', 'ɔ', 'A', 'E', 'I', 'O', 'U', 'Ɛ', 'Ɔ'];

  let text = display.value.trim();
  const lastChar = text.slice(-1);
  if (allowed.includes(lastChar)) {
    display.value = text.slice(0, -1) + lastChar + underline;
  }
}











function translateToNuer() {
  const dictionary = {
    "god": "ThokNath",
    "hello": "Kɛnya",
    "good": "bɛɛn",
    "morning": "ruɔt",
    "day": "thin",
    "man": "Pan",
    "woman": "Dhɛɛk",
    "child": "Nyɛɛn",
    "water": "thiɛl",
    "food": "mɛɛn",
    "house": "rɔt",
    "yes": "ee",
    "no": "kɛ",
    "thank": "yaa",
    "you": "ci"
  };
}
function translateToNuer() {
  const dictionary = {
    "god": "ThokNath", "hello": "Kɛnya", "good": "bɛɛn",
    "morning": "ruɔt", "day": "thin", "man": "Pan",
    "woman": "Dhɛɛk", "child": "Nyɛɛn", "water": "thiɛl",
    "food": "mɛɛn", "house": "rɔt", "yes": "ee",
    "no": "kɛ", "thank": "yaa", "you": "ci"
  };

  const input = display.value.trim().toLowerCase();
  if (!input) return;

  const words = input.split(/\s+/);
  const translatedWords = words.map(word => dictionary[word] || word);
  display.value = translatedWords.join(" ");
}

function translateToEnglish() {
  const reverseDict = {
    "thoknath": "God", "kɛnya": "Hello", "bɛɛn": "Good",
    "ruɔt": "Morning", "thin": "Day", "pan": "Man",
    "dhɛɛk": "Woman", "nyɛɛn": "Child", "thiɛl": "Water",
    "mɛɛn": "Food", "rɔt": "House", "ee": "Yes",
    "kɛ": "No", "yaa": "Thank", "ci": "You"
  };

  const input = display.value.trim().toLowerCase();
  if (!input) return;

  const words = input.split(/\s+/);
  const translatedWords = words.map(word => reverseDict[word] || word);
  display.value = translatedWords.join(" ");
}




async function translateText(text, sourceLang, targetLang) {
  try {
    const res = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=" + sourceLang + "&tl=" + targetLang + "&dt=t&q=" + encodeURIComponent(text));
    const data = await res.json();
    return data[0].map(item => item[0]).join("");
  } catch (err) {
    console.error("خطأ في الترجمة:", err);
    return "فشل في الترجمة";
  }
}

async function translateToNuer() {
  const text = display.value.trim();
  if (!text) return;
  const translated = await translateText(text, "en", "nus"); // nus = Nuer
  display.value = translated;
}

async function translateToEnglish() {
  const text = display.value.trim();
  if (!text) return;
  const translated = await translateText(text, "nus", "en");
  display.value = translated;
}





    function openSettings() {
      document.getElementById('settingsModal').style.display = 'flex';
    }

    function closeSettings() {
      document.getElementById('settingsModal').style.display = 'none';
    }

    function applySettings() {
      const theme = document.getElementById('themeToggle').value;
      const bgColor = document.getElementById('bgColor').value;
      const textColor = document.getElementById('textColor').value;
      const fontSize = document.getElementById('fontSize').value + 'px';
      const buttonStyle = document.getElementById('buttonStyle').value;

      document.body.style.backgroundColor = theme === 'dark' ? '#222' : '#f0f0f0';

      document.getElementById('display').style.backgroundColor = bgColor;
      document.getElementById('display').style.color = textColor;
      document.getElementById('display').style.fontSize = fontSize;

      const keys = document.querySelectorAll('.key');
      keys.forEach(key => {
        key.style.backgroundColor = bgColor;
        key.style.color = textColor;
        key.style.fontSize = fontSize;
        key.style.borderRadius = buttonStyle === 'rounded' ? '6px' : '0';
      });

      const buttons = document.querySelectorAll('.control-row button');
      buttons.forEach(btn => {
        btn.style.backgroundColor = bgColor;
        btn.style.color = textColor;
        btn.style.fontSize = fontSize;
        btn.style.borderRadius = buttonStyle === 'rounded' ? '6px' : '0';
      });
    }

        function applyFont() {
      const font = document.getElementById('fontSelect').value;
      const bold = document.getElementById('boldToggle').checked;
      const italic = document.getElementById('italicToggle').checked;

      let style = '';
      if (bold) style += 'bold ';
      if (italic) style += 'italic ';
      document.getElementById('display').style.font = style + '16px ' + font;
    }
    

    function applyKeyboardSize() {
  const scale = parseFloat(document.getElementById('keyboardScale').value);
  const keys = document.querySelectorAll('.key');
  const rows = document.querySelectorAll('.row');

  keys.forEach(key => {
    key.style.transform = `scale(${scale})`;
    key.style.transformOrigin = 'center center';
  });

  rows.forEach(row => {
    row.style.gap = `${5 * scale}px`;
  });
}

renderKeyboard();
applyKeyboardSize(); // ✅ هذا السطر مهم
applyIndividualButtonSizes();
  