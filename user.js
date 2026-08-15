// ==UserScript==
// @name         Woodman
// @namespace    http://tampermonkey.net/
// @version      2026-08-15
// @author       Me
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_openInTab
// @grant        GM_xmlhttpRequest
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.deleteValue
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @include      https://j33111470.myjino.ru/*
// ==/UserScript==

// спиздил с learn.javascript.ru
function getCookie(name) {
  let matches = document.cookie.match(new RegExp(
    "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
  ));
  return matches ? decodeURIComponent(matches[1]) : undefined;
}


function setCookie(name, val) {
    // блин, вообще не уверен, нужен ли тут encodeURI
    // но по-моему всё таки нужен, посему и оставил 
    document.cookie = encodeURI(`${name}=${val}`)
}


function loginFromCookies() {
    let login = document.querySelector(".posting_label > input[name='name']");
    let password = document.querySelector(".posting_label > input[name='password']");

    login.value = getCookie("username");
    password.value = getCookie("password");
}

class RGB {
    constructor(red, green, blue) {
        this.colorArray = [ red, green, blue ]
    }

    get hexColor() {
        let colorValue = this.colorArray[0] << 16 | this.colorArray[1] << 8 | this.colorArray[2]; 

        return `#${colorValue.toString(16)}`
    }
}

function setupTheme(fcolor, bcolor) {
    
    let mcolor = new RGB((fcolor[0] + bcolor[0]) / 2, (fcolor[1] + bcolor[1]) / 2, (fcolor[2] + bcolor[2]) / 2);

    let cookiesList = {
        "fcolor": fcolor.hexColor,
        "bcolor": bcolor.hexColor,
        "mcolor": mcolor.hexColor,
    }

    let needToReset = false;
    for(const c in cookiesList) {
        if (getCookie(c) != cookiesList[c]) {
            needToReset = true;
            break;
        }
    }

    if(needToReset) {
        setCookie("fcolor", fcolor.hexColor);
        setCookie("bcolor", bcolor.hexColor);
        setCookie("mcolor", mcolor.hexColor);

        document.location.reload()
    }
}

(function() {
    'use strict';

    // Текущий пользователь и пароль почему-то хранятся в куках
    // воспользуемся этим и подставим в формочку, чтоб лишний раз 
    // *не заморачиваться*
    loginFromCookies();

    // Блин, не могу, прикалывает меня такая тема, но она 
    // почему-то слетает иногда
    setupTheme(new RGB(0xFF, 0, 0), new RGB(0xEE, 0xEE, 0xEE));
})();