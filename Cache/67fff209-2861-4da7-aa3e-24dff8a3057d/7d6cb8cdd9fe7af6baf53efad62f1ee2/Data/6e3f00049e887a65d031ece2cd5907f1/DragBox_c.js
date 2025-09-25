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
// @input Component.RenderMeshVisual meshVisual {"hint":"The mesh whose material will change color"}
// @input vec4 defaultColor = "{1, 1, 1, 1}" {"hint":"Default color", "widget":"color"}
// @input vec4 holdingColor = "{1, 0, 0, 1}" {"hint":"Color while holding", "widget":"color"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../Modules/Src/Assets/Scripts/DragBox");
Object.setPrototypeOf(script, Module.InteractableColorFeedback.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("meshVisual", []);
    checkUndefined("defaultColor", []);
    checkUndefined("holdingColor", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
