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
    let login = document.getElementById("login_input");
    let password = document.getElementById("password_input");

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

    get red() {
        return this.colorArray[0]
    }

    get green() {
        return this.colorArray[1]
    }

    get blue() {
        return this.colorArray[2]
    }
}

function setupTheme(fcolor, bcolor) {
    
    let mcolor = new RGB((fcolor.red + bcolor.red) / 2, (fcolor.green + bcolor.green) / 2, (fcolor.blue + bcolor.blue) / 2);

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