/**
 * This JavaScript was automatically generated from a source file.
 * Editing this file directly isn't recommended; if you want to modify the functionality of this module,
 * make a clone, contact the original developer for support, or make an external js file and attach it to the
 * page or module.
 */

!function(e,s){"function"==typeof define&&define.amd?define([],s):"undefined"!=typeof exports?s():(s(),e.moduleSrc={})}("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:this,function(){"use strict";document.querySelectorAll(".resource-listing").forEach(e=>{new Vue({el:e,mixins:[window.resourceListingMixins[e.dataset.name]],components:{ResourceListing:window.ResourceListing.default},data:{name:e.dataset.name},template:`
      <ResourceListing
        :name="name"
        :resources="resources"
        :filters="filters"
        :styles="styles"
        :strings="strings"
        :layout="layout"
        :search="search"
        :listing_styles="listing_styles"
        :list_style="list_style"
      />
    `})})});