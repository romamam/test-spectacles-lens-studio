// import { Interactable } from "SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
// import { InteractorEvent } from "SpectaclesInteractionKit.lspkg/Core/Interactor/InteractorEvent";
// import NativeLogger from "SpectaclesInteractionKit.lspkg/Utils/NativeLogger";
// const log = new NativeLogger("InteractableLogger");
// @component
// export class BasicInteractable extends BaseScriptComponent {
//     @input
//     @hint("The Interactable component")
//     interactable: Interactable;
//     onAwake() {
//         this.createEvent("OnStartEvent").bind(() => {
//             this.initInteractable();
//         });
//     }
//     initInteractable() {
//         if (!this.interactable) {
//             log.e("No Interactable assigned!");
//             return;
//         }
//         this.interactable.onInteractorTriggerStart((event: InteractorEvent) => {
//             log.d("Object selected!");
//             print("Object selected!");
//             // Наприклад, змінити колір чи активувати ефект
//         });
//         this.interactable.onInteractorTriggerEnd((event: InteractorEvent) => {
//             log.d("Object released!");
//             print("Object released!");
//         });
//         log.d("Interactable initialized.");
//     }
// }
//# sourceMappingURL=Interactable.js.map