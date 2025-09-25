import { Interactable } from "SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable";

/**
 * Перемикач для керування порталами
 * Може вмикати/вимикати портали або змінювати режими PortalManager
 */
@component
export class PortalSwitch extends BaseScriptComponent {
  
  @input
  @hint("Interactable компонент для взаємодії з перемикачем")
  interactable: Interactable;

  @input
  @hint("Тип перемикача: 'portal_toggle' - один портал, 'mode_switch' - режим, 'global_toggle' - всі портали")
  switchType: string = "global_toggle";

  @input
  @allowUndefined
  @hint("SceneObject з PortalZone компонентом (тільки для portal_toggle)")
  targetPortalObject: SceneObject;

  @input
  @allowUndefined
  @hint("Або вкажіть Portal ID для пошуку портала за ідентифікатором")
  targetPortalId: string;

  @input
  @hint("Матеріал для увімкненого стану")
  onMaterial: Material;

  @input
  @hint("Матеріал для вимкненого стану")
  offMaterial: Material;

  @input
  @hint("Mesh візуал для зміни матеріалу")
  meshVisual: RenderMeshVisual;

  @input
  @hint("Звук при натисканні (опціонально)")
  @allowUndefined
  clickSound: AudioComponent;

  private isOn: boolean = true;
  private currentMode: string = "random"; // для mode_switch

  onAwake() {
    this.createEvent("OnStartEvent").bind(() => {
      this.initializeSwitch();
    });
  }

  private initializeSwitch(): void {
    if (!this.interactable) {
      print("❌ PortalSwitch: No Interactable component assigned!");
      return;
    }

    if (!this.meshVisual) {
      print("❌ PortalSwitch: No MeshVisual assigned!");
      return;
    }

    // Налаштовуємо взаємодію
    this.setupInteraction();
    
    // Встановлюємо початковий стан
    this.updateVisualState();
    
    print("✅ PortalSwitch (" + this.switchType + ") initialized");
  }

  private setupInteraction(): void {
    // Подія натискання
    this.interactable.onTriggerStart.add(() => {
      this.onSwitchPressed();
    });

    // Візуальний фідбек при наведенні
    this.interactable.onHoverEnter.add(() => {
      print("💡 PortalSwitch: Hover started");
      // Можна додати ефект підсвічування
    });

    this.interactable.onHoverExit.add(() => {
      print("💡 PortalSwitch: Hover ended");
    });
  }

  private onSwitchPressed(): void {
    print("🔘 PortalSwitch pressed! Type: " + this.switchType);
    
    // Програємо звук якщо є
    if (this.clickSound) {
      this.clickSound.play(1);
    }

    // Виконуємо дію залежно від типу перемикача
    switch (this.switchType) {
      case "portal_toggle":
        this.togglePortal();
        break;
      case "mode_switch":
        this.switchMode();
        break;
      case "global_toggle":
        this.toggleAllPortals();
        break;
      default:
        print("⚠️ PortalSwitch: Unknown switch type: " + this.switchType);
    }

    // Оновлюємо візуальний стан
    this.updateVisualState();
  }

  /**
   * Вмикає/вимикає конкретний портал
   */
  private togglePortal(): void {
    let portalZoneComponent: any = null;
    let portalName = "";

    // Спосіб 1: Через прямий SceneObject
    if (this.targetPortalObject) {
      // Шукаємо PortalZone компонент серед усіх компонентів
      const components = this.targetPortalObject.getComponents("Component");
      for (let i = 0; i < components.length; i++) {
        if (components[i].getTypeName() === "PortalZone") {
          portalZoneComponent = components[i];
          break;
        }
      }
      
      portalName = this.targetPortalObject.name;
      
      if (!portalZoneComponent) {
        print("❌ PortalSwitch: Target object doesn't have PortalZone component!");
        return;
      }
    }
    // Спосіб 2: Через Portal ID
    else if (this.targetPortalId && this.targetPortalId.trim() !== "") {
      const portalManager = (global as any).PortalManager?.getInstance();
      if (portalManager && portalManager.portals) {
        // Шукаємо портал за ID
        for (let i = 0; i < portalManager.portals.length; i++) {
          const portal = portalManager.portals[i];
          if (portal && (portal as any).portalId === this.targetPortalId) {
            portalZoneComponent = portal;
            portalName = this.targetPortalId;
            break;
          }
        }
      }
      
      if (!portalZoneComponent) {
        print("❌ PortalSwitch: Portal with ID '" + this.targetPortalId + "' not found!");
        return;
      }
    }
    else {
      print("❌ PortalSwitch: No target portal specified! Set either targetPortalObject or targetPortalId");
      return;
    }

    this.isOn = !this.isOn;
    
    // Викликаємо метод на цільовому порталі
    if (portalZoneComponent.setEnabled) {
      portalZoneComponent.setEnabled(this.isOn);
    }
    
    const status = this.isOn ? "enabled" : "disabled";
    print("🔄 Portal " + portalName + " " + status);
  }

  /**
   * Перемикає режим PortalManager (random ↔ cycle)
   */
  private switchMode(): void {
    const portalManager = (global as any).PortalManager?.getInstance();
    if (!portalManager) {
      print("❌ PortalSwitch: PortalManager not found!");
      return;
    }

    // Перемикаємо режим
    this.currentMode = this.currentMode === "random" ? "cycle" : "random";
    
    // Застосовуємо новий режим
    if (portalManager.teleportMode !== undefined) {
      portalManager.teleportMode = this.currentMode;
      this.isOn = (this.currentMode === "random"); // Для візуального відображення
      print("🔄 PortalManager mode switched to: " + this.currentMode);
    }
  }

  /**
   * Вмикає/вимикає всі портали через PortalManager
   */
  private toggleAllPortals(): void {
    const portalManager = (global as any).PortalManager?.getInstance();
    if (!portalManager) {
      print("❌ PortalSwitch: PortalManager not found!");
      return;
    }

    if (!portalManager.portals || portalManager.portals.length === 0) {
      print("❌ PortalSwitch: No portals found in PortalManager!");
      return;
    }

    this.isOn = !this.isOn;
    
    // Отримуємо список усіх порталів
    const totalPortals = portalManager.portals.length;
    let successCount = 0;
    
    print("🔄 Toggling " + totalPortals + " portals to " + (this.isOn ? "ON" : "OFF"));
    
    // Перемикаємо кожен портал окремо з детальним логуванням
    for (let i = 0; i < portalManager.portals.length; i++) {
      const portal = portalManager.portals[i];
      if (portal && portal.setEnabled) {
        const portalName = portal.getSceneObject ? portal.getSceneObject().name : ("Portal_" + i);
        const portalId = (portal as any).portalId || "unknown";
        
        try {
          portal.setEnabled(this.isOn);
          successCount++;
          print("  ✅ " + portalName + " (ID: " + portalId + ") → " + (this.isOn ? "ON" : "OFF"));
        } catch (error) {
          print("  ❌ Failed to toggle " + portalName + ": " + error);
        }
      }
    }
    
    const status = this.isOn ? "enabled" : "disabled";
    print("🎯 Result: " + successCount + "/" + totalPortals + " portals " + status);
    
    // Оновлюємо інформацію в PortalManager
    if (portalManager.getPortalInfo) {
      print("📊 Portal Network Status:");
      print(portalManager.getPortalInfo());
    }
  }

  /**
   * Оновлює візуальний стан перемикача
   */
  private updateVisualState(): void {
    if (!this.meshVisual) return;

    const material = this.isOn ? this.onMaterial : this.offMaterial;
    if (material) {
      this.meshVisual.clearMaterials();
      this.meshVisual.addMaterial(material);
    }

    // Додаткові візуальні ефекти
    const scale = this.isOn ? 1.1 : 0.9;
    this.getTransform().setLocalScale(new vec3(scale, scale, scale));
  }

  /**
   * Програмне встановлення стану (для зовнішнього використання)
   */
  public setState(newState: boolean): void {
    if (this.isOn !== newState) {
      this.isOn = newState;
      this.updateVisualState();
    }
  }

  /**
   * Отримання поточного стану
   */
  public getState(): boolean {
    return this.isOn;
  }
}
