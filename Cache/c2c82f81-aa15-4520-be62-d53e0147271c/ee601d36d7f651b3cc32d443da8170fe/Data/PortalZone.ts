@component
export class PortalZone extends BaseScriptComponent {
  @input
  trigger: any; // приймемо як any, головне щоб це був Collision Shape з Is Trigger

  @input
  targetTransform: SceneObject; // можна не задавати, якщо просто видаляємо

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
        } else {
          // Варіант B: "корзина" — видалити
          other.destroy();
          print("🗑️ Box destroyed in bin");
        }
      });
    });
  }
}
