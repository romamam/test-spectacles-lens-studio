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
  @allowUndefined
  @hint("Прямий цільовий об'єкт (тільки для режиму 'direct')")
  directTarget: SceneObject;

  @input
  @hint("Відстань перед порталом для телепортації (метри)")
  teleportOffset: number = 1.0;

  private isEnabled: boolean = true;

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

        // Перевіряємо чи портал увімкнений
        if (!this.isEnabled) {
          print("⚠️ PortalZone: Portal is disabled, ignoring");
          return;
        }

        // Спочатку припиняємо drag якщо він активний
        this.stopDragInteraction(other);

        // Виконуємо телепортацію залежно від режиму порталу
        this.performTeleportation(other);
      });
    });
  }

  /**
   * Реєструє портал у PortalManager
   */
  private registerWithManager(): void {
    // Використовуємо Singleton pattern для доступу до PortalManager
    const managerComponent = (global as any).PortalManager?.getInstance();
    if (managerComponent && managerComponent.registerPortal) {
      managerComponent.registerPortal(this);
      print("📍 PortalZone: Registered with PortalManager");
    } else {
      print("⚠️ PortalZone: PortalManager not found or not initialized");
    }
  }

  /**
   * Виконує телепортацію об'єкта
   */
  private performTeleportation(sceneObject: SceneObject): void {
    let targetPosition: vec3 | null = null;
    let targetObject: SceneObject | null = null;

    if (this.portalMode === "network") {
      // Використовуємо PortalManager для вибору цілі
      const managerComponent = (global as any).PortalManager?.getInstance();
      if (managerComponent && managerComponent.getDestination) {
        targetObject = managerComponent.getDestination(this);
        if (targetObject) {
          targetPosition = targetObject.getTransform().getWorldPosition();
          print("🌐 Network teleport to: " + targetObject.name);
        }
      }
      
      if (!targetPosition) {
        print("❌ PortalZone: Network mode failed, no destination found");
        return;
      }
    } else if (this.portalMode === "direct") {
      // Прямий телепорт до directTarget
      if (this.directTarget) {
        targetObject = this.directTarget;
        targetPosition = this.directTarget.getTransform().getWorldPosition();
        print("➡️ Direct teleport to: " + this.directTarget.name);
      } else {
        print("❌ PortalZone: Direct mode but no directTarget assigned");
        return;
      }
    } else {
      print("❌ PortalZone: Unknown portal mode: " + this.portalMode);
      return;
    }

    // Виконуємо телепортацію з офсетом
    if (targetPosition && targetObject) {
      const finalPosition = this.calculateTeleportPosition(targetObject, targetPosition);
      sceneObject.getTransform().setWorldPosition(finalPosition);
      print("🌀 Teleported " + sceneObject.name + " to: " + finalPosition.toString());
    }
  }

  /**
   * Розраховує фінальну позицію для телепортації (перед порталом)
   */
  private calculateTeleportPosition(targetPortal: SceneObject, portalPosition: vec3): vec3 {
    // Отримуємо forward вектор цільового порталу (напрямок "вперед")
    const portalTransform = targetPortal.getTransform();
    const forwardDirection = portalTransform.forward;
    
    // Розраховуємо позицію перед порталом
    // Віднімаємо forward * offset, щоб бути ПЕРЕД порталом
    const offsetVector = forwardDirection.uniformScale(-this.teleportOffset);
    const finalPosition = portalPosition.add(offsetVector);
    
    print("📍 Calculated teleport position: offset=" + this.teleportOffset + ", forward=" + forwardDirection.toString());
    
    return finalPosition;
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

  /**
   * Вмикає або вимикає портал
   */
  public setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
    const status = enabled ? "enabled" : "disabled";
    print("🔄 Portal " + this.portalId + " " + status);
    
    // Можна додати візуальні ефекти увімкнення/вимкнення
    this.updateVisualState(enabled);
  }

  /**
   * Отримує стан порталу
   */
  public getEnabled(): boolean {
    return this.isEnabled;
  }

  /**
   * Оновлює візуальний стан порталу
   */
  private updateVisualState(enabled: boolean): void {
    try {
      // Змінюємо прозорість або матеріал порталу
      const meshVisual = this.getSceneObject().getComponent("RenderMeshVisual") as RenderMeshVisual;
      if (meshVisual) {
        // Можна змінити прозорість або колір
        const alpha = enabled ? 1.0 : 0.5;
        // Реалізація залежить від налаштування матеріалу
        print("🎨 Portal visual state updated: alpha=" + alpha);
      }
      
      // Можна також вимкнути колайдер
      if (this.trigger) {
        this.trigger.enabled = enabled;
      }
      
    } catch (error) {
      print("⚠️ Error updating visual state: " + error);
    }
  }
}
