import { Interactable } from "SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import { validate } from "SpectaclesInteractionKit.lspkg/Utils/validate";
import NativeLogger from "SpectaclesInteractionKit.lspkg/Utils/NativeLogger";

const log = new NativeLogger("ColorFeedback");

@component
export class InteractableColorFeedback extends BaseScriptComponent {
  @input
  @hint("The mesh whose material will change color")
  meshVisual: RenderMeshVisual;

  @input("vec4", "{1, 1, 1, 1}")
  @widget(new ColorWidget())
  @hint("Default color")
  defaultColor: vec4 = new vec4(1, 1, 1, 1);

  @input("vec4", "{1, 0, 0, 1}")
  @widget(new ColorWidget())
  @hint("Color while holding")
  holdingColor: vec4 = new vec4(1, 0, 0, 1);

  private interactable: Interactable | null = null;
  private material: Material | null = null;

  onAwake(): void {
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
    this.interactable = this.getSceneObject().getComponent(Interactable.getTypeName());
    validate(this.interactable);

    this.setupCallbacks();
  }

  setupCallbacks() {
    this.interactable!.onTriggerStart.add(() => {
      this.setColor(this.holdingColor);
    });

    this.interactable!.onTriggerEnd.add(() => {
      this.setColor(this.defaultColor);
    });

    this.interactable!.onTriggerCanceled.add(() => {
      this.setColor(this.defaultColor);
    });
  }

  setColor(color: vec4) {
    if (this.material) {
      this.material.mainPass.baseColor = color;
    }
  }
}
