var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// version/6.js
var __exports = {};
__export(__exports, {
  Able: () => Charlie,
  Baker: () => Baker,
  DISCONTINUED: () => DISCONTINUED,
  Dog: () => Dog,
  default: () => __default
});

// version/1.js
var __default = void 0;
var DISCONTINUED = Symbol(`discontinued`);

// version/3.js
var Dog = {
  /** **origin 3** */
  DogAble: () => {
    console.log("Able with Dog");
  }
};
var { DogAble } = Dog;

// version/4.js
function Charlie() {
  console.log("Charlie");
}

// version/6.js
function Baker() {
  console.log("new Baker");
}

// test.js
var { log } = console;
log(__exports);
Charlie();
Baker();
