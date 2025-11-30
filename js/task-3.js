
class StringBuilder {
  #value;

    constructor(initialValue) {    
    this.#value = initialValue;
    }
    

    getValue() {
    return this.#value;
    }

    padEnd(str) {
    this.#value += str;
    }  

    padStart(str) {
    this.#value = str + this.#value;
    }   

    padBoth(str) {
    this.#value = str + this.#value + str;
    }
}

 /* ===== варіант з перевіркою валідації  коду ===============================
 
class StringBuilder {
  #value;

  constructor(initialValue) {
    this.#ensureString(initialValue);  //перевіряємо валідацію в конструкторі
    this.#value = initialValue;
  }

  #ensureString(str) {                //приватний метод для перевірки валідації
    if (typeof str !== "string") {
      throw new Error("Argument must be a string");
    }
  }

  
  #updateValue(str, mode) {           //один приватний метод для всієї логіки
    this.#ensureString(str);

    if (mode === "start") {
      this.#value = str + this.#value;
    } else if (mode === "end") {
      this.#value = this.#value + str;
    } else if (mode === "both") {
      this.#value = str + this.#value + str;
    }
  }

  getValue() {
    return this.#value;
  }

  padEnd(str) {
    this.#updateValue(str, "end");
  }

  padStart(str) {
    this.#updateValue(str, "start");
  }

  padBoth(str) {
    this.#updateValue(str, "both");
  }
} */


const builder = new StringBuilder(".");
console.log(builder.getValue()); // "."
builder.padStart("^");
console.log(builder.getValue()); // "^."
builder.padEnd("^");
console.log(builder.getValue()); // "^.^"
builder.padBoth("=");
console.log(builder.getValue()); // "=^.^="

/* ===== варіант з перевіркою валідації  коду ===============================*/
// builder.padStart(5); // Error: Argument must be a string
// builder.padEnd(true); // Error: Argument must be a string
// builder.padBoth({}); // Error: Argument must be a string
