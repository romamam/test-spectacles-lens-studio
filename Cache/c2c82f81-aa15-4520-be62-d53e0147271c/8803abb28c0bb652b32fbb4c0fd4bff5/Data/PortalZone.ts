@component
export class TeleportZone extends BaseScriptComponent {
  @input
  @hint("Collider for teleportation zone")
  trigger: ColliderComponent;

  @input
  @hint("Teleport target position")
  targetTransform: Transform;

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => this.init());
  }

  init() {
    if (!this.trigger || !this.targetTransform) {
      print("Error: Trigger or target not assigned!");
      return;
    }

    this.trigger.onOverlapEnter.add((args: OverlapEnterEventArgs) => {
      const other = args.overlap.collider.getSceneObject();

      if (other.name.toLowerCase().includes("box")) {
        print("Box entered teleport zone!");

        // Телепортуємо об'єкт
        other.getTransform().setWorldPosition(this.targetTransform.getWorldPosition());
      }
    });
  }
}
