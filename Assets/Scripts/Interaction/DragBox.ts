import { Interactable } from "SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import { validate } from "SpectaclesInteractionKit.lspkg/Utils/validate";
import NativeLogger from "SpectaclesInteractionKit.lspkg/Utils/NativeLogger";

const log = new NativeLogger("DragBox");

@component
export class DragBox extends BaseScriptComponent {
  @input
  @hint("The mesh whose material will change")
  meshVisual: RenderMeshVisual;

  @input
  @hint("Material when selected (holding)")
  selectedMaterial: Material;

  @input
  @hint("Default material")
  defaultMaterial: Material;

  private interactable: Interactable | null = null;

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => this.init());
  }

  init() {
    if (!this.meshVisual) {
      log.e("No RenderMeshVisual assigned");
      return;
    }

    if (!this.selectedMaterial || !this.defaultMaterial) {
      log.e("Materials not assigned");
      return;
    }

    // Get Interactable from scene object
    this.interactable = this.getSceneObject().getComponent(Interactable.getTypeName());
    validate(this.interactable);

    this.setupCallbacks();
  }

  setupCallbacks() {
    this.interactable!.onTriggerStart.add(() => {
      this.setMaterial(this.selectedMaterial);
      log.d("Box selected, material changed.");
    });

    this.interactable!.onTriggerEnd.add(() => {
      this.setMaterial(this.defaultMaterial);
      log.d("Box released, material restored.");
    });

    this.interactable!.onTriggerCanceled.add(() => {
      this.setMaterial(this.defaultMaterial);
    });
  }

  setMaterial(mat: Material) {
    if (this.meshVisual && mat) {
      this.meshVisual.clearMaterials();
      this.meshVisual.addMaterial(mat);
    }
  }
}
