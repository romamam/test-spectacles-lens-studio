if (script.onAwake) {
    script.onAwake();
    return;
}
function checkUndefined(property, showIfData) {
    for (var i = 0; i < showIfData.length; i++) {
        if (showIfData[i][0] && script[showIfData[i][0]] != showIfData[i][1]) {
            return;
        }
    }
    if (script[property] == undefined) {
        throw new Error("Input " + property + " was not provided for the object " + script.getSceneObject().name);
    }
}
// @input AssignableType manipulateObject {"hint":"The Interactable for select and release"}
// @input AssignableType_1 manipulationComponent {"hint":"The InteractableManipulation component for manipulation events"}
// @input Component.BodyComponent physicsBody {"hint":"The InteractableManipulation component for manipulation events"}
// @input float destroyDelay = 5 {"hint":"The delay time in seconds before the instantiated object is destroyed"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../Modules/Src/Assets/Scripts/DragAndDrop");
Object.setPrototypeOf(script, Module.DragAndDrop.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("destroyDelay", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
