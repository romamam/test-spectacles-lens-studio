import { Interactable } from "SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import { InteractorEvent } from "SpectaclesInteractionKit.lspkg/Core/Interactor/InteractorEvent";
import NativeLogger from "SpectaclesInteractionKit.lspkg/Utils/NativeLogger";

const log = new NativeLogger("DragBox");

@component
export class DragBox extends BaseScriptComponent {

    @input
    @hint("Interactable component on the box")
    interactable: Interactable;

    @input
    @hint("Material when selected (holding)")
    selectedMaterial: Material;

    @input
    @hint("Default material")
    defaultMaterial: Material;

    private meshVisual: RenderMeshVisual;

    onAwake() {
        this.createEvent("OnStartEvent").bind(() => this.init());
    }

    init() {
        if (!this.interactable) {
            log.e("Interactable not assigned");
            return;
        }

        // Знайдемо RenderMeshVisual на об'єкті
        this.meshVisual = this.getSceneObject().getComponent(RenderMeshVisual);
        if (!this.meshVisual) {
            log.e("No RenderMeshVisual found on this object.");
            return;
        }

        // При натисканні / захопленні
        this.interactable.onInteractorTriggerStart((event: InteractorEvent) => {
            this.setMaterial(this.selectedMaterial);
            log.d("Box selected, material changed.");
        });

        // При відпусканні
        this.interactable.onInteractorTriggerEnd((event: InteractorEvent) => {
            this.setMaterial(this.defaultMaterial);
            log.d("Box released, material restored.");
        });
    }

    setMaterial(mat: Material) {
        if (this.meshVisual && mat) {
            this.meshVisual.clearMaterials();
            this.meshVisual.addMaterial(mat);
        }
    }
}
