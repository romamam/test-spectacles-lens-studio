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
let PortalZone = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var PortalZone = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.trigger = this.trigger; // приймемо як any, головне щоб це був Collision Shape з Is Trigger
            this.targetTransform = this.targetTransform; // можна не задавати, якщо просто видаляємо
        }
        __initialize() {
            super.__initialize();
            this.trigger = this.trigger; // приймемо як any, головне щоб це був Collision Shape з Is Trigger
            this.targetTransform = this.targetTransform; // можна не задавати, якщо просто видаляємо
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(() => {
                print("PortalZone: Starting initialization...");
                if (!this.trigger) {
                    print("❌ PortalZone ERROR: assign Collision Shape (Is Trigger) to 'trigger'");
                    return;
                }
                print("✅ PortalZone: trigger component found");
                // У різних версіях подія може називатись по-різному
                const enter = this.trigger.onTriggerEnter || this.trigger.onOverlapEnter;
                if (!enter) {
                    print("❌ PortalZone ERROR: trigger must be ColliderComponent with Is Trigger = true");
                    print("Available properties: " + Object.keys(this.trigger).join(", "));
                    return;
                }
                print("✅ PortalZone: trigger events found and connected");
                enter.add((e) => {
                    print("🔔 PortalZone: Trigger entered! Event object: " + JSON.stringify(e));
                    const other = e.otherObject || e.other; // на всяк випадок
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
                    // Варіант A: телепорт
                    if (this.targetTransform) {
                        const targetPos = this.targetTransform.getTransform().getWorldPosition();
                        other.getTransform().setWorldPosition(targetPos);
                        print("🌀 Teleported box to: " + targetPos.toString());
                    }
                    else {
                        // Варіант B: "корзина" — видалити
                        other.destroy();
                        print("🗑️ Box destroyed in bin");
                    }
                });
            });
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