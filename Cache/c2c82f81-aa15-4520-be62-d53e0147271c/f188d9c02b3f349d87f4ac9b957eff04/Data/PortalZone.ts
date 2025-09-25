import { Interactable } from "SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import { InteractableManipulation } from "SpectaclesInteractionKit.lspkg/Components/Interaction/InteractableManipulation/InteractableManipulation";

@component
export class PortalZone extends BaseScriptComponent {
  @input
  trigger: ColliderComponent; // Physics Collider з Is Trigger = true

  @input
  @hint("Унікальний ID порталу для ідентифікації")
  portalId: string = "";

  @input
  @hint("Режим порталу: 'network' - використовувати PortalManager, 'direct' - прямий телепорт")
  portalMode: string = "network";

  @input
  @hint("Прямий цільовий об'єкт (тільки для режиму 'direct')")
  directTarget: SceneObject;

  onAwake() {
    this.createEvent("OnStartEvent").bind(() => {
      print("PortalZone: Starting initialization for portal: " + this.portalId);
      
      if (!this.trigger) {
        print("❌ PortalZone ERROR: assign Collision Shape (Is Trigger) to 'trigger'");
        return;
      }
      print("✅ PortalZone: trigger component found");

      // Реєструємо портал у PortalManager якщо режим 'network'
      if (this.portalMode === "network") {
        this.registerWithManager();
      }

      // У Lens Studio тригер події називаються по-іншому
      const enter = this.trigger.onOverlapEnter;
      if (!enter) {
        print("❌ PortalZone ERROR: trigger must be ColliderComponent with Is Trigger = true");
        print("Available properties: " + Object.keys(this.trigger).join(", "));
        return;
      }
      print("✅ PortalZone: trigger events found and connected");

      enter.add((e) => {
        print("🔔 PortalZone: Trigger entered! Event object: " + JSON.stringify(e));
        
        const other = e.overlap.collider.getSceneObject();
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

        // Спочатку припиняємо drag якщо він активний
        this.stopDragInteraction(other);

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

  /**
   * Припиняє drag взаємодію для об'єкта
   */
  private stopDragInteraction(sceneObject: SceneObject): void {
    try {
      // Спробуємо знайти Interactable компонент
      const interactable = sceneObject.getComponent(Interactable.getTypeName()) as Interactable;
      if (interactable) {
        // Спробуємо різні способи припинення взаємодії
        print("🔍 Found Interactable, trying to stop interaction...");
        
        // Спробуємо відключити взаємодію тимчасово
        if (interactable.enabled !== undefined) {
          interactable.enabled = false;
          print("🛑 Interactable disabled for: " + sceneObject.name);
          
          // Включимо назад через невеликий проміжок часу
          const delayedEvent1 = this.createEvent("DelayedCallbackEvent");
          delayedEvent1.bind(() => {
            if (interactable) {
              interactable.enabled = true;
              print("✅ Interactable re-enabled for: " + sceneObject.name);
            }
          });
          delayedEvent1.reset(0.1); // 100ms затримка
        }
        
        // Також спробуємо знайти InteractableManipulation
        const manipulation = sceneObject.getComponent(InteractableManipulation.getTypeName()) as InteractableManipulation;
        if (manipulation) {
          print("🔍 Found InteractableManipulation component");
          if (manipulation.enabled !== undefined) {
            manipulation.enabled = false;
            print("🛑 Manipulation disabled");
            
            const delayedEvent2 = this.createEvent("DelayedCallbackEvent");
            delayedEvent2.bind(() => {
              if (manipulation) {
                manipulation.enabled = true;
                print("✅ Manipulation re-enabled");
              }
            });
            delayedEvent2.reset(0.1);
          }
        }
      }
      
      print("🔧 Drag interaction handling completed for: " + sceneObject.name);
      
    } catch (error) {
      print("⚠️ Error stopping drag interaction: " + error);
    }
  }
}
