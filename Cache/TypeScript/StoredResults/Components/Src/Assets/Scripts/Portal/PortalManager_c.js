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
// @input AssignableType[] portals = {} {"hint":"Список всіх порталів у системі"}
// @input string teleportMode = "random" {"hint":"Режим телепортації: 'random' - випадковий портал, 'cycle' - по черзі"}
// @input float teleportCooldown = 1 {"hint":"Затримка між телепортаціями для запобігання циклу (секунди)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Assets/Scripts/Portal/PortalManager");
Object.setPrototypeOf(script, Module.PortalManager.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("portals", []);
    checkUndefined("teleportMode", []);
    checkUndefined("teleportCooldown", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
