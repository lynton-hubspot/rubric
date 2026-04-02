/**
 * This JavaScript was automatically generated from a source file.
 * Editing this file directly isn't recommended; if you want to modify the functionality of this module,
 * make a clone, contact the original developer for support, or make an external js file and attach it to the
 * page or module.
 */

!function(e,t){"function"==typeof define&&define.amd?define([],t):"undefined"!=typeof exports?t():(t(),e.moduleSrc={})}("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:this,function(){"use strict";{const t=document.querySelector(".lwt-social--share");var e;t&&((e=()=>{var e=t.clientHeight;document.documentElement.style.setProperty("--share-height",e+"px")})(),document.addEventListener("DOMContentLoaded",e,{passive:!0}),window.addEventListener("load",e,{passive:!0}),window.addEventListener("resize",window.themeUtility.throttle(20,!1,e),{passive:!0}),0<(e=document.querySelectorAll(".lwt-social--share .lwt-icon")).length)&&e.forEach(t=>{0===t.href.indexOf("mailto:")||t.classList.contains("lwt-icon--download")||t.addEventListener("click",e=>{e.preventDefault(),window.themeUtility.popup(t.href,500,500)})})}});