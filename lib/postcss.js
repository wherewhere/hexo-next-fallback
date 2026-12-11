"use strict";

const { parse } = require("path");
const postcss = require("postcss");
const svgo = require("postcss-svgo");
const cssnano = require("cssnano");
const postcssPresetEnv = require("postcss-preset-env");
const postcssHtml = require("postcss-html");

const browsers = ["IE >= 1", "Firefox >= 1", "Chrome >= 1", "Safari >= 1", "Opera >= 1"];
const plugins = [
  postcssPresetEnv({ stage: 0, browsers }),
  svgo(),
  cssnano({
    preset: require("cssnano/presets/advanced"),
    disable: ["zindex"],
    options: {
      discardUnused: { fontFace: false }
    },
    browserslist: { query: browsers }
  })
];

/**
 * @param {string} str
 * @param {{path: string}} data
 * @this {import("hexo")}
 */
async function processCSS(str, data) {
  if (!str) { return str; }
  const path = data.path;
  try {
    const base = path ? parse(path).base : "temp.css";
    const result = await postcss(plugins).process(str, { from: base, to: base });
    return result.css;
  }
  catch (err) {
    throw new Error(`Path: ${path}\n${err}`);
  }
}

/**
 * @param {string} str
 * @param {{path: string}} data
 * @this {import("hexo")}
 */
async function processHTMLCSS(str, data) {
  if (!str) { return str; }
  const path = data.path;
  try {
    const base = path ? parse(path).base : "temp.html";
    const result = await postcss(plugins).process(str, { from: base, to: base, syntax: postcssHtml() });
    return result.content;
  }
  catch (err) {
    throw new Error(`Path: ${path}\n${err}`);
  }
}

module.exports = {
  processCSS,
  processHTMLCSS
}