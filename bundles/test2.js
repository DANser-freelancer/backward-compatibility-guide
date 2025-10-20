var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// version/2.js
var __exports = {};
__export(__exports, {
  Able: () => Able,
  Baker: () => Baker,
  DISCONTINUED: () => DISCONTINUED,
  default: () => __default
});

// version/1.js
var __default = void 0;
var DISCONTINUED = Symbol(`discontinued`);
function Able() {
  console.log("Able");
}

// version/2.js
function Baker() {
  console.log("Baker");
}

// test.js
var { log } = console;
log(__exports);
Able();
Baker();
