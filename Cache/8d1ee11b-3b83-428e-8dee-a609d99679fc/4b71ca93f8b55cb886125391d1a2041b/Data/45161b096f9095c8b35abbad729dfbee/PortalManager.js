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
exports.PortalManager = void 0;
var __selfType = requireType("./PortalManager");
function component(target) { target.getTypeName = function () { return __selfType; }; }
/**
 * Менеджер для управління системою пов'язаних порталів
 * Дозволяє створювати мережу порталів, які можуть телепортувати об'єкти між собою
 */
let PortalManager = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var PortalManager = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.portals = this.portals;
            this.teleportMode = this.teleportMode;
            this.teleportCooldown = this.teleportCooldown;
            this.lastTeleportTime = 0;
            this.lastUsedPortalIndex = -1;
        }
        __initialize() {
            super.__initialize();
            this.portals = this.portals;
            this.teleportMode = this.teleportMode;
            this.teleportCooldown = this.teleportCooldown;
            this.lastTeleportTime = 0;
            this.lastUsedPortalIndex = -1;
        }
        onAwake() {
            // Singleton pattern - тільки один PortalManager на сцені
            if (PortalManager.instance) {
                print("⚠️ PortalManager: Only one instance allowed per scene!");
                return;
            }
            PortalManager.instance = this;
            // Робимо доступним через global для інших скриптів
            global.PortalManager = PortalManager;
            print("✅ PortalManager: Initialized with " + this.portals.length + " portals");
        }
        /**
         * Отримати глобальний екземпляр PortalManager
         */
        static getInstance() {
            return PortalManager.instance;
        }
        /**
         * Зареєструвати портал у системі
         */
        registerPortal(portal) {
            if (this.portals.indexOf(portal) === -1) {
                this.portals.push(portal);
                print("📍 PortalManager: Registered portal " + portal.getSceneObject().name);
            }
        }
        /**
         * Знайти випадковий портал, відмінний від поточного
         */
        getRandomDestination(currentPortal) {
            const availablePortals = this.portals.filter(p => p !== currentPortal);
            if (availablePortals.length === 0) {
                print("⚠️ PortalManager: No other portals available for teleportation");
                return null;
            }
            const randomIndex = Math.floor(Math.random() * availablePortals.length);
            const targetPortal = availablePortals[randomIndex];
            print("🎲 PortalManager: Selected random portal: " + targetPortal.getSceneObject().name);
            return targetPortal.getSceneObject();
        }
        /**
         * Отримати наступний портал у циклічному порядку
         */
        getNextCyclicDestination(currentPortal) {
            const currentIndex = this.portals.indexOf(currentPortal);
            if (currentIndex === -1) {
                print("⚠️ PortalManager: Current portal not found in registry");
                return this.portals.length > 0 ? this.portals[0].getSceneObject() : null;
            }
            // Наступний портал у циклі
            const nextIndex = (currentIndex + 1) % this.portals.length;
            const targetPortal = this.portals[nextIndex];
            print("🔄 PortalManager: Selected cyclic portal: " + targetPortal.getSceneObject().name);
            return targetPortal.getSceneObject();
        }
        /**
         * Отримати цільовий портал згідно з режимом телепортації
         */
        getDestination(currentPortal) {
            // Перевірка cooldown для запобігання нескінченним циклам
            const currentTime = getTime();
            if (currentTime - this.lastTeleportTime < this.teleportCooldown) {
                print("⏰ PortalManager: Teleport on cooldown, ignoring request");
                return null;
            }
            this.lastTeleportTime = currentTime;
            switch (this.teleportMode.toLowerCase()) {
                case "random":
                    return this.getRandomDestination(currentPortal);
                case "cycle":
                    return this.getNextCyclicDestination(currentPortal);
                default:
                    print("⚠️ PortalManager: Unknown teleport mode: " + this.teleportMode);
                    return this.getRandomDestination(currentPortal);
            }
        }
        /**
         * Отримати інформацію про всі портали
         */
        getPortalInfo() {
            let info = "Portal Network Info:\n";
            info += "- Mode: " + this.teleportMode + "\n";
            info += "- Total Portals: " + this.portals.length + "\n";
            info += "- Active Portals: " + this.getActivePortalsCount() + "\n";
            info += "- Cooldown: " + this.teleportCooldown + "s\n\n";
            info += "Portal List:\n";
            for (let i = 0; i < this.portals.length; i++) {
                const portal = this.portals[i];
                const name = portal.getSceneObject().name;
                const portalId = portal.portalId || "no_id";
                const isEnabled = portal.getEnabled ? portal.getEnabled() : "unknown";
                const status = isEnabled ? "🟢 ON" : "🔴 OFF";
                info += "  " + (i + 1) + ". " + name + " (ID: " + portalId + ") " + status + "\n";
            }
            return info;
        }
        /**
         * Вмикає або вимикає всі портали
         */
        setAllPortalsEnabled(enabled) {
            for (let i = 0; i < this.portals.length; i++) {
                if (this.portals[i] && this.portals[i].setEnabled) {
                    this.portals[i].setEnabled(enabled);
                }
            }
            const status = enabled ? "enabled" : "disabled";
            print("🔄 All portals " + status + " (" + this.portals.length + " portals)");
        }
        /**
         * Отримує кількість активних порталів
         */
        getActivePortalsCount() {
            let count = 0;
            for (let i = 0; i < this.portals.length; i++) {
                if (this.portals[i] && this.portals[i].getEnabled && this.portals[i].getEnabled()) {
                    count++;
                }
            }
            return count;
        }
    };
    __setFunctionName(_classThis, "PortalManager");
    (() => {
        var _a;
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create((_a = _classSuper[Symbol.metadata]) !== null && _a !== void 0 ? _a : null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        PortalManager = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis.instance = null;
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return PortalManager = _classThis;
})();
exports.PortalManager = PortalManager;
//# sourceMappingURL=PortalManager.js.map