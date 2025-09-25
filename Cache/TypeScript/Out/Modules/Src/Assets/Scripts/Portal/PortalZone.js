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
exports.PortalZone = void 0;
var __selfType = requireType("./PortalZone");
function component(target) { target.getTypeName = function () { return __selfType; }; }
const Interactable_1 = require("SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable");
const InteractableManipulation_1 = require("SpectaclesInteractionKit.lspkg/Components/Interaction/InteractableManipulation/InteractableManipulation");
let PortalZone = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var PortalZone = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.trigger = this.trigger; // Physics Collider з Is Trigger = true
            this.portalId = this.portalId;
            this.portalMode = this.portalMode;
            this.directTarget = this.directTarget;
            this.teleportOffset = this.teleportOffset;
            this.isEnabled = true;
        }
        __initialize() {
            super.__initialize();
            this.trigger = this.trigger; // Physics Collider з Is Trigger = true
            this.portalId = this.portalId;
            this.portalMode = this.portalMode;
            this.directTarget = this.directTarget;
            this.teleportOffset = this.teleportOffset;
            this.isEnabled = true;
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(() => {
                print("PortalZone: Starting initialization for portal: " + this.portalId);
                if (!this.trigger) {
                    print("❌ PortalZone ERROR: assign Collision Shape (Is Trigger) to 'trigger'");
                    return;
                }
                print("✅ PortalZone: trigger component found");
                // Реєструємо портал у PortalManager якщо режим 'network'
                if (this.portalMode === "network") {
                    this.registerWithManager();
                }
                // У Lens Studio тригер події називаються по-іншому
                const enter = this.trigger.onOverlapEnter;
                if (!enter) {
                    print("❌ PortalZone ERROR: trigger must be ColliderComponent with Is Trigger = true");
                    print("Available properties: " + Object.keys(this.trigger).join(", "));
                    return;
                }
                print("✅ PortalZone: trigger events found and connected");
                enter.add((e) => {
                    print("🔔 PortalZone: Trigger entered! Event object: " + JSON.stringify(e));
                    const other = e.overlap.collider.getSceneObject();
                    if (!other) {
                        print("❌ PortalZone: No other object found in trigger event");
                        return;
                    }
                    print("📦 PortalZone: Object entered - Name: " + other.name + ", Type: " + typeof other);
                    // Фільтр: працюємо тільки з боксами (постав собі тег/ім'я)
                    if (!other.name.toLowerCase().includes("box")) {
                        print("⚠️ PortalZone: Object name doesn't contain 'box', ignoring");
                        return;
                    }
                    print("✅ PortalZone: Box detected, processing...");
                    // Перевіряємо чи портал увімкнений
                    if (!this.isEnabled) {
                        print("⚠️ PortalZone: Portal is disabled, ignoring");
                        return;
                    }
                    // Спочатку припиняємо drag якщо він активний
                    this.stopDragInteraction(other);
                    // Виконуємо телепортацію залежно від режиму порталу
                    this.performTeleportation(other);
                });
            });
        }
        /**
         * Реєструє портал у PortalManager
         */
        registerWithManager() {
            var _a;
            // Використовуємо Singleton pattern для доступу до PortalManager
            const managerComponent = (_a = global.PortalManager) === null || _a === void 0 ? void 0 : _a.getInstance();
            if (managerComponent && managerComponent.registerPortal) {
                managerComponent.registerPortal(this);
                print("📍 PortalZone: Registered with PortalManager");
            }
            else {
                print("⚠️ PortalZone: PortalManager not found or not initialized");
            }
        }
        /**
         * Виконує телепортацію об'єкта
         */
        performTeleportation(sceneObject) {
            var _a;
            let targetPosition = null;
            let targetObject = null;
            if (this.portalMode === "network") {
                // Використовуємо PortalManager для вибору цілі
                const managerComponent = (_a = global.PortalManager) === null || _a === void 0 ? void 0 : _a.getInstance();
                if (managerComponent && managerComponent.getDestination) {
                    targetObject = managerComponent.getDestination(this);
                    if (targetObject) {
                        targetPosition = targetObject.getTransform().getWorldPosition();
                        print("🌐 Network teleport to: " + targetObject.name);
                    }
                }
                if (!targetPosition) {
                    print("❌ PortalZone: Network mode failed, no destination found");
                    return;
                }
            }
            else if (this.portalMode === "direct") {
                // Прямий телепорт до directTarget
                if (this.directTarget) {
                    targetObject = this.directTarget;
                    targetPosition = this.directTarget.getTransform().getWorldPosition();
                    print("➡️ Direct teleport to: " + this.directTarget.name);
                }
                else {
                    print("❌ PortalZone: Direct mode but no directTarget assigned");
                    return;
                }
            }
            else {
                print("❌ PortalZone: Unknown portal mode: " + this.portalMode);
                return;
            }
            // Виконуємо телепортацію з офсетом
            if (targetPosition && targetObject) {
                const finalPosition = this.calculateTeleportPosition(targetObject, targetPosition);
                sceneObject.getTransform().setWorldPosition(finalPosition);
                print("🌀 Teleported " + sceneObject.name + " to: " + finalPosition.toString());
            }
        }
        /**
         * Розраховує фінальну позицію для телепортації (перед порталом)
         */
        calculateTeleportPosition(targetPortal, portalPosition) {
            // Отримуємо forward вектор цільового порталу (напрямок "вперед")
            const portalTransform = targetPortal.getTransform();
            const forwardDirection = portalTransform.forward;
            // Розраховуємо позицію перед порталом
            // Віднімаємо forward * offset, щоб бути ПЕРЕД порталом
            const offsetVector = forwardDirection.uniformScale(-this.teleportOffset);
            const finalPosition = portalPosition.add(offsetVector);
            print("📍 Calculated teleport position: offset=" + this.teleportOffset + ", forward=" + forwardDirection.toString());
            return finalPosition;
        }
        /**
         * Припиняє drag взаємодію для об'єкта
         */
        stopDragInteraction(sceneObject) {
            try {
                // Спробуємо знайти Interactable компонент
                const interactable = sceneObject.getComponent(Interactable_1.Interactable.getTypeName());
                if (interactable) {
                    // Спробуємо різні способи припинення взаємодії
                    print("🔍 Found Interactable, trying to stop interaction...");
                    // Спробуємо відключити взаємодію тимчасово
                    if (interactable.enabled !== undefined) {
                        interactable.enabled = false;
                        print("🛑 Interactable disabled for: " + sceneObject.name);
                        // Включимо назад через невеликий проміжок часу
                        const delayedEvent1 = this.createEvent("DelayedCallbackEvent");
                        delayedEvent1.bind(() => {
                            if (interactable) {
                                interactable.enabled = true;
                                print("✅ Interactable re-enabled for: " + sceneObject.name);
                            }
                        });
                        delayedEvent1.reset(0.1); // 100ms затримка
                    }
                    // Також спробуємо знайти InteractableManipulation
                    const manipulation = sceneObject.getComponent(InteractableManipulation_1.InteractableManipulation.getTypeName());
                    if (manipulation) {
                        print("🔍 Found InteractableManipulation component");
                        if (manipulation.enabled !== undefined) {
                            manipulation.enabled = false;
                            print("🛑 Manipulation disabled");
                            const delayedEvent2 = this.createEvent("DelayedCallbackEvent");
                            delayedEvent2.bind(() => {
                                if (manipulation) {
                                    manipulation.enabled = true;
                                    print("✅ Manipulation re-enabled");
                                }
                            });
                            delayedEvent2.reset(0.1);
                        }
                    }
                }
                print("🔧 Drag interaction handling completed for: " + sceneObject.name);
            }
            catch (error) {
                print("⚠️ Error stopping drag interaction: " + error);
            }
        }
        /**
         * Вмикає або вимикає портал
         */
        setEnabled(enabled) {
            this.isEnabled = enabled;
            const status = enabled ? "enabled" : "disabled";
            print("🔄 Portal " + this.portalId + " " + status);
            // Можна додати візуальні ефекти увімкнення/вимкнення
            this.updateVisualState(enabled);
        }
        /**
         * Отримує стан порталу
         */
        getEnabled() {
            return this.isEnabled;
        }
        /**
         * Оновлює візуальний стан порталу
         */
        updateVisualState(enabled) {
            try {
                // Змінюємо прозорість або матеріал порталу
                const meshVisual = this.getSceneObject().getComponent("RenderMeshVisual");
                if (meshVisual) {
                    // Можна змінити прозорість або колір
                    const alpha = enabled ? 1.0 : 0.5;
                    // Реалізація залежить від налаштування матеріалу
                    print("🎨 Portal visual state updated: alpha=" + alpha);
                }
                // Можна також вимкнути колайдер
                if (this.trigger) {
                    this.trigger.enabled = enabled;
                }
            }
            catch (error) {
                print("⚠️ Error updating visual state: " + error);
            }
        }
    };
    __setFunctionName(_classThis, "PortalZone");
    (() => {
        var _a;
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create((_a = _classSuper[Symbol.metadata]) !== null && _a !== void 0 ? _a : null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        PortalZone = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return PortalZone = _classThis;
})();
exports.PortalZone = PortalZone;
//# sourceMappingURL=PortalZone.js.map