/* Notes:
    - Members of a class can be either static or instance
    - Instance members belong to the individual objects created with the new keyword.
    - Static members are "shared" among all the objects.

    A class is a blueprint for creating objects. The blueprint describes what the object "looks like" (information) and how the object behaves (instructions/methods/functions).
*/

const Rectangle = class {
    // All of the "members" ofaclas are defined inside the curly braces

    // #region Properties/Fields
    // Properties/fields are "variables" that are "members of" or "belong to" a class/object
    height; // Declaring the variable without the let or const keyword
    // We can have "getter" and/or "setter" methods that work like functions internally, but are accessed externally as though they are properties.
    get area() {
        return this.height * this.width;
    }

    // When we use the static keyword for either a field (such as #count) or a getter/setter
    // then that means the "static" item is being "shared" among all the instances of the class
    static #count = 0; // Static private property
    //     | The # symbol before the name makes that member private

    // Static public getter function/property
    static get count() {
        return Rectangle.#count;
        //     \_______/
        //    class name
    }
    // #endregion

    // #region Constructor
    // A class can only have one constructor function.
    // The name of that function is always `constructor`
    constructor(height, width) {
        // The body of the constructor:
        // The job of the constructor is to make sure that all the properties have
        // "meaningful" values.
        this.height = height; // using a declared/explicit property
        this.width = width; // dynamically creating a width property
        Rectangle.#count++; // Keeping track of how many rectangles have been created
    }
    // #endregion

    // #region Method/Functions
    report() {
        let message = `There are ${Rectangle.count} rectangles in total. This rectangle has a height of ${this.height} and a width of ${this.width}.`;
        console.log(message);
    }

    /**
     * Render this rectangle into the DOM.
     * @param {HTMLElement} container - The DOM element to hold this shape
     * @returns {HTMLDivElement} - This rectangle as a `<div>`
     */
    render(container) {
        // Create a `<div>` with certain styles
        const divEl = document.createElement('div');
        divEl.classList.add('border', 'border-green-500', 'border-5');
        // NOTE: (re: Tailwind) Because the width/height styling is being dynamically
        //       calculated, we have to apply them to the divEl via the styles properties
        //       rather than adding CSS class names.
        divEl.style.width = `${this.width}px`;
        divEl.style.height = `${this.height}px`;

        // Append the div to the container
        container.appendChild(divEl);

        // return a reference
        return divEl;
    }
    // #endregion
} // end of the Rectangle class

export { Rectangle }
