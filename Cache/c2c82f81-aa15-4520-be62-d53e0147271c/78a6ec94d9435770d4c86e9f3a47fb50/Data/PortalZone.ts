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
    if (!this.trigger) {
      print("Error: Trigger ColliderComponent not assigned to PortalZone!");
      return;
    }

    if (!this.targetTransform) {
      print("Error: Target Transform not assigned to PortalZone!");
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
