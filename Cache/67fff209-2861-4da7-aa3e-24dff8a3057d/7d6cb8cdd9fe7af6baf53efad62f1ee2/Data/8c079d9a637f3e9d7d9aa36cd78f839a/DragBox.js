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
exports.InteractableColorFeedback = void 0;
var __selfType = requireType("./DragBox");
function component(target) { target.getTypeName = function () { return __selfType; }; }
const Interactable_1 = require("SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable");
const validate_1 = require("SpectaclesInteractionKit.lspkg/Utils/validate");
const NativeLogger_1 = require("SpectaclesInteractionKit.lspkg/Utils/NativeLogger");
const log = new NativeLogger_1.default("ColorFeedback");
let InteractableColorFeedback = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var InteractableColorFeedback = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.meshVisual = this.meshVisual;
            this.defaultColor = this.defaultColor;
            this.holdingColor = this.holdingColor;
            this.interactable = null;
            this.material = null;
        }
        __initialize() {
            super.__initialize();
            this.meshVisual = this.meshVisual;
            this.defaultColor = this.defaultColor;
            this.holdingColor = this.holdingColor;
            this.interactable = null;
            this.material = null;
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(() => this.init());
        }
        init() {
            if (!this.meshVisual) {
                log.e("No RenderMeshVisual assigned");
                return;
            }
            // Get the material
            this.material = this.meshVisual.getMaterial(0);
            if (!this.material) {
                log.e("MeshVisual has no material");
                return;
            }
            // Get Interactable from scene object
            this.interactable = this.getSceneObject().getComponent(Interactable_1.Interactable.getTypeName());
            (0, validate_1.validate)(this.interactable);
            this.setupCallbacks();
        }
        setupCallbacks() {
            this.interactable.onTriggerStart.add(() => {
                this.setColor(this.holdingColor);
            });
            this.interactable.onTriggerEnd.add(() => {
                this.setColor(this.defaultColor);
            });
            this.interactable.onTriggerCanceled.add(() => {
                this.setColor(this.defaultColor);
            });
        }
        setColor(color) {
            if (this.material) {
                this.material.mainPass.baseColor = color;
            }
        }
    };
    __setFunctionName(_classThis, "InteractableColorFeedback");
    (() => {
        var _a;
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create((_a = _classSuper[Symbol.metadata]) !== null && _a !== void 0 ? _a : null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        InteractableColorFeedback = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return InteractableColorFeedback = _classThis;
})();
exports.InteractableColorFeedback = InteractableColorFeedback;
//# sourceMappingURL=DragBox.js.map