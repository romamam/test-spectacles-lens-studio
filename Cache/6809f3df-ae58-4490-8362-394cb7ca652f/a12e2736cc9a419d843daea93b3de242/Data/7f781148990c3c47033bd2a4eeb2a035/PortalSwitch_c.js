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
// @input AssignableType interactable {"hint":"Interactable компонент для взаємодії з перемикачем"}
// @input string switchType = "portal_toggle" {"hint":"Тип перемикача: 'portal_toggle' - вмикає/вимикає портал, 'mode_switch' - змінює режим PortalManager"}
// @input SceneObject targetPortalObject {"hint":"SceneObject з PortalZone компонентом (тільки для portal_toggle)"}
// @input string targetPortalId {"hint":"Або вкажіть Portal ID для пошуку портала за ідентифікатором"}
// @input Asset.Material onMaterial {"hint":"Матеріал для увімкненого стану"}
// @input Asset.Material offMaterial {"hint":"Матеріал для вимкненого стану"}
// @input Component.RenderMeshVisual meshVisual {"hint":"Mesh візуал для зміни матеріалу"}
// @input Component.AudioComponent clickSound {"hint":"Звук при натисканні (опціонально)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Assets/Scripts/Controls/PortalSwitch");
Object.setPrototypeOf(script, Module.PortalSwitch.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("interactable", []);
    checkUndefined("switchType", []);
    checkUndefined("onMaterial", []);
    checkUndefined("offMaterial", []);
    checkUndefined("meshVisual", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
