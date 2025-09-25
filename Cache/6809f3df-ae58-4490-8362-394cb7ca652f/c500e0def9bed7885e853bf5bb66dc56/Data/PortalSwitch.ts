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
  @hint("Тип перемикача: 'portal_toggle' - вмикає/вимикає портал, 'mode_switch' - змінює режим PortalManager")
  switchType: string = "portal_toggle";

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
    if (!this.targetPortalObject) {
      print("❌ PortalSwitch: No target portal object assigned for portal_toggle!");
      return;
    }

    // Отримуємо PortalZone компонент з об'єкта
    const portalZoneComponent = this.targetPortalObject.getComponent("PortalZone");
    if (!portalZoneComponent) {
      print("❌ PortalSwitch: Target object doesn't have PortalZone component!");
      return;
    }

    this.isOn = !this.isOn;
    
    // Викликаємо метод на цільовому порталі
    if ((portalZoneComponent as any).setEnabled) {
      (portalZoneComponent as any).setEnabled(this.isOn);
    }
    
    const status = this.isOn ? "enabled" : "disabled";
    print("🔄 Portal " + this.targetPortalObject.name + " " + status);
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

    this.isOn = !this.isOn;
    
    // Метод для вмикання/вимикання всіх порталів
    if (portalManager.setAllPortalsEnabled) {
      portalManager.setAllPortalsEnabled(this.isOn);
    }
    
    const status = this.isOn ? "enabled" : "disabled";
    print("🔄 All portals " + status);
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
