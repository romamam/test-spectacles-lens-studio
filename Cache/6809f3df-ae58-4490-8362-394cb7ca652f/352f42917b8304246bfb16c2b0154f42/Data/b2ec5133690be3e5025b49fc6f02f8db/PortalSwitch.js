"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortalSwitch = void 0;
var __selfType = requireType("./PortalSwitch");
function component(target) { target.getTypeName = function () { return __selfType; }; }
/**
 * Перемикач для керування порталами
 * Може вмикати/вимикати портали або змінювати режими PortalManager
 */
let PortalSwitch = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var PortalSwitch = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.interactable = this.interactable;
            this.switchType = this.switchType;
            this.targetPortalObject = this.targetPortalObject;
            this.targetPortalId = this.targetPortalId;
            this.onMaterial = this.onMaterial;
            this.offMaterial = this.offMaterial;
            this.meshVisual = this.meshVisual;
            this.clickSound = this.clickSound;
            this.isOn = true;
            this.currentMode = "random"; // для mode_switch
        }
        __initialize() {
            super.__initialize();
            this.interactable = this.interactable;
            this.switchType = this.switchType;
            this.targetPortalObject = this.targetPortalObject;
            this.targetPortalId = this.targetPortalId;
            this.onMaterial = this.onMaterial;
            this.offMaterial = this.offMaterial;
            this.meshVisual = this.meshVisual;
            this.clickSound = this.clickSound;
            this.isOn = true;
            this.currentMode = "random"; // для mode_switch
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(() => {
                this.initializeSwitch();
            });
        }
        initializeSwitch() {
            if (!this.interactable) {
                print("❌ PortalSwitch: No Interactable component assigned!");
                return;
            }
            if (!this.meshVisual) {
                print("❌ PortalSwitch: No MeshVisual assigned!");
                return;
            }
            // Налаштовуємо взаємодію
            this.setupInteraction();
            // Встановлюємо початковий стан
            this.updateVisualState();
            print("✅ PortalSwitch (" + this.switchType + ") initialized");
        }
        setupInteraction() {
            // Подія натискання
            this.interactable.onTriggerStart.add(() => {
                this.onSwitchPressed();
            });
            // Візуальний фідбек при наведенні
            this.interactable.onHoverEnter.add(() => {
                print("💡 PortalSwitch: Hover started");
                // Можна додати ефект підсвічування
            });
            this.interactable.onHoverExit.add(() => {
                print("💡 PortalSwitch: Hover ended");
            });
        }
        onSwitchPressed() {
            print("🔘 PortalSwitch pressed! Type: " + this.switchType);
            // Програємо звук якщо є
            if (this.clickSound) {
                this.clickSound.play(1);
            }
            // Виконуємо дію залежно від типу перемикача
            switch (this.switchType) {
                case "portal_toggle":
                    this.togglePortal();
                    break;
                case "mode_switch":
                    this.switchMode();
                    break;
                case "global_toggle":
                    this.toggleAllPortals();
                    break;
                default:
                    print("⚠️ PortalSwitch: Unknown switch type: " + this.switchType);
            }
            // Оновлюємо візуальний стан
            this.updateVisualState();
        }
        /**
         * Вмикає/вимикає конкретний портал
         */
        togglePortal() {
            var _a;
            let portalZoneComponent = null;
            let portalName = "";
            // Спосіб 1: Через прямий SceneObject
            if (this.targetPortalObject) {
                // Шукаємо PortalZone компонент серед усіх компонентів
                const components = this.targetPortalObject.getComponents("Component");
                for (let i = 0; i < components.length; i++) {
                    if (components[i].getTypeName() === "PortalZone") {
                        portalZoneComponent = components[i];
                        break;
                    }
                }
                portalName = this.targetPortalObject.name;
                if (!portalZoneComponent) {
                    print("❌ PortalSwitch: Target object doesn't have PortalZone component!");
                    return;
                }
            }
            // Спосіб 2: Через Portal ID
            else if (this.targetPortalId && this.targetPortalId.trim() !== "") {
                const portalManager = (_a = global.PortalManager) === null || _a === void 0 ? void 0 : _a.getInstance();
                if (portalManager && portalManager.portals) {
                    // Шукаємо портал за ID
                    for (let i = 0; i < portalManager.portals.length; i++) {
                        const portal = portalManager.portals[i];
                        if (portal && portal.portalId === this.targetPortalId) {
                            portalZoneComponent = portal;
                            portalName = this.targetPortalId;
                            break;
                        }
                    }
                }
                if (!portalZoneComponent) {
                    print("❌ PortalSwitch: Portal with ID '" + this.targetPortalId + "' not found!");
                    return;
                }
            }
            else {
                print("❌ PortalSwitch: No target portal specified! Set either targetPortalObject or targetPortalId");
                return;
            }
            this.isOn = !this.isOn;
            // Викликаємо метод на цільовому порталі
            if (portalZoneComponent.setEnabled) {
                portalZoneComponent.setEnabled(this.isOn);
            }
            const status = this.isOn ? "enabled" : "disabled";
            print("🔄 Portal " + portalName + " " + status);
        }
        /**
         * Перемикає режим PortalManager (random ↔ cycle)
         */
        switchMode() {
            var _a;
            const portalManager = (_a = global.PortalManager) === null || _a === void 0 ? void 0 : _a.getInstance();
            if (!portalManager) {
                print("❌ PortalSwitch: PortalManager not found!");
                return;
            }
            // Перемикаємо режим
            this.currentMode = this.currentMode === "random" ? "cycle" : "random";
            // Застосовуємо новий режим
            if (portalManager.teleportMode !== undefined) {
                portalManager.teleportMode = this.currentMode;
                this.isOn = (this.currentMode === "random"); // Для візуального відображення
                print("🔄 PortalManager mode switched to: " + this.currentMode);
            }
        }
        /**
         * Вмикає/вимикає всі портали через PortalManager
         */
        toggleAllPortals() {
            var _a;
            const portalManager = (_a = global.PortalManager) === null || _a === void 0 ? void 0 : _a.getInstance();
            if (!portalManager) {
                print("❌ PortalSwitch: PortalManager not found!");
                return;
            }
            if (!portalManager.portals || portalManager.portals.length === 0) {
                print("❌ PortalSwitch: No portals found in PortalManager!");
                return;
            }
            this.isOn = !this.isOn;
            // Отримуємо список усіх порталів
            const totalPortals = portalManager.portals.length;
            let successCount = 0;
            print("🔄 Toggling " + totalPortals + " portals to " + (this.isOn ? "ON" : "OFF"));
            // Перемикаємо кожен портал окремо з детальним логуванням
            for (let i = 0; i < portalManager.portals.length; i++) {
                const portal = portalManager.portals[i];
                if (portal && portal.setEnabled) {
                    const portalName = portal.getSceneObject ? portal.getSceneObject().name : ("Portal_" + i);
                    const portalId = portal.portalId || "unknown";
                    try {
                        portal.setEnabled(this.isOn);
                        successCount++;
                        print("  ✅ " + portalName + " (ID: " + portalId + ") → " + (this.isOn ? "ON" : "OFF"));
                    }
                    catch (error) {
                        print("  ❌ Failed to toggle " + portalName + ": " + error);
                    }
                }
            }
            const status = this.isOn ? "enabled" : "disabled";
            print("🎯 Result: " + successCount + "/" + totalPortals + " portals " + status);
            // Оновлюємо інформацію в PortalManager
            if (portalManager.getPortalInfo) {
                print("📊 Portal Network Status:");
                print(portalManager.getPortalInfo());
            }
        }
        /**
         * Оновлює візуальний стан перемикача
         */
        updateVisualState() {
            if (!this.meshVisual)
                return;
            const material = this.isOn ? this.onMaterial : this.offMaterial;
            if (material) {
                this.meshVisual.clearMaterials();
                this.meshVisual.addMaterial(material);
            }
            // Додаткові візуальні ефекти
            const scale = this.isOn ? 1.1 : 0.9;
            this.getTransform().setLocalScale(new vec3(scale, scale, scale));
        }
        /**
         * Програмне встановлення стану (для зовнішнього використання)
         */
        setState(newState) {
            if (this.isOn !== newState) {
                this.isOn = newState;
                this.updateVisualState();
            }
        }
        /**
         * Отримання поточного стану
         */
        getState() {
            return this.isOn;
        }
    };
    __setFunctionName(_classThis, "PortalSwitch");
    (() => {
        var _a;
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create((_a = _classSuper[Symbol.metadata]) !== null && _a !== void 0 ? _a : null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        PortalSwitch = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return PortalSwitch = _classThis;
})();
exports.PortalSwitch = PortalSwitch;
//# sourceMappingURL=PortalSwitch.js.map