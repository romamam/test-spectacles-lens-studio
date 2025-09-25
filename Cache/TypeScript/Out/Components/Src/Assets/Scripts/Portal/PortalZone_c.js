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
// @input Component.ColliderComponent trigger
// @input string portalId {"hint":"Унікальний ID порталу для ідентифікації"}
// @input string portalMode = "network" {"hint":"Режим порталу: 'network' - використовувати PortalManager, 'direct' - прямий телепорт"}
// @input SceneObject directTarget {"hint":"Прямий цільовий об'єкт (тільки для режиму 'direct')"}
// @input float teleportOffset = 1 {"hint":"Відстань перед порталом для телепортації (метри)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Assets/Scripts/Portal/PortalZone");
Object.setPrototypeOf(script, Module.PortalZone.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("trigger", []);
    checkUndefined("portalId", []);
    checkUndefined("portalMode", []);
    checkUndefined("teleportOffset", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
