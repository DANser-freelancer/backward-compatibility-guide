var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// version/1.js
var __exports = {};
__export(__exports, {
  Able: () => Able,
  DISCONTINUED: () => DISCONTINUED,
  default: () => __default
});
var __default = void 0;
var DISCONTINUED = Symbol(`discontinued`);
function Able() {
  console.log("Able");
}

// test.js
var { log } = console;
log(__exports);
Able();
