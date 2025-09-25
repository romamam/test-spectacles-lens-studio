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
exports.DragAndDrop = void 0;
var __selfType = requireType("./DragAndDrop");
function component(target) { target.getTypeName = function () { return __selfType; }; }
const NativeLogger_1 = require("SpectaclesInteractionKit.lspkg/Utils/NativeLogger");
const log = new NativeLogger_1.default("MyNativeLogger");
// Interaction System https://developers.snap.com/spectacles/spectacles-frameworks/spectacles-interaction-kit/features/interactionsystem
// Instantiate https://developers.snap.com/lens-studio/api/lens-scripting/classes/Built-In.ObjectPrefab.html#instantiateasync or https://developers.snap.com/lens-studio/lens-studio-workflow/prefabs
let DragAndDrop = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var DragAndDrop = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.manipulateObject = this.manipulateObject;
            this.manipulationComponent = this.manipulationComponent;
            this.physicsBody = this.physicsBody;
            this.destroyDelay = this.destroyDelay;
            this.latestObject = null;
        }
        __initialize() {
            super.__initialize();
            this.manipulateObject = this.manipulateObject;
            this.manipulationComponent = this.manipulationComponent;
            this.physicsBody = this.physicsBody;
            this.destroyDelay = this.destroyDelay;
            this.latestObject = null;
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(() => {
                this.onStart();
                log.d("Onstart event triggered");
                print("Onstart event triggered");
            });
        }
        onStart() {
            // Set up the basic trigger callbacks
            let onTriggerStartCallback = (event) => {
                this.objectIsSelected();
            };
            this.manipulateObject.onInteractorTriggerStart(onTriggerStartCallback);
            let onTriggerEndCallback = (event) => {
                this.objectIsDropped();
            };
            this.manipulateObject.onInteractorTriggerEnd(onTriggerEndCallback);
            // Set up manipulation callbacks if manipulation component is provided
            if (this.manipulationComponent) {
                // Manipulation start event
                this.manipulationComponent.onManipulationStart.add((event) => {
                    this.onManipulationStarted(event);
                });
                // Manipulation end event
                this.manipulationComponent.onManipulationEnd.add((event) => {
                    this.onManipulationEnded(event);
                });
            }
            else {
                log.w("No InteractableManipulation component provided, advanced manipulation events won't be available");
                print("Warning: No InteractableManipulation component provided");
            }
        }
        /**
         * Called when manipulation starts (from InteractableManipulation)
         */
        onManipulationStarted(event) {
            log.d("Manipulation started");
            print("Manipulation started");
        }
        /**
         * Called when manipulation ends (from InteractableManipulation)
         */
        onManipulationEnded(event) {
            log.d("Manipulation ended");
            print("Manipulation ended");
            this.physicsBody.dynamic = true;
        }
        objectIsSelected() {
            this.latestObject = this.manipulateObject.getSceneObject();
            log.d("Object selected: " + this.latestObject.name);
            print("Object selected: " + this.latestObject.name);
        }
        objectIsDropped() {
            // this.physicsBody.dynamic = true; // same as in onManipulationEnded
            if (!this.latestObject) {
                log.w("No object to drop");
                return;
            }
            let delayedEvent = this.createEvent("DelayedCallbackEvent");
            delayedEvent.bind(() => {
                if (this.latestObject) {
                    this.latestObject.destroy();
                    log.d(`Object destroyed after ${this.destroyDelay} seconds`);
                    print(`Object destroyed after ${this.destroyDelay} seconds`);
                    this.latestObject = null;
                }
            });
            delayedEvent.reset(this.destroyDelay);
            log.d("Object dropped, scheduled for destruction");
            print("Object dropped, will be destroyed in " + this.destroyDelay + " seconds");
        }
    };
    __setFunctionName(_classThis, "DragAndDrop");
    (() => {
        var _a;
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create((_a = _classSuper[Symbol.metadata]) !== null && _a !== void 0 ? _a : null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DragAndDrop = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DragAndDrop = _classThis;
})();
exports.DragAndDrop = DragAndDrop;
//# sourceMappingURL=DragAndDrop.js.map