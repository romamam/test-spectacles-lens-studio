import { PortalZone } from "./PortalZone";

/**
 * Менеджер для управління системою пов'язаних порталів
 * Дозволяє створювати мережу порталів, які можуть телепортувати об'єкти між собою
 */
@component
export class PortalManager extends BaseScriptComponent {
  
  @input
  @hint("Список всіх порталів у системі")
  portals: PortalZone[] = [];

  @input
  @hint("Режим телепортації: 'random' - випадковий портал, 'cycle' - по черзі")
  teleportMode: string = "random";

  @input
  @hint("Затримка між телепортаціями для запобігання циклу (секунди)")
  teleportCooldown: number = 1.0;

  private static instance: PortalManager | null = null;
  private lastTeleportTime: number = 0;
  private lastUsedPortalIndex: number = -1;

  onAwake() {
    // Singleton pattern - тільки один PortalManager на сцені
    if (PortalManager.instance) {
      print("⚠️ PortalManager: Only one instance allowed per scene!");
      return;
    }
    
    PortalManager.instance = this;
    
    // Робимо доступним через global для інших скриптів
    (global as any).PortalManager = PortalManager;
    
    print("✅ PortalManager: Initialized with " + this.portals.length + " portals");
  }

  /**
   * Отримати глобальний екземпляр PortalManager
   */
  static getInstance(): PortalManager | null {
    return PortalManager.instance;
  }

  /**
   * Зареєструвати портал у системі
   */
  registerPortal(portal: PortalZone): void {
    if (this.portals.indexOf(portal) === -1) {
      this.portals.push(portal);
      print("📍 PortalManager: Registered portal " + portal.getSceneObject().name);
    }
  }

  /**
   * Знайти випадковий портал, відмінний від поточного
   */
  getRandomDestination(currentPortal: PortalZone): SceneObject | null {
    const availablePortals = this.portals.filter(p => p !== currentPortal);
    
    if (availablePortals.length === 0) {
      print("⚠️ PortalManager: No other portals available for teleportation");
      return null;
    }

    const randomIndex = Math.floor(Math.random() * availablePortals.length);
    const targetPortal = availablePortals[randomIndex];
    
    print("🎲 PortalManager: Selected random portal: " + targetPortal.getSceneObject().name);
    return targetPortal.getSceneObject();
  }

  /**
   * Отримати наступний портал у циклічному порядку
   */
  getNextCyclicDestination(currentPortal: PortalZone): SceneObject | null {
    const currentIndex = this.portals.indexOf(currentPortal);
    
    if (currentIndex === -1) {
      print("⚠️ PortalManager: Current portal not found in registry");
      return this.portals.length > 0 ? this.portals[0].getSceneObject() : null;
    }

    // Наступний портал у циклі
    const nextIndex = (currentIndex + 1) % this.portals.length;
    const targetPortal = this.portals[nextIndex];
    
    print("🔄 PortalManager: Selected cyclic portal: " + targetPortal.getSceneObject().name);
    return targetPortal.getSceneObject();
  }

  /**
   * Отримати цільовий портал згідно з режимом телепортації
   */
  getDestination(currentPortal: PortalZone): SceneObject | null {
    // Перевірка cooldown для запобігання нескінченним циклам
    const currentTime = getTime();
    if (currentTime - this.lastTeleportTime < this.teleportCooldown) {
      print("⏰ PortalManager: Teleport on cooldown, ignoring request");
      return null;
    }

    this.lastTeleportTime = currentTime;

    switch (this.teleportMode.toLowerCase()) {
      case "random":
        return this.getRandomDestination(currentPortal);
      case "cycle":
        return this.getNextCyclicDestination(currentPortal);
      default:
        print("⚠️ PortalManager: Unknown teleport mode: " + this.teleportMode);
        return this.getRandomDestination(currentPortal);
    }
  }

  /**
   * Отримати інформацію про всі портали
   */
  getPortalInfo(): string {
    let info = "Portal Network Info:\n";
    info += "- Mode: " + this.teleportMode + "\n";
    info += "- Total Portals: " + this.portals.length + "\n";
    info += "- Active Portals: " + this.getActivePortalsCount() + "\n";
    info += "- Cooldown: " + this.teleportCooldown + "s\n\n";
    
    info += "Portal List:\n";
    for (let i = 0; i < this.portals.length; i++) {
      const portal = this.portals[i];
      const name = portal.getSceneObject().name;
      const portalId = (portal as any).portalId || "no_id";
      const isEnabled = portal.getEnabled ? portal.getEnabled() : "unknown";
      const status = isEnabled ? "🟢 ON" : "🔴 OFF";
      
      info += "  " + (i + 1) + ". " + name + " (ID: " + portalId + ") " + status + "\n";
    }
    
    return info;
  }

  /**
   * Вмикає або вимикає всі портали
   */
  setAllPortalsEnabled(enabled: boolean): void {
    for (let i = 0; i < this.portals.length; i++) {
      if (this.portals[i] && this.portals[i].setEnabled) {
        this.portals[i].setEnabled(enabled);
      }
    }
    
    const status = enabled ? "enabled" : "disabled";
    print("🔄 All portals " + status + " (" + this.portals.length + " portals)");
  }

  /**
   * Отримує кількість активних порталів
   */
  getActivePortalsCount(): number {
    let count = 0;
    for (let i = 0; i < this.portals.length; i++) {
      if (this.portals[i] && this.portals[i].getEnabled && this.portals[i].getEnabled()) {
        count++;
      }
    }
    return count;
  }
}
