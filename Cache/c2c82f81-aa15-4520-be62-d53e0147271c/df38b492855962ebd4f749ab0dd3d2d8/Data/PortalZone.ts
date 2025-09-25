@component
export class PortalZone extends BaseScriptComponent {
  @input
  trigger: any; // приймемо як any, головне щоб це був Collision Shape з Is Trigger

  @input
  targetTransform: SceneObject; // можна не задавати, якщо просто видаляємо

  onAwake() {
    this.createEvent("OnStartEvent").bind(() => {
      if (!this.trigger) {
        print("PortalZone: assign Collision Shape (Is Trigger) to 'trigger'");
        return;
      }

      // У різних версіях подія може називатись по-різному
      const enter = this.trigger.onTriggerEnter || this.trigger.onOverlapEnter;
      if (!enter) {
        print("PortalZone: trigger must be ColliderComponent with Is Trigger = true");
        return;
      }

      enter.add((e) => {
        const other = e.otherObject || e.other; // на всяк випадок
        if (!other) return;

        // Фільтр: працюємо тільки з боксами (постав собі тег/ім’я)
        if (!other.name.toLowerCase().includes("box")) return;

        // Варіант A: телепорт
        if (this.targetTransform) {
          other.getTransform().setWorldPosition(this.targetTransform.getTransform().getWorldPosition());
          print("Teleported box");
        } else {
          // Варіант B: “корзина” — видалити
          other.destroy();
          print("Box destroyed in bin");
        }
      });
    });
  }
}
