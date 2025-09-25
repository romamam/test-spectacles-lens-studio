@component
export class CubeScript extends BaseScriptComponent {
    cube: SceneObject;
    
    private readonly moveDistance = 0.2;
    
    onAwake() {
        // Якщо куб не призначений в Inspector, спробуємо знайти його
        if (!this.cube) {
            this.cube = this.sceneObject;
            print("MoveCube: Використовуємо поточний SceneObject як куб");
        }
        
        const tapEvent = this.createEvent("TapEvent");
        tapEvent.bind(() => {
            print("MoveCube: Tap подія спрацювала!");
            if (this.cube) {
                const pos = this.cube.getTransform().getLocalPosition();
                pos.z += this.moveDistance;
                this.cube.getTransform().setLocalPosition(pos);
                print(`MoveCube: Куб переміщено на позицію: ${pos.x}, ${pos.y}, ${pos.z}`);
            } else {
                print("MoveCube: Куб не призначений!");
            }
        });
        
        print("MoveCube: Скрипт ініціалізовано");
    }
}